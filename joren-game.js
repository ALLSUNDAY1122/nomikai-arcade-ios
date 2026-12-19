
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
