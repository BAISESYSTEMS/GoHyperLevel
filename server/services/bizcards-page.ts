import { escapeHtml as e } from '../core/template.js';
import { jsonForScript } from '../core/page.js';
import type { GuestT } from '../i18n/guest.js';
import { hostOf, LINK_LABEL, onColor, telHref, type CardData, type CardLook, type LinkKind, type Source } from './bizcards-model.js';

/** The public page of a digital business card. One file, no outside scripts, fonts or trackers. */

const svg = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  call: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
  text: svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 8h8M8 12h5"/>'),
  email: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
  book: svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>'),
  share: svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'),
  web: svg('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>'),
  pin: svg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'),
  copy: svg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
  add: svg('<circle cx="9" cy="7" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M22 11h-6"/>'),
  save: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'),
};
/** Brand marks on their own colour. */
export const BRAND: Record<Exclude<LinkKind, 'website'>, { bg: string; fg: string; d: string }> = {
  linkedin: { bg: '#0a66c2', fg: '#fff', d: '<path d="M4.5 9h3.4v11H4.5zM6.2 3.6a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.3v1.5c.6-1 1.7-1.8 3.3-1.8 3.2 0 3.9 2.1 3.9 4.9V20h-3.4v-5.7c0-1.4 0-3-1.8-3s-2 1.4-2 2.9V20H10z"/>' },
  x: { bg: '#ffffff', fg: '#000', d: '<path d="M17.6 3h3.1l-6.8 7.7L22 21h-6.300l-4.9-6.400L5.2 21H2.100l7.2-8.300L1.6 3H8l4.4 5.900zm-1.1 16.200h1.700L7.2 4.700H5.400z"/>' },
  youtube: { bg: '#ff0000', fg: '#fff', d: '<path d="M21.6 7.200a2.5 2.5 0 0 0-1.8-1.800C18.2 5 12 5 12 5s-6.2 0-7.8.400A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.800C5.8 19 12 19 12 19s6.2 0 7.8-.400a2.5 2.5 0 0 0 1.8-1.800A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.800zM10 15V9l5.2 3z"/>' },
  facebook: { bg: '#1877f2', fg: '#fff', d: '<path d="M14 21v-7.500h2.600l.4-3H14V8.600c0-.9.3-1.5 1.5-1.500H17V4.300A20 20 0 0 0 14.7 4C12.4 4 11 5.4 11 8v2.500H8.300v3H11V21z"/>' },
  instagram: { bg: '#d62976', fg: '#fff', d: '<path fill-rule="evenodd" d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm4 2.800a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.400zm0 2a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.400zm4.7-3.300a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>' },
  tiktok: { bg: '#000000', fg: '#fff', d: '<path d="M16 3c.3 2.3 1.7 3.9 4 4v3a7.6 7.6 0 0 1-4-1.300v6.100A6.2 6.2 0 1 1 9.8 8.600c.3 0 .6 0 .9.100v3.200a3 3 0 1 0 2.2 2.900V3z"/>' },
  github: { bg: '#24292f', fg: '#fff', d: '<path d="M12 2a10 10 0 0 0-3.2 19.500c.5.1.7-.2.7-.500v-1.700c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a4 4 0 0 1 1-2.700c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.5 9.5 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.700a4 4 0 0 1 1 2.700c0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.900V21c0 .3.2.6.7.500A10 10 0 0 0 12 2z"/>' },
};

export interface PageInput {
  card: CardData;
  look: CardLook;
  slug: string;
  url: string;
  source: Source;
  /** Signed time stamp for the form (spam protection). */
  ticket: string;
  /** Preview inside the app: nothing is counted, the form is off. */
  preview?: boolean;
}

export function cardPage(p: PageInput, g: GuestT): string {
  const { card: c, look } = p;
  const dark = look.style === 'dark';
  const vcf = `/card/${p.slug}/contact.vcf?s=${p.source}${p.preview ? '&preview=1' : ''}`;
  const who = [c.title, c.company].filter(Boolean).join(' · ');
  const initials = c.name.split(/\s+/).map((w) => w[0] ?? '').join('').slice(0, 2).toUpperCase();
  const act = (href: string, icon: string, label: string, extra = '') => `<a class="act" href="${e(href)}"${extra}><i>${icon}</i><span>${label}</span></a>`;
  const actions = [
    c.phone && act(`tel:${telHref(c.phone)}`, I.call, g('Anrufen')),
    c.phone && act(`sms:${telHref(c.phone)}`, I.text, g('SMS')),
    c.email && act(`mailto:${c.email}`, I.email, g('E-Mail')),
    c.book_url && act(c.book_url, I.book, g('Treffen'), ' target="_blank" rel="noopener"'),
    `<button type="button" class="act" id="share"><i>${I.share}</i><span>${g('Teilen')}</span></button>`,
  ].filter(Boolean).join('');
  const tiles = [
    ...c.links.map((l) => {
      const b = l.kind === 'website' ? null : BRAND[l.kind];
      const ic = b ? `<i style="background:${b.bg};color:${b.fg}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${b.d}</svg></i>` : `<i class="on">${I.web}</i>`;
      return `<a class="tile" href="${e(l.url)}" target="_blank" rel="noopener">${ic}<span>${e(b ? LINK_LABEL[l.kind] : hostOf(l.url))}</span></a>`;
    }),
    c.website && !c.links.some((l) => l.url === c.website) ? `<a class="tile" href="${e(c.website)}" target="_blank" rel="noopener"><i class="on">${I.web}</i><span>${e(hostOf(c.website))}</span></a>` : '',
  ].join('');
  const row = (icon: string, label: string, value: string, href: string, copy = value) =>
    `<div class="row"><i>${icon}</i><a href="${e(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''}><small>${label}</small><b>${e(value)}</b></a><button type="button" class="copy" data-copy="${e(copy)}" aria-label="${e(g('{what} kopieren', { what: label }))}">${I.copy}</button></div>`;
  const rows = [
    c.phone && row(I.call, g('Telefon'), c.phone, `tel:${telHref(c.phone)}`),
    c.email && row(I.email, g('E-Mail'), c.email, `mailto:${c.email}`),
    c.website && row(I.web, g('Webseite'), hostOf(c.website), c.website, c.website),
    c.address && row(I.pin, g('Adresse'), c.address, `https://maps.google.com/?q=${encodeURIComponent(c.address)}`),
  ].filter(Boolean).join('');
  const field = (name: string, label: string, type: string, auto: string, req = false) =>
    `<label><span>${label}</span><input name="${name}" type="${type}" autocomplete="${auto}" maxlength="200"${req ? ' required' : ''}></label>`;
  const first = c.name.split(/\s+/)[0] || c.name;
  const image = c.photo_url || c.logo_url;
  const abs = (u: string) => (u.startsWith('/') ? new URL(u, p.url).toString() : u);
  return `<!doctype html>
<html lang="${g.lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(c.name)}${who ? ` · ${e(who)}` : ''}</title>
<meta name="description" content="${e(c.bio || who)}"><meta name="robots" content="noindex">
<meta property="og:title" content="${e(c.name)}"><meta property="og:description" content="${e(who || c.bio)}">${image && !/\.svg$/i.test(image) ? `<meta property="og:image" content="${e(abs(image))}">` : ''}
<meta name="theme-color" content="${dark ? '#0a100e' : '#f4f5f7'}">
<style>
:root{--ac:${look.accent};--on:${onColor(look.accent)};${
    dark
      ? 'color-scheme:dark;--page:#070c0a;--bg:#0e1513;--box:#1a2320;--line:#2a3532;--text:#eef1ef;--soft:#c3cac7;--muted:#98a29e;--glow:color-mix(in srgb,var(--ac) 20%,transparent);--tint:color-mix(in srgb,var(--ac) 20%,#0e1513);--ink:var(--ac)'
      : 'color-scheme:light;--page:#e9ebef;--bg:#fff;--box:#f6f7f9;--line:#e1e4e9;--text:#111827;--soft:#374151;--muted:#5d6677;--glow:color-mix(in srgb,var(--ac) 9%,transparent);--tint:color-mix(in srgb,var(--ac) 12%,#fff);--ink:color-mix(in srgb,var(--ac) 78%,#000)'
  }}
*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;background:var(--page);color:var(--text);font:17px/1.5 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-text-size-adjust:100%}
main{position:relative;max-width:560px;min-height:100vh;margin:0 auto;background:radial-gradient(520px 420px at 100% 230px,var(--glow),transparent 75%),var(--bg);padding-bottom:calc(120px + env(safe-area-inset-bottom))}
.ban{position:relative;height:clamp(140px,37vw,205px);background:linear-gradient(120deg,color-mix(in srgb,var(--ac) 55%,#0b1020),#0b1020);overflow:hidden}
.ban img{width:100%;height:100%;object-fit:cover;display:block}
.logo{position:absolute;left:16px;top:16px;width:52px;height:52px;border-radius:13px;background:#eceef1;display:grid;place-items:center;box-shadow:0 2px 10px #0005;overflow:hidden}
.logo img{width:100%;height:100%;object-fit:contain}
.pic{position:relative;width:124px;height:124px;margin:-62px 0 0 24px;border-radius:50%;border:3px solid var(--ac);padding:5px;background:var(--bg)}
.pic img,.pic b{width:100%;height:100%;border-radius:50%;object-fit:cover;display:grid;place-items:center;background:var(--tint);color:var(--ink);font-size:38px}
.in{padding:16px 24px 0}
h1{font-size:32px;line-height:1.15;margin:0;letter-spacing:-.02em;overflow-wrap:anywhere}
.who{color:var(--soft);font-weight:600;margin:8px 0 0}.where{color:var(--muted);margin:8px 0 0;font-size:15px;display:flex;gap:7px}.where svg{width:18px;height:18px;flex:none;margin-top:2px}
.bio{color:var(--soft);margin:16px 0 0;white-space:pre-line}
.acts{display:flex;justify-content:space-around;gap:6px;margin:26px 0 0}
.act{flex:1 1 0;max-width:92px;min-width:0;background:none;border:0;padding:0;color:var(--text);font-family:inherit;font-size:14px;font-weight:600;line-height:1.3;text-decoration:none;text-align:center;cursor:pointer}
.act i{display:grid;place-items:center;width:58px;height:58px;margin:0 auto 7px;border-radius:15px;background:var(--tint);color:var(--ink);border:1px solid color-mix(in srgb,var(--ac) 25%,transparent)}.act svg{width:25px;height:25px}
.save{display:flex;align-items:center;justify-content:center;gap:10px;margin:22px 0 0;padding:14px;border-radius:15px;border:1px solid var(--ac);color:var(--text);font-weight:700;text-decoration:none}.save svg{width:21px;height:21px;color:var(--ink)}
h2{font-size:15px;font-weight:600;color:var(--muted);margin:28px 4px 10px}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tile:last-child:nth-child(odd){grid-column:1/-1}
.tile{display:flex;align-items:center;gap:11px;min-width:0;padding:8px;border-radius:15px;background:var(--box);border:1px solid var(--line);color:var(--text);text-decoration:none;font-weight:600;font-size:15px}
.tile i{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:11px}.tile i.on{background:var(--ac);color:var(--on)}.tile svg{width:25px;height:25px}.tile span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rows{border-radius:15px;background:var(--box);border:1px solid var(--line)}
.row{display:flex;align-items:center;gap:14px;padding:13px 8px 13px 15px}.row+.row{border-top:1px solid var(--line)}
.row>i{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:11px;background:var(--tint);color:var(--ink)}.row svg{width:21px;height:21px}
.row a{flex:1;min-width:0;color:var(--text);text-decoration:none}.row small{display:block;color:var(--muted);font-size:13px}.row b{font-weight:500;font-size:16px;overflow-wrap:anywhere}
.copy{flex:none;width:44px;height:44px;border:0;background:none;color:var(--muted);cursor:pointer}
.bar{position:fixed;left:0;right:0;bottom:0;padding:14px 18px calc(14px + env(safe-area-inset-bottom));background:linear-gradient(transparent,var(--page) 45%);pointer-events:none;z-index:2}
.big{pointer-events:auto;display:flex;align-items:center;justify-content:center;gap:11px;width:100%;max-width:524px;margin:0 auto;padding:17px;border:0;border-radius:17px;background:var(--ac);color:var(--on);font-family:inherit;font-size:18px;font-weight:700;line-height:1.2;cursor:pointer;box-shadow:0 8px 26px color-mix(in srgb,var(--ac) 28%,transparent)}.big svg{width:23px;height:23px}.big[disabled]{opacity:.6}
dialog{width:min(520px,100%);max-width:100%;max-height:94vh;margin:auto auto 0;border:1px solid var(--line);border-radius:22px 22px 0 0;background:var(--bg);color:var(--text);padding:22px 20px calc(22px + env(safe-area-inset-bottom))}
@media(min-width:620px){dialog{margin:auto;border-radius:22px}main{margin:24px auto;border-radius:22px;overflow:hidden;border:1px solid var(--line);min-height:0}}
dialog::backdrop{background:#000a}dialog h3{margin:0 40px 4px 0;font-size:22px}dialog p{margin:0 0 12px;color:var(--soft);font-size:15px}
.x{position:absolute;right:10px;top:10px;width:44px;height:44px;border:0;background:none;color:var(--muted);font-size:20px;cursor:pointer}
form{display:grid;grid-template-columns:1fr 1fr;gap:11px}form label{min-width:0}form .w{grid-column:1/-1}form label span{display:block;font-size:13px;color:var(--muted);margin-bottom:4px}
input,textarea{width:100%;padding:12px;border-radius:11px;border:1px solid var(--line);background:var(--box);color:var(--text);font-family:inherit;font-size:16px;line-height:1.4}input:focus,textarea:focus{outline:2px solid var(--ac);outline-offset:0}
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}.err{color:#ff8a75;font-size:14px}.fine{font-size:12.5px!important;color:var(--muted)!important;margin:0!important}
a:focus-visible,button:focus-visible{outline:2px solid var(--ac);outline-offset:3px}
#toast{position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:var(--text);color:var(--bg);padding:9px 16px;border-radius:99px;font-size:14px;font-weight:600;z-index:3}
</style></head><body>
<main>
<div class="ban">${c.banner_url ? `<img src="${e(c.banner_url)}" alt="">` : ''}${c.logo_url ? `<div class="logo"><img src="${e(c.logo_url)}" alt="${e(c.company)}"></div>` : ''}</div>
<div class="pic">${c.photo_url ? `<img src="${e(c.photo_url)}" alt="${e(c.name)}">` : `<b>${e(initials)}</b>`}</div>
<div class="in">
<h1>${e(c.name)}</h1>${who ? `<p class="who">${e(who)}</p>` : ''}${c.address ? `<p class="where">${I.pin}<span>${e(c.address)}</span></p>` : ''}${c.bio ? `<p class="bio">${e(c.bio)}</p>` : ''}
<div class="acts">${actions}</div>
<a class="save" href="${e(vcf)}">${I.save}${g('In Kontakte speichern')}</a>
${tiles ? `<h2>${g('Hier findest du mich')}</h2><div class="tiles">${tiles}</div>` : ''}
${rows ? `<h2>${g('Kontaktdaten')}</h2><div class="rows">${rows}</div>` : ''}
</div>
</main>
<div class="bar"><button type="button" class="big" id="open">${I.add}${g('Kontakte austauschen')}</button></div>
<dialog id="dlg" aria-labelledby="dt"><button type="button" class="x" id="close" aria-label="${g('Schließen')}">✕</button>
<div id="ask"><h3 id="dt">${e(g('Schick {name} deine Daten', { name: first }))}</h3><p>${e(g('Trag eine E-Mail-Adresse oder Telefonnummer ein, damit {name} dich erreicht.', { name: first }))}</p>
<form id="f" novalidate>
<label><span>${g('Vorname')}</span><input name="first_name" autocomplete="given-name" maxlength="100" required></label><label><span>${g('Nachname')}</span><input name="last_name" autocomplete="family-name" maxlength="100"></label>
<div class="w">${field('email', g('E-Mail'), 'email', 'email')}</div><div class="w">${field('phone', g('Telefon'), 'tel', 'tel')}</div>
${field('company', g('Firma'), 'text', 'organization')}${field('title', g('Position'), 'text', 'organization-title')}
<label class="w"><span>${g('Notiz (optional)')}</span><textarea name="note" rows="2" maxlength="500"></textarea></label>
<div class="hp" aria-hidden="true"><label>${g('Leer lassen')}<input name="_hp" tabindex="-1" autocomplete="off"></label></div>
<p class="err w" id="err" role="alert" hidden></p>
<button class="big w" id="send">${g('Meine Daten schicken')}</button>
<p class="fine w">${e(g('Deine Daten gehen nur an {name}, um mit dir in Kontakt zu bleiben.', { name: c.company ? `${c.name} (${c.company})` : c.name }))}</p>
</form></div>
<div id="done" hidden><h3>${g('Geschickt, danke')}</h3><p>${e(g('{name} hat jetzt deine Daten. Speichere auch die Karte von {name} in deinem Handy:', { name: first }))}</p><a class="big" style="text-decoration:none" href="${e(vcf)}">${I.save}${g('In Kontakte speichern')}</a></div>
</dialog>
<div id="toast" role="status" hidden></div>
<noscript><p style="text-align:center">${g('Zum Austauschen der Kontakte bitte JavaScript einschalten. Alle anderen Knöpfe funktionieren auch ohne.')}</p></noscript>
<script>
(function(){var P=${jsonForScript({ slug: p.slug, s: p.source, k: p.ticket, url: p.url, name: c.name, preview: !!p.preview })};
var $=function(i){return document.getElementById(i)},T;
function toast(m){var t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(T);T=setTimeout(function(){t.hidden=true},1800)}
function copy(v){(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(function(){toast(${g.js('Kopiert')})},function(){prompt(${g.js('Kopieren:')},v)})}
function post(a,b){return fetch('/api/public/cards/'+P.slug+'/'+a,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)})}
if(!P.preview)post('seen',{s:P.s}).catch(function(){});
document.querySelectorAll('.copy').forEach(function(b){b.onclick=function(){copy(b.dataset.copy)}});
$('share').onclick=function(){if(navigator.share)navigator.share({title:P.name,url:P.url}).catch(function(){});else copy(P.url)};
var d=$('dlg');$('open').onclick=function(){d.showModal();var i=d.querySelector('#ask:not([hidden]) input');if(i)i.focus()};$('close').onclick=function(){d.close()};d.onclick=function(ev){if(ev.target===d)d.close()};
$('f').onsubmit=function(ev){ev.preventDefault();var b={k:P.k,s:P.s};new FormData(ev.target).forEach(function(v,n){b[n]=v});
var er=$('err'),btn=$('send');function bad(m){er.textContent=m;er.hidden=false;btn.disabled=false}
if(!b.first_name.trim())return bad(${g.js('Bitte trag deinen Namen ein.')});if(!b.email.trim()&&!b.phone.trim())return bad(${g.js('Bitte trag eine E-Mail-Adresse oder Telefonnummer ein.')});
if(P.preview)return bad(${g.js('Das ist deine eigene Vorschau. Öffne den geteilten Link, um das Formular auszuprobieren.')});
er.hidden=true;btn.disabled=true;post('exchange',b).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error);$('ask').hidden=true;$('done').hidden=false})}).catch(function(x){bad(x&&x.message&&x.message!=='Failed to fetch'?x.message:${g.js('Das hat nicht geklappt. Bitte prüf deine Verbindung und versuch es noch einmal.')})})};
})();
</script></body></html>`;
}
