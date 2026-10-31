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
    if (headings.length !== 3 || !headings[2].includes('〆の一品')) throw new Error('Expected 3 menu categories');
    const games = await page.locator('.fuda').count();
    if (games !== 19) throw new Error(`Expected 19 game cards plus 1 closing game, got ${games}`);
    await page.locator('.section-label').nth(0).scrollIntoViewIfNeeded();
    await page.screenshot({path:path.join(out,'02-friends-393x852@3x.png')});
    await page.locator('.section-label').nth(1).scrollIntoViewIfNeeded();
    await page.screenshot({path:path.join(out,'03-conversation-393x852@3x.png')});
    await page.locator('.shime-hero').scrollIntoViewIfNeeded();
    await page.screenshot({path:path.join(out,'04-closing-menu-393x852@3x.png')});
    await page.locator('.shime-hero .big-btn').click();
    await page.screenshot({path:path.join(out,'05-closing-intro-393x852@3x.png')});
    fs.writeFileSync(path.join(out, 'qa.json'), JSON.stringify({viewport:'393x852@3x',screenPixels:'1179x2556',gameCards:games,headings,inputs:results,source:'Actual HTML rendered in desktop Chromium mobile emulation; screenshots are QA assets, not native iOS captures',passed:true},null,2)+'\n');
    console.log('PASS: mobile screenshot QA, input widths, game categories and closing intro');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e.stack || e); process.exitCode=1; });
