import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon, type IconName } from '../icons';
import { ago, api } from '../api';
import { useT } from '../i18n';
import { CodeBox, Empty, Field, Input, Link, Modal, PageHead, Select, Spinner, Tabs, Textarea, act, confirmDialog, navigate, toast, toastError, useLoad } from '../ui';
import './bizcards.css';

/** Digital business cards: my cards, sharing, the paper card scanner, team cards and the company look (docs/business-cards.md). */

type LinkKind = 'linkedin' | 'x' | 'youtube' | 'facebook' | 'instagram' | 'tiktok' | 'github' | 'website';
// i18n-ignore (names of networks)
const LINKS: [LinkKind, string][] = [['linkedin', 'LinkedIn'], ['x', 'X'], ['youtube', 'YouTube'], ['facebook', 'Facebook'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['github', 'GitHub'], ['website', 'Website']];
interface CardData {
  name: string;
  title: string;
  company: string;
  phone: string;
  email: string;
  website: string;
  address: string;
  bio: string;
  photo_url: string;
  banner_url: string;
  logo_url: string;
  book_url: string;
  links: { kind: LinkKind; url: string }[];
}
interface Look {
  style: 'dark' | 'light';
  accent: string;
  company: string;
  website: string;
  address: string;
  bio: string;
  banner_url: string;
  logo_url: string;
}
interface Card {
  id: string;
  label: string;
  slug: string;
  url: string;
  data: CardData;
  meeting_at: string;
}
interface Lead {
  contact_id: string;
  name: string;
  company: string;
  via: 'exchange' | 'scan';
  met_at: string;
  created_at: string;
}
interface Mine {
  cards: Card[];
  look: Look;
  manages: boolean;
  calendars: { name: string; url: string }[];
  leads: Lead[];
}
interface Count {
  open: number;
  save: number;
  exchange: number;
}
interface Stats {
  days: (Count & { day: string })[];
  total: Count;
  sources: Record<string, Count>;
}
interface Person {
  id: string;
  name: string;
  email: string;
  cards: Card[];
}
interface Scan {
  first_name: string;
  last_name: string;
  company: string;
  title: string;
  phone: string;
  email: string;
  website: string;
}

type Dialog = 'edit' | 'code' | 'text' | 'email' | 'signature' | 'call' | 'nfc' | 'meet' | 'leads' | 'scan' | 'look' | null;

const via = (url: string, s: string) => `${url}?s=${s}`;
const who = (d: CardData, l: Look) => [d.title, d.company || l.company].filter(Boolean).join(' · ');
const copyText = async (text: string, done: string) => {
  try {
    await navigator.clipboard.writeText(text);
    toast(done);
  } catch (e) {
    toastError(e);
  }
};
const saveBlob = (blob: Blob, name: string) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
};

/** Makes a photo from the phone small enough to send; `square` cuts out the middle. A PNG keeps its transparent background. */
async function shrink(file: File, max: number, square = false, keepPng = false): Promise<string> {
  const img = await createImageBitmap(file);
  const side = Math.min(img.width, img.height);
  const [sw, sh] = square ? [side, side] : [img.width, img.height];
  const k = Math.min(1, max / Math.max(sw, sh));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(sw * k));
  c.height = Math.max(1, Math.round(sh * k));
  c.getContext('2d')!.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, c.width, c.height);
  img.close();
  return keepPng && /png|webp|svg/.test(file.type) ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.86);
}

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = () => no(new Error('image'));
    i.src = src;
  });

/** The QR code comes from the server as SVG text (the request needs the sub-account header, so no plain <img src>). */
const codeUrl = async (id: string, s: 'qr' | 'call') => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(await api.get<string>(`/api/cards/${id}/code.svg?s=${s}`))}`;
function useCode(card: Card, accent: string) {
  const [src, setSrc] = useState('');
  useEffect(() => {
    let on = true;
    codeUrl(card.id, 'qr').then((s) => on && setSrc(s), () => {});
    return () => void (on = false);
  }, [card.id, card.url, accent]);
  return src;
}

const canvasBlob = (c: HTMLCanvasElement) => new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error('canvas'))), 'image/png'));
/** Writes one line and makes the letters smaller until it fits. */
function fitText(g: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, size: number, weight: number, color: string) {
  const font = getComputedStyle(document.body).fontFamily;
  let s = size;
  do g.font = `${weight} ${s}px ${font}`;
  while (g.measureText(text).width > width && --s > 14);
  g.fillStyle = color;
  g.fillText(text, x, y);
}

/** 1920 × 1080 picture for Zoom, Meet and Teams: name at the top left, code at the top right, the middle stays free for the person. */
async function callPicture(card: Card, look: Look, scanText: string): Promise<Blob> {
  const c = document.createElement('canvas');
  c.width = 1920;
  c.height = 1080;
  const g = c.getContext('2d')!;
  const dark = look.style === 'dark';
  g.fillStyle = dark ? '#0b1020' : '#eef1f5';
  g.fillRect(0, 0, 1920, 1080);
  for (const [x, y, r, a] of [[1850, 900, 900, '55'], [100, 1050, 700, '2b']] as const) {
    const glow = g.createRadialGradient(x, y, 0, x, y, r);
    glow.addColorStop(0, look.accent + a);
    glow.addColorStop(1, `${look.accent}00`);
    g.fillStyle = glow;
    g.fillRect(0, 0, 1920, 1080);
  }
  const text = dark ? '#ffffff' : '#111827';
  const soft = dark ? '#c8d0dc' : '#4b5563';
  g.fillStyle = look.accent;
  g.fillRect(80, 84, 8, 132);
  fitText(g, card.data.name, 116, 136, 760, 60, 700, text);
  fitText(g, who(card.data, look), 116, 192, 760, 34, 500, soft);
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.roundRect(1540, 70, 310, 310, 28);
  g.fill();
  g.drawImage(await loadImage(await codeUrl(card.id, 'call')), 1555, 85, 280, 280);
  g.textAlign = 'center';
  fitText(g, scanText, 1695, 420, 330, 26, 600, soft);
  return canvasBlob(c);
}

/** The code with name and title as a picture to print or to post. */
async function codePicture(card: Card, look: Look, scanText: string): Promise<Blob> {
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 1350;
  const g = c.getContext('2d')!;
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 1080, 1350);
  g.fillStyle = look.accent;
  g.fillRect(0, 0, 1080, 18);
  g.drawImage(await loadImage(await codeUrl(card.id, 'qr')), 120, 90, 840, 840);
  g.textAlign = 'center';
  fitText(g, card.data.name, 540, 1040, 940, 74, 700, '#111827');
  fitText(g, who(card.data, look), 540, 1110, 940, 42, 500, '#4b5563');
  fitText(g, scanText, 540, 1240, 940, 36, 500, '#6b7280');
  return canvasBlob(c);
}

function PictureField({ label, value, fallback, onChange, kind, hint }: { label: string; value: string; fallback?: string; onChange: (url: string) => void; kind: 'photo' | 'banner' | 'logo'; hint?: string }) {
  const t = useT('bizcards');
  const [busy, setBusy] = useState(false);
  const pick = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    try {
      const data = await shrink(file, kind === 'banner' ? 1600 : kind === 'photo' ? 600 : 400, kind === 'photo', kind === 'logo');
      onChange((await api.post('/api/cards/image', { name: file.name, data })).url);
    } catch (e) {
      toastError(e instanceof DOMException ? new Error(t('Dieses Bild lässt sich nicht öffnen. Bitte ein JPG oder PNG wählen.')) : e);
    }
    setBusy(false);
  };
  const shown = value || fallback;
  return (
    <div className="field">
      <span>{label}</span>
      <div className="bc-pic">
        <span className={`bc-thumb ${kind}`}>{shown ? <img src={shown} alt="" /> : <Icon name="image" size={20} />}</span>
        <label className="btn secondary small bc-file">
          <Icon name="upload" size={15} /> {busy ? t('Lädt …') : t('Bild wählen')}
          <input type="file" accept="image/*" disabled={busy} onChange={(e) => (void pick(e.target.files?.[0]), (e.target.value = ''))} />
        </label>
        {value && (
          <button type="button" className="btn ghost small" onClick={() => onChange('')}>
            {t('Entfernen')}
          </button>
        )}
      </div>
      {hint && <small className="muted">{hint}</small>}
    </div>
  );
}

/** Asks first, naming the card; true once it is deleted. */
function useRemoveCard() {
  const t = useT('bizcards');
  return async (card: Card) => {
    if (!(await confirmDialog(t('Karte „{label}“ von {name} löschen? Ihr Link und ihr Code funktionieren dann nicht mehr. Kontakte und ihr Verlauf bleiben erhalten.', { label: card.label, name: card.data.name }), { danger: true, confirm: t('Karte löschen') }))) return false;
    return !!(await act(() => api.del(`/api/cards/${card.id}`), t('Karte gelöscht')));
  };
}

function EditCard({ card, look, calendars, onClose, onSaved }: { card: Card; look: Look; calendars: Mine['calendars']; onClose: () => void; onSaved: () => void }) {
  const t = useT('bizcards');
  const [label, setLabel] = useState(card.label);
  const [v, setV] = useState(card.data);
  const [busy, setBusy] = useState(false);
  const set = (p: Partial<CardData>) => setV((x) => ({ ...x, ...p }));
  const link = (i: number, p: Partial<CardData['links'][number]>) => set({ links: v.links.map((l, n) => (n === i ? { ...l, ...p } : l)) });
  const save = async () => {
    setBusy(true);
    const ok = await act(() => api.put(`/api/cards/${card.id}`, { label, data: { ...v, links: v.links.filter((l) => l.url.trim()) } }), t('Karte gespeichert'));
    setBusy(false);
    if (ok) onSaved();
  };
  const removeCard = useRemoveCard();
  const remove = async () => {
    if (await removeCard(card)) onSaved();
  };
  return (
    <Modal
      title={t('Karte bearbeiten')}
      onClose={onClose}
      wide
      footer={
        <>
          <button className="btn ghost danger-text bc-left" onClick={() => void remove()}>
            {t('Karte löschen')}
          </button>
          <button className="btn secondary" onClick={onClose}>
            {t('Abbrechen')}
          </button>
          <button className="btn" disabled={busy || !v.name.trim()} onClick={() => void save()}>
            {t('Speichern')}
          </button>
        </>
      }
    >
      <div className="bc-form">
        <PictureField label={t('Foto')} kind="photo" value={v.photo_url} onChange={(photo_url) => set({ photo_url })} />
        <Field label={t('Name der Karte')} hint={t('Nur für dich, z. B. „Hauptkarte“ oder „Messe“')}>
          <Input value={label} onChange={setLabel} maxLength={60} />
        </Field>
        <Field label={t('Name')}>
          <Input value={v.name} onChange={(name) => set({ name })} autoComplete="name" />
        </Field>
        <Field label={t('Position')}>
          <Input value={v.title} onChange={(title) => set({ title })} />
        </Field>
        <Field label={t('Telefon')}>
          <Input type="tel" value={v.phone} onChange={(phone) => set({ phone })} />
        </Field>
        <Field label={t('E-Mail')}>
          <Input type="email" value={v.email} onChange={(email) => set({ email })} />
        </Field>
        <div className="bc-all field">
          <span>{t('Link für Treffen')}</span>
          {!!calendars.length && (
            <Select aria={t('Buchungsseite wählen')} value={calendars.some((c) => c.url === v.book_url) ? v.book_url : ''} onChange={(book_url) => book_url && set({ book_url })} placeholder={t('Buchungsseite wählen')} options={calendars.map((c) => [c.url, c.name])} />
          )}
          <Input type="url" inputMode="url" aria-label={t('Link für Treffen')} value={v.book_url} placeholder={t('oder einen Link einfügen (https://…)')} onChange={(book_url) => set({ book_url })} />
          <small className="muted">{t('Für den Knopf „Treffen“ auf der Karte und „Treffen vereinbaren“ in der E-Mail-Signatur. Leer = kein Knopf.')}</small>
        </div>
        <Field label={t('Firma')}>
          <Input value={v.company} placeholder={look.company} onChange={(company) => set({ company })} />
        </Field>
        <Field label={t('Webseite')}>
          <Input value={v.website} placeholder={look.website} onChange={(website) => set({ website })} />
        </Field>
        <Field label={t('Adresse')}>
          <Input value={v.address} placeholder={look.address} onChange={(address) => set({ address })} />
        </Field>
        <div className="bc-all">
          <Field label={t('Über mich')}>
            <Textarea rows={3} maxLength={600} value={v.bio} placeholder={look.bio} onChange={(bio) => set({ bio })} />
          </Field>
        </div>
        <div className="bc-all field">
          <span>{t('Links und soziale Netzwerke')}</span>
          {v.links.map((l, i) => (
            <div className="bc-link" key={i}>
              <Select aria={t('Netzwerk')} value={l.kind} onChange={(kind) => link(i, { kind: kind as LinkKind })} options={LINKS} />
              <Input aria-label={t('Adresse des Links')} value={l.url} placeholder="https://" onChange={(url) => link(i, { url })} />
              <button type="button" className="icon-btn" aria-label={t('Entfernen')} onClick={() => set({ links: v.links.filter((_, n) => n !== i) })}>
                ✕
              </button>
            </div>
          ))}
          {v.links.length < 12 && (
            <button type="button" className="btn secondary small" onClick={() => set({ links: [...v.links, { kind: LINKS.find(([k]) => !v.links.some((l) => l.kind === k))?.[0] ?? 'website', url: '' }] })}>
              <Icon name="plus" size={15} /> {t('Link hinzufügen')}
            </button>
          )}
        </div>
        <PictureField label={t('Titelbild')} kind="banner" value={v.banner_url} fallback={look.banner_url} onChange={(banner_url) => set({ banner_url })} hint={t('Leer = Bild der Firma')} />
        <PictureField label={t('Logo')} kind="logo" value={v.logo_url} fallback={look.logo_url} onChange={(logo_url) => set({ logo_url })} hint={t('Leer = Logo der Firma')} />
      </div>
    </Modal>
  );
}

function EditLook({ look, onClose, onSaved }: { look: Look; onClose: () => void; onSaved: () => void }) {
  const t = useT('bizcards');
  const [v, setV] = useState(look);
  const set = (p: Partial<Look>) => setV((x) => ({ ...x, ...p }));
  const save = async () => {
    if (await act(() => api.put('/api/cards/look', v), t('Aussehen gespeichert'))) onSaved();
  };
  return (
    <Modal
      title={t('Aussehen für die ganze Firma')}
      onClose={onClose}
      wide
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>
            {t('Abbrechen')}
          </button>
          <button className="btn" onClick={() => void save()}>
            {t('Speichern')}
          </button>
        </>
      }
    >
      <p className="muted">{t('Gilt für alle Karten. Was jemand auf der eigenen Karte einträgt, hat Vorrang.')}</p>
      <div className="bc-form">
        <Field label={t('Stil')}>
          <Select value={v.style} onChange={(style) => set({ style: style as Look['style'] })} options={[['dark', t('Dunkel')], ['light', t('Hell')]]} />
        </Field>
        <Field label={t('Farbe')}>
          <input type="color" className="bc-color" value={v.accent} onChange={(e) => set({ accent: e.target.value })} />
        </Field>
        <Field label={t('Firma')}>
          <Input value={v.company} onChange={(company) => set({ company })} />
        </Field>
        <Field label={t('Webseite')}>
          <Input value={v.website} onChange={(website) => set({ website })} />
        </Field>
        <div className="bc-all">
          <Field label={t('Adresse')}>
            <Input value={v.address} onChange={(address) => set({ address })} />
          </Field>
        </div>
        <div className="bc-all">
          <Field label={t('Über die Firma')}>
            <Textarea rows={3} maxLength={600} value={v.bio} onChange={(bio) => set({ bio })} />
          </Field>
        </div>
        <PictureField label={t('Titelbild')} kind="banner" value={v.banner_url} onChange={(banner_url) => set({ banner_url })} />
        <PictureField label={t('Logo')} kind="logo" value={v.logo_url} onChange={(logo_url) => set({ logo_url })} hint={t('PNG oder JPG: E-Mail-Programme zeigen kein SVG')} />
      </div>
    </Modal>
  );
}

/** Photograph a paper card, check what the AI read, save it as a contact. */
function ScanCard({ place, onClose, onSaved }: { place: string; onClose: () => void; onSaved: () => void }) {
  const t = useT('bizcards');
  const [photo, setPhoto] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [f, setF] = useState<(Scan & { note: string; met_at: string }) | null>(null);
  const [done, setDone] = useState<{ contact_id: string; name: string; created: boolean } | null>(null);
  const empty = { first_name: '', last_name: '', company: '', title: '', phone: '', email: '', website: '', note: '', met_at: place };
  const read = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setNote('');
    try {
      const data = await shrink(file, 1600);
      setPhoto(data);
      const r = await api.post<{ fields?: Scan; unavailable?: string }>('/api/cards/scan', { data });
      setF({ ...empty, ...(r.fields ?? {}) });
      if (r.unavailable) setNote(r.unavailable);
    } catch (e) {
      toastError(e instanceof DOMException ? new Error(t('Dieses Bild lässt sich nicht öffnen. Bitte ein JPG oder PNG wählen.')) : e);
    }
    setBusy(false);
  };
  const save = async () => {
    setBusy(true);
    const r = await act(() => api.post('/api/cards/scan/save', f));
    setBusy(false);
    if (!r) return;
    setDone(r);
    onSaved();
  };
  const again = () => {
    setPhoto('');
    setF(null);
    setNote('');
    setDone(null);
  };
  const set = (p: Partial<typeof empty>) => setF((x) => ({ ...x!, ...p }));
  return (
    <Modal
      title={t('Papierkarte scannen')}
      onClose={onClose}
      footer={
        done ? (
          <>
            <button className="btn secondary" onClick={again}>
              {t('Nächste Karte')}
            </button>
            <button className="btn" onClick={() => navigate(`contacts/${done.contact_id}`)}>
              {t('Kontakt öffnen')}
            </button>
          </>
        ) : f && !busy ? (
          <>
            <button className="btn secondary" onClick={again}>
              {t('Neues Foto')}
            </button>
            <button className="btn" disabled={!(f.first_name.trim() || f.last_name.trim() || f.company.trim()) || !(f.email.trim() || f.phone.trim())} onClick={() => void save()}>
              {t('Als Kontakt speichern')}
            </button>
          </>
        ) : undefined
      }
    >
      {done ? (
        <p className="bc-done">
          <Icon name="ok" size={22} /> {done.created ? t('{name} ist jetzt in deinen Kontakten.', { name: done.name }) : t('{name} war schon in deinen Kontakten. Leere Felder sind ergänzt.', { name: done.name })}
        </p>
      ) : busy ? (
        <div className="bc-reading">
          {photo && <img src={photo} alt="" />}
          <Spinner />
          <p>{f ? t('Speichert …') : t('Die KI liest die Karte. Das dauert ein paar Sekunden.')}</p>
        </div>
      ) : f ? (
        <>
          {photo && <img className="bc-shot" src={photo} alt={t('Foto der Karte')} />}
          {note ? <p className="bc-warn">{note}</p> : <p className="muted">{t('Bitte kurz prüfen, dann speichern.')}</p>}
          <div className="bc-form">
            <Field label={t('Vorname')}>
              <Input value={f.first_name} onChange={(first_name) => set({ first_name })} />
            </Field>
            <Field label={t('Nachname')}>
              <Input value={f.last_name} onChange={(last_name) => set({ last_name })} />
            </Field>
            <Field label={t('Firma')}>
              <Input value={f.company} onChange={(company) => set({ company })} />
            </Field>
            <Field label={t('Position')}>
              <Input value={f.title} onChange={(title) => set({ title })} />
            </Field>
            <Field label={t('Telefon')}>
              <Input type="tel" value={f.phone} onChange={(phone) => set({ phone })} />
            </Field>
            <Field label={t('E-Mail')}>
              <Input type="email" value={f.email} onChange={(email) => set({ email })} />
            </Field>
            <Field label={t('Webseite')}>
              <Input value={f.website} onChange={(website) => set({ website })} />
            </Field>
            <Field label={t('Getroffen bei')}>
              <Input value={f.met_at} onChange={(met_at) => set({ met_at })} maxLength={80} />
            </Field>
            <div className="bc-all">
              <Field label={t('Notiz')}>
                <Textarea rows={2} maxLength={500} value={f.note} onChange={(n) => set({ note: n })} />
              </Field>
            </div>
          </div>
        </>
      ) : (
        <div className="bc-start">
          <p>{t('Karte flach hinlegen, gutes Licht, ganz ins Bild. Die KI füllt Name, Firma, Telefon und E-Mail aus. Du prüfst alles, bevor es gespeichert wird.')}</p>
          <label className="btn bc-file bc-wide">
            <Icon name="camera" size={18} /> {t('Karte fotografieren')}
            <input type="file" accept="image/*" capture="environment" onChange={(e) => void read(e.target.files?.[0])} />
          </label>
          <label className="btn secondary bc-file bc-wide">
            <Icon name="image" size={18} /> {t('Foto auswählen')}
            <input type="file" accept="image/*" onChange={(e) => void read(e.target.files?.[0])} />
          </label>
          <button className="btn ghost bc-wide" onClick={() => setF(empty)}>
            {t('Selbst eintippen')}
          </button>
          <small className="muted">{t('Das Foto wird nur gelesen, nicht gespeichert.')}</small>
        </div>
      )}
    </Modal>
  );
}

function SendIt({ card, look, kind, onClose }: { card: Card; look: Look; kind: 'text' | 'email'; onClose: () => void }) {
  const t = useT('bizcards');
  const url = via(card.url, kind);
  const [text, setText] = useState(() => t('Hallo, hier ist meine Visitenkarte: {url}\n\n{name}', { url, name: card.data.name }));
  const subject = t('Visitenkarte von {name}', { name: [card.data.name, card.data.company || look.company].filter(Boolean).join(', ') });
  const href = kind === 'text' ? `sms:?&body=${encodeURIComponent(text)}` : `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  return (
    <Modal
      title={kind === 'text' ? t('Per SMS schicken') : t('Per E-Mail schicken')}
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary bc-send" onClick={() => void copyText(text, t('Text kopiert'))}>
            <Icon name="copy" size={16} /> {t('Text kopieren')}
          </button>
          <a className="btn bc-send" href={href}>
            <Icon name={kind === 'text' ? 'sms' : 'email'} size={16} /> {kind === 'text' ? t('Nachrichten-App öffnen') : t('E-Mail-Programm öffnen')}
          </a>
        </>
      }
    >
      <Field label={t('Nachricht')} hint={t('Du wählst den Empfänger und schickst die Nachricht selbst ab.')}>
        <Textarea rows={5} value={text} onChange={setText} />
      </Field>
    </Modal>
  );
}

function Signature({ card, onClose }: { card: Card; onClose: () => void }) {
  const t = useT('bizcards');
  const { data } = useLoad(() => api.get<{ html: string }>(`/api/cards/${card.id}/signature`), [card.id]);
  const box = useRef<HTMLDivElement>(null);
  const copy = async () => {
    if (!data) return;
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([data.html], { type: 'text/html' }), 'text/plain': new Blob([box.current?.innerText ?? ''], { type: 'text/plain' }) })]);
    } catch {
      // Browsers without rich copy: mark the preview and copy the marked part.
      const range = document.createRange();
      range.selectNodeContents(box.current!);
      const sel = getSelection()!;
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand('copy');
      sel.removeAllRanges();
    }
    toast(t('Signatur kopiert'));
  };
  return (
    <Modal
      title={t('E-Mail-Signatur')}
      onClose={onClose}
      wide
      footer={
        <button className="btn" disabled={!data} onClick={() => void copy()}>
          <Icon name="copy" size={16} /> {t('Signatur kopieren')}
        </button>
      }
    >
      {data ? <div ref={box} className="bc-sig" dangerouslySetInnerHTML={{ __html: data.html }} /> : <Spinner />}
      <p className="muted">{t('Kopieren und in den Einstellungen deines E-Mail-Programms unter „Signatur“ einfügen. In Gmail: Einstellungen → Alle Einstellungen → Signatur.')}</p>
      {data && (
        <details>
          <summary>{t('HTML-Code anzeigen')}</summary>
          <CodeBox text={data.html} />
        </details>
      )}
    </Modal>
  );
}

function CallBackground({ card, look, onClose }: { card: Card; look: Look; onClose: () => void }) {
  const t = useT('bizcards');
  const [pic, setPic] = useState<{ blob: Blob; url: string } | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let url = '';
    let on = true;
    callPicture(card, look, t('Scannen für meine Daten')).then(
      (blob) => on && setPic({ blob, url: (url = URL.createObjectURL(blob)) }),
      () => on && setFailed(true),
    );
    return () => {
      on = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [card, look]);
  return (
    <Modal
      title={t('Hintergrund für Videoanrufe')}
      onClose={onClose}
      wide
      footer={
        <button className="btn" disabled={!pic} onClick={() => pic && saveBlob(pic.blob, `${card.slug}-background.png`)}>
          <Icon name="download" size={16} /> {t('Bild herunterladen')}
        </button>
      }
    >
      {pic ? <img className="bc-call" src={pic.url} alt={t('Vorschau')} /> : failed ? <p className="bc-warn">{t('Das Bild ließ sich nicht zeichnen. Bitte die Seite neu laden.')}</p> : <Spinner />}
      <p className="muted">{t('In Zoom, Meet oder Teams als Hintergrundbild hochladen. Du siehst dich selbst gespiegelt, die anderen sehen den Code richtig herum.')}</p>
    </Modal>
  );
}

function Nfc({ card, onClose }: { card: Card; onClose: () => void }) {
  const t = useT('bizcards');
  const url = via(card.url, 'nfc');
  const Reader = (window as any).NDEFReader;
  const [wait, setWait] = useState(false);
  const write = async () => {
    setWait(true);
    await act(() => new Reader().write({ records: [{ recordType: 'url', data: url }] }), t('Tag beschrieben'));
    setWait(false);
  };
  return (
    <Modal
      title={t('NFC-Karte')}
      onClose={onClose}
      footer={
        Reader ? (
          <button className="btn" disabled={wait} onClick={() => void write()}>
            {wait ? t('Tag jetzt ans Handy halten …') : t('Tag mit diesem Handy beschreiben')}
          </button>
        ) : undefined
      }
    >
      <p>{t('Dieser Link gehört auf den NFC-Tag. Wer das Handy daran hält, sieht deine Karte.')}</p>
      <CodeBox text={url} />
      <ol className="bc-steps">
        <li>{t('Eine App wie „NFC Tools“ öffnen (iPhone und Android).')}</li>
        <li>{t('„Schreiben“ und als Inhalt „URL“ wählen, den Link einfügen.')}</li>
        <li>{t('Die leere NFC-Karte oder den Aufkleber ans Handy halten.')}</li>
      </ol>
    </Modal>
  );
}

function Meeting({ card, onClose, onSaved }: { card: Card; onClose: () => void; onSaved: () => void }) {
  const t = useT('bizcards');
  const [v, setV] = useState(card.meeting_at);
  const save = async (meeting_at: string) => {
    if (await act(() => api.put(`/api/cards/${card.id}`, { meeting_at }), t('Gespeichert'))) onSaved();
  };
  return (
    <Modal
      title={t('Wo triffst du gerade Leute?')}
      onClose={onClose}
      footer={
        <>
          {card.meeting_at && (
            <button className="btn secondary" onClick={() => void save('')}>
              {t('Entfernen')}
            </button>
          )}
          <button className="btn" onClick={() => void save(v)}>
            {t('Speichern')}
          </button>
        </>
      }
    >
      <Field label={t('Ort oder Veranstaltung')} hint={t('Wer dir seine Daten schickt, bekommt im CRM das Tag „met: …“ mit diesem Ort.')}>
        <Input value={v} onChange={setV} maxLength={80} autoFocus placeholder={t('z. B. Frühjahrsmesse')} />
      </Field>
    </Modal>
  );
}

function CardFace({ card, look, children }: { card: Card; look: Look; children?: ReactNode }) {
  const t = useT('bizcards');
  const c = card.data;
  const src = useCode(card, look.accent);
  const banner = c.banner_url || look.banner_url;
  const logo = c.logo_url || look.logo_url;
  const bio = c.bio || look.bio;
  return (
    <section className={`bc-card ${look.style}`} style={{ '--ac': look.accent } as React.CSSProperties}>
      <div className="bc-face">
        <div className="bc-banner">
          {banner && <img src={banner} alt="" />}
          {logo && (
            <span className="bc-logo">
              <img src={logo} alt="" />
            </span>
          )}
        </div>
        <div className="bc-photo">{c.photo_url ? <img src={c.photo_url} alt="" /> : <b>{c.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('')}</b>}</div>
        <div className="bc-in">
          <h2>{c.name}</h2>
          {who(c, look) && <p className="bc-who">{who(c, look)}</p>}
          {bio && <p className="bc-bio">{bio}</p>}
          <div className="bc-qr">{src && <img src={src} alt={t('QR-Code zu deiner Karte')} />}</div>
          <p className="bc-scan">{t('Scannen und meine Daten speichern. Keine App nötig.')}</p>
        </div>
      </div>
      <div className="bc-foot">{children}</div>
    </section>
  );
}

function LeadRow({ l }: { l: Lead }) {
  const t = useT('bizcards');
  return (
    <Link to={`contacts/${l.contact_id}`} className="bc-lead">
      <Icon name={l.via === 'scan' ? 'camera' : 'contact'} size={18} />
      <span>
        <b>{l.name}</b>
        <small>{[l.company, l.met_at, l.via === 'scan' ? t('gescannt') : t('selbst geschickt')].filter(Boolean).join(' · ')}</small>
      </span>
      <small>{ago(l.created_at)}</small>
    </Link>
  );
}

function StatsBox({ card, version }: { card: Card; version: number }) {
  const t = useT('bizcards');
  const { data } = useLoad(() => api.get<Stats>(`/api/cards/${card.id}/stats`), [card.id, version]);
  const s = data ?? { days: [], total: { open: 0, save: 0, exchange: 0 }, sources: {} };
  const sum = (c: Count) => c.open + c.save + c.exchange;
  const top = Math.max(1, ...s.days.map(sum));
  const names: Record<string, string> = { signature: t('E-Mail-Signatur'), email: t('Per E-Mail geschickt'), qr: t('Code gescannt'), text: t('Per SMS geschickt'), nfc: t('NFC-Karte'), call: t('Videoanruf'), link: t('Link') };
  const rows = Object.keys(names).filter((k) => k === 'signature' || k === 'email' || s.sources[k]);
  const zero: Count = { open: 0, save: 0, exchange: 0 };
  return (
    <section className="bc-box">
      <h3>{t('Letzte 30 Tage')}</h3>
      <div className="bc-nums">
        <div>
          <small>{t('Geöffnet')}</small>
          <b>{s.total.open}</b>
        </div>
        <div>
          <small>{t('Gespeichert')}</small>
          <b>{s.total.save}</b>
        </div>
        <div>
          <small>{t('Daten geschickt')}</small>
          <b>{s.total.exchange}</b>
        </div>
      </div>
      <div className="bc-bars" aria-hidden="true">
        {s.days.map((x) => (
          <i key={x.day} title={`${x.day}: ${x.open} · ${x.save} · ${x.exchange}`} className={sum(x) ? 'on' : ''} style={{ height: sum(x) ? `${Math.max(12, (sum(x) / top) * 100)}%` : undefined }} />
        ))}
      </div>
      {rows.map((k) => {
        const c = s.sources[k] ?? zero;
        return (
          <div className="bc-src" key={k}>
            <span>{names[k]}</span>
            <span>
              {c.open} · {c.save} · {c.exchange}
            </span>
          </div>
        );
      })}
      <small className="muted">{t('Geöffnet · gespeichert · Daten geschickt')}</small>
    </section>
  );
}

function Team({ look, calendars, onLook }: { look: Look; calendars: Mine['calendars']; onLook: () => void }) {
  const t = useT('bizcards');
  const { data, reload } = useLoad(() => api.get<{ people: Person[] }>('/api/cards/team'), []);
  const [edit, setEdit] = useState<Card | null>(null);
  const removeCard = useRemoveCard();
  const make = async (user_id: string) => {
    const c = await act(() => api.post<Card>('/api/cards', { user_id, label: t('Hauptkarte') }), t('Karte erstellt'));
    if (!c) return;
    await reload();
    setEdit(c);
  };
  if (!data) return <Spinner />;
  return (
    <>
      <section className="bc-box bc-lookrow" data-tour="cards-look">
        <span className="bc-dot" style={{ background: look.accent }} />
        <div>
          <b>{t('Aussehen für die ganze Firma')}</b>
          <small className="muted">{t('Farbe, Logo, Titelbild, Adresse und Text für alle Karten')}</small>
        </div>
        <button className="btn secondary" onClick={onLook}>
          <Icon name="palette" size={16} /> {t('Ändern')}
        </button>
      </section>
      <div className="bc-team" data-tour="cards-team">
        {data.people.map((p) => (
          <section className="bc-box" key={p.id}>
            <h3>{p.name}</h3>
            <small className="muted">{p.email}</small>
            {p.cards.map((c) => (
              <div className="bc-tcard" key={c.id}>
                <span>{c.label}</span>
                <button className="btn secondary small" onClick={() => setEdit(c)}>
                  <Icon name="edit" size={14} /> {t('Bearbeiten')}
                </button>
                <a className="btn secondary small" href={`${c.url}?preview=1`} target="_blank" rel="noopener">
                  <Icon name="external" size={14} /> {t('Öffnen')}
                </a>
                <button className="btn ghost small danger-text" onClick={() => void removeCard(c).then((ok) => void (ok && reload()))}>
                  <Icon name="trash" size={14} /> {t('Karte löschen')}
                </button>
              </div>
            ))}
            {!p.cards.length && (
              <button className="btn small" onClick={() => void make(p.id)}>
                <Icon name="plus" size={14} /> {t('Karte erstellen')}
              </button>
            )}
          </section>
        ))}
      </div>
      {edit && (
        <EditCard
          card={edit}
          look={look}
          calendars={calendars}
          onClose={() => setEdit(null)}
          onSaved={() => {
            setEdit(null);
            void reload();
          }}
        />
      )}
    </>
  );
}

export function BizCards() {
  const t = useT('bizcards');
  const { data, reload, error } = useLoad(() => api.get<Mine>('/api/cards'), []);
  const [tab, setTab] = useState('mine');
  const [cur, setCur] = useState('');
  const [open, setOpen] = useState<Dialog>(null);
  const [version, setVersion] = useState(0);
  const removeCard = useRemoveCard();
  const card = data?.cards.find((c) => c.id === cur) ?? data?.cards[0];

  // `cards?scan=1` and `cards?show=1` (menu, quick actions, a shortcut on the home screen) open the scanner or the code at once.
  useEffect(() => {
    const read = () => {
      if (!location.pathname.endsWith('/cards')) return;
      const q = new URLSearchParams(location.search);
      const to = q.get('scan') ? 'scan' : q.get('show') ? 'code' : null;
      if (!to) return;
      history.replaceState(history.state, '', location.pathname);
      setTab('mine');
      setOpen(to);
    };
    read();
    window.addEventListener('pghl:nav', read);
    return () => window.removeEventListener('pghl:nav', read);
  }, []);

  if (!data) return error ? <Empty>{error}</Empty> : <Spinner />;
  const close = () => setOpen(null);
  const saved = () => {
    close();
    void reload();
  };
  const make = async () => {
    const c = await act(() => api.post<Card>('/api/cards', { label: data.cards.length ? t('Karte {n}', { n: data.cards.length + 1 }) : t('Hauptkarte') }), t('Karte erstellt'));
    if (!c) return;
    await reload();
    setCur(c.id);
    setOpen('edit');
  };
  const share = async () => {
    if (!card) return;
    if (!navigator.share) return copyText(card.url, t('Link kopiert'));
    try {
      await navigator.share({ title: card.data.name, url: card.url });
    } catch {
      /* closed by the person */
    }
  };
  const picture = () => card && act(async () => saveBlob(await codePicture(card, data.look, t('Scannen und meine Daten speichern. Keine App nötig.')), `${card.slug}-code.png`), t('Bild gespeichert'));
  const tiles: [IconName, string, () => unknown][] = [
    ['social', t('Teilen'), share],
    ['link', t('Link kopieren'), () => card && copyText(card.url, t('Link kopiert'))],
    ['apps', t('Code zeigen'), () => setOpen('code')],
    ['sms', t('Per SMS'), () => setOpen('text')],
    ['email', t('Per E-Mail'), () => setOpen('email')],
    ['edit', t('E-Mail-Signatur'), () => setOpen('signature')],
    ['monitor', t('Anruf-Hintergrund'), () => setOpen('call')],
    ['image', t('Code als Bild'), picture],
    ['card', t('NFC-Karte'), () => setOpen('nfc')],
    ['camera', t('Karte scannen'), () => setOpen('scan')],
  ];

  return (
    <div className="bc">
      <PageHead title={t('Visitenkarten')}>
        <button className="btn" data-tour="cards-scan" onClick={() => setOpen('scan')}>
          <Icon name="camera" size={16} /> {t('Karte scannen')}
        </button>
      </PageHead>
      {data.manages && <Tabs tabs={[['mine', t('Meine Karte')], ['team', t('Team')]]} value={tab} onChange={setTab} />}
      {tab === 'team' && data.manages ? (
        <Team look={data.look} calendars={data.calendars} onLook={() => setOpen('look')} />
      ) : !card ? (
        <Empty
          action={
            <button className="btn" data-tour="cards-new" onClick={() => void make()}>
              <Icon name="contact" size={16} /> {t('Meine Karte erstellen')}
            </button>
          }
        >
          {t('Deine digitale Visitenkarte: Andere scannen den Code und speichern deine Daten, ganz ohne App. Ein Klick, und sie ist mit deinem Profil ausgefüllt.')}
        </Empty>
      ) : (
        <>
          <div className="bc-pills" data-tour="cards-list">
            {data.cards.map((c) => (
              <button key={c.id} className={c.id === card.id ? 'on' : ''} aria-pressed={c.id === card.id} onClick={() => setCur(c.id)}>
                {c.label}
              </button>
            ))}
            {data.cards.length < 10 && (
              <button className="new" onClick={() => void make()}>
                <Icon name="plus" size={15} /> {t('Neue Karte')}
              </button>
            )}
          </div>
          <div className="bc-cols">
            <div>
              <CardFace card={card} look={data.look}>
                <button className="btn secondary" onClick={() => setOpen('edit')}>
                  <Icon name="edit" size={16} /> {t('Karte bearbeiten')}
                </button>
                <a className="btn secondary" href={`${card.url}?preview=1`} target="_blank" rel="noopener">
                  <Icon name="external" size={16} /> {t('Karte öffnen')}
                </a>
              </CardFace>
              <button className="bc-meet" data-tour="cards-meeting" onClick={() => setOpen('meet')}>
                <Icon name="place" size={20} />
                <span>
                  <small>{t('Leute treffen bei')}</small>
                  <b>{card.meeting_at || t('Ort eintragen')}</b>
                </span>
                <span aria-hidden="true">›</span>
              </button>
              <button className="btn ghost small danger-text bc-del" onClick={() => void removeCard(card).then((ok) => void (ok && reload()))}>
                <Icon name="trash" size={15} /> {t('Karte löschen')}
              </button>
            </div>
            <div>
              <div className="bc-tiles" data-tour="cards-share">
                {tiles.map(([icon, label, run]) => (
                  <button key={label} onClick={() => void run()}>
                    <Icon name={icon} size={22} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
              <StatsBox card={card} version={version} />
              <div className="bc-newhead">
                <h3>{t('Neu durch deine Karten')}</h3>
                {data.leads.length > 5 && (
                  <button className="btn ghost small" onClick={() => setOpen('leads')}>
                    {t('Alle anzeigen')}
                  </button>
                )}
              </div>
              <section className="bc-box bc-leads" data-tour="cards-leads">
                {data.leads.length ? data.leads.slice(0, 5).map((l) => <LeadRow key={l.contact_id} l={l} />) : <p className="muted">{t('Wer dir seine Daten schickt und welche Papierkarten du scannst, steht hier. Alles ist schon in deinem CRM.')}</p>}
              </section>
            </div>
          </div>
        </>
      )}

      {open === 'scan' && (
        <ScanCard
          place={card?.meeting_at ?? ''}
          onClose={close}
          onSaved={() => {
            setVersion((n) => n + 1);
            void reload();
          }}
        />
      )}
      {open === 'look' && <EditLook look={data.look} onClose={close} onSaved={saved} />}
      {open === 'leads' && (
        <Modal title={t('Neu durch deine Karten')} onClose={close}>
          {data.leads.map((l) => (
            <LeadRow key={l.contact_id} l={l} />
          ))}
        </Modal>
      )}
      {card && open === 'edit' && <EditCard key={card.id} card={card} look={data.look} calendars={data.calendars} onClose={close} onSaved={saved} />}
      {card && open === 'code' && <ShowCode card={card} look={data.look} onClose={close} onShare={() => void share()} />}
      {card && (open === 'text' || open === 'email') && <SendIt card={card} look={data.look} kind={open} onClose={close} />}
      {card && open === 'signature' && <Signature card={card} onClose={close} />}
      {card && open === 'call' && <CallBackground card={card} look={data.look} onClose={close} />}
      {card && open === 'nfc' && <Nfc card={card} onClose={close} />}
      {card && open === 'meet' && <Meeting card={card} onClose={close} onSaved={saved} />}
    </div>
  );
}

/** The code as large as the screen allows, to hold the phone out to somebody. */
function ShowCode({ card, look, onClose, onShare }: { card: Card; look: Look; onClose: () => void; onShare: () => void }) {
  const t = useT('bizcards');
  const src = useCode(card, look.accent);
  return (
    <Modal
      title={card.data.name}
      onClose={onClose}
      footer={
        <button className="btn" onClick={onShare}>
          <Icon name="social" size={16} /> {t('Teilen')}
        </button>
      }
    >
      <div className="bc-big">{src ? <img src={src} alt={t('QR-Code zu deiner Karte')} /> : <Spinner />}</div>
      <p className="bc-bigtext">{t('Mit der Handykamera scannen')}</p>
    </Modal>
  );
}
