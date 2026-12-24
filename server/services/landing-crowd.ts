import { escapeHtml as h } from '../core/template.js';
import type { Lang } from './landing-copy.js';
import { fromPacks } from './landing/index.js';
import { isRtl } from './landing/langs.js';

/**
 * The hero's crowd: people drawn in light grey, the HyperLevel mark above them. One after another a line runs from the mark
 * to a person, the person comes into full contrast, a bubble types what bothers them about their CRM and tools today, then
 * what HyperLevel does about it; the person keeps a check mark. The people are Open Peeps by Pablo Stanley (CC0), rendered
 * once into web/public/landing/peeps/ (react-peeps, MIT); every face smiles, before the answer too. `?v=` in the address
 * changes with the drawings, caches keep them for hours. Without the script the crowd stands still and the dialogues are in
 * a list for screen readers; with reduced motion one dialogue is shown without movement.
 */

export const PEEPS = 20;
/** People per row, back to front – wider than most screens, the crowd is cut at the sides. Each row draws from all 20 drawings in a
 * different order, a repeated drawing is mirrored. */
const ROWS = [15, 14, 12];

export interface CrowdNums {
  tools: string;
  triggers: string;
  actions: string;
}

export interface CrowdCopy {
  /** The tag on what bothers them today, the tag on the answer. */
  pain: string;
  yes: string;
  label: string;
  /** The language's quotation marks. */
  quotes: [string, string];
  /** role, today, with HyperLevel */
  d: (n: CrowdNums) => [string, string, string][];
}

const COPY: Record<Lang, CrowdCopy> = {
  ...fromPacks((p) => p.crowd),
  en: {
    pain: 'Today',
    yes: 'With {b}',
    label: 'What people say about their CRM, and what {b} does about it',
    quotes: ['„', '“'],
    d: (n) => [
      ['Agency owner · 14 clients', 'Fourteen clients, fourteen logins, one burnt-out me.', 'Every client gets a sub-account. You keep one login.'],
      ['Founder · pre-seed', 'Our Zapier bill just overtook our server bill.', `Workflows with ${n.triggers} triggers and ${n.actions} actions built in. No task meter.`],
      ['Freelance developer', 'The client’s CRM API: 47 endpoints, 3 documented.', `${n.tools} tools over REST and MCP, documented on GitHub.`],
      ['Sales lead', 'Per-seat pricing. We hired an intern and lost our margin.', 'No per-user fee. The intern is on us.'],
      ['CTO · startup', 'Our AI agent writes poems but can’t open the CRM.', 'MCP server built in: Claude, ChatGPT, Codex and Cursor plug right in.'],
      ['Solopreneur', 'Calendly, Typeform, Mailchimp, Kajabi … my stack has a stack.', 'Bookings, forms, email and courses in one app.'],
      ['Account manager', 'Forgot the follow-up. Again. The deal forgot me too.', 'Your agent spots the deal in the morning and drafts the follow-up. You just click.'],
      ['Agency · Germany', 'Client asks about GDPR. I stare at a US data center.', 'Your server, your data, in Frankfurt or wherever you like.'],
      ['Agency owner', 'Vendor lock-in? More like a hostage situation.', 'Open source (AGPL). Export any time, the code is on GitHub.'],
      ['Freelancer · Berlin', 'XRechnung? I thought that was a sneeze.', 'Invoices with XRechnung, ZUGFeRD and DATEV export.'],
      ['Agency · white-label', 'White-label costs extra. And extra. And extra.', 'Your name, logo and domain, for you and every client.'],
      ['Head of marketing', 'The report took longer than the campaign.', 'Dashboards built in, and your agent reads them to you at 8 am.'],
    ],
  },
  de: {
    pain: 'Heute',
    yes: 'Mit {b}',
    label: 'Was Leute über ihr CRM erzählen – und was {b} dagegen tut',
    quotes: ['“', '”'],
    d: (n) => [
      ['Agenturinhaberin · 14 Kunden', 'Vierzehn Kunden, vierzehn Logins, eine ausgebrannte Ich.', 'Jeder Kunde bekommt einen Sub-Account. Du behältst ein Login.'],
      ['Gründer · Pre-Seed', 'Unsere Zapier-Rechnung hat gerade die Serverrechnung überholt.', `Workflows mit ${n.triggers} Auslösern und ${n.actions} Aktionen eingebaut. Ohne Task-Zähler.`],
      ['Freelance-Entwickler', 'Die CRM-API des Kunden: 47 Endpunkte, 3 dokumentiert.', `${n.tools} Werkzeuge über REST und MCP, dokumentiert auf GitHub.`],
      ['Vertriebsleiterin', 'Preis pro Platz. Wir haben einen Praktikanten eingestellt und die Marge verloren.', 'Keine Gebühr pro Nutzer. Der Praktikant geht aufs Haus.'],
      ['CTO · Startup', 'Unser KI-Agent schreibt Gedichte, kommt aber nicht ins CRM.', 'MCP-Server eingebaut: Claude, ChatGPT, Codex und Cursor docken direkt an.'],
      ['Solopreneurin', 'Calendly, Typeform, Mailchimp, Kajabi … mein Stack hat einen Stack.', 'Termine, Formulare, E-Mails und Kurse in einer App.'],
      ['Account Manager', 'Nachfassen vergessen. Schon wieder. Der Deal hat mich auch vergessen.', 'Dein Agent findet den Deal am Morgen und schreibt das Nachfassen vor. Du klickst einmal.'],
      ['Agentur · DACH', 'Kunde fragt nach DSGVO. Ich starre auf ein US-Rechenzentrum.', 'Dein Server, deine Daten – in Frankfurt oder wo du willst.'],
      ['Agenturinhaber', 'Vendor-Lock-in? Eher eine Geiselnahme.', 'Open Source (AGPL). Export jederzeit, der Code liegt auf GitHub.'],
      ['Freelancerin · Berlin', 'XRechnung? Ich dachte, das wäre ein Niesen.', 'Rechnungen mit XRechnung, ZUGFeRD und DATEV-Export.'],
      ['Agentur · White-Label', 'White-Label kostet extra. Und extra. Und extra.', 'Dein Name, dein Logo, deine Domain – für dich und jeden Kunden.'],
      ['Marketingleitung', 'Der Bericht hat länger gedauert als die Kampagne.', 'Dashboards eingebaut, und dein Agent liest sie dir um 8 Uhr vor.'],
    ],
  },
};

export function crowdDialogues(lang: Lang, brand: string, n: CrowdNums) {
  const c = COPY[lang];
  const b = (s: string) => s.replace(/\{b\}/g, brand);
  return { lang, quotes: c.quotes, pain: c.pain, yes: b(c.yes), label: b(c.label), d: c.d(n).map(([r, p, a]) => ({ r, p, a })) };
}

const peep = (i: number, mirror: boolean) =>
  `<span class="pp${mirror ? ' m' : ''}"><img src="/landing/peeps/peep-${String(i).padStart(2, '0')}.svg?v=2" width="850" height="1200" alt="" loading="lazy" decoding="async"><i class="ck"></i></span>`;

/** The crowd, its data for the script, and the dialogues as a list for screen readers. */
export function crowdHtml(lang: Lang, brand: string, n: CrowdNums): string {
  const c = crowdDialogues(lang, brand, n);
  // The crowd places everything in pixels from the left, so it stays left-to-right; only the bubble's text turns.
  const rtl = isRtl(lang);
  let slot = 0;
  const rows = ROWS.map((n, r) => `<div class="cr-r r${r + 1}">${Array.from({ length: n }, (_, j) => peep(((j * 7 + r * 5) % PEEPS) + 1, slot++ >= PEEPS && (j + r) % 2 === 0)).join('')}</div>`).join('');
  return `<div class="crowd" id="crowd" aria-hidden="true"${rtl ? ' dir="ltr"' : ''}><svg class="cr-lines" focusable="false"><path class="cr-arc"/><path class="cr-pulse"/></svg><div class="cr-node"><img src="/icon.svg" width="44" height="44" alt=""></div><div class="cr-rows">${rows}</div><div class="cr-bub"${rtl ? ' dir="rtl"' : ''}><p class="cr-h"><b class="cr-tag"></b><span class="cr-role"></span></p><p class="cr-t"></p></div></div>
<div class="sr"><p>${h(c.label)}</p><ul>${c.d.map((x) => `<li>${h(x.r)}: ${c.quotes[0]}${h(x.p)}${c.quotes[1]} – ${h(c.yes)}: ${h(x.a)}</li>`).join('')}</ul></div>
<script type="application/json" id="crowd-data">${JSON.stringify(c).replace(/</g, '\\u003c')}</script>`;
}

export const CROWD_CSS = `
/* The app window below stands in front of the crowd: the height ends .3 of a person above the front row's feet, --tuck more
   lies under the window (its round corners), the rows fade out towards the window's edges. */
.crowd{--w1:clamp(70px,8.4vw,118px);--w2:clamp(82px,9.8vw,138px);--w3:clamp(96px,11.4vw,160px);--top:clamp(140px,14vw,176px);--tuck:40px;--side:16px;position:relative;height:calc(var(--top) + (var(--w1) + var(--w2) + var(--w3)) * 1.4118 - var(--w2) * .86 - var(--w3) * 1.14 + var(--tuck));overflow:hidden;margin:8px calc(var(--side) * -1) calc(var(--tuck) * -1);user-select:none}
.crowd~.mockfig{margin-top:0!important}
.crowd:not(:has(~.mockfig)){margin-bottom:0;-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}
@media(min-width:720px){.crowd{--side:28px}}
.cr-lines{position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;overflow:visible}
.cr-arc{fill:none;stroke:#0b0b0c;stroke-opacity:.28;stroke-width:1.4;stroke-dasharray:3 6;opacity:0;transition:opacity .4s}
.cr-pulse{fill:none;stroke:#2f5bff;stroke-width:2.6;stroke-linecap:round;opacity:0;filter:drop-shadow(0 0 5px #2f5bffcc)}
.cr-node{position:absolute;left:50%;top:18px;transform:translateX(-50%);width:76px;height:76px;border-radius:22px;background:#fff;border:1px solid #0b0b0c14;box-shadow:0 14px 40px #1d4ed82e,0 2px 6px #0b0b0c14;display:grid;place-items:center;z-index:5}
.cr-node img{width:44px;height:44px;display:block;border-radius:11px}
.cr-node::before,.cr-node::after{content:"";position:absolute;inset:-1px;border-radius:24px;border:1px solid #2f5bff59;animation:crping 3.2s ease-out infinite}
.cr-node::after{animation-delay:1.6s}
@keyframes crping{from{transform:scale(1);opacity:.9}to{transform:scale(1.9);opacity:0}}
/* The sides fade into the paper under two covers. The people are cut 6px inside the covers' outer edge, otherwise the cut
   lets a hairline through on screens with fractional pixels. */
.cr-rows{position:absolute;left:0;right:0;top:calc(var(--top) - 40px);padding-top:40px;display:flex;flex-direction:column;clip-path:inset(0 6px)}
.crowd::before,.crowd::after{content:"";position:absolute;z-index:3;top:0;bottom:0;left:0;width:calc(var(--side) + 14px + 8%);background:linear-gradient(90deg,var(--paper) calc(var(--side) + 14px),transparent);pointer-events:none}
.crowd::after{left:auto;right:0;transform:scaleX(-1)}
.cr-r{display:flex;justify-content:center;position:relative}
.r1{--w:var(--w1);z-index:1}
.r2{--w:var(--w2);z-index:2}
.r3{--w:var(--w3);z-index:3;margin-top:calc(var(--w) * -.84)}
.r2{left:calc(var(--w) * .1)}
.pp{position:relative;flex:none;width:var(--w);margin:0 calc(var(--w) * -.13);will-change:transform}
.pp.m img{transform:scaleX(-1)}
.pp img{display:block;width:100%;height:auto;filter:contrast(.15) brightness(1.75);transition:filter .6s ease}
/* the drawings end in a straight cut: the rows behind fade out before it, the window covers it in the front row */
.r1,.r2{--cut:linear-gradient(#000 calc(40px + var(--w) * .875),transparent calc(40px + var(--w) * 1.3));padding:40px 0 20px;margin:-40px 0 -20px;-webkit-mask-image:var(--cut);mask-image:var(--cut)}
.r2{margin-top:calc(var(--w) * -.86 - 40px)}
.pp.done img{filter:contrast(.36) brightness(1.5)}
.pp.on img{filter:none}
.pp::after{content:"";position:absolute;left:50%;top:calc(var(--w) * -.02);width:calc(var(--w) * .66);height:calc(var(--w) * .66);border-radius:50%;transform:translateX(-50%) scale(.6);border:2px solid #2f5bff;box-shadow:0 0 0 6px #2f5bff1f,0 0 28px #2f5bff66;opacity:0;transition:opacity .4s,transform .5s cubic-bezier(.2,.9,.3,1.3);pointer-events:none}
.pp.on::after{opacity:1;transform:translateX(-50%) scale(1)}
.ck{position:absolute;left:62%;top:calc(var(--w) * .02);width:20px;height:20px;border-radius:50%;background:#2f5bff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") center/12px no-repeat;box-shadow:0 0 0 3px #fff;opacity:0;transform:scale(.4);transition:opacity .3s,transform .4s cubic-bezier(.2,.9,.3,1.4)}
.pp.done .ck{opacity:1;transform:scale(1)}
.cr-bub{position:absolute;left:0;top:0;z-index:6;width:min(290px,72vw);background:#fff;border:1px solid #0b0b0c12;border-radius:16px;padding:12px 14px 13px;box-shadow:0 18px 50px #0b0b0c1f,0 2px 6px #0b0b0c0f;opacity:0;transform:translateY(6px) scale(.97);transition:opacity .3s,transform .35s cubic-bezier(.2,.9,.3,1.2);pointer-events:none;text-align:start}
.cr-bub.show{opacity:1;transform:none}
.cr-h{display:flex;align-items:center;gap:8px;margin:0 0 6px;font-size:12px;line-height:1.3;color:#0b0b0c99}
.cr-tag{font-weight:600;border-radius:999px;padding:2px 9px;font-size:11.5px;letter-spacing:.01em;white-space:nowrap}
.cr-tag.pain{background:#f2efe9;color:#6b5a4a}
.cr-tag.yes{background:#e8eeff;color:#1d3fd1}
.cr-role{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cr-t{margin:0;font-size:14.5px;line-height:1.45;color:#0b0b0c;min-height:2.9em}
.cr-t.typing::after{content:"";display:inline-block;width:1.5px;height:1em;background:#2f5bff;margin-inline-start:2px;vertical-align:-2px;animation:crcaret .8s steps(1) infinite}
@keyframes crcaret{50%{opacity:0}}
@media(max-width:599px){.crowd{--top:224px}}
@media(prefers-reduced-motion:reduce){.cr-node::before,.cr-node::after{animation:none;opacity:0}}
`;

/**
 * The crowd's loop, appended to the page script (allowed by the same hash). Picks a person near the middle, draws the line,
 * sends the pulse along it, types the two lines, marks the person; pauses while the crowd is off screen or the tab hidden.
 * No template literals and no `${` in here: it sits inside the page script's template.
 */
export const CROWD_SCRIPT = `(()=>{const C=document.getElementById('crowd'),D=document.getElementById('crowd-data');if(!C||!D||!C.querySelector)return;
const d=JSON.parse(D.textContent),P=[].slice.call(C.querySelectorAll('.pp')),B=C.querySelector('.cr-bub'),T=B.querySelector('.cr-tag'),R=B.querySelector('.cr-role'),X=B.querySelector('.cr-t'),A=C.querySelector('.cr-arc'),U=C.querySelector('.cr-pulse'),N=C.querySelector('.cr-node'),S=C.querySelector('.cr-lines');
const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;let seen=true,k=0,last=null;
if('IntersectionObserver' in window)new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(C);
const wait=ms=>new Promise(r=>setTimeout(r,ms));const go=async()=>{while(!seen||document.hidden)await wait(400)};
const box=()=>C.getBoundingClientRect();
const pick=()=>{const c=box(),v=P.filter(p=>{const r=p.getBoundingClientRect(),x=(r.left+r.width/2-c.left)/c.width;return r.width&&x>.14&&x<.86&&p!==last&&!p.classList.contains('done')});if(!v.length){P.forEach(p=>p.classList.remove('done'));return null}return v[Math.floor(Math.random()*v.length)]};
const place=p=>{const c=box(),r=p.getBoundingClientRect(),n=N.getBoundingClientRect(),w=r.width,hx=r.left-c.left+w/2,hy=r.top-c.top+w*.02,nx=n.left-c.left+n.width/2,ny=n.bottom-c.top,dy=hy-ny;
S.setAttribute('viewBox','0 0 '+c.width+' '+c.height);const dd='M'+nx+' '+ny+' C'+nx+' '+(ny+dy*.6)+' '+hx+' '+(hy-dy*.7)+' '+hx+' '+hy;A.setAttribute('d',dd);U.setAttribute('d',dd);
const bw=B.offsetWidth,bh=B.offsetHeight;let bx=hx+w*.36,by=hy+w*.08;if(bx+bw>c.width-10)bx=hx-w*.36-bw;if(bx<10||c.width<600){bx=(c.width-bw)/2;by=ny+14}B.style.left=bx+'px';B.style.top=Math.max(8,Math.min(by,c.height-bh-48))+'px'};
const type=async s=>{X.classList.add('typing');X.textContent='';const G=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter(d.lang,{granularity:'grapheme'}).segment(s)].map(g=>g.segment):[...s];for(const ch of G){X.textContent+=ch;await wait(ch===' '?34:20)}X.classList.remove('typing')};
const pulse=()=>{const L=U.getTotalLength(),s=Math.min(70,L*.3);U.style.transition='none';U.style.strokeDasharray=s+' '+(L+s);U.style.strokeDashoffset=s;U.style.opacity=1;U.getBoundingClientRect();U.style.transition='stroke-dashoffset .9s cubic-bezier(.5,0,.3,1), opacity .3s .8s';U.style.strokeDashoffset=-L;U.style.opacity=0};
const say=(tag,cls,role,txt)=>{T.textContent=tag;T.className='cr-tag '+cls;R.textContent=role;X.textContent=txt};
if(still){const p=pick();if(!p)return;const x=d.d[0];say(d.yes,'yes',x.r,x.a);place(p);p.classList.add('on');A.style.opacity=1;B.classList.add('show');return}
const W=P.map(p=>({p:p,i:p.querySelector('img'),x:0,tx:0,v:0,ph:Math.random()*6,idle:Math.random()*2600,f:p.classList.contains('m')?-1:1,sf:0,hold:false}));let t0=0;
const walk=t=>{const dt=t0?Math.min(.05,(t-t0)/1000):0;t0=t;if(seen&&!document.hidden){for(const q of W){if(q.hold)continue;const w=q.p.offsetWidth||100;let m=0;
if(q.idle>0){q.idle-=dt*1000;if(q.idle<=0){q.tx=(Math.random()*2-1)*w*1.15;q.v=w*(.11+Math.random()*.09)}}
else{const dx=q.tx-q.x,st=q.v*dt;m=1;if(Math.abs(dx)<=st){q.x=q.tx;q.idle=700+Math.random()*(Math.random()<.3?7000:3200)}else{q.x+=dx>0?st:-st;q.f=dx>0?1:-1;q.ph+=dt*7}}
const s=Math.sin(q.ph);q.p.style.transform='translate3d('+q.x.toFixed(1)+'px,'+(-Math.abs(s)*w*.02*m).toFixed(1)+'px,0) rotate('+(s*1.1*m).toFixed(2)+'deg)';if(q.sf!==q.f){q.sf=q.f;q.i.style.transform='scaleX('+q.f+')'}}}requestAnimationFrame(walk)};
requestAnimationFrame(walk);const hold=(p,on)=>{const q=W[P.indexOf(p)];if(q){q.hold=on;if(on)q.p.style.transform='translate3d('+q.x.toFixed(1)+'px,0,0)'}};
(async()=>{await wait(900);for(;;){await go();const p=pick();if(!p){await wait(500);continue}last=p;hold(p,true);const x=d.d[k++%d.d.length];say(d.pain,'pain',x.r,'');X.textContent=x.p;place(p);X.textContent='';
A.style.opacity=1;await wait(350);pulse();await wait(850);p.classList.add('on');B.classList.add('show');await type(x.p);await wait(1500);
T.textContent=d.yes;T.className='cr-tag yes';await type(x.a);await wait(2600);B.classList.remove('show');A.style.opacity=0;p.classList.remove('on');p.classList.add('done');hold(p,false);await wait(700)}})()})();`;
