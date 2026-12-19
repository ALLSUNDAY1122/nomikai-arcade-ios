
/* ---- 20. 常連さんを探せ ---- */
GAMES.joren = {
  name:'常連さんを探せ', desc:'賑わう店内から、赤い法被の常連さんをタップで見つけろ', icon:IC.search(26), time:'約3分', np:'2〜4人', heat:2,
  charSVG(x, y, s, o){
    const skin = o.skin, hair = o.hair, shirt = o.shirt;
    let g = `<g transform="translate(${x},${y}) scale(${s})">`;
    g += `<path d="M-13 34c0-10 5-15 13-15s13 5 13 15v6h-26z" fill="${shirt}"/>`;
    if(o.happi) g += `<path d="M-6 20l6 9 6-9" fill="none" stroke="#f7f1e3" stroke-width="2.4"/><path d="M-13 30h26" stroke="#f7f1e3" stroke-width="1.6" opacity=".65"/>`;
    g += `<circle cx="0" cy="8" r="10" fill="${skin}"/>`;
    if(o.hairStyle === 0) g += `<path d="M-10 7a10 10 0 0 1 20 0l-2-1.5a12 7 0 0 0-16 0z" fill="${hair}"/>`;
    if(o.hairStyle === 1) g += `<circle cx="-8" cy="0" r="4" fill="${hair}"/><circle cx="8" cy="0" r="4" fill="${hair}"/><path d="M-10 6a10 10 0 0 1 20 0l-3-2a11 6 0 0 0-14 0z" fill="${hair}"/>`;
    if(o.hairStyle === 2) g += `<rect x="-10" y="-3" width="20" height="5" rx="2.4" fill="${hair}"/>`;
    if(o.hachimaki) g += `<rect x="-11" y="1" width="22" height="5" rx="2" fill="${o.hachimaki}"/><circle cx="0" cy="3.5" r="1.8" fill="#e8503a"/><path d="M11 3l5-2v5l-5-1z" fill="${o.hachimaki}"/>`;
    if(o.cap) g += `<path d="M-10 2a10 8 0 0 1 20 0z" fill="${o.cap}"/><rect x="-13" y="1" width="26" height="3" rx="1.5" fill="${o.cap}"/>`;
    g += `<circle cx="-3.4" cy="9" r="1.15" fill="#2a2233"/><circle cx="3.4" cy="9" r="1.15" fill="#2a2233"/>`;
    g += o.mouth ? `<path d="M-3 14.5c1.8 1.6 4.2 1.6 6 0" fill="none" stroke="#2a2233" stroke-width="1.2" stroke-linecap="round"/>` : `<path d="M-2.6 14.8h5.2" stroke="#2a2233" stroke-width="1.2" stroke-linecap="round"/>`;
    if(o.glasses) g += `<g fill="none" stroke="#2a2233" stroke-width="1.3"><circle cx="-3.6" cy="9" r="3"/><circle cx="3.6" cy="9" r="3"/><path d="M-.6 9h1.2"/></g>`;
    if(o.mug) g += `<g transform="translate(13,26)"><rect x="-3.4" y="-5" width="7" height="9" rx="1.4" fill="#f2b33d"/><path d="M3.6-3h2a2 2 0 0 1 0 4h-2" fill="none" stroke="#f7f1e3" stroke-width="1.4"/><circle cx="-1.6" cy="-5.6" r="1.9" fill="#fdf6e3"/><circle cx="1.6" cy="-6.2" r="2.1" fill="#fdf6e3"/></g>`;
    if(o.tokkuri) g += `<g transform="translate(-16,24)"><path d="M-1.4-6h2.8v2c0 1.4 2.2 2 2.2 4v4.4a1.6 1.6 0 0 1-1.6 1.6h-4A1.6 1.6 0 0 1-3.6 4.4V0c0-2 2.2-2.6 2.2-4z" fill="#f7f1e3"/></g>`;
    g += `</g>`;
    return g;
  },
  sceneSVG(count){
    const skins = ['#f6cfa5','#eebd93','#e2a878','#f9dcbc'];
    const hairs = ['#2a2233','#4a3428','#6b4a2f','#8a8f9e','#3a3f5c'];
    const shirts = ['#5a8ff2','#4ecb71','#f2b33d','#9b6dd6','#5fb8b0','#d97b4f','#7a86a8','#c95f7e','#4a7a5c','#8a6dd6'];
    const target = {skin:'#f6cfa5', hair:'#2a2233', shirt:'#e8503a', happi:true, hachimaki:'#f7f1e3', glasses:true, mug:true, hairStyle:0, mouth:true};
    const decoy = () => {
      const o = {skin:pick(skins), hair:pick(hairs), shirt:pick(shirts), hairStyle:rand(3), mouth:Math.random()<.6};
      const r = Math.random();
      if(r < .16){ o.shirt = '#e8503a'; o.happi = true; }
      else if(r < .30){ o.hachimaki = pick(['#f7f1e3','#f2b33d','#5a8ff2']); }
      else if(r < .42){ o.glasses = true; }
      else if(r < .54){ o.mug = true; }
      else if(r < .62){ o.shirt = '#e8503a'; o.happi = true; o.hachimaki = '#f7f1e3'; }
      else if(r < .70){ o.hachimaki = '#f7f1e3'; o.glasses = true; }
      else if(r < .78){ o.cap = pick(['#e8503a','#5a8ff2','#4ecb71']); }
      else if(r < .86){ o.tokkuri = true; }
      if(o.shirt === '#e8503a' && o.hachimaki === '#f7f1e3' && o.glasses && o.mug) o.mug = false;
      return o;
    };
    const cols = Math.ceil(Math.sqrt(count * 0.85));
    const rows = Math.ceil(count / cols);
    const cellW = 348 / cols, cellH = 330 / rows;
    const cells = [];
    for(let r = 0; r < rows; r++) for(let c = 0; c < cols; c++) cells.push([c, r]);
    for(let i = cells.length - 1; i > 0; i--){ const j = rand(i + 1); const t = cells[i]; cells[i] = cells[j]; cells[j] = t; }
    const targetIdx = rand(count);
    let chars = '';
    const placed = [];
    for(let i = 0; i < count; i++){
      const [c, r] = cells[i];
      const x = 6 + cellW * c + cellW / 2 + (Math.random() * 10 - 5);
      const y = 118 + cellH * r + (Math.random() * 8 - 4);
      const s = 0.72 + (r / Math.max(rows - 1, 1)) * 0.5;
      placed.push({x, y, s, isTarget: i === targetIdx, o: i === targetIdx ? target : decoy()});
    }
    placed.sort((a, b) => a.y - b.y);
    placed.forEach(p => {
      chars += `<g class="joren-char" data-target="${p.isTarget ? 1 : 0}" style="cursor:pointer"><circle cx="${p.x}" cy="${p.y + 16 * p.s}" r="${17 * p.s}" fill="transparent"/>${this.charSVG(p.x, p.y, p.s, p.o)}</g>`;
    });
    let bottles = '';
    for(let i = 0; i < 9; i++){ const bx = 18 + i * 38; bottles += `<rect x="${bx}" y="${64 + (i % 3) * 3}" width="9" height="22" rx="2" fill="${pick(['#7a4a2f','#4a6b4f','#8a3a3a','#3a4a6b'])}"/><rect x="${bx + 3}" y="58" width="3" height="7" fill="#c9b896"/>`; }
    return `<svg id="joren-scene" viewBox="0 0 360 470" style="width:100%;border-radius:16px;display:block;background:linear-gradient(180deg,#3a2440,#241a33)">
      <rect x="0" y="0" width="360" height="96" fill="#2c1e3e"/>
      <rect x="10" y="86" width="340" height="5" fill="#6b4a2f"/>${bottles}
      <g><ellipse cx="52" cy="34" rx="17" ry="21" fill="#e8503a"/><ellipse cx="308" cy="34" rx="17" ry="21" fill="#e8503a"/><ellipse cx="180" cy="26" rx="13" ry="16" fill="#f2b33d" opacity=".9"/></g>
      <rect x="0" y="440" width="360" height="30" fill="#4a2f22"/>
      <rect x="0" y="436" width="360" height="6" fill="#6b4a2f"/>
      ${chars}
    </svg>`;
  },
  start(){
    const P = players();
    const STAGES = [26, 42, 60];
    const LIMIT = 30;
    let idx = 0; const results = [];
    const intro = () => {
      frame(this.name, `
        <div class="rules">
          <div class="rl"><span class="ri">${IC.search(16)}</span><span>賑わう店内から<b>常連さん</b>を探してタップ!</span></div>
          <div class="rl"><span class="ri">${IC.eye(16)}</span><span>目印は<b>赤い法被・白い鉢巻き・メガネ・ビールジョッキ</b>の4点セット。</span></div>
          <div class="rl"><span class="ri">${IC.clock(16)}</span><span>全3ステージの合計タイム勝負。お手つきは<b>+3秒</b>、制限時間は1ステージ${LIMIT}秒。</span></div>
        </div>
        <div style="text-align:center;margin-bottom:14px">
          <svg viewBox="-30 -14 60 60" style="width:110px;height:110px;background:linear-gradient(160deg,var(--card),var(--card3));border:1px solid #352e55;border-radius:16px">${this.charSVG(0, 0, 1.15, {skin:'#f6cfa5', hair:'#2a2233', shirt:'#e8503a', happi:true, hachimaki:'#f7f1e3', glasses:true, mug:true, hairStyle:0, mouth:true})}</svg>
          <div style="font-weight:900;margin-top:6px">この人が常連さん!</div>
        </div>
        ${turnBadge(P[idx], 'さんの番')}
        <button class="big-btn" id="joren-go">探しに行く</button>`);
      $('#joren-go').onclick = () => { SFX.tap(); stage(0, 0); };
    };
    const stage = (st, total) => {
      const count = STAGES[st];
      frame(this.name, `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <span style="font-weight:900">ステージ ${st + 1} / 3</span>
          <span id="joren-timer" style="font-weight:900;font-size:20px;color:var(--gold)">0.0秒</span>
        </div>
        <div id="joren-msg" style="text-align:center;font-weight:900;margin-bottom:8px">常連さんを探せ!</div>
        ${this.sceneSVG(count)}`);
      const t0 = performance.now();
      let penalty = 0, done = false;
      const timerEl = $('#joren-timer');
      const iv = setInterval(() => {
        if(done || !document.body.contains(timerEl)){ clearInterval(iv); return; }
        const el = (performance.now() - t0) / 1000 + penalty;
        timerEl.textContent = el.toFixed(1) + '秒';
        if(el >= LIMIT){ finishStage(LIMIT + penalty, false); }
      }, 100);
      const finishStage = (score, found) => {
        if(done) return; done = true; clearInterval(iv);
        if(found){ SFX.ok(); buzz(30); } else { SFX.buzzr(); }
        const msg = $('#joren-msg');
        if(msg) msg.textContent = found ? `見つけた! ${score.toFixed(1)}秒` : '時間切れ…常連さんはここにいた!';
        const tg = document.querySelector('.joren-char[data-target="1"]');
        if(tg){
          const c = tg.querySelector('circle');
          if(c){ c.setAttribute('fill', 'rgba(242,179,61,.25)'); c.setAttribute('stroke', '#f2b33d'); c.setAttribute('stroke-width', '3'); }
        }
        later(() => {
          const nt = total + score;
          if(st < 2) stage(st + 1, nt);
          else { results.push({name: P[idx], total: nt}); idx++; idx < P.length ? intro() : finish(); }
        }, 1600);
      };
      document.querySelectorAll('.joren-char').forEach(el => {
        el.addEventListener('click', () => {
          if(done) return;
          if(el.dataset.target === '1'){
            const score = (performance.now() - t0) / 1000 + penalty;
            finishStage(Math.min(score, LIMIT + penalty), true);
          } else {
            penalty += 3; SFX.buzzr(); buzz(15);
            const msg = $('#joren-msg');
            if(msg) msg.textContent = 'それは別人! +3秒';
            el.style.opacity = '.45';
          }
        });
      });
    };
    const finish = () => {
      const sorted = results.slice().sort((a, b) => a.total - b.total);
      const worst = sorted[sorted.length - 1];
      const medals = [IC.medal(18,1), IC.medal(18,2), IC.medal(18,3), IC.beer(18)];
      frame(this.name, `<div class="rank-list" id="rk"></div>
        <button class="big-btn" onclick="SFX.tap();openGame('joren')">もう一回</button>
        <button class="big-btn ghost" onclick="SFX.tap();goHome()">メニューへ</button>`);
      sorted.slice().reverse().forEach((r, i) => {
        later(() => {
          SFX.tick();
          const rank = sorted.indexOf(r);
          $('#rk').insertAdjacentHTML('afterbegin',
            `<div class="row ${r.name===worst.name?'loser':''}"><span><span class="medal">${medals[Math.min(rank,3)]}</span>${avatarOf(r.name)} ${esc(r.name)}</span><span>${r.total.toFixed(1)} 秒</span></div>`);
        }, 350 * i);
      });
      later(() => announceResult({title:'常連さん、御用', body:`一番のんびり探したのは ${esc(worst.name)}!\\n(${worst.total.toFixed(1)} 秒)`, losers:[worst.name], stamp:'探', color:'#f2b33d', sub:'常連さんは今日も元気に飲んでます。'}), 350 * sorted.length + 600);
    };
    intro();
  }
};

/* ---- 21. 間違い探し ---- */
GAMES.machigai = {
  name:'間違い探し', desc:'上下の店内イラストを見比べて、違うところを全部見つけろ', icon:IC.diff(26), time:'約3分', np:'2〜4人', heat:2,
  sceneSVG(p){
    const bottle = (x, y, c, h) => `<rect x="${x}" y="${y}" width="8" height="${h}" rx="2" fill="${c}"/><rect x="${x + 2.5}" y="${y - 5}" width="3" height="6" fill="#c9b896"/>`;
    const person = (x, y, s, shirt, skin, hair) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-12 30c0-9 5-14 12-14s12 5 12 14v5h-24z" fill="${shirt}"/><circle cx="0" cy="7" r="9" fill="${skin}"/><path d="M-9 6a9 9 0 0 1 18 0l-2-1.4a11 6.5 0 0 0-14 0z" fill="${hair}"/><circle cx="-3" cy="8" r="1" fill="#2a2233"/><circle cx="3" cy="8" r="1" fill="#2a2233"/><path d="M-2.4 12.6c1.5 1.3 3.3 1.3 4.8 0" fill="none" stroke="#2a2233" stroke-width="1.1" stroke-linecap="round"/></g>`;
    let s = `<rect x="0" y="0" width="360" height="240" fill="#2c1e3e"/>`;
    s += `<rect x="0" y="196" width="360" height="44" fill="#4a2f22"/><rect x="0" y="192" width="360" height="6" fill="#6b4a2f"/>`;
    // のれん
    s += `<g>${[0,1,2,3].map(i => `<rect x="${118 + i * 32}" y="6" width="28" height="34" fill="${p.noren}"/>`).join('')}<text x="180" y="30" text-anchor="middle" font-size="15" font-weight="bold" fill="#f7f1e3" font-family="sans-serif">${p.norenText}</text></g>`;
    // 提灯
    s += `<ellipse cx="34" cy="30" rx="15" ry="19" fill="#e8503a"/><ellipse cx="326" cy="30" rx="15" ry="19" fill="${p.lanternR}"/>`;
    // 時計
    s += `<g><circle cx="88" cy="34" r="13" fill="#f7f1e3"/><path d="M88 34 L88 ${34 - 8} M88 34 L${88 + p.clockH} ${34 + p.clockM}" stroke="#2a2233" stroke-width="1.8" stroke-linecap="round"/></g>`;
    // 棚と瓶
    s += `<rect x="10" y="86" width="150" height="5" fill="#6b4a2f"/>`;
    p.bottles.forEach((b, i) => { s += bottle(16 + i * 17, 86 - b.h, b.c, b.h); });
    // メニュー札
    s += `<g>${p.menus.map((m, i) => `<g transform="translate(${212 + i * 36},58)"><rect x="-14" y="0" width="28" height="42" rx="3" fill="#f7f1e3"/><text x="0" y="17" text-anchor="middle" font-size="11" font-weight="bold" fill="#2a2233" font-family="sans-serif">${m[0]}</text><text x="0" y="33" text-anchor="middle" font-size="9" fill="#e8503a" font-family="sans-serif">${m[1]}</text></g>`).join('')}</g>`;
    // 樽
    if(p.barrel) s += `<g><rect x="316" y="150" width="34" height="44" rx="8" fill="#8a5a34"/><path d="M316 162h34M316 182h34" stroke="#5c3a20" stroke-width="3"/></g>`;
    // 猫
    if(p.cat) s += `<g transform="translate(300,196)"><ellipse cx="0" cy="0" rx="13" ry="8" fill="#e8e2d4"/><circle cx="-10" cy="-6" r="6.5" fill="#e8e2d4"/><path d="M-15-11l2-4 3 3M-8-12l3-3 2 4" fill="#e8e2d4"/><path d="M12-2c6-2 8-7 6-12" fill="none" stroke="#e8e2d4" stroke-width="3" stroke-linecap="round"/><circle cx="-12" cy="-6" r=".9" fill="#2a2233"/></g>`;
    // 客とテーブル
    p.people.forEach(pp => { s += person(pp.x, pp.y, pp.s, pp.shirt, pp.skin, pp.hair); });
    s += `<g>${p.tables.map(t => `<g><rect x="${t.x - 34}" y="${t.y}" width="68" height="7" rx="3" fill="#8a5a34"/><rect x="${t.x - 3}" y="${t.y + 7}" width="6" height="16" fill="#5c3a20"/>${t.mugs.map(mx => `<g transform="translate(${t.x + mx},${t.y - 3})"><rect x="-4" y="-7" width="8" height="8" rx="1.4" fill="#f2b33d"/><circle cx="0" cy="-8" r="2.6" fill="#fdf6e3"/></g>`).join('')}${t.plate ? `<ellipse cx="${t.x + 14}" cy="${t.y - 2}" rx="9" ry="3" fill="#f7f1e3"/><circle cx="${t.x + 14}" cy="${t.y - 4}" r="3" fill="#e8503a"/>` : ''}</g>`).join('')}</g>`;
    // 観葉植物
    if(p.plant) s += `<g transform="translate(24,196)"><path d="M-7 0h14l-2 14h-10z" fill="#b95c38"/><path d="M0 0c-8-8-9-16-6-24M0 0c0-11 3-19 9-24M0 0c7-6 13-7 18-5" fill="none" stroke="#4ecb71" stroke-width="3" stroke-linecap="round"/></g>`;
    return s;
  },
  makeScene(diffCount){
    const skins = ['#f6cfa5','#eebd93','#e2a878'];
    const hairs = ['#2a2233','#4a3428','#6b4a2f','#8a8f9e'];
    const shirts = ['#5a8ff2','#4ecb71','#f2b33d','#9b6dd6','#5fb8b0','#d97b4f'];
    const bc = ['#7a4a2f','#4a6b4f','#8a3a3a','#3a4a6b','#a87a3a'];
    const base = {
      noren: '#7c2b2b', norenText: '呑み処', lanternR: '#e8503a',
      clockH: 6, clockM: 3,
      bottles: Array.from({length: 8}, () => ({c: pick(bc), h: 16 + rand(9)})),
      menus: [['焼鳥','300'],['刺身','800'],['枝豆','250'],['冷奴','200']],
      barrel: true, cat: false, plant: true,
      people: [
        {x: 70, y: 150, s: 1, shirt: pick(shirts), skin: pick(skins), hair: pick(hairs)},
        {x: 140, y: 156, s: 1.05, shirt: pick(shirts), skin: pick(skins), hair: pick(hairs)},
        {x: 215, y: 150, s: 1, shirt: pick(shirts), skin: pick(skins), hair: pick(hairs)},
        {x: 272, y: 158, s: 1.05, shirt: pick(shirts), skin: pick(skins), hair: pick(hairs)}
      ],
      tables: [
        {x: 105, y: 190, mugs: [-16, 4], plate: true},
        {x: 245, y: 196, mugs: [-10], plate: false}
      ]
    };
    const diffs = [];
    const b = JSON.parse(JSON.stringify(base));
    const pool = [
      () => { b.norenText = '呑み所'; diffs.push({x: 180, y: 23, r: 26, label: 'のれんの文字'}); },
      () => { b.lanternR = '#f2b33d'; diffs.push({x: 326, y: 30, r: 22, label: '提灯の色'}); },
      () => { b.clockH = -5; b.clockM = 6; diffs.push({x: 88, y: 34, r: 18, label: '時計の針'}); },
      () => { b.bottles.splice(3, 1); diffs.push({x: 16 + 3 * 17 + 4, y: 70, r: 16, label: '棚の瓶'}); },
      () => { b.bottles[5].c = '#e8503a'; diffs.push({x: 16 + 5 * 17 + 4, y: 72, r: 16, label: '瓶の色'}); },
      () => { b.menus[1] = ['刺身','900']; diffs.push({x: 248, y: 79, r: 22, label: 'メニューの値段'}); },
      () => { b.menus[2] = ['枝豆','350']; diffs.push({x: 284, y: 79, r: 22, label: 'メニューの値段'}); },
      () => { b.barrel = false; diffs.push({x: 333, y: 172, r: 24, label: '樽'}); },
      () => { b.cat = true; diffs.push({x: 298, y: 192, r: 22, label: '猫'}); },
      () => { b.plant = false; diffs.push({x: 24, y: 186, r: 22, label: '観葉植物'}); },
      () => { b.people[1].shirt = '#e8503a'; diffs.push({x: 140, y: 176, r: 22, label: '客の服の色'}); },
      () => { b.people[2].hair = '#c9ccd6'; diffs.push({x: 215, y: 158, r: 18, label: '客の髪の色'}); },
      () => { b.tables[0].mugs = [-16]; diffs.push({x: 109, y: 186, r: 16, label: 'ジョッキ'}); },
      () => { b.tables[1].plate = true; diffs.push({x: 259, y: 192, r: 16, label: '小皿'}); },
      () => { b.noren = '#2b4a7c'; diffs.push({x: 180, y: 23, r: 30, label: 'のれんの色'}); }
    ];
    for(let i = pool.length - 1; i > 0; i--){ const j = rand(i + 1); const t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    const used = new Set();
    for(const fn of pool){
      if(diffs.length >= diffCount) break;
      const before = diffs.length;
      fn();
      const d = diffs[diffs.length - 1];
      const key = d.label + ':' + d.x;
      if(used.has(key)){ diffs.length = before; continue; }
      used.add(key);
    }
    return {a: base, b, diffs};
  },
  start(){
    const P = players();
    const STAGES = [5, 7];
    const LIMIT = 60;
    let idx = 0; const results = [];
    const intro = () => {
      frame(this.name, `
        <div class="rules">
          <div class="rl"><span class="ri">${IC.diff(16)}</span><span>上下2枚の店内イラストを見比べて、<b>違うところ</b>をタップ!</span></div>
          <div class="rl"><span class="ri">${IC.clock(16)}</span><span>全2ステージの合計タイム勝負。お手つきは<b>+3秒</b>、制限時間は1ステージ${LIMIT}秒。</span></div>
          <div class="rl"><span class="ri">${IC.eye(16)}</span><span>見つけた場所は上下どちらをタップしてもOK。</span></div>
        </div>
        ${turnBadge(P[idx], 'さんの番')}
        <button class="big-btn" id="mg-go">見比べる</button>`);
      $('#mg-go').onclick = () => { SFX.tap(); stage(0, 0); };
    };
    const stage = (st, total) => {
      const {a, b, diffs} = this.makeScene(STAGES[st]);
      const found = new Set();
      frame(this.name, `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span style="font-weight:900">ステージ ${st + 1} / 2</span>
          <span id="mg-found" style="font-weight:900">0 / ${diffs.length}</span>
          <span id="mg-timer" style="font-weight:900;font-size:19px;color:var(--gold)">0.0秒</span>
        </div>
        <div id="mg-msg" style="text-align:center;font-weight:900;margin-bottom:6px">違いを ${diffs.length} か所探せ!</div>
        <svg id="mg-a" viewBox="0 0 360 240" style="width:100%;border-radius:14px;display:block;margin-bottom:8px">${this.sceneSVG(a)}<g class="mg-marks"></g></svg>
        <svg id="mg-b" viewBox="0 0 360 240" style="width:100%;border-radius:14px;display:block">${this.sceneSVG(b)}<g class="mg-marks"></g></svg>`);
      const t0 = performance.now();
      let penalty = 0, done = false;
      const timerEl = $('#mg-timer');
      const iv = setInterval(() => {
        if(done || !document.body.contains(timerEl)){ clearInterval(iv); return; }
        const el = (performance.now() - t0) / 1000 + penalty;
        timerEl.textContent = el.toFixed(1) + '秒';
        if(el >= LIMIT) finishStage(LIMIT + penalty, false);
      }, 100);
      const mark = (d) => {
        document.querySelectorAll('.mg-marks').forEach(g => {
          g.insertAdjacentHTML('beforeend', `<circle cx="${d.x}" cy="${d.y}" r="${d.r}" fill="rgba(242,179,61,.18)" stroke="#f2b33d" stroke-width="3"/>`);
        });
      };
      const finishStage = (score, cleared) => {
        if(done) return; done = true; clearInterval(iv);
        if(cleared){ SFX.ok(); buzz(30); } else { SFX.buzzr(); diffs.forEach(d => { if(!found.has(d)) mark(d); }); }
        const msg = $('#mg-msg');
        if(msg) msg.textContent = cleared ? `全発見! ${score.toFixed(1)}秒` : '時間切れ…答えは丸の場所!';
        later(() => {
          const nt = total + score;
          if(st < 1) stage(st + 1, nt);
          else { results.push({name: P[idx], total: nt}); idx++; idx < P.length ? intro() : finish(); }
        }, 2000);
      };
      const onTap = (svg) => (ev) => {
        if(done) return;
        const pt = svg.getBoundingClientRect();
        const x = (ev.clientX - pt.left) / pt.width * 360;
        const y = (ev.clientY - pt.top) / pt.height * 240;
        const hit = diffs.find(d => !found.has(d) && Math.hypot(x - d.x, y - d.y) <= d.r + 6);
        if(hit){
          found.add(hit); mark(hit); SFX.ok();
          const fe = $('#mg-found'); if(fe) fe.textContent = `${found.size} / ${diffs.length}`;
          const msg = $('#mg-msg'); if(msg) msg.textContent = `見つけた! (${hit.label})`;
          if(found.size === diffs.length) finishStage(Math.min((performance.now() - t0) / 1000 + penalty, LIMIT + penalty), true);
        } else {
          penalty += 3; SFX.buzzr(); buzz(15);
          const msg = $('#mg-msg'); if(msg) msg.textContent = 'そこは同じ! +3秒';
        }
      };
      const sa = $('#mg-a'), sb = $('#mg-b');
      if(sa) sa.addEventListener('click', onTap(sa));
      if(sb) sb.addEventListener('click', onTap(sb));
    };
    const finish = () => {
      const sorted = results.slice().sort((a, b) => a.total - b.total);
      const worst = sorted[sorted.length - 1];
      const medals = [IC.medal(18,1), IC.medal(18,2), IC.medal(18,3), IC.beer(18)];
      frame(this.name, `<div class="rank-list" id="rk"></div>
        <button class="big-btn" onclick="SFX.tap();openGame('machigai')">もう一回</button>
        <button class="big-btn ghost" onclick="SFX.tap();goHome()">メニューへ</button>`);
      sorted.slice().reverse().forEach((r, i) => {
        later(() => {
          SFX.tick();
          const rank = sorted.indexOf(r);
          $('#rk').insertAdjacentHTML('afterbegin',
            `<div class="row ${r.name===worst.name?'loser':''}"><span><span class="medal">${medals[Math.min(rank,3)]}</span>${avatarOf(r.name)} ${esc(r.name)}</span><span>${r.total.toFixed(1)} 秒</span></div>`);
        }, 350 * i);
      });
      later(() => announceResult({title:'間違い探し決着', body:`一番のんびり見比べたのは ${esc(worst.name)}!\\n(${worst.total.toFixed(1)} 秒)`, losers:[worst.name], stamp:'違', color:'#5a8ff2', sub:'店内の小物、よく見ると面白い。'}), 350 * sorted.length + 600);
    };
    intro();
  }
};

/* ---- 22. お好み焼き名人 ---- */
GAMES.okonomiyaki = {
  name:'お好み焼き名人', desc:'焼き加減の真ん中でひっくり返せ。中心に近いほど高得点', icon:IC.okonomiyaki(26), time:'約3分', np:'2〜4人', heat:2,
  pancakeSVG(doneness, flipped, done, score){
    const col = doneness < 35 ? '#f2e3c2' : doneness < 55 ? '#eec27a' : doneness < 78 ? '#d99a4a' : doneness < 92 ? '#a86a2e' : '#4a3220';
    const edge = doneness < 55 ? '#e3cf9e' : doneness < 78 ? '#c07f36' : '#7a4a20';
    let s = `<g class="oko-body" style="transform-origin:180px 150px">`;
    s += `<ellipse cx="180" cy="158" rx="104" ry="30" fill="rgba(0,0,0,.35)"/>`;
    s += `<ellipse cx="180" cy="148" rx="102" ry="34" fill="${edge}"/>`;
    s += `<ellipse cx="180" cy="142" rx="102" ry="34" fill="${col}"/>`;
    s += `<g fill="#c9853f" opacity=".55"><circle cx="130" cy="136" r="5"/><circle cx="205" cy="152" r="6"/><circle cx="168" cy="128" r="4"/><circle cx="232" cy="138" r="4.4"/><circle cx="118" cy="150" r="3.6"/></g>`;
    if(doneness >= 92) s += `<g fill="#2a1c10" opacity=".7"><circle cx="150" cy="140" r="9"/><circle cx="205" cy="146" r="7"/><circle cx="178" cy="132" r="6"/></g>`;
    if(done){
      s += `<ellipse cx="180" cy="142" rx="96" ry="31" fill="#6b3a22" opacity=".88"/>`;
      s += `<path d="M96 138l18 8 18-8 18 8 18-8 18 8 18-8 18 8 18-8" fill="none" stroke="#f7f1e3" stroke-width="4" stroke-linecap="round"/>`;
      s += `<path d="M104 152l16 6 16-6 16 6 16-6 16 6 16-6 16 6" fill="none" stroke="#f7f1e3" stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
      s += `<g fill="#4a7a3a"><circle cx="140" cy="134" r="2.2"/><circle cx="196" cy="156" r="2.2"/><circle cx="222" cy="136" r="2"/><circle cx="162" cy="152" r="2"/><circle cx="118" cy="146" r="2"/></g>`;
      s += `<g fill="#e8c9a0" opacity=".9"><path d="M150 126q6-4 12 0q-6 3-12 0z"/><path d="M200 130q6-4 12 0q-6 3-12 0z"/><path d="M172 160q6-4 12 0q-6 3-12 0z"/></g>`;
    }
    s += `</g>`;
    return s;
  },
  start(){
    const P = players();
    const CAKES = 3;
    const SPEEDS = [4500, 3800, 3200];
    const ZONES = [20, 15, 11];
    const CENTER = 62;
    let idx = 0; const results = [];
    const intro = () => {
      frame(this.name, `
        <div class="rules">
          <div class="rl"><span class="ri">${IC.okonomiyaki(16)}</span><span>焼き加減ゲージが<b>金色ゾーンの真ん中</b>に来たらタップしてひっくり返せ!</span></div>
          <div class="rl"><span class="ri">${IC.flame(16)}</span><span>両面焼いて1枚完成。真ん中に近いほど高得点、端まで行くと<b>焦げて0点</b>。</span></div>
          <div class="rl"><span class="ri">${IC.burst(16)}</span><span>90点以上を連続すると<b>コンボ+20点</b>。1人3枚の合計勝負。</span></div>
        </div>
        ${turnBadge(P[idx], 'さんの番')}
        <button class="big-btn" id="oko-go">鉄板にのせる</button>`);
      $('#oko-go').onclick = () => { SFX.tap(); cake(0, 0, 0); };
    };
    const cake = (n, total, combo) => {
      let side = 0, cakeScore = 0;
      const zoneW = ZONES[n], speed = SPEEDS[n];
      const render = (msg) => {
        frame(this.name, `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <span style="font-weight:900">${n + 1}枚目 / ${CAKES}枚</span>
            <span style="font-weight:900">${side === 0 ? '表面' : '裏面'}</span>
            <span style="font-weight:900;color:var(--gold)">${total + cakeScore}点</span>
          </div>
          <div id="oko-msg" style="text-align:center;font-weight:900;margin-bottom:6px">${msg}</div>
          <svg viewBox="0 0 360 240" style="width:100%;border-radius:16px;display:block;background:linear-gradient(180deg,#241a33,#171126)">
            <rect x="16" y="96" width="328" height="118" rx="16" fill="#33303e"/>
            <rect x="16" y="96" width="328" height="118" rx="16" fill="none" stroke="#55506b" stroke-width="2"/>
            <g id="oko-pan">${this.pancakeSVG(0, false, false, 0)}</g>
          </svg>
          <div style="position:relative;height:26px;border-radius:999px;background:linear-gradient(90deg,#f2e3c2,#eec27a 45%,#d99a4a 62%,#a86a2e 82%,#4a3220);margin:14px 0 6px">
            <div style="position:absolute;left:${CENTER - zoneW / 2}%;width:${zoneW}%;top:-4px;height:34px;border:3px solid #f2b33d;border-radius:10px;background:rgba(242,179,61,.22)"></div>
            <div id="oko-needle" style="position:absolute;left:0%;top:-6px;width:5px;height:38px;background:#fff;border-radius:3px;box-shadow:0 0 6px rgba(0,0,0,.6)"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--dim)"><span>生</span><span>ちょうどよい</span><span>焦げる</span></div>
          <button class="big-btn" id="oko-flip" style="margin-top:12px">ひっくり返す!</button>`);
      };
      render(side === 0 ? '焼けてきたら真ん中で返せ!' : '裏面も真ん中で決めろ!');
      let t0 = performance.now(), done = false;
      const needle = () => $('#oko-needle');
      const iv = setInterval(() => {
        if(done || !needle()){ clearInterval(iv); return; }
        const pos = Math.min((performance.now() - t0) / speed * 100, 100);
        needle().style.left = `calc(${pos}% - 2px)`;
        const pan = $('#oko-pan');
        if(pan) pan.innerHTML = this.pancakeSVG(pos, side === 1, false, 0);
        if(pos >= 100) flip(true);
      }, 50);
      const flip = (burnt) => {
        if(done) return; done = true; clearInterval(iv);
        const pos = burnt ? 100 : Math.min((performance.now() - t0) / speed * 100, 100);
        let sc = burnt ? 0 : Math.max(0, Math.round(100 - Math.abs(pos - CENTER) * 3));
        let bonus = 0;
        if(sc >= 90){ combo++; if(combo >= 2) bonus = 20; } else combo = 0;
        cakeScore += sc + bonus;
        if(burnt){ SFX.buzzr(); buzz(30); } else if(sc >= 90){ SFX.ok(); buzz(30); } else { SFX.tap(); }
        const pan = $('#oko-pan');
        if(pan) pan.innerHTML = this.pancakeSVG(pos, side === 1, side === 1, sc);
        const msg = $('#oko-msg');
        if(msg) msg.textContent = burnt ? '焦げた…0点' : sc >= 95 ? `完璧! ${sc}点${bonus ? ' +コンボ20点' : ''}` : sc >= 90 ? `いい焼き加減! ${sc}点${bonus ? ' +コンボ20点' : ''}` : pos < CENTER ? `早い! ${sc}点` : `焼きすぎ! ${sc}点`;
        const btn = $('#oko-flip');
        if(btn) btn.disabled = true;
        later(() => {
          if(side === 0){ side = 1; cakeSide(); }
          else {
            const nt = total + cakeScore;
            if(n < CAKES - 1) cake(n + 1, nt, combo);
            else { results.push({name: P[idx], total: nt}); idx++; idx < P.length ? intro() : finish(); }
          }
        }, 1500);
      };
      const cakeSide = () => {
        render('裏面も真ん中で決めろ!');
        t0 = performance.now(); done = false;
        const iv2 = setInterval(() => {
          if(done || !needle()){ clearInterval(iv2); return; }
          const pos = Math.min((performance.now() - t0) / speed * 100, 100);
          needle().style.left = `calc(${pos}% - 2px)`;
          const pan = $('#oko-pan');
          if(pan) pan.innerHTML = this.pancakeSVG(pos, true, false, 0);
          if(pos >= 100) flip(true);
        }, 50);
        const b2 = $('#oko-flip');
        if(b2) b2.onclick = () => flip(false);
      };
      const b = $('#oko-flip');
      if(b) b.onclick = () => flip(false);
    };
    const finish = () => {
      const sorted = results.slice().sort((a, b) => b.total - a.total);
      const worst = sorted[sorted.length - 1];
      const best = sorted[0];
      const medals = [IC.medal(18,1), IC.medal(18,2), IC.medal(18,3), IC.beer(18)];
      frame(this.name, `<div class="rank-list" id="rk"></div>
        <button class="big-btn" onclick="SFX.tap();openGame('okonomiyaki')">もう一回</button>
        <button class="big-btn ghost" onclick="SFX.tap();goHome()">メニューへ</button>`);
      sorted.slice().reverse().forEach((r, i) => {
        later(() => {
          SFX.tick();
          const rank = sorted.indexOf(r);
          $('#rk').insertAdjacentHTML('afterbegin',
            `<div class="row ${r.name===worst.name?'loser':''}"><span><span class="medal">${medals[Math.min(rank,3)]}</span>${avatarOf(r.name)} ${esc(r.name)}</span><span>${r.total} 点</span></div>`);
        }, 350 * i);
      });
      later(() => announceResult({title:'お好み焼き名人決定', body:`名人 ${esc(best.name)} (${best.total}点)\n一番焦がしたのは ${esc(worst.name)} (${worst.total}点)`, losers:[worst.name], stamp:'焼', color:'#d99a4a', celebrate:true, sub:'鉄板の前では集中が命。'}), 350 * sorted.length + 600);
    };
    intro();
  }
};

/* ---- 23. 飲み物ダーツ ---- */
GAMES.darts = {
  name:'飲み物ダーツ', desc:'的は毎回ランダム生成。当たった区画の飲み物と杯数が決まる', icon:IC.darts(26), time:'約2分', np:'2〜4人', heat:2,
  DEFAULT_DRINKS: ['ビール','ハイボール','レモンサワー','日本酒','焼酎水割り','ワイン','ウーロン茶','ジンジャーエール','コーラ','オレンジジュース','炭酸水','ノンアルビール'],
  AMOUNTS: ['一口','半分','1杯','1杯','2杯'],
  loadDrinks(){
    try{
      const v = JSON.parse(localStorage.getItem('nomikai-darts-drinks') || 'null');
      if(Array.isArray(v) && v.length >= 4) return v;
    }catch(e){}
    return this.DEFAULT_DRINKS.slice();
  },
  saveDrinks(list){
    try{ localStorage.setItem('nomikai-darts-drinks', JSON.stringify(list)); }catch(e){}
  },
  boardSVG(assign){
    const cx = 180, cy = 170, R = 132;
    const cols = ['#2e2848','#f7f1e3'];
    let s = `<circle cx="${cx}" cy="${cy}" r="${R + 16}" fill="#241a33"/><circle cx="${cx}" cy="${cy}" r="${R + 16}" fill="none" stroke="#55506b" stroke-width="2"/>`;
    for(let i = 0; i < 8; i++){
      const a0 = (i * 45 - 90) * Math.PI / 180, a1 = ((i + 1) * 45 - 90) * Math.PI / 180;
      const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0);
      const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
      s += `<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${cols[i % 2]}"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${R * 0.62}" fill="none" stroke="#f2b33d" stroke-width="10" opacity=".55"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="24" fill="#e8503a"/><circle cx="${cx}" cy="${cy}" r="11" fill="#f2b33d"/>`;
    assign.forEach((a, i) => {
      const mid = ((i + 0.5) * 45 - 90) * Math.PI / 180;
      const lx = cx + R * 0.8 * Math.cos(mid), ly = cy + R * 0.8 * Math.sin(mid);
      const dark = i % 2 === 1;
      s += `<text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${dark ? '#2a2233' : '#f7f1e3'}" font-family="sans-serif">${esc(a.drink)}</text>`;
      s += `<text x="${lx.toFixed(1)}" y="${(ly + 13).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="bold" fill="#e8503a" font-family="sans-serif">${esc(a.amount)}</text>`;
    });
    s += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2a2233" font-family="sans-serif">好きなもの</text>`;
    return s;
  },
  start(){
    const P = players();
    let drinks = this.loadDrinks();
    let idx = 0; const results = [];
    const intro = () => {
      frame(this.name, `
        <div class="rules">
          <div class="rl"><span class="ri">${IC.darts(16)}</span><span>的の飲み物と杯数は<b>投げる前にランダム生成</b>。狙いが動くので、いい場所でタップ!</span></div>
          <div class="rl"><span class="ri">${IC.target(16)}</span><span>真ん中は<b>好きなもの1杯</b>。杯数は一口〜2杯の軽い範囲です。</span></div>
        </div>
        <div style="font-weight:900;margin-bottom:6px">飲み物の候補（タップで削除）</div>
        <div id="darts-chips" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"></div>
        <div style="display:flex;gap:8px;margin-bottom:16px">
          <input id="darts-new" class="name-input" placeholder="飲み物を追加" maxlength="12">
          <button class="back" id="darts-add">追加</button>
        </div>
        ${turnBadge(P[idx], 'さんの番')}
        <button class="big-btn" id="darts-go">的を作る</button>`);
      const chips = () => {
        const el = $('#darts-chips');
        if(!el) return;
        el.innerHTML = drinks.map((d, i) => `<button class="tag" style="font-size:12px;padding:7px 10px" data-i="${i}">${esc(d)} ×</button>`).join('');
        el.querySelectorAll('button').forEach(b => b.onclick = () => {
          if(drinks.length <= 4){ SFX.buzzr(); return; }
          drinks.splice(Number(b.dataset.i), 1); this.saveDrinks(drinks); SFX.tap(); chips();
        });
      };
      chips();
      const addBtn = $('#darts-add');
      if(addBtn) addBtn.onclick = () => {
        const inp = $('#darts-new');
        const v = inp ? inp.value.trim() : '';
        if(!v) return;
        if(!drinks.includes(v)) drinks.push(v);
        this.saveDrinks(drinks); SFX.ok(); chips();
        if(inp) inp.value = '';
      };
      $('#darts-go').onclick = () => { SFX.tap(); throwDart(); };
    };
    const throwDart = () => {
      const pool = drinks.slice();
      for(let i = pool.length - 1; i > 0; i--){ const j = rand(i + 1); const t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
      const assign = Array.from({length: 8}, (_, i) => ({drink: pool[i % pool.length], amount: pick(this.AMOUNTS)}));
      frame(this.name, `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <span style="font-weight:900">${esc(P[idx])} さんのダーツ</span>
          <span style="font-weight:900;color:var(--gold)">${idx + 1} / ${P.length}人</span>
        </div>
        <div id="darts-msg" style="text-align:center;font-weight:900;margin-bottom:6px">狙いが合ったらタップ!</div>
        <svg id="darts-board" viewBox="0 0 360 340" style="width:100%;border-radius:16px;display:block;background:linear-gradient(180deg,#241a33,#171126)">
          ${this.boardSVG(assign)}
          <g id="darts-aim"><circle cx="180" cy="170" r="13" fill="none" stroke="#4ecb71" stroke-width="2.5"/><circle cx="180" cy="170" r="2.4" fill="#4ecb71"/><path d="M180 150v10M180 180v10M160 170h10M190 170h10" stroke="#4ecb71" stroke-width="2.5"/></g>
          <g id="darts-stuck"></g>
        </svg>
        <button class="big-btn" id="darts-throw" style="margin-top:12px">投げる!</button>`);
      const cx = 180, cy = 170, R = 132;
      const t0 = performance.now();
      let done = false, ax = cx, ay = cy;
      const iv = setInterval(() => {
        if(done || !$('#darts-aim')){ clearInterval(iv); return; }
        const t = (performance.now() - t0) / 1000;
        ax = cx + Math.sin(t * 2.1) * R * 0.82;
        ay = cy + Math.sin(t * 3.3 + 1.2) * R * 0.82;
        const aim = $('#darts-aim');
        if(aim) aim.setAttribute('transform', `translate(${(ax - cx).toFixed(1)},${(ay - cy).toFixed(1)})`);
      }, 40);
      const resolve = () => {
        if(done) return; done = true; clearInterval(iv);
        const dx = ax - cx, dy = ay - cy;
        const dist = Math.hypot(dx, dy);
        let res;
        if(dist <= 24) res = {drink: '好きなもの', amount: '1杯', bull: true};
        else if(dist > R) res = {drink: '的の外…ウーロン茶', amount: '一口', miss: true};
        else {
          let ang = Math.atan2(dy, dx) * 180 / Math.PI + 90;
          if(ang < 0) ang += 360;
          const seg = Math.floor(ang / 45) % 8;
          res = assign[seg];
          if(dist <= R * 0.62 + 5 && dist >= R * 0.62 - 5 && res.amount === '2杯') res = {drink: res.drink, amount: '1杯'};
        }
        SFX.ok(); buzz(30);
        const stuck = $('#darts-stuck');
        if(stuck) stuck.innerHTML = `<g transform="translate(${ax.toFixed(1)},${ay.toFixed(1)}) rotate(-24)"><path d="M0 0 L16 -16" stroke="#f7f1e3" stroke-width="2.6" stroke-linecap="round"/><path d="M16 -16 l7 -3 -3 7z" fill="#e8503a"/><path d="M13 -19 l7 -3 -3 7z" fill="#f2b33d"/></g><circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="4" fill="#e8503a"/>`;
        const aim = $('#darts-aim');
        if(aim) aim.style.display = 'none';
        const msg = $('#darts-msg');
        if(msg) msg.textContent = res.bull ? 'ど真ん中! 好きなもの1杯' : `${res.drink} ${res.amount}!`;
        results.push({name: P[idx], drink: res.drink, amount: res.amount});
        const btn = $('#darts-throw');
        if(btn){ btn.textContent = idx < P.length - 1 ? '次の人へ' : '結果発表'; btn.onclick = () => { SFX.tap(); idx++; idx < P.length ? intro() : finish(); }; }
      };
      const btn = $('#darts-throw');
      if(btn) btn.onclick = resolve;
      const board = $('#darts-board');
      if(board) board.addEventListener('click', resolve);
    };
    const finish = () => {
      const lines = results.map(r => `${esc(r.name)}:${esc(r.drink)} ${esc(r.amount)}`).join('\n');
      frame(this.name, `<div class="rank-list">${results.map(r => `<div class="row"><span>${avatarOf(r.name)} ${esc(r.name)}</span><span>${esc(r.drink)} ${esc(r.amount)}</span></div>`).join('')}</div>
        <button class="big-btn" onclick="SFX.tap();openGame('darts')">もう一回</button>
        <button class="big-btn ghost" onclick="SFX.tap();goHome()">メニューへ</button>`);
      later(() => announceResult({title:'今夜の一杯', body: lines, stamp:'的', color:'#e8503a', celebrate:true, sub:'無理せず、自分のペースで乾杯!'}), 700);
    };
    intro();
  }
};

/* ---- 24. おつまみパニック ---- */
GAMES.panic = {
  name:'おつまみパニック', desc:'飛び出すおつまみを叩け。唐辛子を叩くと減点', icon:IC.panic(26), time:'約2分', np:'2〜4人', heat:3,
  itemSVG(kind){
    if(kind === 'edamame') return `<g><path d="M-16 6c6-12 20-16 32-10-2 10-12 17-24 16-5 0-8-2-8-6z" fill="#4ecb71"/><g fill="#2e7d46"><circle cx="-6" cy="2" r="3.4"/><circle cx="3" cy="0" r="3.4"/><circle cx="11" cy="2" r="3.2"/></g></g>`;
    if(kind === 'karaage') return `<g><path d="M-14 8c-4-8 2-16 10-17 6-4 16 0 17 8 3 7-3 14-11 14-7 2-14 0-16-5z" fill="#c97e35"/><g fill="#8a4f1e"><circle cx="-5" cy="-2" r="2.4"/><circle cx="5" cy="2" r="2.8"/><circle cx="1" cy="-7" r="2"/></g><path d="M-10-8c3-3 8-4 12-2" stroke="#e8b06a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
    if(kind === 'sashimi') return `<g><g transform="rotate(-14)"><rect x="-15" y="-6" width="30" height="11" rx="5" fill="#f28ba8"/><path d="M-10-6v11M-2-6v11M6-6v11" stroke="#f7f1e3" stroke-width="2"/></g><g transform="rotate(10) translate(2,7)"><rect x="-15" y="-6" width="30" height="11" rx="5" fill="#e8503a"/><path d="M-10-6v11M-2-6v11M6-6v11" stroke="#f7f1e3" stroke-width="2"/></g></g>`;
    return `<g><path d="M-4-12c-2 12 4 20 14 22 3 0 5-1 5-3 0-1.4-1-2-2.6-2.4C4 2.4 1-3 1-9z" fill="#e8503a"/><path d="M-1-11c0-3.4 2.4-5.6 5.4-6" fill="none" stroke="#4ecb71" stroke-width="2.6" stroke-linecap="round"/></g>`;
  },
  start(){
    const P = players();
    const SECONDS = 30;
    let idx = 0; const results = [];
    const intro = () => {
      frame(this.name, `
        <div class="rules">
          <div class="rl"><span class="ri">${IC.panic(16)}</span><span>皿から飛び出す<b>おつまみをタップ</b>して叩け! ${SECONDS}秒で何点取れるか勝負。</span></div>
          <div class="rl"><span class="ri">${IC.burst(16)}</span><span>枝豆10点・唐揚げ20点・刺身30点。連続ヒットで<b>コンボ加算</b>。</span></div>
          <div class="rl"><span class="ri">${IC.chili(16)}</span><span><b>唐辛子は-20点</b>でコンボ消滅。時間が進むほど速くなる!</span></div>
        </div>
        ${turnBadge(P[idx], 'さんの番')}
        <button class="big-btn" id="panic-go">スタート</button>`);
      $('#panic-go').onclick = () => { SFX.tap(); play(); };
    };
    const play = () => {
      const holes = Array.from({length: 9}, (_, i) => {
        const x = 62 + (i % 3) * 118, y = 78 + Math.floor(i / 3) * 104;
        return `<g class="panic-hole" data-i="${i}" style="cursor:pointer"><ellipse cx="${x}" cy="${y + 26}" rx="46" ry="14" fill="#171126"/><ellipse cx="${x}" cy="${y + 22}" rx="46" ry="14" fill="#33303e"/><g class="panic-item" transform="translate(${x},${y + 26}) scale(0)"></g><ellipse cx="${x}" cy="${y + 26}" rx="46" ry="12" fill="none" stroke="#55506b" stroke-width="2"/></g>`;
      }).join('');
      frame(this.name, `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <span style="font-weight:900">${esc(P[idx])} さんの番</span>
          <span id="panic-combo" style="font-weight:900;color:var(--gold)"></span>
          <span id="panic-score" style="font-weight:900;font-size:20px;color:var(--gold)">0点</span>
          <span id="panic-time" style="font-weight:900;font-size:20px">${SECONDS}秒</span>
        </div>
        <div id="panic-msg" style="text-align:center;font-weight:900;margin-bottom:6px">おつまみを叩け!</div>
        <svg id="panic-board" viewBox="0 0 360 360" style="width:100%;border-radius:16px;display:block;background:linear-gradient(180deg,#3a2440,#241a33)">${holes}</svg>`);
      let score = 0, combo = 0, done = false;
      const t0 = performance.now();
      const state = Array.from({length: 9}, () => null);
      const scoreEl = () => $('#panic-score');
      const setScore = () => { const e = scoreEl(); if(e) e.textContent = score + '点'; const c = $('#panic-combo'); if(c) c.textContent = combo >= 2 ? combo + 'コンボ' : ''; };
      const spawn = () => {
        if(done) return;
        const free = state.map((s, i) => s ? -1 : i).filter(i => i >= 0);
        if(free.length){
          const i = pick(free);
          const r = Math.random();
          const kind = r < .52 ? 'edamame' : r < .76 ? 'karaage' : r < .86 ? 'sashimi' : 'chili';
          const elapsed = (performance.now() - t0) / 1000;
          const life = Math.max(520, 1050 - elapsed * 16) * (kind === 'sashimi' ? 0.75 : 1);
          state[i] = {kind};
          const g = document.querySelector(`.panic-hole[data-i="${i}"] .panic-item`);
          if(g){
            const x = 62 + (i % 3) * 118, y = 78 + Math.floor(i / 3) * 104;
            g.innerHTML = this.itemSVG(kind);
            g.setAttribute('transform', `translate(${x},${y + 8}) scale(1)`);
            g.style.transition = 'transform .12s';
          }
          later(() => {
            if(state[i] && state[i].kind === kind){
              state[i] = null;
              const g2 = document.querySelector(`.panic-hole[data-i="${i}"] .panic-item`);
              if(g2){ const x = 62 + (i % 3) * 118, y = 78 + Math.floor(i / 3) * 104; g2.setAttribute('transform', `translate(${x},${y + 26}) scale(0)`); }
            }
          }, life);
        }
        const elapsed = (performance.now() - t0) / 1000;
        later(spawn, Math.max(300, 720 - elapsed * 12));
      };
      document.querySelectorAll('.panic-hole').forEach(h => {
        h.addEventListener('click', () => {
          if(done) return;
          const i = Number(h.dataset.i);
          const cur = state[i];
          if(!cur) return;
          state[i] = null;
          const g = h.querySelector('.panic-item');
          const x = 62 + (i % 3) * 118, y = 78 + Math.floor(i / 3) * 104;
          if(g) g.setAttribute('transform', `translate(${x},${y + 26}) scale(0)`);
          const msg = $('#panic-msg');
          if(cur.kind === 'chili'){
            score -= 20; combo = 0; SFX.buzzr(); buzz(30); flash('rgba(232,80,58,.45)');
            if(msg) msg.textContent = '唐辛子! -20点';
          } else {
            const base = cur.kind === 'edamame' ? 10 : cur.kind === 'karaage' ? 20 : 30;
            combo++;
            const bonus = combo >= 3 ? (combo - 2) * 5 : 0;
            score += base + bonus; SFX.ok(); buzz(12);
            if(msg) msg.textContent = `+${base + bonus}点${bonus ? ' (コンボ+' + bonus + ')' : ''}`;
          }
          setScore();
        });
      });
      const iv = setInterval(() => {
        const remain = SECONDS - (performance.now() - t0) / 1000;
        const te = $('#panic-time');
        if(!te){ clearInterval(iv); return; }
        te.textContent = Math.max(0, Math.ceil(remain)) + '秒';
        if(remain <= 0){
          done = true; clearInterval(iv);
          SFX.go();
          results.push({name: P[idx], total: score});
          const msg = $('#panic-msg');
          if(msg) msg.textContent = `終了! ${score}点`;
          later(() => { idx++; idx < P.length ? intro() : finish(); }, 1600);
        }
      }, 100);
      spawn();
    };
    const finish = () => {
      const sorted = results.slice().sort((a, b) => b.total - a.total);
      const worst = sorted[sorted.length - 1];
      const best = sorted[0];
      const medals = [IC.medal(18,1), IC.medal(18,2), IC.medal(18,3), IC.beer(18)];
      frame(this.name, `<div class="rank-list" id="rk"></div>
        <button class="big-btn" onclick="SFX.tap();openGame('panic')">もう一回</button>
        <button class="big-btn ghost" onclick="SFX.tap();goHome()">メニューへ</button>`);
      sorted.slice().reverse().forEach((r, i) => {
        later(() => {
          SFX.tick();
          const rank = sorted.indexOf(r);
          $('#rk').insertAdjacentHTML('afterbegin',
            `<div class="row ${r.name===worst.name?'loser':''}"><span><span class="medal">${medals[Math.min(rank,3)]}</span>${avatarOf(r.name)} ${esc(r.name)}</span><span>${r.total} 点</span></div>`);
        }, 350 * i);
      });
      later(() => announceResult({title:'おつまみパニック決着', body:`一番の食いしん坊は ${esc(best.name)} (${best.total}点)\n一番のんびりは ${esc(worst.name)} (${worst.total}点)`, losers:[worst.name], stamp:'叩', color:'#4ecb71', celebrate:true, sub:'唐辛子だけは避けて通れ。'}), 350 * sorted.length + 600);
    };
    intro();
  }
};

/* ---- 25. ここどこ？市町村 ---- */
/*__DOKODOKO_DATA__*/
GAMES.dokodoko = {
  name:'ここどこ？市町村', desc:'市町村の名前から場所を指せ。正解に近い方が勝ち', icon:IC.pin(26), time:'約4分', np:'2〜4人', heat:2,
  MAIN: {lng0: 128.9, lng1: 146.3, lat0: 30.6, lat1: 46.0, x: 6, y: 6, w: 348, h: 392},
  OKI: {lng0: 122.7, lng1: 131.7, lat0: 24.0, lat1: 27.4, x: 240, y: 292, w: 112, h: 104},
  proj(lat, lng, b){
    return [b.x + (lng - b.lng0) / (b.lng1 - b.lng0) * b.w, b.y + (b.lat1 - lat) / (b.lat1 - b.lat0) * b.h];
  },
  unproj(x, y, b){
    return [b.lat1 - (y - b.y) / b.h * (b.lat1 - b.lat0), b.lng0 + (x - b.x) / b.w * (b.lng1 - b.lng0)];
  },
  inOki(lat, lng){ return lat < 28.5 && lng < 132.5; },
  xy(lat, lng){
    if(this._view){
      const v = this._view;
      return [v.ox + (lng - v.lng0) * v.kx, v.oy + (v.lat1 - lat) * v.ky];
    }
    return this.inOki(lat, lng) ? this.proj(lat, lng, this.OKI) : this.proj(lat, lng, this.MAIN);
  },
  unprojView(x, y){
    const v = this._view;
    return [v.lat1 - (y - v.oy) / v.ky, v.lng0 + (x - v.ox) / v.kx];
  },
  makeView(pref){
    const pts = DOKODOKO_DATA.filter(d => d[1] === pref);
    let la0 = 90, la1 = -90, lo0 = 999, lo1 = -999;
    pts.forEach(d => { la0 = Math.min(la0, d[3]); la1 = Math.max(la1, d[3]); lo0 = Math.min(lo0, d[4]); lo1 = Math.max(lo1, d[4]); });
    const padLa = Math.max(0.25, (la1 - la0) * 0.18), padLo = Math.max(0.25, (lo1 - lo0) * 0.18);
    la0 -= padLa; la1 += padLa; lo0 -= padLo; lo1 += padLo;
    const mid = (la0 + la1) / 2 * Math.PI / 180;
    const wDeg = (lo1 - lo0) * Math.cos(mid), hDeg = la1 - la0;
    const k = Math.min(348 / wDeg, 392 / hDeg);
    const kx = k * Math.cos(mid), ky = k;
    const ox = 6 + (348 - (lo1 - lo0) * kx) / 2, oy = 6 + (392 - (la1 - la0) * ky) / 2;
    return {lat0: la0, lat1: la1, lng0: lo0, lng1: lo1, kx, ky, ox, oy};
  },
  distKm(a, b){
    const R = 6371, dLa = (b[0] - a[0]) * Math.PI / 180, dLo = (b[1] - a[1]) * Math.PI / 180;
    const s = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * Math.PI / 180) * Math.cos(b[0] * Math.PI / 180) * Math.sin(dLo / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(s));
  },
  mapSVG(pins, answer){
    let dots = '';
    const dotSrc = this._view ? DOKODOKO_DATA.filter(d => d[1] === this._pref).map(d => [d[3], d[4]]) : DOKODOKO_DOTS;
    for(const d of dotSrc){
      const [x, y] = this.xy(d[0], d[1]);
      dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${this._view ? 2.2 : 1.25}" fill="#8a94b8" opacity=".75"/>`;
    }
    let s = `<rect x="0" y="0" width="360" height="404" fill="#1d2a44"/>${dots}`;
    if(!this._view) s += `<rect x="${this.OKI.x}" y="${this.OKI.y}" width="${this.OKI.w}" height="${this.OKI.h}" fill="rgba(20,28,48,.55)" stroke="#5a6b94" stroke-width="1.4"/><text x="${this.OKI.x + 4}" y="${this.OKI.y + 13}" font-size="9.5" fill="#c9d4f2" font-family="sans-serif">沖縄</text>`;
    const pinCols = ['#f2b33d', '#4ecb71', '#f27ba9', '#5a8ff2'];
    (pins || []).forEach((p, i) => {
      const [x, y] = this.xy(p.lat, p.lng);
      s += `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${pinCols[i % 4]}" stroke="#fff" stroke-width="2"/><text x="${x.toFixed(1)}" y="${(y + 3.5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="bold" fill="#2a2233" font-family="sans-serif">${i + 1}</text></g>`;
    });
    if(answer){
      const [x, y] = this.xy(answer[3], answer[4]);
      s += `<g><path d="M${x} ${y - 16} l3.6 7.4 8.1 1.1 -5.9 5.7 1.4 8 -7.2-3.9 -7.2 3.9 1.4-8 -5.9-5.7 8.1-1.1z" fill="#e8503a" stroke="#fff" stroke-width="1.6"/></g>`;
    }
    return s;
  },
  phraseOf(q){
    if(q[6]) return q[6];
    const parent = q[0].split(' ')[0];
    const p = DOKODOKO_DATA.find(d => d[0] === parent && d[6]);
    return p ? p[6] : '';
  },
  groupOf(q){ return q[0].split(' ')[0]; },
  start(){
    const P = players();
    let QNUM = 5;
    let diff = 'shi';
    let mode = 'national';
    let pref = null;
    const PREFS = [...new Set(DOKODOKO_DATA.map(d => d[1]))];
    const pools = {
      shi: DOKODOKO_DATA.filter(d => d[5] === 'shi'),
      machimura: DOKODOKO_DATA.filter(d => d[5] === 'machi' || d[5] === 'mura'),
      all: DOKODOKO_DATA
    };
    const intro = () => {
      frame(this.name, `
        <div class="rules">
          <div class="rl"><span class="ri">${IC.pin(16)}</span><span>市町村の名前が出たら、地図をタップして<b>場所を指せ</b>。正解に近い方が勝ち。</span></div>
          <div class="rl"><span class="ri">${IC.users(16)}</span><span>全員が順番にピンを置く（他の人のピンは隠れる）。${QNUM}問の合計距離が一番遠い人が負け。</span></div>
          <div class="rl"><span class="ri">${IC.eye(16)}</span><span>結果発表で正解の都道府県・読み・キャッチフレーズも出る。</span></div>
        </div>
        <div style="font-weight:900;margin-bottom:6px">モード</div>
        <div style="display:flex;gap:8px;margin-bottom:12px">
          <button class="count-btn ${mode==='national'?'on':''}" data-m="national">全国</button>
          <button class="count-btn ${mode==='pref'?'on':''}" data-m="pref">県内</button>
        </div>
        ${mode === 'pref' ? `<div style="font-weight:900;margin-bottom:6px">都道府県を選んで</div>
        <div style="max-height:180px;overflow-y:auto;display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;padding:2px">
          <button class="count-btn ${pref===null?'on':''}" data-p="" style="flex:0 0 auto">ランダム</button>
          ${PREFS.map(p => `<button class="count-btn ${pref===p?'on':''}" data-p="${esc(p)}" style="flex:0 0 auto">${esc(p)}</button>`).join('')}
        </div>` : ''}
        <div style="font-weight:900;margin-bottom:6px">難易度</div>
        <div style="display:flex;gap:8px;margin-bottom:16px">
          <button class="count-btn ${diff==='shi'?'on':''}" data-d="shi">市のみ</button>
          <button class="count-btn ${diff==='machimura'?'on':''}" data-d="machimura">町と村</button>
          <button class="count-btn ${diff==='all'?'on':''}" data-d="all">全部</button>
        </div>
        <button class="big-btn" id="doko-go">第1問へ</button>
        <div style="font-size:11px;color:var(--dim);margin-top:12px;text-align:center">データ出典: Code for FUKUI localgovjp（CC0）</div>`);
      $$('.count-btn').forEach(b => b.onclick = () => {
        SFX.tap();
        if(b.dataset.d) diff = b.dataset.d;
        if(b.dataset.m) mode = b.dataset.m;
        if(b.dataset.p !== undefined) pref = b.dataset.p || null;
        intro();
      });
      $('#doko-go').onclick = () => {
        SFX.tap();
        if(mode === 'pref'){
          this._pref = pref || PREFS[rand(PREFS.length)];
          this._view = this.makeView(this._pref);
        } else {
          this._pref = null;
          this._view = null;
        }
        const pool = (mode === 'pref' ? pools[diff].filter(d => d[1] === this._pref) : pools[diff]).slice();
        const qs = [];
        const usedGroups = new Set();
        while(qs.length < QNUM && pool.length){
          const j = rand(pool.length);
          const cand = pool.splice(j, 1)[0];
          const g = this.groupOf(cand);
          if(usedGroups.has(g)) continue;
          usedGroups.add(g);
          qs.push(cand);
        }
        QNUM = qs.length;
        question(0, qs, P.map(() => 0));
      };
    };
    const question = (qi, qs, totals) => {
      const q = qs[qi];
      const pins = [];
      const turn = (pi) => {
        frame(this.name, `
          <div class="q-card" style="border-color:var(--gold)">
            <div class="who" style="color:var(--gold)">第${qi + 1}問 / ${QNUM}問${this._pref ? ' — ' + esc(this._pref) : ''}</div>
            <div class="q" style="font-size:30px">「${esc(q[0])}」</div>
            <div class="who">はどこ?</div>
          </div>
          ${turnBadge(P[pi], 'さんの番 — スマホを渡してね')}
          <button class="big-btn" id="doko-turn">地図を開く</button>`);
        $('#doko-turn').onclick = () => { SFX.tap(); place(pi); };
      };
      const place = (pi) => {
        let pin = null;
        const view = {x: 0, y: 0, w: 360, h: 404};
        frame(this.name, `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <span style="font-weight:900">第${qi + 1}問「${esc(q[0])}」</span>
            <span style="font-weight:900;color:var(--gold)">${esc(P[pi])} さん</span>
          </div>
          <div id="doko-msg" style="text-align:center;font-weight:900;margin-bottom:6px">地図をタップしてピンを置いて（ドラッグで移動、＋で拡大）</div>
          <div style="position:relative">
            <svg id="doko-map" viewBox="0 0 360 404" style="width:100%;border-radius:16px;display:block;touch-action:none">${this.mapSVG([], null)}<g id="doko-pin"></g></svg>
            <div style="position:absolute;right:10px;bottom:10px;display:flex;flex-direction:column;gap:6px">
              <button id="doko-zin" style="width:44px;height:44px;border-radius:50%;border:2px solid #fff;background:rgba(20,28,48,.85);color:#fff;font-size:22px;font-weight:900">＋</button>
              <button id="doko-zout" style="width:44px;height:44px;border-radius:50%;border:2px solid #fff;background:rgba(20,28,48,.85);color:#fff;font-size:22px;font-weight:900">−</button>
            </div>
          </div>
          <button class="big-btn" id="doko-fix" style="margin-top:12px" disabled>ここで確定</button>`);
        const svg = $('#doko-map');
        const applyView = () => {
          svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
          drawPin();
        };
        const drawPin = () => {
          const g = $('#doko-pin');
          if(!g) return;
          if(!pin){ g.innerHTML = ''; return; }
          const [px, py] = this.xy(pin.lat, pin.lng);
          const sc = view.w / 360;
          g.innerHTML = `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(10 * sc).toFixed(1)}" fill="#f2b33d" stroke="#fff" stroke-width="${(2.4 * sc).toFixed(1)}"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(3 * sc).toFixed(1)}" fill="#e8503a"/>`;
        };
        const toMap = (ev) => {
          const r = svg.getBoundingClientRect();
          return [view.x + (ev.clientX - r.left) / r.width * view.w, view.y + (ev.clientY - r.top) / r.height * view.h];
        };
        const zoom = (f) => {
          const cx = pin ? this.xy(pin.lat, pin.lng)[0] : view.x + view.w / 2;
          const cy = pin ? this.xy(pin.lat, pin.lng)[1] : view.y + view.h / 2;
          const nw = Math.max(45, Math.min(360, view.w * f));
          const nh = nw * 404 / 360;
          view.x = Math.max(0, Math.min(360 - nw, cx - nw / 2));
          view.y = Math.max(0, Math.min(404 - nh, cy - nh / 2));
          view.w = nw; view.h = nh;
          applyView();
        };
        $('#doko-zin').onclick = () => { SFX.tap(); zoom(0.55); };
        $('#doko-zout').onclick = () => { SFX.tap(); zoom(1.8); };
        let drag = null;
        svg.addEventListener('pointerdown', (ev) => {
          drag = {sx: ev.clientX, sy: ev.clientY, vx: view.x, vy: view.y, moved: false};
          svg.setPointerCapture(ev.pointerId);
        });
        svg.addEventListener('pointermove', (ev) => {
          if(!drag) return;
          const dx = ev.clientX - drag.sx, dy = ev.clientY - drag.sy;
          if(Math.abs(dx) + Math.abs(dy) > 7) drag.moved = true;
          if(drag.moved){
            const r = svg.getBoundingClientRect();
            view.x = Math.max(0, Math.min(360 - view.w, drag.vx - dx / r.width * view.w));
            view.y = Math.max(0, Math.min(404 - view.h, drag.vy - dy / r.height * view.h));
            applyView();
          }
        });
        svg.addEventListener('pointerup', (ev) => {
          if(!drag) return;
          const wasDrag = drag.moved;
          drag = null;
          if(wasDrag) return;
          const [x, y] = toMap(ev);
          let lat, lng;
          if(this._view){ [lat, lng] = this.unprojView(x, y); }
          else {
            const inOkiBox = x >= this.OKI.x && x <= this.OKI.x + this.OKI.w && y >= this.OKI.y && y <= this.OKI.y + this.OKI.h;
            [lat, lng] = inOkiBox ? this.unproj(x, y, this.OKI) : this.unproj(x, y, this.MAIN);
          }
          pin = {lat, lng};
          SFX.tap(); buzz(10);
          drawPin();
          const msg = $('#doko-msg');
          if(msg) msg.textContent = 'ピンは動かせる。＋で拡大して微調整もできる';
          const btn = $('#doko-fix');
          if(btn) btn.disabled = false;
        });
        $('#doko-fix').onclick = () => {
          if(!pin) return;
          SFX.ok();
          pins.push(pin);
          if(pi < P.length - 1) turn(pi + 1);
          else reveal();
        };
      };
      const reveal = () => {
        const ds = pins.map((p, i) => ({i, km: this.distKm([p.lat, p.lng], [q[3], q[4]])}));
        ds.forEach(d => totals[d.i] += d.km);
        const sorted = ds.slice().sort((a, b) => a.km - b.km);
        frame(this.name, `
          <div style="font-weight:900;text-align:center;margin-bottom:6px">正解は ${esc(q[1])}「${esc(q[0])}」（${esc(q[2])}）</div>
          <svg viewBox="0 0 360 404" style="width:100%;border-radius:16px;display:block">${this.mapSVG(pins, q)}</svg>
          <div class="rank-list" style="margin-top:12px">
            ${sorted.map((d, r) => `<div class="row ${r === sorted.length - 1 ? 'loser' : ''}"><span>${r + 1}位 ${avatarOf(P[d.i])} ${esc(P[d.i])}</span><span>${d.km < 10 ? d.km.toFixed(1) : Math.round(d.km)} km</span></div>`).join('')}
          </div>
          <div class="rules" style="margin-bottom:12px"><div class="rl"><span class="ri">${IC.bulb(16)}</span><span>「${esc(this.phraseOf(q))}」</span></div></div>
          <button class="big-btn" id="doko-next">${qi < QNUM - 1 ? '次の問題へ' : '最終結果へ'}</button>`);
        SFX.go(); buzz(30);
        $('#doko-next').onclick = () => {
          SFX.tap();
          if(qi < QNUM - 1) question(qi + 1, qs, totals);
          else finish(totals);
        };
      };
      turn(0);
    };
    const finish = (totals) => {
      const res = P.map((name, i) => ({name, total: totals[i]})).sort((a, b) => a.total - b.total);
      const worst = res[res.length - 1];
      const best = res[0];
      const medals = [IC.medal(18,1), IC.medal(18,2), IC.medal(18,3), IC.beer(18)];
      frame(this.name, `<div class="rank-list" id="rk"></div>
        <button class="big-btn" onclick="SFX.tap();openGame('dokodoko')">もう一回</button>
        <button class="big-btn ghost" onclick="SFX.tap();goHome()">メニューへ</button>`);
      res.slice().reverse().forEach((r, i) => {
        later(() => {
          SFX.tick();
          const rank = res.indexOf(r);
          $('#rk').insertAdjacentHTML('afterbegin',
            `<div class="row ${r.name===worst.name?'loser':''}"><span><span class="medal">${medals[Math.min(rank,3)]}</span>${avatarOf(r.name)} ${esc(r.name)}</span><span>合計 ${Math.round(r.total)} km</span></div>`);
        }, 350 * i);
      });
      later(() => announceResult({title:'ここどこ決着', body:`一番の地理博士は ${esc(best.name)} (合計${Math.round(best.total)}km)\n一番迷子は ${esc(worst.name)} (合計${Math.round(worst.total)}km)`, losers:[worst.name], stamp:'図', color:'#5a8ff2', celebrate:true, sub:'日本の地名、意外と知らない。'}), 350 * res.length + 600);
    };
    intro();
  }
};
