#!/usr/bin/env python3
"""Build-time patch: inject the 常連さんを探せ game into nomikai-arcade.html.

The game source lives in joren-game.js at the repo root. This script applies
four small edits to the bundled HTML before the IPA build:
  1. add IC.search icon
  2. register 'joren' in friendGames
  3. update subtitle 19 -> 20 games
  4. insert GAMES.joren definition before the startup marker
Idempotent: exits without changes if the game is already present.
"""
from pathlib import Path
import sys

root = Path(__file__).resolve().parent.parent
html_path = root / "nomikai-arcade.html"
game_path = root / "extra-games.js"

s = html_path.read_text(encoding="utf-8")
if "GAMES.joren" in s and "GAMES.machigai" in s and "GAMES.okonomiyaki" in s and "GAMES.darts" in s and "GAMES.panic" in s and "GAMES.dokodoko" in s:
    print("patch-games: game already present, skipping")
    sys.exit(0)

def rep(old, new):
    global s
    if old not in s:
        raise SystemExit(f"patch-games: anchor not found: {old[:60]}")
    s = s.replace(old, new, 1)

diff_icon = (
    "  diff:(s=22)=>_w(s,'<rect x=\"2.5\" y=\"4\" width=\"8\" height=\"14\" rx=\"2\" fill=\"#2e2848\" stroke=\"#f2b33d\" stroke-width=\"1.5\"/>"
    "<rect x=\"12.5\" y=\"4\" width=\"8\" height=\"14\" rx=\"2\" fill=\"#2e2848\" stroke=\"#f2b33d\" stroke-width=\"1.5\"/>"
    "<circle cx=\"6.5\" cy=\"9\" r=\"1.8\" fill=\"#e8503a\"/><circle cx=\"16.5\" cy=\"13\" r=\"1.8\" fill=\"#e8503a\"/>"
    "<path d=\"M4.5 15h4M14.5 7h4\" stroke=\"#f7f1e3\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>'),\n"
)
oko_icon = (
    "  okonomiyaki:(s=22)=>_w(s,'<ellipse cx=\"12\" cy=\"13\" rx=\"9.5\" ry=\"6\" fill=\"#d99a4a\" stroke=\"#a86a2e\" stroke-width=\"1.2\"/>"
    "<ellipse cx=\"12\" cy=\"11.5\" rx=\"9.5\" ry=\"6\" fill=\"#6b3a22\"/>"
    "<path d=\"M4.5 10.5l2.5 1.8 2.5-1.8 2.5 1.8 2.5-1.8 2.5 1.8 2.5-1.8\" fill=\"none\" stroke=\"#f7f1e3\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>"
    "<g fill=\"#4a7a3a\"><circle cx=\"8\" cy=\"13\" r=\"1\"/><circle cx=\"14\" cy=\"14\" r=\"1\"/><circle cx=\"17\" cy=\"11\" r=\"1\"/></g>'),\n"
)
darts_icon = (
    "  darts:(s=22)=>_w(s,'<circle cx=\"9\" cy=\"13\" r=\"7\" fill=\"none\" stroke=\"#f2b33d\" stroke-width=\"1.8\"/>"
    "<circle cx=\"9\" cy=\"13\" r=\"3.6\" fill=\"none\" stroke=\"#e8503a\" stroke-width=\"1.6\"/>"
    "<circle cx=\"9\" cy=\"13\" r=\"1.4\" fill=\"#e8503a\"/>"
    "<path d=\"M9 13 19 3\" stroke=\"#f7f1e3\" stroke-width=\"2\" stroke-linecap=\"round\"/>"
    "<path d=\"M19 3l2.5-.5L21 5zM17.5 4.5l2.5-.5-.5 2.5z\" fill=\"#4ecb71\"/>'),\n"
)
panic_icon = (
    "  panic:(s=22)=>_w(s,'<path d=\"M13 3l6 6-3.4 3.4-6-6z\" fill=\"#c97e35\"/><path d=\"M11.5 8.5 4 16l2 2 7.5-7.5z\" fill=\"#8a5a34\"/>"
    "<path d=\"M4 19c1.6-2.4 4-3.6 6.6-3.4-1 2.2-3 3.6-5.4 3.8z\" fill=\"#4ecb71\"/>"
    "<path d=\"M17 15.5l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z\" fill=\"#f2b33d\"/>'),\n"
)
pin_icon = (
    "  pin:(s=22)=>_w(s,'<path d=\"M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 12 3.5 6.5 6.5 0 0 1 18.5 10C18.5 15.4 12 21 12 21z\" fill=\"#e8503a\"/>"
    "<circle cx=\"12\" cy=\"10\" r=\"2.6\" fill=\"#f7f1e3\"/>'),\n"
)
search_icon = (
    "  search:(s=22)=>_w(s,'<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\" fill=\"none\" stroke=\"#f2b33d\" stroke-width=\"2\"/>"
    "<path d=\"M15.5 15.5 21 21\" stroke=\"#f2b33d\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"
    "<circle cx=\"10.5\" cy=\"9\" r=\"2.2\" fill=\"#e8503a\"/>"
    "<path d=\"M6.8 15c.8-2 2-3 3.7-3s2.9 1 3.7 3\" fill=\"none\" stroke=\"#e8503a\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>'),\n"
)
rep("  eyeoff:(s=22)=>", search_icon + diff_icon + oko_icon + darts_icon + panic_icon + pin_icon + "  eyeoff:(s=22)=>")
rep("'count30']", "'count30','joren','machigai','okonomiyaki','darts','panic','dokodoko']")
rep("スマホ1台で遊ぶ 19のミニゲーム", "スマホ1台で遊ぶ 25のミニゲーム")
marker = "/* =============== 起動 =============== */"
rep(marker, game_path.read_text(encoding="utf-8") + "\n" + marker)


# --- カウント30: 5秒タップ制限 ---
rep("desc:'交代で数え上げ「30」を言ったら負け。1回で言えるのは3つまで'",
    "desc:'交代で数え上げ「30」を言ったら負け。選択は5秒以内、1回で3つまで'")
rep('<span><b>「30」を言った人が負け</b>でチャレンジポイント1点。29で回されたら…終わりだ。</span></div>',
    '<span><b>「30」を言った人が負け</b>でチャレンジポイント1点。29で回されたら…終わりだ。</span></div>\n        <div class="rl"><span class="ri">${IC.clock(16)}</span><span>自分の番になったら<b>5秒以内</b>にタップ。間に合わなければ<b>時間切れで負け</b>。</span></div>')
rep("let cur = 0, turn = startIdx, lock = false;",
    """let cur = 0, turn = startIdx, lock = false;
      let timerId = null;
      const stopTimer = () => { if(timerId){ clearInterval(timerId); timerId = null; } };
      const timeout = () => {
        if(lock) return; lock = true; stopTimer();
        SFX.boom(); shake(); flash('rgba(232,80,58,.6)');
        later(() => announceResult({body:`${esc(P[turn])} は5秒以内に選べなかった!\\n時間切れで負け…`, losers:[P[turn]], stamp:'刻'}), 800);
      };
      const startTimer = () => {
        stopTimer();
        const t0 = performance.now();
        let lastSec = 5;
        timerId = setInterval(() => {
          const el = document.getElementById('c30-bar');
          const tx = document.getElementById('c30-sec');
          if(!el || !tx){ stopTimer(); return; }
          const remain = 5000 - (performance.now() - t0);
          if(remain <= 0){ timeout(); return; }
          el.style.width = (remain / 50) + '%';
          el.style.background = remain < 2000 ? '#e8503a' : remain < 3500 ? '#f2b33d' : '#4ecb71';
          const sec = Math.ceil(remain / 1000);
          tx.textContent = sec;
          if(sec !== lastSec){ lastSec = sec; if(sec <= 3){ SFX.tick(); buzz(10); } }
        }, 50);
      };""")
rep('<div id="opts">${opts}</div>',
    '<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px"><div style="flex:1;height:12px;border-radius:999px;background:var(--card2);overflow:hidden"><div id="c30-bar" style="height:100%;width:100%;background:#4ecb71;border-radius:999px"></div></div><span style="font-weight:900;font-size:18px"><span id="c30-sec">5</span>秒</span></div>\n          <div id="opts">${opts}</div>')
rep("""          if(lock) return; lock = true;
          const k = +b.dataset.k;""",
    """          if(lock) return; lock = true; stopTimer();
          const k = +b.dataset.k;""")
rep("""          sayNums(k);
        });
      };""",
    """          sayNums(k);
        });
        startTimer();
      };""")


# --- ここどこ？市町村: データ埋め込み ---
import glob, json as _json, gzip as _gzip, base64 as _b64
_b64s = "".join(Path(_f).read_text(encoding="utf-8").strip() for _f in sorted(glob.glob(str(root / "dokodoko-data-b64-*.txt"))))
_rows = _json.loads(_gzip.decompress(_b64.b64decode(_b64s)).decode("utf-8"))
if len(_rows) != 1916:
    raise SystemExit(f"patch-games: dokodoko data rows {len(_rows)} != 1916")
_dots = [[r[3], r[4]] for r in _rows]
_data_js = "const DOKODOKO_DATA = " + _json.dumps(_rows, ensure_ascii=False, separators=(",", ":")) + ";\nconst DOKODOKO_DOTS = " + _json.dumps(_dots, separators=(",", ":")) + ";"
rep("/*__DOKODOKO_DATA__*/", _data_js)

assert "GAMES.joren" in s and "GAMES.machigai" in s and "GAMES.okonomiyaki" in s and "GAMES.darts" in s and "GAMES.panic" in s and "GAMES.dokodoko" in s and "25のミニゲーム" in s
html_path.write_text(s, encoding="utf-8")
print("patch-games: applied")
