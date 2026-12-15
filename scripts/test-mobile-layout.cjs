// Screen QA only. Uses the shipped HTML without modifying application behavior.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright-core');

(async () => {
  const candidates = ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  const executablePath = candidates.find(p => fs.existsSync(p));
  if (!executablePath) throw new Error('Chromium or Google Chrome is not installed on the runner');
  const browser = await chromium.launch({executablePath, headless: true, args: ['--no-sandbox', '--allow-file-access-from-files']});
  const out = path.resolve('artifacts/mobile-layout-qa');
  fs.mkdirSync(out, {recursive: true});
  const results = [];
  try {
    const context = await browser.newContext({viewport: {width:393, height:852}, deviceScaleFactor:3, isMobile:true, hasTouch:true});
    const page = await context.newPage();
    await page.goto(pathToFileURL(path.resolve('nomikai-arcade.html')).href, {waitUntil: 'load'});
    await page.locator('.name-input').first().waitFor();
    const fontCount = await page.evaluate(async () => {
      await document.fonts.ready;
      const faces = Array.from(document.fonts);
      await Promise.all(faces.map(face => face.load()));
      return faces.filter(face => face.status === 'loaded').length;
    });
    if (fontCount !== 4) throw new Error('Expected 4 bundled fonts');
    const expected = ['絶妙タイマー','早押し雑学バトル','ワードウルフ'];
    for (const count of [2,3,4]) {
      const start = page.locator('.quick-row button').nth(count - 2);
      if (!await start.isVisible()) throw new Error('Missing quick start');
      await start.click();
      await page.locator('.topbar h2').waitFor();
      if ((await page.locator('.topbar h2').innerText()) !== expected[count - 2] ||
          await page.evaluate(() => players().length) !== count) throw new Error('Incorrect game or player count');
      if (count === 2 && !await page.locator('.turn-badge .em svg').isVisible()) throw new Error('Missing avatar');
      await page.locator('.back').click();
      if (await page.locator('.invite').getAttribute('href') !== 'nomikai://invite') throw new Error('Invalid invite');
    }

    for (const count of [2,3,4]) {
      await page.evaluate(n => setCount(n), count);
      const measurements = await page.locator('.name-row').evaluateAll(rows => rows.map(row => {
        const panel = row.closest('.panel').getBoundingClientRect();
        const input = row.querySelector('input').getBoundingClientRect();
        const viewport = document.documentElement.clientWidth;
        return {panelRight:panel.right, inputRight:input.right, viewportRight:viewport, inputWidth:input.width};
      }));
      if (measurements.length !== count) throw new Error(`Expected ${count} input rows, got ${measurements.length}`);
      for (const m of measurements) {
        if (m.inputWidth <= 70 || m.inputRight > m.panelRight - 4 || m.inputRight > m.viewportRight) {
          throw new Error(`Player input overflow at ${count} players: ${JSON.stringify(m)}`);
        }
      }
      results.push({count, inputs:measurements, passed:true});
    }

    await page.evaluate(() => { setCount(2); window.scrollTo(0,0); });
    await page.screenshot({path:path.join(out,'01-home-393x852@3x.png')});
    const headings = await page.locator('.section-label').allTextContents();
    if (headings.length !== 2 || headings.some(h => h.includes('〆'))) throw new Error('Expected only 2 game sections; closing game must be absent');
    const games = await page.locator('.fuda').count();
    if (games !== 19) throw new Error(`Expected exactly 19 game cards, got ${games}`);
    await page.locator('.section-label').nth(0).scrollIntoViewIfNeeded();
    await page.screenshot({path:path.join(out,'02-friends-393x852@3x.png')});
    await page.locator('.section-label').nth(1).scrollIntoViewIfNeeded();
    await page.screenshot({path:path.join(out,'03-conversation-393x852@3x.png')});
    if (await page.locator('.shime-hero, .shime-result, .vote-grid').count()) throw new Error('Removed closing UI still rendered');
    if (await page.evaluate(() => !!GAMES.shime)) throw new Error('Closing game remains registered');
    fs.writeFileSync(path.join(out, 'qa.json'), JSON.stringify({viewport:'393x852@3x',screenPixels:'1179x2556',gameCards:games,headings,inputs:results,source:'Actual HTML rendered in desktop Chromium mobile emulation; screenshots are QA assets, not native iOS captures',passed:true},null,2)+'\n');
    console.log('PASS: mobile screenshot QA, input widths, 19 game cards and absence of deleted closing feature');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e.stack || e); process.exitCode=1; });
