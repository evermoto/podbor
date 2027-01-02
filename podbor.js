/* EVERMOTO підбір запчастин — віджет */
(function () {
const root = document.getElementById('evermoto-podbor'); if (!root) return;
const me = document.currentScript || [...document.scripts].find(s => /podbor\.js/.test(s.src));
const BASE = (me && me.src) ? me.src.replace(/[^/]*$/, '') : '';
const VER = '202701022055';
const verP = Promise.race([fetch(BASE + 'ver.txt?t=' + Date.now(), {cache: 'no-store'}).then(r => r.ok ? r.text() : '').then(t => /^\d{12}$/.test(t.trim()) ? t.trim() : VER), new Promise(r => setTimeout(() => r(VER), 2500))]).catch(() => VER);
const st0 = document.createElement('style');
st0.textContent = "@font-face{font-family:'Rubik';font-style:normal;font-weight:400;font-display:swap;src:url(__BASE__fonts/rubik-cyrillic-400-normal.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}\n@font-face{font-family:'Rubik';font-style:normal;font-weight:400;font-display:swap;src:url(__BASE__fonts/rubik-latin-400-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+20B4,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n@font-face{font-family:'Rubik';font-style:normal;font-weight:500;font-display:swap;src:url(__BASE__fonts/rubik-cyrillic-500-normal.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}\n@font-face{font-family:'Rubik';font-style:normal;font-weight:500;font-display:swap;src:url(__BASE__fonts/rubik-latin-500-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+20B4,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n@font-face{font-family:'Rubik';font-style:normal;font-weight:700;font-display:swap;src:url(__BASE__fonts/rubik-cyrillic-700-normal.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}\n@font-face{font-family:'Rubik';font-style:normal;font-weight:700;font-display:swap;src:url(__BASE__fonts/rubik-latin-700-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+20B4,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n@font-face{font-family:'Rubik';font-style:italic;font-weight:300;font-display:swap;src:url(__BASE__fonts/rubik-cyrillic-300-italic.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}\n@font-face{font-family:'Rubik';font-style:italic;font-weight:300;font-display:swap;src:url(__BASE__fonts/rubik-latin-300-italic.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+20B4,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n@font-face{font-family:'Russo One';font-style:normal;font-weight:400;font-display:swap;src:url(__BASE__fonts/russo-one-cyrillic-400-normal.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}\n@font-face{font-family:'Russo One';font-style:normal;font-weight:400;font-display:swap;src:url(__BASE__fonts/russo-one-latin-400-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+20B4,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n".split('__BASE__').join(BASE) + "#evermoto-podbor{color-scheme:light;display:block;text-align:left;--bg:#f2f2f2;--grey:#e5e5e5;--card:#fff;--ink:#000;--mut:#474747;--line:#d9d9d9;--red:#ab0000;--red2:#840303;--logo:#c80000;--tint:#fbeaea;--ok:#1d7a3a;--wait:#8a5a00}#evermoto-podbor,#evermoto-podbor *{box-sizing:border-box;min-width:0}#evermoto-podbor{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Rubik,system-ui,sans-serif;overflow-x:clip}#evermoto-podbor h1,#evermoto-podbor h2,#evermoto-podbor h3{font-family:\"Russo One\",Rubik,sans-serif;font-weight:400;line-height:1.1;margin:0;text-transform:uppercase}#evermoto-podbor button,#evermoto-podbor select,#evermoto-podbor input{font:inherit;font-size:16px}#evermoto-podbor a{color:inherit}#evermoto-podbor .wrap{max-width:1240px;margin:0 auto;padding:0 16px}#evermoto-podbor :focus-visible{outline:3px solid var(--red);outline-offset:2px}@media (prefers-reduced-motion:reduce){#evermoto-podbor,#evermoto-podbor *,#evermoto-podbor *::before,#evermoto-podbor *::after{animation:none!important;transition:none!important}}#evermoto-podbor .bar{display:flex;align-items:center;gap:12px;height:64px;border-bottom:1px solid var(--line)}#evermoto-podbor .logo{height:24px;width:auto;display:block}#evermoto-podbor .bar .sp{flex:1}#evermoto-podbor .lang{display:flex}#evermoto-podbor .lang button{background:#fff;border:1px solid var(--line);color:var(--mut);padding:0 12px;min-height:36px;cursor:pointer;font-weight:500}#evermoto-podbor .lang button+button{border-left:0}#evermoto-podbor .lang button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}#evermoto-podbor .hero{background:#fff;padding-bottom:28px;border-bottom:1px solid var(--line)}#evermoto-podbor .band{position:relative;display:inline-block;margin-top:24px;padding:10px 64px 10px 0;max-width:100%}#evermoto-podbor .band::before{content:\"\";position:absolute;inset:0 0 0 -100vw;background:var(--logo);clip-path:polygon(0 0,calc(100% - 52px) 0,calc(100% - 18px) 100%,0 100%);z-index:0}#evermoto-podbor .band::after{content:\"\";position:absolute;top:0;bottom:0;right:0;width:30px;background:var(--logo);clip-path:polygon(0 0,40% 0,100% 100%,60% 100%)}#evermoto-podbor .band h1{position:relative;color:#fff;font-size:clamp(22px,3.6vw,36px)}#evermoto-podbor .hero p{color:var(--mut);margin:14px 0 4px;max-width:60ch;font-style:italic;font-weight:300;font-size:18px}#evermoto-podbor .st{display:flex;align-items:center;gap:10px;margin:22px 0 10px;font:15px \"Russo One\",sans-serif;text-transform:uppercase}#evermoto-podbor .st b{display:inline-grid;place-items:center;width:28px;height:24px;background:var(--red);color:#fff;font:14px \"Russo One\",sans-serif;clip-path:polygon(18% 0,100% 0,82% 100%,0 100%)}#evermoto-podbor .types{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px}#evermoto-podbor .types button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 8px;min-height:96px;background:#fff;border:2px solid var(--line);color:var(--ink);cursor:pointer;border-radius:6px;font-weight:500}#evermoto-podbor .types button:hover{border-color:#bbb}#evermoto-podbor .types button svg{width:56px;height:36px}#evermoto-podbor .types button[aria-pressed=true]{border-color:var(--red);background:var(--tint);color:var(--red)}@media(max-width:600px){#evermoto-podbor .types{grid-template-columns:repeat(3,1fr)}#evermoto-podbor .types button{min-height:80px;font-size:14px}#evermoto-podbor .types button svg{width:42px;height:28px}#evermoto-podbor .hero p{display:none}}#evermoto-podbor .sel{display:grid;grid-template-columns:1fr;gap:12px;max-width:520px}#evermoto-podbor .sel label{display:block;font-size:14px;color:var(--mut);margin-bottom:4px}#evermoto-podbor .sel select{width:100%;height:50px;padding:0 12px;border-radius:6px;border:1px solid #bdbdbd;background:#fff;color:var(--ink)}#evermoto-podbor .sel select:disabled{background:#fff;color:#9a9a9a;border-color:#d9d9d9;opacity:1}#evermoto-podbor .qs{position:relative;margin-top:20px;max-width:720px}#evermoto-podbor .qs input{width:100%;height:54px;border-radius:6px;border:2px solid var(--ink);background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23474747' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-4-4'/%3E%3C/svg%3E\") 14px center/22px no-repeat;color:var(--ink);padding:0 16px 0 46px;font-size:17px}#evermoto-podbor .qs input:focus{border-color:var(--red);outline:none}#evermoto-podbor .qs input{padding-right:96px}#evermoto-podbor .scanh{display:none!important}#evermoto-podbor .qs .scan{position:absolute;right:6px;top:6px;height:42px;padding:0 10px;display:flex;align-items:center;gap:6px;font-weight:700;font-size:14px;border:0;border-radius:6px;background:var(--bg);color:var(--ink);cursor:pointer}#evermoto-podbor .qs .scan:hover{background:var(--tint);color:var(--red)}#evermoto-podbor .qs .scan svg{width:24px;height:24px}#evermoto-podbor .cam{position:fixed;inset:0;z-index:99999;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center}#evermoto-podbor .cam video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#evermoto-podbor .cam .cf{position:relative;width:86vw;max-width:900px;aspect-ratio:3.6/1;border:3px solid #fff;border-radius:10px;box-shadow:0 0 0 100vmax rgba(0,0,0,.55)}#evermoto-podbor .cam .cf i{position:absolute;left:4%;right:4%;top:50%;height:2px;background:var(--logo);opacity:.8}#evermoto-podbor .cam p{position:relative;color:#fff;text-align:center;margin:14px 16px 0;max-width:600px}#evermoto-podbor .cam .ch{font-weight:500}#evermoto-podbor .cam .cs{font-size:14px;opacity:.85;min-height:21px}#evermoto-podbor .cam .cb{position:relative;display:flex;gap:10px;margin-top:18px}#evermoto-podbor .cam .cb button{min-height:46px;padding:0 18px;border-radius:6px;border:0;background:#fff;color:#000;font-weight:500;cursor:pointer}#evermoto-podbor .cam .cb button[data-c=x]{background:var(--logo);color:#fff}#evermoto-podbor .sug{position:absolute;z-index:5;left:0;right:0;top:58px;background:#fff;border:1px solid var(--line);border-radius:6px;overflow:hidden;box-shadow:0 10px 28px rgba(0,0,0,.15)}#evermoto-podbor .sug button{display:flex;justify-content:space-between;gap:12px;width:100%;text-align:left;border:0;border-bottom:1px solid #eee;background:#fff;color:var(--ink);padding:12px 16px;min-height:46px;cursor:pointer;font-size:15px}#evermoto-podbor .sug button:hover,#evermoto-podbor .sug button:focus{background:var(--tint)}#evermoto-podbor .sug small{color:var(--mut)}#evermoto-podbor .sug .nf{padding:14px 16px;font-size:15px;line-height:1.45}#evermoto-podbor .sug .nfb{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#evermoto-podbor .sug .nfb button,#evermoto-podbor .sug .nfb a{width:auto;min-height:40px;border:1px solid var(--line);border-radius:6px;padding:0 14px;background:#fff;display:inline-flex;align-items:center;text-decoration:none;color:var(--ink);font-weight:500}#evermoto-podbor .sug .nfb a{background:var(--red);border-color:var(--red);color:#fff}#evermoto-podbor .rec{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:center}#evermoto-podbor .rec span{font-size:14px;color:var(--mut)}#evermoto-podbor .rec button{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:999px;padding:6px 14px;min-height:36px;cursor:pointer;font-size:14px}#evermoto-podbor .rc{display:inline-flex;align-items:stretch}#evermoto-podbor .rc button[data-r]{border-radius:999px 0 0 999px;border-right:0;padding-right:8px}#evermoto-podbor .rec .rx{border-radius:0 999px 999px 0;padding:0 12px 0 6px;color:var(--mut);font-size:12px}#evermoto-podbor .rec button:hover{border-color:var(--red);color:var(--red)}#evermoto-podbor .yrs{display:grid;gap:10px}#evermoto-podbor .dec{display:grid;grid-template-columns:70px minmax(0,1fr);gap:10px;align-items:start;padding-top:10px;border-top:1px solid var(--line)}#evermoto-podbor .dl{font:15px \"Russo One\",sans-serif;color:var(--mut);padding-top:12px}#evermoto-podbor .db{display:flex;flex-wrap:wrap;gap:8px}#evermoto-podbor .yrs button{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid #bdbdbd;background:#fff;color:var(--ink);cursor:pointer;font-weight:500;font-size:15px}#evermoto-podbor .yrs button:hover{border-color:var(--red)}#evermoto-podbor .yrs button[aria-pressed=true]{background:var(--red);border-color:var(--red);color:#fff}#evermoto-podbor .res{padding-top:28px;padding-bottom:48px}#evermoto-podbor .rhead{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 16px;margin-bottom:14px}#evermoto-podbor .rhead h2{font-size:clamp(22px,3.2vw,32px)}#evermoto-podbor .rhead .n{color:var(--mut)}#evermoto-podbor .ban{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;background:#fff;border:1px solid var(--line);border-left:6px solid var(--red);border-radius:6px;padding:10px 14px;margin-bottom:16px}#evermoto-podbor .ban .bt{display:contents}#evermoto-podbor .ban .bt b{font:18px \"Russo One\",sans-serif;text-transform:uppercase}#evermoto-podbor .ban .x{margin-left:auto;background:#fff;border:1px solid var(--line);color:var(--mut);border-radius:6px;min-height:38px;padding:0 14px;cursor:pointer}#evermoto-podbor .ban .x:hover{border-color:var(--red);color:var(--red)}#evermoto-podbor .lay{display:grid;grid-template-columns:240px minmax(0,1fr);gap:18px;align-items:start}#evermoto-podbor .side{background:#fff;border:1px solid var(--line);border-radius:6px;padding:14px;position:sticky;top:12px;max-height:92vh;overflow:auto}#evermoto-podbor .side h3{font-size:15px;margin:0 0 10px;padding-bottom:8px;border-bottom:2px solid var(--red)}#evermoto-podbor .cl button{display:flex;gap:8px;align-items:center;text-align:left;border:0;background:none;color:var(--ink);font-size:15px;padding:7px 8px;margin:0 -8px;width:calc(100% + 16px);border-radius:4px;cursor:pointer;min-height:36px;line-height:1.3}@media(hover:hover){#evermoto-podbor .cl button:hover{background:var(--bg)}}#evermoto-podbor .lay.one{grid-template-columns:1fr}#evermoto-podbor .cl button[aria-pressed=true]{background:var(--tint);color:var(--red);font-weight:500;box-shadow:inset 3px 0 var(--red)}#evermoto-podbor .cl i{margin-left:auto;font-style:normal;color:var(--mut);font-size:13px}@media(max-width:1000px){#evermoto-podbor .lay{grid-template-columns:190px minmax(0,1fr);gap:12px}#evermoto-podbor .side{padding:10px}#evermoto-podbor .cl button{font-size:14px}#evermoto-podbor .it{grid-template-columns:100px minmax(0,1fr)}#evermoto-podbor .ph{width:100px;height:100px}#evermoto-podbor .buy{grid-row:auto;grid-column:1/3;justify-content:space-between}}@media(max-width:560px){#evermoto-podbor .lay{grid-template-columns:1fr}#evermoto-podbor .side{position:static;max-height:none;padding:12px}#evermoto-podbor .cl{display:flex;flex-wrap:wrap;gap:6px}#evermoto-podbor .cl button{width:auto;margin:0;border:1px solid var(--line);border-radius:999px;padding:6px 12px;font-size:14px;gap:6px}#evermoto-podbor .cl button[aria-pressed=true]{background:var(--red);color:#fff;box-shadow:none;border-color:var(--red)}#evermoto-podbor .cl button[aria-pressed=true] i{color:#fff}}#evermoto-podbor .tools{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}#evermoto-podbor .tools input,#evermoto-podbor .tools select{height:46px;border:1px solid #bdbdbd;background:#fff;color:var(--ink);border-radius:6px;padding:0 12px}#evermoto-podbor .tools input{flex:1 1 240px}#evermoto-podbor .list{display:grid;gap:8px}#evermoto-podbor .grp{display:grid;gap:8px;margin-bottom:18px}#evermoto-podbor .gh{display:flex;align-items:baseline;gap:8px;border:0;background:none;padding:6px 0 4px;margin:0;cursor:pointer;text-align:left;font:16px \"Russo One\",sans-serif;text-transform:uppercase;color:var(--ink);border-bottom:2px solid var(--red)}#evermoto-podbor .gh i{font:400 14px Rubik,sans-serif;color:var(--mut);text-transform:none}#evermoto-podbor .gh:hover{color:var(--red)}#evermoto-podbor .gm{justify-self:start;border:1px solid var(--line);background:#fff;color:var(--red);border-radius:6px;min-height:40px;padding:0 16px;cursor:pointer;font-weight:500}#evermoto-podbor .gm:hover{border-color:var(--red)}#evermoto-podbor .it{display:grid;grid-template-columns:104px minmax(0,1fr) auto;gap:6px 16px;background:#fff;border:1px solid var(--line);border-radius:6px;padding:14px 16px;transition:border-color .15s}#evermoto-podbor .it:hover{border-color:#bdbdbd}#evermoto-podbor .it a.nm{font-weight:500;text-decoration:none;overflow-wrap:break-word}#evermoto-podbor .it a.nm:hover{color:var(--red)}#evermoto-podbor .meta{font-size:14px;color:var(--mut);display:flex;flex-wrap:wrap;gap:4px 14px}#evermoto-podbor .pos{font-weight:500;background:#111;color:#fff;border-radius:4px;padding:1px 8px;font-size:13px}#evermoto-podbor .mk{font-weight:500;background:#fff3d6;color:#6b4a00;border-radius:4px;padding:1px 8px;font-size:13px}#evermoto-podbor .mk.s{background:#e3f3e8;color:#1d7a3a}#evermoto-podbor .av{font-weight:500}#evermoto-podbor .av.ok{color:var(--ok)}#evermoto-podbor .av.w{color:var(--wait)}#evermoto-podbor .ph{grid-row:1/3;width:104px;height:104px;border-radius:4px;background:var(--bg) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='1.5'%3E%3Crect x='3' y='5' width='18' height='14' rx='2'/%3E%3Ccircle cx='9' cy='10' r='2'/%3E%3Cpath d='M21 16l-5-5-8 8'/%3E%3C/svg%3E\") center/28px no-repeat;position:relative}#evermoto-podbor .ph img{width:100%;height:100%;object-fit:contain;background:#fff;display:block;border-radius:4px;position:relative;transform-origin:left center;transition:transform .15s ease,box-shadow .15s ease}@media(hover:hover){#evermoto-podbor .ph img:hover{transform:scale(1.7);z-index:5;box-shadow:0 6px 20px rgba(0,0,0,.18);border:1px solid var(--line)}}#evermoto-podbor .buy{display:flex;align-items:center;gap:14px;grid-row:1/3;grid-column:3}#evermoto-podbor .pr{font:20px \"Russo One\",sans-serif;white-space:nowrap}#evermoto-podbor .buy a{background:var(--red);color:#fff;text-decoration:none;border-radius:6px;padding:0 20px;height:46px;display:flex;align-items:center;font-weight:500;text-transform:uppercase;letter-spacing:.03em;font-size:14px}#evermoto-podbor .buy a:hover{background:var(--red2)}#evermoto-podbor .buy a.in{background:#1d7a3a}@media(max-width:600px){#evermoto-podbor .it{grid-template-columns:112px minmax(0,1fr);gap:6px 12px;padding:12px}#evermoto-podbor .ph{width:112px;height:112px}#evermoto-podbor .buy{grid-row:auto;grid-column:1/3;justify-content:space-between}}#evermoto-podbor .more{margin:16px auto 0;display:block;height:48px;padding:0 28px;border:2px solid var(--ink);background:#fff;color:var(--ink);border-radius:6px;cursor:pointer;font-weight:500;text-transform:uppercase;font-size:14px}#evermoto-podbor .more:hover{background:var(--ink);color:#fff}#evermoto-podbor .empty{background:#fff;border:1px dashed #bdbdbd;border-radius:6px;padding:28px;color:var(--mut)}#evermoto-podbor .note{font-size:13px;color:var(--mut);margin-top:24px}#evermoto-podbor h1,#evermoto-podbor h2,#evermoto-podbor h3{letter-spacing:0}#evermoto-podbor select,#evermoto-podbor input{box-shadow:none}#evermoto-podbor button{text-transform:none;letter-spacing:0;line-height:1.3}#evermoto-podbor .hero{border:0}#evermoto-podbor .band::before{inset:0 0 0 -16px}";
document.head.appendChild(st0);
root.innerHTML = "<div class=\"hero\"><div class=\"wrap\"><div class=\"band\"><h1 id=\"ep-tTitle\">Підбір запчастин за технікою</h1></div><p id=\"ep-tSub\">Оберіть тип, марку, модель і рік — покажемо все, що підходить і є на сайті.</p><div class=\"qs\"><input id=\"ep-qs\" type=\"search\" autocomplete=\"off\" placeholder=\"Пошук: cbf 1000, mt-07 або VIN / номер рами\"><button type=\"button\" class=\"scan\" id=\"ep-scan\" aria-label=\"Сканувати VIN з техпаспорта або рами\" title=\"Сканувати VIN з техпаспорта або рами\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3\"/><path d=\"M7 8v8M10 8v8M13 8v8M17 8v8\"/></svg><span>VIN</span></button><input type=\"file\" id=\"ep-scanf\" accept=\"image/*,application/pdf,.pdf\" hidden><input type=\"file\" id=\"ep-scanc\" accept=\"image/*\" capture=\"environment\" hidden><div class=\"sug\" id=\"ep-sug\" hidden></div></div><p class=\"scanh\" id=\"ep-scanh\">Кнопка <b>VIN</b> — скануйте VIN з техпаспорта або рами камерою телефона</p><div class=\"rec\" id=\"ep-rec\"></div><div class=\"st\"><b>1</b><span id=\"ep-s1\">Тип техніки</span></div><div class=\"types\" id=\"ep-types\"></div><div class=\"st\"><b>2</b><span id=\"ep-s2\">Марка, модель і рік</span></div><div class=\"sel\" style=\"margin-top:0\"><div><label for=\"ep-sB\" id=\"ep-lbB\">Марка</label><select id=\"ep-sB\" disabled></select></div><div><label for=\"ep-sM\" id=\"ep-lbM\">Модель</label><select id=\"ep-sM\" disabled></select></div><div><label for=\"ep-sY\" id=\"ep-lbY\">Рік</label><select id=\"ep-sY\" disabled></select></div></div></div></div><div class=\"wrap res\" id=\"ep-res\" hidden><div class=\"rhead\"><h2 id=\"ep-rT\">Оберіть техніку</h2><span class=\"n\" id=\"ep-rN\"></span></div><div id=\"ep-body\"><div class=\"empty\" id=\"ep-emp\">Почніть з типу техніки вгорі.</div></div></div>";

const $ = id => document.getElementById('ep-' + id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TYPES = [
  ['moto', 'Мотоцикл', 'Мотоцикл', '<circle cx="12" cy="28" r="9"/><circle cx="52" cy="28" r="9"/><path d="M12 28l12-14h12l8 14M30 14l-4-6h-6M36 14l6-4h6"/>'],
  ['atv', 'Квадроцикл', 'Квадроцикл', '<rect x="4" y="24" width="14" height="12" rx="4"/><rect x="46" y="24" width="14" height="12" rx="4"/><path d="M14 22h36l-6-10H22zM32 12V6h8"/>'],
  ['scooter', 'Скутер', 'Скутер', '<circle cx="12" cy="30" r="7"/><circle cx="50" cy="30" r="7"/><path d="M12 30h30l6-18h6M42 30l-6-14H20"/>'],
  ['snow', 'Снігохід', 'Снегоход', '<path d="M4 34h48l8-6M14 28l10-14h14l10 14zM30 14l4-8"/>'],
  ['water', 'Водна техніка', 'Водная техника', '<path d="M4 30c6 4 12 4 18 0s12-4 18 0 12 4 18 0M10 26l8-12h24l10 12z"/>'],
];
const T = {
  ua: {title:'Підбір запчастин за технікою', sub:'Оберіть тип, марку, модель і рік — покажемо все, що підходить і є на сайті.', b:'Марка', m:'Модель', y:'Рік', mPh:'Почніть вводити модель', chooseB:'Оберіть марку', chooseM:'Оберіть модель', next:{b:'Тепер оберіть марку.',m:'Тепер оберіть модель.',y:'Тепер оберіть рік.'}, chooseY:'Оберіть рік', pick:'Оберіть техніку', start:'Почніть з типу техніки вгорі.', loading:'Завантажую…', found:n=>`знайдено ${n} товарів`, all:'Усі', search:'Пошук у списку', sAv:'Спочатку в наявності', sUp:'Спочатку дешевші', sDn:'Спочатку дорожчі', buy:'Купити', more:'Показати ще', src:'з назви', none:'Для цієї техніки поки немає товарів.', code:'Артикул'},
  ru: {title:'Подбор запчастей по технике', sub:'Выберите тип, марку, модель и год — покажем всё, что подходит и есть на сайте.', b:'Марка', m:'Модель', y:'Год', mPh:'Начните вводить модель', chooseB:'Выберите марку', chooseM:'Выберите модель', next:{b:'Теперь выберите марку.',m:'Теперь выберите модель.',y:'Теперь выберите год.'}, chooseY:'Выберите год', pick:'Выберите технику', start:'Начните с типа техники вверху.', loading:'Загружаю…', found:n=>`найдено ${n} товаров`, all:'Все', search:'Поиск в списке', sAv:'Сначала в наличии', sUp:'Сначала дешевле', sDn:'Сначала дороже', buy:'Купить', more:'Показать ещё', src:'из названия', none:'Для этой техники пока нет товаров.', code:'Артикул'}
};
let brandsSel = new Set(), recent = [];
let lang = (location.pathname.startsWith('/ru/') || /^ru/.test(document.documentElement.lang)) ? 'ru' : 'ua', idx = null, st = {t:null, b:null, m:null, y:null}, brandData = {}, shards = {}, items = [], cat = '', q = '', sort = 'av', shown = 40;
const tr = () => T[lang];

async function getJSON(p) { const r = await fetch(BASE + p + '?v=' + await verP); if (!r.ok) throw new Error(p); return r.json(); }

function drawTypes() {
  $('types').innerHTML = TYPES.filter(t => idx[t[0]]).map(t =>
    `<button data-t="${t[0]}" aria-pressed="${st.t === t[0]}"><svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${t[3]}</svg>${lang === 'ua' ? t[1] : t[2]}</button>`).join('');
}
function drawBrands() {
  const list = st.t ? idx[st.t] : [];
  $('sB').disabled = !st.t;
  $('sB').innerHTML = `<option value="">${tr().chooseB}</option>` + list.map((b, i) => [b, i]).filter(x => !hid(st.t, x[1]) || st.b === x[1]).sort((x, y) => x[0][0].toLowerCase() < y[0][0].toLowerCase() ? -1 : 1).map(([b, i]) => `<option value="${i}" ${st.b === i ? 'selected' : ''}>${esc(b[0])}</option>`).join('');
}
const hid = (t, bi, mi) => { const h = idx[t][bi][3]; return !!h && (mi == null ? h.length === idx[t][bi][2].length : h.includes(mi)); };  // тільки універсальна заглушка — не показуємо
function models() { return st.b == null ? [] : idx[st.t][st.b][2]; }
function drawModels() {
  $('sM').disabled = st.b == null;
  $('sM').innerHTML = `<option value="">${tr().chooseM}</option>` + models().map((m, i) => [m, i]).filter(x => !hid(st.t, st.b, x[1]) || st.m === x[1]).sort((x, y) => x[0].toLowerCase() < y[0].toLowerCase() ? -1 : 1).map(([m, i]) => `<option value="${i}" ${st.m === i ? 'selected' : ''}>${esc(m)}</option>`).join('');
}
function gen() { return st.m != null && brandData[st.b] ? brandData[st.b][st.t][models()[st.m]] : null; }
function bucketLabel(g) { return g[0] === g[1] ? String(g[0]) : g[0] + '–' + g[1]; }
function drawYears() {
  const g = gen(), bs = g ? g.y.filter(y => !(g.h || []).includes(y) || st.y === y).sort((a, b) => b - a).map(y => [y, y]) : [];
  $('sY').disabled = !bs.length;
  $('lbY').textContent = tr().y;
  $('sY').innerHTML = `<option value="">${tr().chooseY}</option>` + bs.map(b => `<option value="${b[0]}" ${st.y === b[0] ? 'selected' : ''}>${b[0]}</option>`).join('');
}
function setHash() {
  const h = [st.t && 't-' + st.t, st.b != null && 'b-' + st.b, st.m != null && 'm-' + st.m, st.y && 'y-' + st.y].filter(Boolean).join('-');
  history.replaceState(null, '', location.pathname + location.search + (h ? '#' + h : ''));
}
function readHash() {
  const h = location.hash.slice(1), g = k => (h.match(new RegExp(k + '-([a-z0-9]+)')) || [])[1];
  return {t: g('t') || null, b: g('b') != null ? +g('b') : null, m: g('m') != null ? +g('m') : null, y: g('y') ? +g('y') : null};
}
async function loadBrand() {
  if (st.b == null || brandData[st.b]) return;
  brandData[st.b] = await getJSON('data/' + idx[st.t][st.b][1]);
}
const rank = a => /В наявн|В налич/.test(a) ? 0 : /Готово/.test(a) ? 1 : /7/.test(a) ? 2 : /10/.test(a) ? 3 : 4;
async function loadItems() {
  items = [];
  if (st.y == null) return;
  const rows = brandData[st.b][st.t][models()[st.m]].r.filter(r => r[1] <= st.y && st.y <= r[2]);
  const best = new Map(), mk = new Map();
  rows.forEach(r => { best.set(r[0], Math.min(best.get(r[0]) ?? 1, r[3])); if (r[4]) { const o = mk.get(r[0]), sd = x => /^D?P2?[LR]/.test(x || ''); if (!o || (sd(r[4]) && !sd(o))) mk.set(r[0], r[4]); } });
  const need = [...new Set([...best.keys()].map(c => c % 32))].filter(s => !shards[s]);
  await Promise.all(need.map(async s => shards[s] = await getJSON('data/p/' + s + '.json')));
  best.forEach((src, c) => { const p = shards[c % 32][c]; if (p) { p[6] = catOf(p); p[2] = Math.round(p[2] || 0); }; if (p && p[2] > 0) items.push({c, src, p, mk: mk.get(c) || ''}); });
}
const CT = {xs: ['посилений X-ring', 'усиленная X-ring'], x: ['X-ring', 'X-ring'], o: ['O-ring', 'O-ring'], hd: ['посилений, без сальників', 'усиленная, без сальников'], s: ['звичайний, без сальників', 'обычная, без сальников']};
function mkText(m) {
  if (!m) return '';
  if (m.includes('|')) return m.split('|').map(mkText).filter(Boolean).join(' · ');
  if (m[0] === 'T' && CT[m.slice(1)]) return CT[m.slice(1)][lang === 'ua' ? 0 : 1];
  const FP = {F1: ['1-й масляний фільтр', '1-й масляный фильтр'], F2: ['2-й масляний фільтр', '2-й масляный фильтр'],
    F12: ['1-й і 2-й масляний фільтр — потрібно 2 шт', '1-й и 2-й масляный фильтр — нужно 2 шт'],
    FE: ['фільтр двигуна', 'фильтр двигателя'], FT: ['фільтр трансмісії', 'фильтр трансмиссии'],
    FET: ['фільтр двигуна і трансмісії — потрібно 2 шт', 'фильтр двигателя и трансмиссии — нужно 2 шт']};
  if (FP[m]) return FP[m][lang === 'ua' ? 0 : 1];
  const oz = /^OS:(\d+)(?:\/(\d+))?$/.exec(m);
  if (oz) return lang === 'ua' ? `збільшений ${oz[1]} мм` + (oz[2] ? ` (штатний ${oz[2]} мм)` : '') : `увеличенный ${oz[1]} мм` + (oz[2] ? ` (штатный ${oz[2]} мм)` : '');
  if (m === 'ABS') return lang === 'ua' ? 'тільки для версії з ABS' : 'только для версии с ABS';
  if (m === 'NABS') return lang === 'ua' ? 'для версії без ABS' : 'для версии без ABS';
  const S1 = {SP: ['передній', 'передний'], SZ: ['задній', 'задний'], SPZ: ['передній і задній', 'передний и задний'], T3: ['тільки для версії T3', 'только для версии T3'], NT3: ['не для версії T3', 'не для версии T3']};
  if (S1[m]) return S1[m][lang === 'ua' ? 0 : 1];
  const BP = {P: ['передні', 'передние'], P2: ['передні — потрібно 2 комплекти', 'передние — нужно 2 комплекта'],
    PX: ['передні, на одну сторону — на другу інша колодка', 'передние, на одну сторону — на другую другая колодка'], PXZ: ['передні (на одну сторону — на другу інша колодка) та задні', 'передние (на одну сторону — на другую другая колодка) и задние'],
    PR: ['передні, правий супорт', 'передние, правый суппорт'], PL: ['передні, лівий супорт', 'передние, левый суппорт'],
    P2R: ['передні, правий супорт', 'передние, правый суппорт'], P2L: ['передні, лівий супорт', 'передние, левый суппорт'],
    Z: ['задні', 'задние'], ZL: ['задні, лівий супорт', 'задние, левый суппорт'], ZR: ['задні, правий супорт', 'задние, правый суппорт'], PZ: ['передні та задні', 'передние и задние'],
    DP: ['передній диск', 'передний диск'], DP2: ['передній диск — потрібно 2 шт', 'передний диск — нужно 2 шт'],
    DPR: ['передній диск, правий', 'передний диск, правый'], DPL: ['передній диск, лівий', 'передний диск, левый'],
    DP2R: ['передній диск, правий', 'передний диск, правый'], DP2L: ['передній диск, лівий', 'передний диск, левый'],
    SG: ['стоянкове гальмо', 'стояночный тормоз'],
    DZ: ['задній диск', 'задний диск'], DPZ: ['передній і задній диск', 'передний и задний диск']};
  if (BP[m]) return BP[m][lang === 'ua' ? 0 : 1];
  const bz = /^(D?)P(2?)([LR]?)Z$/.exec(m);
  if (bz) { const ua = lang === 'ua', d = bz[1] ? (ua ? 'диск ' : 'диск ') : '';
    const f = (ua ? 'передні' : 'передние') + (bz[2] ? (ua ? ' (2 комплекти)' : ' (2 комплекта)') : '') + (bz[3] ? (bz[3] === 'R' ? (ua ? ', правий супорт' : ', правый суппорт') : (ua ? ', лівий супорт' : ', левый суппорт')) : '');
    return d + f + (ua ? ' та задні' : ' и задние'); }
  const bb = /^BB(?::([\d.]+))?$/.exec(m);
  if (bb) return 'Big Bore' + (bb[1] ? ` Ø${bb[1]} мм` : '') + (lang === 'ua' ? ' — під збільшений обʼєм циліндру' : ' — под увеличенный объём цилиндра');
  if (m === 'Rb') return lang === 'ua' ? 'з гумкою (тихіша)' : 'с резинкой (тише)';
  if (m === '0') return lang === 'ua' ? 'стандарт' : 'стандарт';
  let x = /^([+-])(\d+)$/.exec(m);
  if (x) { const n = +x[2], s = x[1] === '+' ? '+' : '−';
    const w = lang === 'ua' ? (n % 10 === 1 && n % 100 !== 11 ? 'зуб' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'зуби' : 'зубів'))
                            : (n % 10 === 1 && n % 100 !== 11 ? 'зуб' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'зуба' : 'зубьев'));
    return `${s}${n} ${w} ${lang === 'ua' ? 'від стандарту' : 'от стандарта'}`; }
  x = /^a(\d+)\/(\d+)$/.exec(m);
  if (x) return lang === 'ua' ? `альтернативний крок ${x[1]} (штатний ${x[2]})` : `альтернативный шаг ${x[1]} (штатный ${x[2]})`;
  x = /^L([0+]):(\d+)$/.exec(m);
  if (x) { const n = +x[2]; const w = lang === 'ua' ? (n % 10 === 1 && n % 100 !== 11 ? 'ланка' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'ланки' : 'ланок')) : (n % 10 === 1 && n % 100 !== 11 ? 'звено' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'звена' : 'звеньев'));
    return x[1] === '0' ? (lang === 'ua' ? `стандарт, ${n} ${w}` : `стандарт, ${n} ${w}`) : (lang === 'ua' ? `довший за штатний — вкоротити до ${n} ${w}` : `длиннее штатной — укоротить до ${n} ${w}`); }
  x = /^c(\d+)(?:\/(\d+))?$/.exec(m);
  if (x) return x[2] ? (lang === 'ua' ? `альтернативний крок ${x[1]} (штатний ${x[2]})` : `альтернативный шаг ${x[1]} (штатный ${x[2]})`) : (lang === 'ua' ? `під ланцюг ${x[1]}` : `под цепь ${x[1]}`);
  return '';
}
const nz = s => s.toLowerCase().replace(/[^a-z0-9а-яіїє]/g, '');
let allModels = [];
function buildAll() {
  allModels = [];
  Object.entries(idx).forEach(([t, bs]) => bs.forEach((b, bi) => b[2].forEach((m, mi) => { if (!hid(t, bi, mi)) allModels.push({t, bi, mi, label: b[0] + ' ' + m, k: nz(b[0] + m), k2: nz(m)}); })));
}
// в магазине разделы мото и квадро названы по-разному — в подборе показываем один общий раздел
const CATJ = {'Двигун': 'Двигун та комплектуючі', 'Колесо': 'Комплектуючі колеса'};
const catOf = p => CATJ[p[6]] || (p[6] === 'Масла та технічні рідини, фільтра' ? (/фільтр|фильтр/i.test(p[0]) ? 'Фільтри' : 'Масла, технічні рідини') : p[6]);
let vinData = null, vinLoading = false;
const MANAGER = '';  // посилання на менеджера (Telegram/Viber/tel:), напр. 'https://t.me/...'
function vinLook(raw) {
  const s = raw.toUpperCase().replace(/[\s\-]/g, ''), out = [], seen = new Set();
  if (!vinData || s.length < 6 || !/\d{4}$/.test(s) || !/[A-Z]/.test(s)) return out;
  const add = (t, bi, mi, y) => { const k = t + bi + '-' + mi + '-' + y; if (seen.has(k) || !idx[t] || !idx[t][bi] || hid(t, bi, mi)) return; seen.add(k); out.push({t, bi, mi, y, label: idx[t][bi][0] + ' ' + idx[t][bi][2][mi] + ' ' + y}); };
  for (let i = s.length - 1; i > 0; i--) {
    if (!/^\d+$/.test(s.slice(i))) break;
    const n = +s.slice(i);
    const keys = [s.slice(0, i)]; if (s.length === 17 && i > 9) keys.push(s.slice(0, 8) + '*' + s.slice(9, i));
    keys.forEach(k => (vinData.f[k] || []).forEach(r => { if (r[0] <= n && n <= r[1]) add(r[2], r[3], r[4], r[5]); }));
  }
  if (s.length === 17) {
    // код рамы в каталоге записан без трёх букв завода: AM07W → 5Y4AM07W07A012345, KX250NNA → JKBKX250NNA000123, RJ42A → JS1RJ42A000502000
    const br = (vinData.w && vinData.w[s.slice(0, 3)] || []).map(x => ((idx[x[0]] || [])[x[1]] || [])[0]), yx = 'ABCDEFGHJKLMNPRSTVWXY123456789'.indexOf(s[9]), fr = [];
    for (let i = 8; i < 14; i++) if (/^\d+$/.test(s.slice(i))) fr.push([s.slice(3, i), +s.slice(i), i > 9]);
    if (/^\d{6}$/.test(s.slice(11))) fr.push([s.slice(3, 8), +s.slice(11), false]);
    // 9-й знак — контрольный: JSAAK47A(x)42100123 → AK47A 42100123, JSAAK4AA(x)A2100123 → AK4AAA 2100123, 478TE23U(x)44400123 → 478TE23U 44400123
    [s.slice(3, 8), s.slice(0, 8)].forEach(k => {
      if (/^\d{8}$/.test(s.slice(9))) fr.push([k, +s.slice(9), true]);
      if (/^\d{7}$/.test(s.slice(10))) fr.push([k + s[9], +s.slice(10), true]);
    });
    fr.forEach(([k, n, full]) => (vinData.f[k] || []).forEach(r => {
      if (r[0] > n || n > r[1] || !br.includes(((idx[r[2]] || [])[r[3]] || [])[0])) return;
      if (!full && yx >= 0 && r[5] !== 1980 + yx && r[5] !== 2010 + yx) return;   // год в 10-м знаке должен совпасть
      add(r[2], r[3], r[4], r[5]);
    }));
    (vinData.m && vinData.m[s.slice(0, 3)] || []).forEach(([mk, t, bi, mi, y]) => { for (let i = 0; i < 17; i++) if (mk[i] !== '.' && mk[i] !== s[i]) return; add(t, bi, mi, y); });
    const r = vinData.v[s.slice(0, 8) + s[9]]; if (r) add(r[0], r[1], r[2], r[3]);
    const r8 = vinData.v8 && vinData.v8[s.slice(0, 8)], YC = 'ABCDEFGHJKLMNPRSTVWXY123456789', yi = YC.indexOf(s[9]);
    if (r8 && yi >= 0) [1980 + yi, 2010 + yi].forEach(y => { if (r8[3].includes(y)) add(r8[0], r8[1], r8[2], y); });
    const q7 = !out.length && vinData.f7y && vinData.f7y[s.slice(0, 7) + s[9]]; if (q7) add(q7[0], q7[1], q7[2], q7[3]);
    const r7 = !out.length && vinData.f7 && vinData.f7[s.slice(0, 7)];
    if (r7 && yi >= 0) [1980 + yi, 2010 + yi].forEach(y => { if (r7[3].includes(y)) add(r7[0], r7[1], r7[2], y); });
    if (!out.length && s.slice(0, 3) === 'VBK' && yi >= 0) ktmRule(s, yi).forEach(c => add(c.t, c.bi, c.mi, c.y));
    if (!out.length && s.slice(0, 3) === 'LCE' && yi >= 0) cfRule(s, yi).forEach(c => { add(c.t, c.bi, c.mi, c.y); const o = out[out.length - 1]; if (o && !o.guess && !c.sure) { o.guess = true; o.label += lang === 'ua' ? ' (ймовірно)' : ' (вероятно)'; } });
    if (!out.length && vinData.g && yi >= 0) {
      // VIN нет в образцах: модели с тем же кодом модели в VIN (поз. 1–7, 1–6, 1–5), у которых есть такой год — «ймовірно»
      const cy = new Date().getFullYear(), ys = [2010 + yi, 1980 + yi].filter(y => y <= cy + 1);
      for (const L of s.slice(0, 3) === 'LCE' ? [7, 6] : [7, 6, 5]) {   // CFMOTO: знаки 5–6 – двигатель, по 5 знакам кубатура не видна
        const labs = vinData.g[s.slice(0, L)]; if (!labs) continue;
        const c = [];
        labs.forEach(k => { const [t, bi, mi] = k.split('|'); ys.forEach(y => { if (hasY(t, +bi, +mi, y) && vinData.ky[k]) c.push([t, +bi, +mi, y]); }); });
        if (c.length && c.length <= 6) { c.forEach(([t, bi, mi, y]) => { add(t, bi, mi, y); const o = out[out.length - 1]; if (o && o.mi === mi && !o.guess) { o.guess = true; o.label += lang === 'ua' ? ' (ймовірно)' : ' (вероятно)'; } }); break; }
      }
    }
    if (!out.length && vinData.w && vinData.w[s.slice(0, 3)] && yi >= 0) {
      // год по VIN неоднозначен (1997/2027): берём ближе к известным годам этого кода модели, иначе — не позже текущего года
      const ky = []; const p8 = s.slice(0, 8);
      if (vinData.v8 && vinData.v8[p8]) ky.push(...vinData.v8[p8][3]);
      (vinData.m[s.slice(0, 3)] || []).forEach(([mk, , , , yy]) => { if (mk.slice(3, 8).split('').every((c, i) => c === '.' || c === s[3 + i])) ky.push(yy); });
      const c1 = 1980 + yi, c2 = 2010 + yi, dist = c => ky.length ? Math.min(...ky.map(q => Math.abs(q - c))) : 0;
      const y = (c2 <= new Date().getFullYear() && (!ky.length || Math.max(...ky) >= c2 - 15)) ? c2 : c1;
      vinData.w[s.slice(0, 3)].forEach(([t, bi, my], wi) => { if (wi > 0 && my && y < my - 1) return; if (idx[t] && idx[t][bi]) out.push({t, bi, mi: null, y, brandOnly: true, label: idx[t][bi][0] + ' · ' + y + ' — ' + (lang === 'ua' ? 'оберіть модель' : 'выберите модель')}); });
    }
  }
  return out;
}

// Расшифровка VIN группы KTM (KTM / Husqvarna / GasGas / Husaberg) по схеме производителя (NHTSA vPIC):
// 4–5 линейка модели, 7 — такт (2/4), 10 — год, 12 — объём двигателя
const KTMR = {
  MX: ['KTM', /^SX(-F)?\b/], SX: ['KTM', /^SX(-F)?\b/], MR: ['KTM', /^SX\b/],
  XC: ['KTM', /^(XC|XC-F)\b(?!-W)(?! 525)/], XW: ['KTM', /^(XC-W|EXC)\b/],
  EX: ['KTM', /^(EXC|EXC-F)\b/], GS: ['KTM', /^(EXC|EXC-F)\b/], RF: ['KTM', /^(EXC|EXC-F)\b/], RA: ['KTM', /^(EXC|EXC-F|Rally)\b/],
  FR: ['KTM', /^Freeride\b/], E1: ['KTM', /^Freeride E/],
  LE: ['KTM', /^Enduro\b/], L1: ['KTM', /^Enduro\b/], LS: ['KTM', /^SMC\b/], LD: ['KTM', /^Duke\b/],
  J1: ['KTM', /^Enduro\b/], J2: ['KTM', /^SMC\b/], JG: ['KTM', /^(Duke|Adventure)\b/], JP: ['KTM', /^Duke\b/],
  JU: ['KTM|Husqvarna', /^(Duke|Svartpilen|Vitpilen)\b/], JY: ['KTM', /^RC\b(?!8)/],
  TU: ['KTM', /^Duke\b/], TS: ['KTM', /^(Adventure|SMT|Supermoto)\b/], TR: ['KTM', /^Adventure\b/], TV: ['KTM', /^Duke\b/],
  VD: ['KTM', /^Super Duke\b/], VA: ['KTM', /^Adventure\b/], VS: ['KTM', /^(Supermoto|SMT)\b/],
  V1: ['KTM', /^Adventure\b/], V2: ['KTM', /^Adventure\b/], V4: ['KTM', /^Adventure\b/],
  V3: ['KTM', /^Super Duke\b(?!.*GT)/], V6: ['KTM', /^Super Duke\b.*GT/], V5: ['KTM', /^Super Adventure\b/], V7: ['KTM', /^Super Adventure\b/],
  V8: ['KTM', /^Super Adventure\b/], V9: ['KTM', /^Super Adventure\b/], VR: ['KTM', /^RC ?8/],
  UX: ['Husqvarna', /^(TC|FC|TE|FE|TX|FX)\b/], UC: ['Husqvarna', /^(TC|FC|TE|FE|TX|FX)\b/], UT: ['Husqvarna', /^(TC|FC|TE|FE|TX|FX)\b/],
  UA: ['Husqvarna', /^(TE|FE)\b/], UE: ['Husqvarna', /^(Enduro|701)\b/], US: ['Husqvarna', /^(Supermoto|701)\b/],
  UF: ['Husqvarna', /^(Svartpilen|Vitpilen)\b/], UN: ['Husqvarna', /^(Svartpilen|Norden)\b/], UV: ['Husqvarna', /^Vitpilen\b/],
  UP: ['Husqvarna', /^Vitpilen\b/], UB: ['Husqvarna', /^Svartpilen\b/],
  GA: ['Gas Gas', /^MC\b/], GB: ['Gas Gas', /^EX\b/], GC: ['Gas Gas', /^EC\b/], GD: ['Gas Gas', /^ES\b/], GX: ['Gas Gas', /^(MC|EC|EX)\b/],
  GE: ['Gas Gas', /^SM\b/], HT: ['Husaberg', /^(FE|FC|FS|TE|FX)\b/], HA: ['Husaberg', /^(FE|FC|FS|TE|FX)\b/]
};
const hasY = (t, bi, mi, y) => { const rr = vinData && vinData.ky && vinData.ky[t + '|' + bi + '|' + mi]; return !rr || rr.some(([a, b]) => a <= y && y <= b); };
const CC4 = [[0, 249], [250, 350], [350, 399], [400, 499], [500, 539], [540, 569], [570, 599], [600, 799], [800, 899], [900, 9999]];
const CC2 = [[0, 124], [125, 200], [201, 250], [251, 349]];
function ktmRule(s, yi) {
  const r = KTMR[s.slice(3, 5)]; if (!r) return [];
  const st = s[6], d = +s[11]; if (isNaN(d)) return [];
  const rng = (st === '2' ? CC2 : CC4)[d]; if (!rng) return [];
  const c1 = 1980 + yi, c2 = 2010 + yi, y = c2 <= new Date().getFullYear() ? c2 : c1;
  const out = [], brands = r[0].split('|');
  Object.entries(idx).forEach(([t, bs]) => bs.forEach((b, bi) => {
    if (!brands.includes(b[0])) return;
    b[2].forEach((m, mi) => {
      if (!r[1].test(m)) return;
      let cc = +((m.match(/\b(\d{2,4})\b/) || [])[1] || 0); cc = {401: 373, 701: 693, 801: 799, 901: 889}[cc] || cc; if (!cc || cc < rng[0] || cc > rng[1]) return;
      if (r[0] === 'Gas Gas' && st === '4' && d === 1 && cc === 350) return;
      const four = /-F\b|\bF\b|4T|SX-F|EXC-F|XC-F|i\.e/.test(m) || /^(FC|FE|FS|FX|Duke|RC|Adventure|Super|SMC|Enduro|Supermoto|SMT|Svartpilen|Vitpilen|Norden|701|Freeride E)/.test(m);
      const two = /\b2T\b|TPI/.test(m) || /^(TC|TE|TX|XC-W)\b/.test(m) && !/\bF\b|4T/.test(m);
      if (st === '4' && r[0] === 'Gas Gas' && /^(MC|EC|EX)\b/.test(m) && !four) return; // MC 250 – 2T, MC 250 F – 4T
      if (st === '4' && two && !four) return;
      if (s.slice(3, 5) === 'SX' && st === '4' && y >= 2023 && (s[5] === 'K' && cc !== 250 || s[5] === 'P' && cc !== 350)) return; // SX-F 2023+: 6-й знак K – 250, P – 350
      if (st === '2' && four && !two) return;
      if (!hasY(t, bi, mi, y)) return;
      out.push({t, bi, mi, y});
    });
  }));
  return out.length <= 6 ? out : [];
}
// CFMOTO квадро/UTV: поз. 4–6 — линейка и двигатель (LDS CForce 400, LDT 450/520, LDU 600/625, LV1 1000, LVY 800/850, LE1 UForce 1000)
const CFR = {LDS: /^CForce 400\b/, FDS: /^CForce 400\b/, LDT: /^CForce (450|500|520|550)\b/, FDT: /^CForce (450|500|520|550)\b/, LDU: /^CForce (600|625)\b/, FDU: /^CForce (600|625)\b/,
  LV1: /^CForce 1000\b/, FV1: /^CForce 1000\b/, LVY: /^CForce (800|850)\b/, FVY: /^CForce (800|850)\b/, LE1: /^(ZForce Z10|UForce U10)\b/};
// знаки 6–8 — номер модели по таблице CFMOTO (NHTSA, часть 565, 2010–2027): [модель на сайте, с года, по год]
const CFID = {SZL: [/^CForce 400\b/], SZW: [/^CForce 400\b/], TZ1: [/^CForce 500\b/], TS5: [/^CForce 500\b/], TS9: [/^CForce 500\b/], UZX: [/^CForce 600 (?!.*Touring)/], UZL: [/^CForce 600 (?!.*Touring)/], UZA: [/^CForce 600 (?!.*Touring)/], UZ4: [/^CForce 600 (?!.*Touring)/],
  UZM: [/^CForce 600 .*Touring/], UZB: [/^CForce 600 .*Touring/], YZ2: [/^CForce 800( i\b|$)(?!.*(Touring|XC|Overland))/], YZ8: [/^CForce 800 XC/], YZS: [/^CForce 800 .*Touring/], '1Z5': [/^CForce 1000\b(?!.*Touring)/], '1ZS': [/^CForce 1000 .*Touring/],
  '1ZA': [/^UForce 1000 .*XL/, 2018, 2026], '1Z4': [/^ZForce 1000\b/], TZ5: [/^UForce 500\b/], UZ1: [/^UForce 600\b/], UZ9: [/^UForce 600\b/], UZ2: [/^ZForce 600\b/], YZ4: [/^UForce 800\b/], YZU: [/^UForce 800\b/], YZ1: [/^ZForce 800 (?!.*Trail)/], YZP: [/^ZForce 800 .*Trail/],
  '1ZG': [/^ZForce 950 .*Sport/, 2018, 2022], '1ZK': [/^ZForce 950 .*Sport/], '1ZH': [/^ZForce 950 .*Trail/], '1Z1': [/^ZForce Z10\b/], '1Z9': [/^UForce U10\b/], '1ZF': [/^UForce U10\b/]};
function cfRule(s, yi) {
  const c1 = 1980 + yi, c2 = 2010 + yi, y = c2 <= new Date().getFullYear() + 1 ? c2 : c1, best = {}, id = s.slice(5, 8);
  const ex = id === '1Z2' ? [s[3] === 'F' ? /^CForce 1000 .*Overland/ : /^UForce 1000\b(?!.*XL)/] : id === 'TZ7' ? [y <= 2022 ? /^ZForce 500\b/ : /^CForce 500\b/] : CFID[id];
  const pick = (re, sure) => Object.entries(idx).forEach(([t, bs]) => bs.forEach((b, bi) => {
    if (b[0] !== 'CFMOTO') return;
    b[2].forEach((m, mi) => {
      if (!re.test(m) || !hasY(t, bi, mi, y)) return;
      const cc = m.split(' ')[1], w = m.split(' ').length;
      if (!best[cc] || w < best[cc].w) best[cc] = {t, bi, mi, y, w, sure};
    });
  }));
  if (ex && (!ex[1] || (ex[1] <= y && y <= ex[2]))) pick(ex[0], true);
  if (!Object.keys(best).length && CFR[s.slice(3, 6)]) pick(CFR[s.slice(3, 6)], false);
  return Object.values(best);
}
// NHTSA vPIC: VIN американского рынка (Can-Am, Polaris, Arctic Cat, Yamaha/Honda/Kawasaki USA, Harley…)
const vpicCache = {};
const nb = x => String(x || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const tk = x => String(x || '').toLowerCase().replace(/-/g, ' ').match(/[a-z]+|\d+/g) || [];
async function vpicLook(raw) {
  const s = raw.toUpperCase().replace(/[\s\-]/g, '');
  if (s.length !== 17) return [];
  if (vpicCache[s]) return vpicCache[s];
  let x = null;
  try {
    const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), 6000);
    const r = await fetch('https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/' + s + '?format=json', {signal: ac.signal});
    clearTimeout(tm); x = (await r.json()).Results[0];
  } catch (e) { return []; }
  const y = +x.ModelYear, mt = tk(x.Model).filter(w => w.length > 1 || w === 'z'), se = tk(x.Series), cc = Math.round(+x.DisplacementCC || 0), out = [];
  if (!y || !mt.length) return vpicCache[s] = [];
  const mk = nb(x.Make).replace('brp', 'canam');
  for (const t of Object.keys(idx)) for (let bi = 0; bi < idx[t].length; bi++) {
    if (nb(idx[t][bi][0]) !== mk) continue;
    let d; try { d = (await getJSON('data/' + idx[t][bi][1]))[t]; } catch (e) { continue; }
    idx[t][bi][2].forEach((lab, mi) => {
      const lt = tk(lab);
      // модель (Raptor 700) или заводская серия (YFM700R → YFM 700 RSBG)
      const bySer = se.length > 1 && se.some(w => /^\d{2,}$/.test(w)) && se.every((w, i) => lt.includes(w) || (i === se.length - 1 && /^[a-z]$/.test(w) && lt.some(q => /^[a-z]{1,4}$/.test(q) && q[0] === w)));
      if (!mt.every(w => lt.includes(w)) && !bySer) return;
      const ys = (d[lab] || {}).y || []; if (!ys.includes(y)) return;
      const nums = lt.filter(w => /^\d+$/.test(w)).map(Number);
      let sc = lt.length - mt.length;
      if (cc) { const near = nums.some(n => Math.abs(n - cc) <= 25 || Math.abs(n - cc / 1000) < 0.05); if (!near) { if (nums.some(n => n >= 50)) return; sc += 3; } }
      out.push({t, bi, mi, y, sc, label: idx[t][bi][0] + ' ' + lab + ' ' + y});
    });
  }
  out.sort((a, b) => a.sc - b.sc);
  return vpicCache[s] = out.slice(0, 6);
}
function showSug() {
  const raw = $('qs').value.trim(), q = nz(raw);
  if (q.length < 2) { $('sug').hidden = true; return; }
  const looksVin = /^[A-Za-z0-9][A-Za-z0-9 \-]{5,19}$/.test(raw) && /\d{4,}/.test(raw) && /[A-Za-z]/.test(raw);
  if (looksVin && !vinData && !vinLoading) { vinLoading = true; getJSON('data/vin.json').then(d => { vinData = d; showSug(); }).catch(() => {}); }
  const vh = looksVin ? vinLook(raw) : [];
  const s17 = raw.replace(/[\s\-]/g, '');
  if (looksVin && s17.length === 17 && !vh.some(h => !h.brandOnly && !h.guess)) {   // точного кода нет: спрашиваем базу NHTSA, её ответ важнее догадки
    vpicLook(s17).then(vp => { if (vp.length && $('qs').value.trim() === raw) { window._vinHits = vp; $('sug').innerHTML = vp.map((m, i) => `<button data-v="${i}">${esc(m.label)}<small>${lang === 'ua' ? 'за VIN' : 'по VIN'}</small></button>`).join(''); $('sug').hidden = false; } });
  }
  if (looksVin && vinData && !vh.length && raw.replace(/[\s\-]/g, '').length >= 8) {
    $('sug').innerHTML = `<div class="nf">${lang === 'ua'
      ? '<b>За цим VIN / номером рами модель не знайшли.</b> Оберіть тип, марку, модель і рік у підборі нижче — або напишіть менеджеру, підберемо вручну.'
      : '<b>По этому VIN / номеру рамы модель не нашли.</b> Выберите тип, марку, модель и год в подборе ниже — или напишите менеджеру, подберём вручную.'}<div class="nfb"><button type="button" data-go="types">${lang === 'ua' ? 'Обрати в підборі' : 'Выбрать в подборе'}</button>${MANAGER ? `<a href="${MANAGER}" target="_blank" rel="noopener">${lang === 'ua' ? 'Написати менеджеру' : 'Написать менеджеру'}</a>` : ''}</div></div>`;
    $('sug').hidden = false; track('podbor_vin_not_found', {query: raw}); return;
  }
  if (vh.length) {
    window._vinHits = vh;
    $('sug').innerHTML = vh.slice(0, 6).map((m, i) => `<button data-v="${i}">${esc(m.label)}<small>${lang === 'ua' ? 'за VIN / номером рами' : 'по VIN / номеру рамы'}</small></button>`).join('');
    $('sug').hidden = false; return;
  }
  if (!allModels.length) { $('sug').innerHTML = `<button disabled>${lang === 'ua' ? 'Завантаження…' : 'Загрузка…'}</button>`; $('sug').hidden = false; return; }
  let hits = allModels.filter(m => m.k2.includes(q) || m.k.includes(q));
  if (!hits.length) { const tk = raw.split(/[\s,\/]+/).map(nz).filter(Boolean); if (tk.length > 1) hits = allModels.filter(m => tk.every(x => m.k.includes(x))); }
  hits = hits.slice(0, 12);
  const tn = t => (TYPES.find(x => x[0] === t) || [, t, t])[lang === 'ua' ? 1 : 2];
  $('sug').innerHTML = hits.length ? hits.map((m, i) => `<button data-i="${allModels.indexOf(m)}">${esc(m.label)}<small>${esc(tn(m.t))}</small></button>`).join('') : `<button disabled>${lang === 'ua' ? 'Нічого не знайдено' : 'Ничего не найдено'}</button>`;
  $('sug').hidden = false;
}
function loadRecent() { try { recent = JSON.parse(localStorage.getItem('podbor_recent') || '[]'); } catch (e) { recent = []; } }
function saveRecent() {
  if (st.y == null) return;
  const item = {t: st.t, b: idx[st.t][st.b][0], m: models()[st.m], y: st.y, label: $('rT').textContent};
  recent = [item, ...recent.filter(r => r.label !== item.label)].slice(0, 5);
  try { localStorage.setItem('podbor_recent', JSON.stringify(recent)); } catch (e) {}
}
function drawRecent() {
  $('rec').innerHTML = recent.length ? `<span>${lang === 'ua' ? 'Нещодавно:' : 'Недавно:'}</span>` + recent.map((r, i) => `<span class="rc"><button data-r="${i}">${esc(r.label)}</button><button class="rx" data-rx="${i}" aria-label="${lang === 'ua' ? 'Видалити' : 'Удалить'}">✕</button></span>`).join('') : '';
}
// analytics: Microsoft Clarity + GA4 (if present on the page)
function track(ev, data) {
  try {
    if (window.clarity) { window.clarity('event', ev); if (data) for (const k in data) window.clarity('set', 'podbor_' + k, String(data[k]).slice(0, 100)); }
    if (window.gtag) window.gtag('event', ev, data || {});
    else if (window.dataLayer) window.dataLayer.push(Object.assign({event: ev}, data || {}));
  } catch (e) {}
}
function vehicle() { try { return idx[st.t][st.b][0] + ' ' + models()[st.m] + ' ' + st.y; } catch (e) { return ''; } }
function code(c) { return '00-' + String(c).padStart(8, '0'); }
// short name for the list: removes only the list of vehicles (make + models/years), keeps every descriptive word
const MAKES = ["harley-davidson", "royal enfield", "piaggio-vespa", "bombardier", "arctic cat", "speed gear", "moto guzzi", "tm racing", "mv agusta", "husqvarna", "kawasaki", "kreidler", "malaguti", "zongshen", "shineray", "musstang", "husaberg", "piaggio", "benzhou", "ski-doo", "italjet", "aprilia", "hm-moto", "hyosung", "cf moto", "polaris", "sea-doo", "victory", "gas gas", "benelli", "peugeot", "pegasus", "longjia", "brixton", "triumph", "baotian", "longbo", "keeway", "gasgas", "mz-muz", "yamaha", "linhai", "qingqi", "gilera", "can am", "indian", "luxxon", "ducati", "fantic", "daelim", "rivero", "cagiva", "suzuki", "jonway", "jiajue", "loncin", "jmstar", "sherco", "cfmoto", "can-am", "simson", "jinlun", "harley", "lifan", "bajaj", "rieju", "dnepr", "vespa", "minsk", "e-max", "kymco", "honda", "e-ton", "spark", "sachs", "forte", "buell", "derbi", "geon", "kayo", "ural", "aeon", "puch", "jawa", "goes", "beta", "tgb", "sym", "evt", "ktm", "swm", "ajp", "bmw", "mbk", "cpi", "lml", "pgo", "utv", "atv", "izh", "bse", "tm"];
const MAKE_RE = new RegExp('^(?:' + MAKES.map(m => m.replace(/[.*+?^${}()|[\]\\/-]/g, '\\$&').replace(/ /g, '\\s+')).join('|') + ')(?![a-z0-9])', 'i');
const CYR = /[А-Яа-яІіЇїЄєҐґ]/;
const FILL = new Set(['всі', 'усі', 'все', 'моделі', 'модели', 'моделей', 'та', 'і', 'и', 'або', 'или', 'з', 'с', 'до', 'від', 'от', 'по', 'р.', 'рр.', 'року', 'года', 'роки', 'годы']);
const VEHW = new Set(['супорт', 'суппорт', 'сша', 'японія', 'япония', 'європа', 'европа', 'канада', 'австралія', 'австралия', 'лівий', 'правий', 'левый', 'правый', 'ліва', 'права', 'левая', 'правая', 'ліві', 'праві', 'левые', 'правые', 'зліва', 'справа', 'слева', 'лів', 'пр', 'лев']);
const LINK = new Set(['для', 'до', 'на', 'під', 'моделі', 'моделей', 'мотоцикла', 'мотоциклів', 'мото', 'техніки', 'для:', 'к', 'модели', 'мотоциклов']);
function shortName0(n, brand, art) {
  if (!n || !brand) return n;
  const low = n.toLowerCase(), b = brand.toLowerCase();
  let at = -1, i = low.indexOf(b);
  while (i >= 0) { const pre = i ? low[i - 1] : ' ', post = low[i + b.length] || ' ';
    if (!/[a-z0-9\-.\/]/.test(pre) && !/[a-z0-9\-]/.test(post)) at = i; i = low.indexOf(b, i + 1); }   // «BTZ10S-BS»: бренд внутри кода не считается
  if (at < 0 && art) {                      // brand misspelt in the name («Tourrmax»): take the word right before the article
    const j = low.lastIndexOf(String(art).toLowerCase());
    if (j > 0) { const m = n.slice(0, j).match(/([A-Za-z][\w.&'-]*\s+)$/); if (m && MAKE_RE.test(m[1])===false) at = j - m[1].length; else if (/[,;]\s*$/.test(n.slice(0, j))) at = j; }
  }
  if (at <= 0) return n;
  const head = n.slice(0, at);
  let tail = n.slice(at).trim();
  // brand + code written before the vehicles («… Ferodo FCD0135/1, Honda CBF 600 …»): drop the vehicle list after the code
  const tv = tail.match(/,\s*/g) ? [...tail.matchAll(/,\s*/g)].find(m => MAKE_RE.test(tail.slice(m.index + m[0].length))) : null;
  if (tv) { const after = tail.slice(tv.index + tv[0].length); const keep = (after.match(/(?:^|[\s,])([а-яіїєґё][а-яіїєґё/-]*(?:\s+[а-яіїєґё/-]+)*)\s*$/i) || [])[1]; tail = tail.slice(0, tv.index).trim() + (keep ? ' ' + keep : ''); if (!head.trim()) return tail === n ? n : tail; }
  const tailCut = !!tv;
  const out = []; let skip = false, k = 0, removed = false;
  while (k < head.length) {
    const rest = head.slice(k);
    const ws = rest.match(/^\s+/); if (ws) { out.push(' '); k += ws[0].length; continue; }
    const m = rest.match(MAKE_RE);
    if (m && (k === 0 || /[\s,(/;]/.test(head[k - 1]))) {
      while (out.length && (out[out.length - 1] === ' ' || LINK.has(out[out.length - 1].toLowerCase()))) out.pop();
      skip = true; removed = true; k += m[0].length; continue;
    }
    const tok = rest.match(/^\S+/)[0];
    if (skip) {
      const next = rest.slice(tok.length).match(/^\s*(\S+)/);
      const isUnit = next && (/^(мм|см|шт|ланок|зуб|зубів|т|л)(?![а-яіїєґ])/i.test(next[1]) || /^(отв[оі]р|отверст|кільц|кольц)/i.test(next[1]));
      // piston / size groups in brackets — «(STD+0,01 мм=54,95 мм)», «(54,50 мм=+0,50)», «(13.0:1)» — always stay in the name
      if (tok[0] === '(') {
        const e = rest.indexOf(')'), g = e > 0 ? rest.slice(0, e + 1) : rest;
        const cw = (g.match(/[А-Яа-яІіЇїЄєҐґ'’]+/g) || []).map(w => w.toLowerCase()).filter(w => !FILL.has(w) && !VEHW.has(w));
        if (/\d\s*(мм|mm)(?![a-zа-яіїєґ0-9])|\d:1|STD|\d\s*[xх×]\s*\d+(?:[.,]\d+)?\s*[xх×]\s*\d/i.test(g) || (cw.length && e > 0)) { out.push(g); k += g.length; skip = !/мм|mm|:1|STD/i.test(g) && !cw.length; continue; }
        if (e > 0) { k += g.length; continue; }          // «(YZ 450F, YZ 450F)», «(США)» — список моделей, убираем целиком
      } else if (tok.indexOf('(') > 0) { k += tok.indexOf('('); continue; }   // «2007-2017(22,99X…»
      if (!skip) { out.push(tok); k += tok.length; continue; }
      if ((!CYR.test(tok) || FILL.has(tok.toLowerCase().replace(/[,;]$/, '')) || VEHW.has(tok.toLowerCase().replace(/[().,;:]/g, ''))) && !(isUnit && /\d/.test(tok))) { k += tok.length; continue; }
      skip = false;
    }
    out.push(tok); k += tok.length;
  }
  if (!removed && !tailCut) {
    // no make written («… YZ 250/450F 2009-2024; WR 250/450F …, Polisport …»): leading words + only a model/year list before the brand
    const mt = head.match(/^((?:[^\sA-Za-z0-9(]+\s+)+)(.*)$/);
    if (!mt) return n;
    const rest = mt[2];
    const cyr = (rest.match(/[А-Яа-яІіЇїЄєҐґЁё]{2,}[.,;)]*/g) || []).filter(w => !FILL.has(w.toLowerCase().replace(/[.,;)]+$/, '')));
    if (cyr.length || !/[A-Za-z]/.test(rest) || !/\d/.test(rest)) return n;
    const dim = (rest.match(/\d+(?:[.,]\d+)?(?:\s*[xх×]\s*\d+(?:[.,]\d+)?)+\s*мм/i) || [''])[0];
    return (mt[1].trim().replace(/[,;:]+$/, '') + (dim ? ' ' + dim : '') + ' ' + tail).replace(/\s{2,}/g, ' ');
  }
  let s = out.join('').replace(/\s*[,;]\s*(?=[,;]|$)/g, '').replace(/\(\s*\)/g, '').replace(/\s+,/g, ',').replace(/[,;\s]+$/, '').replace(/\s{2,}/g, ' ').trim();
  while ((s.match(/\(/g) || []).length > (s.match(/\)/g) || []).length) s = s.slice(0, s.lastIndexOf('(')).replace(/[,;\s]+$/, '');
  if (!s) return n;
  return s + ' ' + tail;
}

// brake pads etc.: position (передні / задні / ліві / праві) can differ per vehicle — take the one written before the selected model
const POS_RE = new RegExp('(?<![а-яіїєґА-ЯІЇЄҐ])(?:(?:(?:передні|передня|передній|переднє)|(?:передние|передняя|передний|переднее))\\s*\\/\\s*(?:(?:задні|задня|задній|заднє)|(?:задние|задняя|задний|заднее))|(?:(?:передні|передня|передній|переднє)|(?:задні|задня|задній|заднє)|(?:передние|передняя|передний|переднее)|(?:задние|задняя|задний|заднее))(?:\\s+(?:ліві|ліва|лівий|ліве|праві|права|правий|праве|левые|левая|левый|правые|правая|правый))?|перед[-\\s]+(?:ліві|ліва|лівий|ліве|праві|права|правий|праве|левые|левая|левый|правые|правая|правый))(?![а-яіїєґА-ЯІЇЄҐ])', 'gi');
function posFor(n, model) {
  const all = [...n.matchAll(POS_RE)];
  if (!all.length) return null;
  if (all.length === 1) return all[0][0];
  if (!model) return null;
  const re = new RegExp(model.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*'), 'i');
  const mm = n.match(re); if (!mm) return null;
  let pos = null; for (const p of all) if (p.index < mm.index) pos = p[0];
  return pos;
}
// JT JTR… — задня сталева зірка
function steelName(n, brand) {
  if (!/\bJTR\d/i.test(n) || /стал|алюмін|алюмин/i.test(n)) return n;
  const w = lang === 'ua' ? 'сталева' : 'стальная';
  const i = brand ? n.toLowerCase().lastIndexOf(brand.toLowerCase() + ' jtr') : -1;
  return i > 0 ? n.slice(0, i).trimEnd() + ' ' + w + ' ' + n.slice(i) : n;
}
// JT …SC — самоочисна зірка (Self-Cleaning)
function scName(n, brand) {
  n = steelName(n, brand);
  if (!/\bJT[A-Z]*\d[\w.]*SC\b/i.test(n) || /самоочи/i.test(n)) return n;
  const w = lang === 'ua' ? 'самоочисна' : 'самоочищающаяся';
  const i = brand ? n.toLowerCase().lastIndexOf(brand.toLowerCase() + ' jt') : -1;
  return i > 0 ? n.slice(0, i).trimEnd() + ' ' + w + ' ' + n.slice(i) : n;
}
// JT …RB — передня зірка з гумовим демпфером
function rbName(n, brand) {
  n = scName(n, brand);
  if (!/\bJT[A-Z]*\d[\w.]*RB\b/i.test(n) || /гумк|резинк|демпф/i.test(n)) return n;
  const w = lang === 'ua' ? 'з гумкою' : 'с резинкой';
  const i = brand ? n.toLowerCase().lastIndexOf(brand.toLowerCase() + ' jt') : -1;
  return i > 0 ? n.slice(0, i).trimEnd() + ' ' + w + ' ' + n.slice(i) : n;
}
// JT JTA… — алюмінієва зірка
function aluName(n, brand) {
  n = rbName(n, brand);
  if (!/\bJTA\d/i.test(n) || /алюмін|алюмин/i.test(n)) return n;
  const w = lang === 'ua' ? 'алюмінієва' : 'алюминиевая';
  const i = brand ? n.toLowerCase().lastIndexOf(brand.toLowerCase() + ' jta') : -1;
  return i > 0 ? n.slice(0, i).trimEnd() + ' ' + w + ' ' + n.slice(i) : n.replace(/(\bJT\s+)?\bJTA/i, w + ' $&');
}
// отметка связи «передние / задние» (колодки, диски, ремкомплекты суппорта)
const isPosMk = mk => /^(D?P[2LRX]*Z?\d?|D?Z[LRX]?|SG)$/.test((mk || '').split('|')[0]);
// тормозные колодки: в списке только тип, бренд и артикул — без марок и моделей из названия товара
function padName(n, brand, model, art, mk) {
  // направляющие колодок: «передня / задня» и артикул, без моделей
  const gd = /^\s*((?:напрямн|направляющ)\S*\s+(?:гальмівної|тормозной)\s+колодки)(?![а-яіїєґ])/i.exec(n), gi = gd && brand ? n.toLowerCase().lastIndexOf(brand.toLowerCase()) : -1;
  if (gi > 0) {
    const all = [...new Set([...n.slice(0, gi).matchAll(POS_RE)].map(x => x[0].toLowerCase()))], p = posFor(n, model);
    return gd[1] + (p ? ' ' + p.toLowerCase() : all.length ? ' ' + all.join(' / ') : '') + ' ' + n.slice(gi).trim();
  }
  if (!/^\s*(?:гальмівні\s+колодки|тормозные\s+колодки|колодки\s+тормозные|колодки\s+гальмівні)(?![а-яіїєґ])/i.test(n)) return null;
  const low = n.toLowerCase(), a = String(art || '').toLowerCase(), b = (brand || '').toLowerCase();
  const j = a ? low.lastIndexOf(a) : -1;
  let at = b ? low.lastIndexOf(b, j > 0 ? j : undefined) : -1;
  if (at > 0 && j > 0 && j - at - b.length > 12) at = -1;
  if (at <= 0 && j > 0) { const m = n.slice(0, j).match(/([A-Za-z][\w.&'-]*\s+)$/); at = m && !MAKE_RE.test(m[1]) ? j - m[1].length : j; }
  if (at <= 0) return null;
  const head = n.slice(0, at), ua = lang === 'ua';
  const kind = (head.match(/(?<![а-яіїєґ])(барабанні|барабанные|металокерамічні|металлокерамические|стоянкове гальмо|стояночный тормоз)(?![а-яіїєґ])/i) || [''])[0].toLowerCase();
  let pos = '';
  if (!isPosMk(mk)) {                       // отметки нет: положение из названия
    const p = posFor(n, model), all = [...head.matchAll(POS_RE)].map(x => x[0]).join(' ');
    const fr = /перед/i.test(all), re = /задн/i.test(all);
    pos = p ? p.toLowerCase().replace(/\s*\/\s*/, ' / ') : fr && re ? (ua ? 'передні / задні' : 'передние / задние') : '';
  }
  const t = /гальмо|тормоз$/.test(kind) ? (/^SG/.test(mk || '') ? '' : ' (' + kind + ')') : kind ? ' ' + kind : '';
  return (ua ? 'Гальмівні колодки' : 'Тормозные колодки') + (pos ? ' ' + pos : '') + t + ' ' + n.slice(at).trim();
}
function shortName(n, brand, model, art, mk) {
  const pn = padName(n, brand, model, art, mk);
  if (pn) return pn;
  const s = shortName0(n, brand, art);
  if (s === n) return n;
  const all = [...n.matchAll(POS_RE)];
  if (all.length < 2) return s;             // single position word stays in the name as written
  const wbr = /диск|супорт|суппорт|колодк/i.test(n) && /гальм|тормоз/i.test(n) && isPosMk(mk);   // положение показывает отметка
  if (!posFor(n, model) && !wbr) return n;  // can't tell which position fits this vehicle: show the full name
  const at = s.length - (n.length - n.toLowerCase().lastIndexOf(brand.toLowerCase()));
  const head = s.slice(0, at).replace(POS_RE, '').replace(/\s*,\s*(?=,|$)/g, '').replace(/[,\s]+$/, '').replace(/\s{2,}/g, ' ').trim();
  const pz = wbr ? '' : posFor(n, model).toLowerCase() + ' ';
  return head + ' ' + pz + s.slice(at).trim();
}
// колодки/диски: позиція (перед/зад) береться з каталогу для цієї моделі, а не з назви товару
function posFix(n, mk) {
  // колодки, тормозные диски, ремкомплекты суппорта: позицию (перед/зад) показывает отметка связи по каталогу, из названия её убираем
  const wb = /підшипник|подшипник/i.test(n) && /колес/i.test(n);
  if (!wb && (!/колодк|диск|супорт|суппорт/i.test(n) || !/гальм|тормоз/i.test(n))) return n;
  // убираем только если у связи есть отметка позиции — иначе клиент не узнает, перед это или зад
  if (!isPosMk(mk)) return n;
  if (wb) return n.replace(/\s*(переднього\s*(?:\/|та|і|и)\s*заднього|переднего\s*(?:\/|и)\s*заднего|переднього|заднього|переднего|заднего|передніх|задніх|передних|задних|передні\s*(?:\/|та|і)\s*задні|передние\s*(?:\/|и)\s*задние|передні|задні|передние|задние|передній|задній|передний|задний)(?=[\s,]|$)/gi, '').replace(/\s{2,}/g, ' ');
  return n.replace(/\s+(передні\s*(?:\/|та|і|и)\s*задні|передние\s*(?:\/|и)\s*задние|передній\s*(?:\/|та|і)\s*задній|передний\s*(?:\/|и)\s*задний|передні|задні|передние|задние|передній|задній|передний|задний)(?=[\s,]|$)/i, '').replace(/\s{2,}/g, ' ');
}
const posLabel = p => { const t = p.replace(/\s*\/\s*/, ' / ').replace(/\s+/g, ' ').toLowerCase(); return t[0].toUpperCase() + t.slice(1); };
function url(u) { return lang === 'ru' ? u.replace('evermoto.com.ua/', 'evermoto.com.ua/ru/') : u; }
function render() {
  const t = tr();
  $('tTitle').textContent = t.title; $('qs').placeholder = lang === 'ua' ? 'Пошук: cbf 1000, mt-07 або VIN / номер рами' : 'Поиск: cbf 1000, mt-07 или VIN / номер рамы'; $('scanh').innerHTML = isDesk() ? (lang === 'ua' ? 'Кнопка <b>VIN</b> — оберіть фото або скан техпаспорта (JPG, PNG, PDF), або вставте картинку в поле пошуку Ctrl+V' : 'Кнопка <b>VIN</b> — выберите фото или скан техпаспорта (JPG, PNG, PDF), или вставьте картинку в поле поиска Ctrl+V') : (lang === 'ua' ? 'Кнопка <b>VIN</b> — скануйте VIN з техпаспорта або рами камерою телефона' : 'Кнопка <b>VIN</b> — сканируйте VIN из техпаспорта или с рамы камерой телефона'); $('tSub').textContent = t.sub;
  $('lbB').textContent = t.b; $('lbM').textContent = t.m; $('s1').textContent = lang === 'ua' ? 'Тип техніки' : 'Тип техники'; $('s2').textContent = lang === 'ua' ? 'Марка, модель і рік' : 'Марка, модель и год';
  $('res').hidden = st.y == null;
  if (st.y == null) { $('body').innerHTML = ''; return; }
  const bk = [st.y, st.y];
  $('rT').textContent = `${idx[st.t][st.b][0]} ${models()[st.m].replace(/ \(.*\)$/, '')} ${bucketLabel(bk)}`;
  const cats = {}; items.forEach(i => cats[i.p[6]] = (cats[i.p[6]] || 0) + 1);
  const ql = q.toLowerCase();
  let list = items.filter(i => (!cat || i.p[6] === cat) && (!brandsSel.size || brandsSel.has(i.p[5])) && (!ql || (i.p[0] + ' ' + i.p[1] + ' ' + (i.p[8] || '')).toLowerCase().includes(ql)));
  list.sort(sort === 'up' ? (a, b) => a.p[2] - b.p[2] : sort === 'dn' ? (a, b) => b.p[2] - a.p[2] : (a, b) => rank(a.p[3]) - rank(b.p[3]) || a.src - b.src || a.p[2] - b.p[2]);
  $('rN').textContent = t.found(list.length); saveRecent(); drawRecent();
  if (!items.length) { $('body').innerHTML = `<div class="empty">${t.none}</div>`; return; }
  const TOP = ['Двигун та комплектуючі'], BOTTOM = ['Масла, технічні рідини', 'Аксесуари', 'Інструменти'];
  const w = c => TOP.includes(c) ? -100 + TOP.indexOf(c) : BOTTOM.includes(c) ? 100 + BOTTOM.indexOf(c) : 0;
  const cats2 = Object.entries(cats).sort((a, b) => w(a[0]) - w(b[0]) || b[1] - a[1]);
  const ban = `<div class="ban"><div class="bt">${lang === 'ua' ? 'Ви шукаєте для:' : 'Вы ищете для:'} <b>${esc($('rT').textContent)}</b><button class="x" id="reset">✕ ${lang === 'ua' ? 'Скинути' : 'Сбросить'}</button></div></div>`;
  const side = cats2.length < 2 ? '' : `<aside class="side"><h3>${lang === 'ua' ? 'Категорія' : 'Категория'}</h3><div class="cl">` +
    `<button data-c="" aria-pressed="${!cat}">${t.all}<i>${items.length}</i></button>` +
    cats2.map(([c, n]) => `<button data-c="${esc(c)}" aria-pressed="${cat === c}">${esc(c)}<i>${n}</i></button>`).join('') + '</div></aside>';
  const tools = `<div class="tools"><input id="q" type="search" placeholder="${t.search}" value="${esc(q)}"><select id="so"><option value="av" ${sort === 'av' ? 'selected' : ''}>${t.sAv}</option><option value="up" ${sort === 'up' ? 'selected' : ''}>${t.sUp}</option><option value="dn" ${sort === 'dn' ? 'selected' : ''}>${t.sDn}</option></select></div>`;
  const row = i => {
    const p = i.p, r = rank(p[3]);
    return `<div class="it"><span class="ph">${p[7] ? `<img src="https://evermoto.com.ua${esc(p[7])}" alt="" loading="lazy" width="104" height="104" onerror="this.remove()">` : ''}</span><a class="nm" href="${esc(url(p[4]))}"  title="${esc(lang === 'ua' ? p[0] : p[1])}">${esc(posFix(aluName(shortName(lang === 'ua' ? p[0] : p[1], p[5], models()[st.m], p[8], i.mk), p[5]), i.mk))}</a>
      <div class="buy"><span class="pr">${p[2] ? p[2].toLocaleString('uk-UA') + ' ₴' : (lang === 'ua' ? 'Ціну уточнюйте' : 'Цену уточняйте')}</span><a href="${esc(url(p[4]))}" data-hid="${p[9] || ''}">${t.buy}</a></div>
      <div class="meta">${i.mk ? `<span class="mk${(i.mk === '0' || /^L0/.test(i.mk)) ? ' s' : ''}">${esc(mkText(i.mk))}</span>` : ''}<span class="av ${r < 2 ? 'ok' : 'w'}">${esc(p[3])}</span>${i.p[8] ? `<span>${t.code} ${esc(i.p[8])}</span>` : ''}</div></div>`;
  };
  const PER = 5;
  let rowsHtml, moreBtn = '';
  if (!cat && cats2.length > 1) {          // «Усі»: grouped by category, a few items each
    rowsHtml = cats2.map(([c]) => {
      const g = list.filter(i => i.p[6] === c); if (!g.length) return '';
      return `<section class="grp"><button class="gh" data-c="${esc(c)}">${esc(c)} <i>${g.length}</i></button>` + g.slice(0, PER).map(row).join('') +
        (g.length > PER ? `<button class="gm" data-c="${esc(c)}">${lang === 'ua' ? 'Показати всі' : 'Показать все'} ${g.length} →</button>` : '') + '</section>';
    }).join('');
  } else {
    rowsHtml = list.slice(0, shown).map(row).join('');
    if (list.length > shown) moreBtn = `<button class="more" id="more">${t.more} (${list.length - shown})</button>`;
  }
  $('body').innerHTML = ban + `<div class="lay${side ? '' : ' one'}">${side}<div>` + tools + `<div class="list" id="list">${rowsHtml}</div>` + moreBtn + '</div></div>';
}
async function go() {
  setHash(); drawTypes(); drawBrands(); drawModels();
  try {
    if (st.b != null) { $('rT').textContent = tr().loading; await loadBrand(); }
    if (st.m != null && st.y == null) { const ys = gen().y; if (ys.length === 1) st.y = ys[0]; }
    drawYears(); setHash();
    if (st.y != null) { $('rT').textContent = tr().loading; await loadItems(); track(items.length ? 'podbor_vehicle' : 'podbor_no_items', {vehicle: vehicle(), type: st.t, items: items.length}); }
  } catch (e) { $('body').innerHTML = `<div class="empty">Помилка завантаження: ${esc(e.message)}</div>`; return; }
  render();
}
$('types').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st = {t: b.dataset.t, b: null, m: null, y: null}; cat = ''; q = ''; go(); });
$('sB').addEventListener('change', e => { st.b = e.target.value === '' ? null : +e.target.value; st.m = st.y = null; cat = ''; go(); });
$('sM').addEventListener('change', e => { st.m = e.target.value === '' ? null : +e.target.value; st.y = null; cat = ''; go(); });
$('sY').addEventListener('change', e => { if (e.target.value === '') { st.y = null; items = []; go(); return; } st.y = +e.target.value; cat = ''; q = ''; brandsSel.clear(); shown = 40; go(); });
$('body').addEventListener('click', e => {
  if (e.target.id === 'reset') { st = {t: st.t, b: null, m: null, y: null}; cat = ''; q = ''; brandsSel.clear(); go(); window.scrollTo(0, 0); return; }
  const c = e.target.closest('[data-c]'); if (c) { cat = c.dataset.c; track('podbor_category', {category: cat || 'all', vehicle: vehicle()}); brandsSel.clear(); shown = 40; render(); const r = document.querySelector('.lay'); if (r && (c.classList.contains('gh') || c.classList.contains('gm'))) r.scrollIntoView({block: 'start'}); return; }
  if (e.target.id === 'more') { shown += 40; render(); }
});
$('body').addEventListener('input', e => { if (e.target.id === 'q') { q = e.target.value; shown = 40; render(); const el = $('q'); el.focus(); el.setSelectionRange(q.length, q.length); } });
$('body').addEventListener('change', e => {
  if (e.target.id === 'so') { sort = e.target.value; render(); }
  if (e.target.dataset.br) { const b = e.target.dataset.br; e.target.checked ? brandsSel.add(b) : brandsSel.delete(b); shown = 40; render(); }
});
$('body').addEventListener('toggle', e => { if (e.target.dataset && e.target.dataset.k) (window._op || (window._op = {}))[e.target.dataset.k] = e.target.open; }, true);
let qsT; $('qs').addEventListener('input', () => { showSug(); clearTimeout(qsT); qsT = setTimeout(() => { const v = $('qs').value.trim(); if (v.length > 1 && !$('sug').querySelector('button[data-i]')) track('podbor_search_not_found', {query: v}); }, 1500); });
$('qs').addEventListener('focus', showSug);
function goVin(m) { track('podbor_vin', {query: $('qs').value, picked: m.label}); st = m.brandOnly ? {t: m.t, b: m.bi, m: null, y: null} : {t: m.t, b: m.bi, m: m.mi, y: m.y}; cat = ''; q = ''; brandsSel.clear(); $('qs').value = ''; $('sug').hidden = true; go(); }
$('qs').addEventListener('keydown', async e => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const raw = $('qs').value.trim();
  if (/\d{4,}/.test(raw) && /[A-Za-z]/.test(raw) && raw.replace(/[\s\-]/g, '').length >= 6) {
    if (!vinData) { try { vinData = await getJSON('data/vin.json'); } catch (er) {} }
    const h = vinLook(raw), full = h.filter(x => !x.brandOnly);
    const sure = full.filter(x => !x.guess); if (sure.length) { goVin(sure[0]); return; }
    const vp = await vpicLook(raw); if (vp.length) { goVin(vp[0]); return; }
    if (full.length) { goVin(full[0]); return; }
    if (h.length) { goVin(h[0]); return; }
    showSug(); return;
  }
  const b = $('sug').querySelector('button[data-i]'); if (b) b.click();
});
// --- сканування VIN з фото: штрихкод (BarcodeDetector) або розпізнавання тексту (Tesseract.js)
function vinCands(t) {
  const up = t.toUpperCase().replace(/[^A-Z0-9\-\n ]/g, ' '), out = [];
  const fix = w => w.replace(/[OQ]/g, '0').replace(/I/g, '1');
  const push = v => { if (v && !out.includes(v)) out.push(v); };
  const ok17 = v => /[A-Z]/.test(v) && /\d{5}$/.test(v);
  for (const line of up.split('\n')) {
    const c = line.replace(/[\s\-]/g, '');
    for (const cc of [c, fix(c)]) (cc.match(/[A-HJ-NPR-Z0-9]{17,}/g) || []).forEach(run => { for (let i = 0; i + 17 <= run.length; i++) { const w = run.slice(i, i + 17); if (ok17(w)) push(w); } });
    line.split(/\s+/).filter(w => /[A-Z]/.test(w) && /\d{4,}$/.test(w.replace(/-/g, '')) && w.replace(/-/g, '').length >= 8).forEach(push);
  }
  return out;
}
let tessP = null;
function loadTess() { return tessP || (tessP = new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'; sc.onload = () => ok(window.Tesseract); sc.onerror = no; document.head.appendChild(sc); })); }
// --- сканер VIN: живая камера с рамкой + автораспознавание; запасной вариант — фото
let tessW = null;
async function tessWorker() {
  if (tessW) return tessW;
  const T = await loadTess();
  tessW = await T.createWorker('eng');
  await tessW.setParameters({tessedit_char_whitelist: 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789-', tessedit_pageseg_mode: '6'});
  return tessW;
}
function prep(src, sx, sy, sw, sh) {   // обрезка, увеличение, ч/б, контраст
  const W = Math.min(2000, Math.max(900, sw * 2)), H = Math.round(sh * W / sw);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(src, sx, sy, sw, sh, 0, 0, W, H);
  const d = x.getImageData(0, 0, W, H), p = d.data; let mn = 255, mx = 0;
  for (let i = 0; i < p.length; i += 4) { const g = (p[i] * 3 + p[i + 1] * 6 + p[i + 2]) / 10; p[i] = g; if (g < mn) mn = g; if (g > mx) mx = g; }
  const k = 255 / Math.max(1, mx - mn);
  for (let i = 0; i < p.length; i += 4) { const g = (p[i] - mn) * k; p[i] = p[i + 1] = p[i + 2] = g; }
  x.putImageData(d, 0, 0); return c;
}
const DG = {O: '0', Q: '0', D: '0', I: '1', L: '1', Z: '2', S: '5', G: '6', B: '8', T: '7', A: '4'};
const CFG = ['0OQD', '1IL', '2Z', '5S', '6G', '8B', '7T', '4A', 'UV', 'MN', 'CG'];
const CF = (a, b) => CFG.some(g => g.includes(a) && g.includes(b));
function fuzzyVin(v) {   // исправление ошибок распознавания: код модели (1–8) по ближайшему известному, серийный номер — цифры
  if (v.length !== 17 || !vinData || !vinData.v8) return '';
  let tail = v.slice(11).replace(/[OQDILZSGBTA]/g, ch => DG[ch]);
  let best = null;
  for (const k in vinData.v8) {
    if (k.slice(0, 3) !== v.slice(0, 3)) continue;
    let d = 0; for (let i = 3; i < 8 && d < 2; i++) if (k[i] !== v[i]) d += CF(k[i], v[i]) ? 1 : 2;   // исправляем только похожие символы (0/O/D, 1/I/L, 8/B, 5/S…)
    if (d <= 1 && (!best || d < best[1])) best = [k, d];
  }
  const c = (best ? best[0] : v.slice(0, 8)) + v.slice(8, 11) + tail;
  return full(c) ? c : '';
}
const full = v => vinLook(v).some(h => !h.brandOnly);
const pickVin = c => c.find(full) || c.map(fuzzyVin).find(Boolean) || c.find(v => vinLook(v).length) || '';
async function readCanvas(cv) {
  let txt = '';
  try { if ('BarcodeDetector' in window) txt = (await new BarcodeDetector().detect(cv)).map(c => c.rawValue).join('\n'); } catch (e) {}
  let v = txt ? pickVin(vinCands(txt)) : '';
  if (v) return {vin: v, ok: true};
  const w = await tessWorker(); const r = await w.recognize(cv); const c = vinCands(r.data.text || '');
  v = pickVin(c); return v ? {vin: v, ok: true} : {vin: c[0] || '', ok: false};
}
async function scanFound(res) {
  closeCam();
  if (res.ok) {
    const h = vinLook(res.vin), g = h.find(x => !x.brandOnly); let f = g && !g.guess ? g : null;
    if (g && g.guess) { const vg = await vpicLook(res.vin); f = vg[0] || g; }
    if (f) { $('qs').value = res.vin; goVin(f); return; }
    const vp = await vpicLook(res.vin); if (vp.length) { $('qs').value = res.vin; goVin(vp[0]); return; }
    // відома лише марка: обираємо марку, показуємо VIN і підказку
    track('podbor_vin_nomodel', {vin: res.vin});
    if (h[0]) goVin(h[0]);
    $('qs').value = res.vin;
    const ua = lang === 'ua', br = h[0] ? h[0].label.split(' · ')[0] + ' ' + h[0].y : '';
    $('sug').innerHTML = `<div class="nf">${ua ? 'VIN розпізнано' : 'VIN распознан'}: <b>${res.vin}</b>${br ? ' — ' + br : ''}. ${ua ? 'Точної моделі за цим VIN поки немає в базі — оберіть модель у підборі нижче' : 'Точной модели по этому VIN пока нет в базе — выберите модель в подборе ниже'}${MANAGER ? (ua ? ' або <a href="' + MANAGER + '" target="_blank" rel="noopener">напишіть менеджеру</a>' : ' или <a href="' + MANAGER + '" target="_blank" rel="noopener">напишите менеджеру</a>') : ''}.</div>`;
    $('sug').hidden = false; return;
  }
  if (res.vin) { $('qs').value = res.vin; $('qs').focus(); showSug(); return; }
  $('sug').innerHTML = `<div class="nf">${lang === 'ua' ? 'Не вдалося прочитати VIN. Сфотографуйте VIN у техпаспорті або на рамі ближче, рівно і при хорошому світлі — або введіть вручну.' : 'Не удалось прочитать VIN. Сфотографируйте VIN в техпаспорте или на раме ближе, ровно и при хорошем свете — или введите вручную.'}</div>`; $('sug').hidden = false;
}
async function scanImage(file) {
  $('sug').innerHTML = `<button disabled>${lang === 'ua' ? 'Розпізнаю VIN на фото…' : 'Распознаю VIN на фото…'}</button>`; $('sug').hidden = false;
  track('podbor_vin_scan', {mode: 'photo'});
  if (!vinData) { try { vinData = await getJSON('data/vin.json'); } catch (e) {} }
  if (!tessW) { $('sug').innerHTML = `<button disabled>${lang === 'ua' ? 'Завантажую розпізнавання (лише перший раз)…' : 'Загружаю распознавание (только первый раз)…'}</button>`; try { await tessWorker(); } catch (e) {} $('sug').innerHTML = `<button disabled>${lang === 'ua' ? 'Розпізнаю VIN на фото…' : 'Распознаю VIN на фото…'}</button>`; }
  try {
    const bmp = /pdf$/i.test(file.type) || /\.pdf$/i.test(file.name || '') ? await pdfCanvas(file) : await createImageBitmap(file);
    let res = await readCanvas(prep(bmp, 0, 0, bmp.width, bmp.height));
    // фото целиком (техпаспорт) — VIN мелкий: читаем по горизонтальным полосам крупнее
    for (let i = 0; !res.ok && i < 7; i++) {
      const y0 = bmp.height * i * .125, h = bmp.height * .25;
      $('sug').innerHTML = `<button disabled>${lang === 'ua' ? 'Розпізнаю VIN на фото…' : 'Распознаю VIN на фото…'} ${i + 1}/7</button>`;
      const r2 = await readCanvas(prep(bmp, 0, y0, bmp.width, h));
      if (r2.ok || (!res.vin && r2.vin)) res = r2;
    }
    scanFound(res);
  } catch (e) { scanFound({vin: '', ok: false}); }
}
// скан техпаспорта в PDF: первая страница → картинка (pdf.js)
let pdfP = null;
function loadPdf() { return pdfP || (pdfP = import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs'; return m; })); }
async function pdfCanvas(file) {
  const lib = await loadPdf(); const doc = await lib.getDocument({data: await file.arrayBuffer()}).promise; const pg = await doc.getPage(1);
  const v1 = pg.getViewport({scale: 1}), sc = Math.min(3, 2600 / Math.max(v1.width, v1.height)) || 2, vp = pg.getViewport({scale: sc});
  const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
  await pg.render({canvasContext: c.getContext('2d'), viewport: vp}).promise; return c;
}
// компьютер (мышь, без сенсора): кнопка VIN сразу открывает выбор фото/скана — веб-камера для техпаспорта неудобна
function isDesk() { try { return matchMedia('(pointer:fine)').matches && !matchMedia('(any-pointer:coarse)').matches; } catch (e) { return false; } }
function camFail() {   // камера недоступна: выбор файла только по нажатию (иначе браузер блокирует окно)
  const ua = lang === 'ua';
  $('sug').innerHTML = `<div class="nf">${ua ? 'Камера недоступна. Оберіть фото або скан техпаспорта (JPG, PNG, PDF) — або вставте картинку в поле пошуку (Ctrl+V).' : 'Камера недоступна. Выберите фото или скан техпаспорта (JPG, PNG, PDF) — или вставьте картинку в поле поиска (Ctrl+V).'}<div class="nfb"><button type="button" data-pick="1">${ua ? 'Обрати файл' : 'Выбрать файл'}</button></div></div>`; $('sug').hidden = false;
}
let camStream = null, camLoop = false;
function closeCam() { camLoop = false; if (camStream) camStream.getTracks().forEach(t => t.stop()); camStream = null; const o = document.getElementById('ep-cam'); if (o) o.remove(); }
async function openCam() {
  tessWorker().catch(() => {}); // распознавание грузится заранее, пока клиент наводит камеру / выбирает фото
  if (isDesk()) { $('scanf').click(); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { $('scanc').click(); return; }
  const ua = lang === 'ua';
  const o = document.createElement('div'); o.id = 'ep-cam'; o.className = 'cam';
  o.innerHTML = `<video playsinline muted autoplay></video><div class="cf"><i></i></div><p class="ch">${ua ? 'Наведіть рамку на VIN у техпаспорті або на рамі мотоцикла' : 'Наведите рамку на VIN в техпаспорте или на раме мотоцикла'}</p><p class="cs" id="ep-cs">${ua ? 'Шукаю VIN…' : 'Ищу VIN…'}</p><div class="cb"><button type="button" data-c="photo">${ua ? 'Фото з галереї' : 'Фото из галереи'}</button><button type="button" data-c="x">${ua ? 'Закрити' : 'Закрыть'}</button></div>`;
  root.appendChild(o);
  o.addEventListener('click', e => { const b = e.target.closest('button[data-c]'); if (!b) return; if (b.dataset.c === 'x') closeCam(); else { closeCam(); $('scanf').click(); } });
  try { camStream = await navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: 'environment'}, width: {ideal: 1920}, height: {ideal: 1080}}, audio: false}); }
  catch (e) { closeCam(); camFail(); return; }
  const v = o.querySelector('video'); v.srcObject = camStream; await v.play().catch(() => {});
  track('podbor_vin_scan', {mode: 'camera'});
  if (!vinData) { try { vinData = await getJSON('data/vin.json'); } catch (e) {} }
  camLoop = true; let tries = 0, last = '';
  while (camLoop) {
    await new Promise(r => setTimeout(r, 400));
    if (!camLoop || !v.videoWidth) continue;
    // рамка: 86% ширины, 24% высоты по центру (как на экране)
    const vw = v.videoWidth, vh = v.videoHeight, sw = vw * .86, sh = Math.min(vh * .30, sw * .28);
    try {
      const res = await readCanvas(prep(v, (vw - sw) / 2, (vh - sh) / 2, sw, sh));
      if (!camLoop) break;
      if (res.ok) { scanFound(res); break; }
      tries++; if (res.vin) last = res.vin;
      const cs = document.getElementById('ep-cs');
      if (cs) cs.textContent = last ? (ua ? 'Бачу: ' : 'Вижу: ') + last + (ua ? ' — тримайте рівно…' : ' — держите ровно…') : (tries > 6 ? (ua ? 'Підійдіть ближче, тримайте рівно, без відблисків' : 'Подойдите ближе, держите ровно, без бликов') : (ua ? 'Шукаю VIN…' : 'Ищу VIN…'));
      if (tries > 25) { scanFound({vin: last, ok: false}); break; }
    } catch (e) { await new Promise(r => setTimeout(r, 800)); }
  }
}
$('scan').addEventListener('click', e => { tessWorker().catch(() => {}); openCam(); });
$('sug').addEventListener('click', e => { if (e.target.closest('button[data-pick]')) { e.stopPropagation(); $('scanf').click(); } }, true);
// вставка картинки (Ctrl+V) и перетаскивание фото/скана в поле поиска
const imgOf = l => [...(l || [])].map(x => x.getAsFile ? (x.kind === 'file' ? x.getAsFile() : null) : x).find(f => f && (/^image\//.test(f.type) || /pdf$/i.test(f.type) || /\.pdf$/i.test(f.name || '')));
root.addEventListener('paste', e => { const f = imgOf(e.clipboardData && e.clipboardData.items); if (f) { e.preventDefault(); scanImage(f); } });
$('qs').addEventListener('dragover', e => { e.preventDefault(); });
$('qs').addEventListener('drop', e => { const f = imgOf(e.dataTransfer && e.dataTransfer.files); if (f) { e.preventDefault(); scanImage(f); } });
['scanf', 'scanc'].forEach(id => $(id).addEventListener('change', e => { const f = e.target.files && e.target.files[0]; if (f) scanImage(f); e.target.value = ''; }));

document.addEventListener('click', e => { if (!e.target.closest('.qs')) $('sug').hidden = true; });
$('sug').addEventListener('click', e => { if (e.target.closest('button[data-go]')) { $('sug').hidden = true; $('types').scrollIntoView({behavior: 'smooth', block: 'center'}); const f = $('types').querySelector('button'); if (f) f.focus(); return; } const v = e.target.closest('button[data-v]'); if (v) { goVin(window._vinHits[+v.dataset.v]); return; } const b = e.target.closest('button[data-i]'); if (!b) return; const m = allModels[+b.dataset.i]; track('podbor_quick_search', {query: $('qs').value, picked: m.label}); st = {t: m.t, b: m.bi, m: m.mi, y: null}; cat = ''; q = ''; brandsSel.clear(); $('qs').value = ''; $('sug').hidden = true; go(); });
$('rec').addEventListener('click', e => {
  const x = e.target.closest('button[data-rx]'); if (x) { recent.splice(+x.dataset.rx, 1); try { localStorage.setItem('podbor_recent', JSON.stringify(recent)); } catch (er) {} drawRecent(); return; } const b = e.target.closest('button[data-r]'); if (!b) return; const r = recent[+b.dataset.r]; const bi = (idx[r.t] || []).findIndex(x => x[0] === r.b); if (bi < 0) return; const mi = idx[r.t][bi][2].indexOf(r.m); if (mi < 0) return; st = {t: r.t, b: bi, m: mi, y: r.y}; cat = ''; q = ''; brandsSel.clear(); go(); });
(async () => {
  try { idx = await getJSON('data/index.json'); } catch (e) { $('body').innerHTML = '<div class="empty">Не вдалося завантажити дані.</div>'; return; }
  buildAll(); loadRecent(); drawRecent(); if ($('qs').value.trim().length >= 2) showSug();
  const h = readHash();
  if (h.t && idx[h.t]) st = h;
  const q = new URLSearchParams(location.search), qb = q.get('brand'), qm = q.get('model');
  if (qb) {
    const t = idx[q.get('t') || 'moto'] ? (q.get('t') || 'moto') : Object.keys(idx)[0], bi = idx[t].findIndex(e => e[0].toLowerCase() === qb.toLowerCase());
    if (bi >= 0) {
      const mi = qm ? idx[t][bi][2].findIndex(m => m.toLowerCase() === qm.toLowerCase()) : -1;
      st = {t, b: bi, m: mi >= 0 ? mi : null, y: mi >= 0 && q.get('y') ? +q.get('y') : null};
      history.replaceState(null, '', location.pathname);
    }
  }
  go();
})();

const hidCache = {};
async function horoId(href) {
  if (hidCache[href]) return hidCache[href];
  const u = new URL(href, location.href);
  if (u.host !== location.host) return null;
  const html = await fetch(u.pathname, {credentials: 'same-origin'}).then(r => r.text());
  const m = html.match(/j-buy-button-widget-(\d+)/);
  return hidCache[href] = m ? +m[1] : null;
}
root.addEventListener('click', async e => {
  const a = e.target.closest('.buy a'); if (!a) return;
  const cart = window.AjaxCart && AjaxCart.getInstance && AjaxCart.getInstance();
  if (!cart || !cart.Cart) return;            // not on the Horoshop site: open the card
  e.preventDefault();
  if (a.dataset.busy) return;
  a.dataset.busy = '1'; const label = a.textContent; a.textContent = '…';
  try {
    const id = +a.dataset.hid || await horoId(a.href);
    if (!id) { location.href = a.href; return; }
    cart.Cart.appendProduct({id: id, type: 'product', quantity: 1}, [], false);
    try { track('podbor_add_to_cart', {vehicle: vehicle(), product: a.closest('.it').querySelector('.nm').title.slice(0, 100), price: (a.parentNode.querySelector('.pr') || {}).textContent || ''}); } catch (er) {}
    a.textContent = lang === 'ua' ? 'У кошику ✓' : 'В корзине ✓';
    a.classList.add('in');
  } catch (err) { location.href = a.href; }
  finally { delete a.dataset.busy; if (a.textContent === '…') a.textContent = label; }
});

})();
