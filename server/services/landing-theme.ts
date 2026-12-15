/**
 * The landing page's look (Dec 2026, after Paul's brief): warm light paper, a light serif for headings (Newsreader, italic for
 * the rotating words), Geist for text, black pill buttons, a floating white header, and the bigger blocks as soft rounded
 * panels. It is a layer over the base CSS in landing-page.ts: the dark boxes of the base become light by re-scoping the
 * colour variables inside them. Both fonts SIL OFL 1.1, served from web/public/landing (licences next to them).
 */
export const FONT_SANS = '/landing/geist-latin-wght-normal.woff2';
export const FONT_SERIF = '/landing/newsreader-latin-wght-normal.woff2';
export const FONT_SERIF_ITALIC = '/landing/newsreader-latin-wght-italic.woff2';

export const THEME_CSS = `
@font-face{font-family:"Geist";src:url(${FONT_SANS}) format("woff2");font-weight:100 900;font-style:normal;font-display:swap}
@font-face{font-family:"Newsreader";src:url(${FONT_SERIF}) format("woff2");font-weight:200 800;font-style:normal;font-display:swap}
@font-face{font-family:"Newsreader";src:url(${FONT_SERIF_ITALIC}) format("woff2");font-weight:200 800;font-style:italic;font-display:swap}
:root{--ink:#0b0b0c;--paper:#f7f5f1;--panel:#f0ede7;--card:#fff;--line:#0b0b0c14;--muted:#5c5c63;--accent:#1d4ed8;--accent2:#1d4ed8;--serif:"Newsreader",ui-serif,Georgia,"Times New Roman",serif;--display:"Geist",system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
body{background:var(--paper);color:var(--ink);font:16.5px/1.62 var(--display);letter-spacing:0}
h1,.h1,h2{font-family:var(--serif);font-weight:300;color:var(--ink)}
h1,.h1{letter-spacing:-.035em;line-height:1.02}
h2{font-size:clamp(34px,4.6vw,58px);line-height:1.04;letter-spacing:-.034em;margin:0 0 18px;max-width:20ch;text-wrap:balance}
h3{font-family:var(--display);font-weight:600;letter-spacing:-.01em}
.lead{color:var(--muted);font-size:clamp(17px,1.6vw,18.5px);line-height:1.6}
.muted{color:var(--muted)}
a:focus-visible,button:focus-visible,summary:focus-visible,input:focus-visible,select:focus-visible,[tabindex]:focus-visible{outline-color:var(--accent)}
.skip{background:var(--ink);color:#fff}

/* header: a floating white pill that stays at the top */
.topbar{position:sticky;top:10px;z-index:20;padding:10px 0 0}
.top{padding:7px 8px 7px 16px;gap:10px;flex-wrap:nowrap;background:#ffffffc4;border:1px solid var(--line);border-radius:18px;-webkit-backdrop-filter:saturate(1.6) blur(14px);backdrop-filter:saturate(1.6) blur(14px);box-shadow:0 6px 24px #0b0b0c0a}
.brand{font-size:18px;font-weight:600;letter-spacing:-.02em}
.brand .mk{width:28px;height:28px;border-radius:8px}
.nav{flex-wrap:nowrap;gap:0}
.nav a{color:#0b0b0cbf;font-size:14px;padding:8px 10px;min-height:40px}
.nav a:hover{color:var(--ink);background:#0b0b0c0a}
.nav .lang{border-color:var(--line);color:var(--ink);margin-left:4px}
.navcta{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 16px;margin-left:6px;border-radius:999px;background:var(--ink);color:#fff;font-weight:500;font-size:14px;text-decoration:none;white-space:nowrap}
.nav .navcta{color:#fff}.nav .navcta:hover{color:#fff;background:#2a2a2e}
@media(max-width:1060px){.nav .opt{display:none}}
@media(max-width:600px){.nav .navcta{display:none}.brand span{font-size:17px}}

/* the hero area: light, a faint blue glow instead of the aurora */
.dark{--on-dark:#0b0b0c;--muted-dark:#5c5c63;background:transparent;color:var(--ink)}
.dark::before{inset:-10% -20% auto;height:760px;background:radial-gradient(38% 44% at 50% 38%,#c9d3ff8c,transparent 70%),radial-gradient(28% 34% at 22% 20%,#ffe6c466,transparent 70%),radial-gradient(26% 30% at 80% 26%,#d9ccff73,transparent 70%);filter:blur(30px)}
.hero{display:block;padding:clamp(44px,7vw,96px) 0 0;text-align:center}
.hero .hc{display:flex;flex-direction:column;align-items:center}
.kicker{color:#0b0b0cb3;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;margin:0 0 22px}
.hero h1{font-size:clamp(44px,7.4vw,92px);max-width:15ch;margin:0 auto 26px}
.rot{color:inherit;height:1.06em;vertical-align:top}
.rot-in b{height:1.06em;line-height:1.06em;background:none;-webkit-background-clip:border-box;background-clip:border-box;color:var(--ink);font-style:italic;font-weight:300}
.hero h1 .tail{max-width:34ch;margin:.55em auto 0;font-family:var(--display);font-size:clamp(17px,1.9vw,22px);line-height:1.35;font-weight:450;letter-spacing:-.01em;color:#0b0b0ca8}
.sub{color:#0b0b0cad;font-size:clamp(16.5px,1.6vw,18px);line-height:1.6;max-width:620px;margin:0 auto 30px}
.sub strong{color:var(--ink);font-weight:550}
.ctas{justify-content:center}
.hero .ctas2{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;margin:16px 0 0;font-size:14px}
.gh{color:#0b0b0c9e;font-size:14px;min-height:40px}
.gh:hover{color:var(--ink)}
.gh .ic{color:#c98a00}
.badges{justify-content:center;margin:26px auto 0;max-width:900px}
.badges li{color:#0b0b0cad;font-size:13.5px}

/* buttons: pills */
.btn{border-radius:999px;font-weight:500;font-size:15.5px;letter-spacing:-.01em;min-height:48px;padding:12px 24px}
.btn:hover{transform:none}
.btn.primary{background:var(--ink);color:#fff;box-shadow:none}
.btn.primary:hover{background:#2a2a2e;box-shadow:none}
.btn.ghost,.btn.line{background:#ffffffb3;border-color:var(--line);color:var(--ink)}
.btn.ghost:hover,.btn.line:hover{background:#fff}
.btn.ink{background:var(--ink);color:#fff}

/* proof row and the screenshot frame */
.proof{border-bottom:0;border-top:1px solid var(--line);margin-top:28px}
.stats b{font-family:var(--serif);font-weight:300;color:var(--ink);letter-spacing:-.03em;font-size:clamp(36px,4.6vw,54px)}
.stats span{color:var(--muted)}
.proofnote{color:var(--muted)}
.mockfig{margin:8px auto 0!important;position:relative;z-index:7}
.mock{background:#fff;border:1px solid var(--line);border-radius:20px;box-shadow:0 40px 100px #0b0b0c1f,0 4px 14px #0b0b0c0d}
.mock .bar{background:#f6f4f0;border-bottom:1px solid var(--line)}
.mock .bar i{background:#0b0b0c1f}
.mock .bar span,.mockcap{color:var(--muted)}

/* sections: plain on paper; the alternating ones become one big soft panel */
section{padding:clamp(56px,8vw,112px) 0}
section.alt{background:transparent}
section.alt>.wrap{background:var(--panel);border:1px solid #0b0b0c0a;border-radius:32px;padding-top:clamp(36px,5vw,64px);padding-bottom:clamp(36px,5vw,64px)}
@media(min-width:720px){section.alt>.wrap{padding-left:clamp(28px,4.4vw,64px);padding-right:clamp(28px,4.4vw,64px)}}
.card{background:#fff;border:1px solid var(--line);border-radius:20px}
.card p{color:var(--muted)}
.feat .card h3::before{display:none}
.steps li{border-color:var(--line);border-radius:20px}
.steps li::before{font-family:var(--serif);font-weight:300;color:var(--ink)}
.morelink{font-weight:550}

/* the formerly dark boxes: white panels with ink text (colours re-scoped) */
.calcbox,.wlbox,.wait,.hlmsg,.stacktotal,.plan.wl{--on-dark:#0b0b0c;--muted-dark:#5c5c63;--ink2:#f4f2ee;background:#fff;color:var(--ink);border:1px solid var(--line)}
.calcbox{border-radius:28px}
.calcbox .seg span,.calcbox .tools label,.calcbox select,.share a,.result{border-color:#0b0b0c21}
.seg input:checked+span,.share summary,.plan .badge,.col.cloud .verdict,.col.prime .verdict,.chip input:checked+span{background:var(--ink);color:#fff;border-color:var(--ink)}
.seg input:focus-visible+span{outline-color:var(--accent)}
.save,.hlmsg .big,.stacktotal p.arrow,.stacktotal p.ours b{color:var(--accent)}
.save{font-family:var(--serif);font-weight:300;letter-spacing:-.03em}
.wlbox .card{background:var(--ink2);border-color:var(--line)}
.wlbox .card h3{color:var(--ink)}
.plan{border-color:var(--line);border-radius:24px}
.plan .amt{font-family:var(--serif);font-weight:300;letter-spacing:-.03em}
.plan.wl .btn.line{border-color:var(--ink);color:var(--ink)}
.col{border-color:var(--line);border-radius:24px}
.col.cloud,.col.prime{border:1.5px solid var(--ink)}
.verdict{background:#f4f2ee}
.snip,.term{background:#0b0b0c;border-radius:20px}
.snip .pr,.term code::before{color:#9fb6ff}
.stackw,.tscroll,.cmpscroll{border-color:var(--line);border-radius:22px;box-shadow:none}
.stack thead th{background:#0b0b0c}
.stack thead th.us{background:#1b1b1f;color:#c7d4ff}
.stack td.us{background:#1d4ed80a}
.vs td.us{background:#1d4ed812}
.cmp .ours{background:#1d4ed80d}.cmp thead .ours{background:#e3eaff}
.cmp tr.cat th{background:#f4f2ee}
.faq details{border-color:var(--line);border-radius:18px}
.dl{border:1.5px solid var(--ink);border-radius:18px}
.app{border-color:var(--line);border-radius:24px}

/* the agentic sections (landing-agentic.ts) in the same light look */
.kick{color:#0b0b0cb3;font-size:12px;letter-spacing:.14em}
.ssot,.chat,.spot-n li{--on-dark:#0b0b0c;--muted-dark:#5c5c63;--ink2:#f4f2ee;color:var(--ink)}
.ssot{background:var(--panel);border:1px solid #0b0b0c0a;border-radius:32px}
.pills li{border-color:#0b0b0c1f;background:#fff}
.pills.data li{border-color:#1d4ed83d;color:#1d3fd1;background:#f3f6ff}
.hub{background:var(--ink);color:#fff;box-shadow:0 14px 34px #0b0b0c29}
.chat{background:#fff;border:1px solid var(--line);box-shadow:0 30px 70px #0b0b0c17}
.chat-l{border-color:var(--line)}
.bub.you{color:#fff}
.bub.jv-b{border-color:var(--line)}
.bub.jv-b b{color:var(--accent)}
.ccard{border:1px solid var(--line)}
.fb{border-color:#0b0b0c26}
.chat .fb.run{color:#fff}
.spot-n li{background:#fff;border:1px solid var(--line)}
.spot-n b{font-family:var(--serif);font-weight:300;letter-spacing:-.03em}
.spot-f{box-shadow:0 30px 70px #0b0b0c14}
.usp-i{background:#eef2ff;color:#1d3fd1}

.logos h2{font-family:var(--display);font-weight:500;font-size:13px;letter-spacing:.08em;max-width:none;color:#0b0b0c99}

/* footer: light, like the page */
.foot{background:transparent;color:var(--muted);border-top:1px solid var(--line)}
.foot a{color:var(--ink)}
`;
