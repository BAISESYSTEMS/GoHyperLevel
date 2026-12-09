import { useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import { Badge, Modal, Spinner, act } from '../ui';
import { SignupLink } from '../referrals';
import { FILTERS, PINNED, SUB_PRESETS, filterPresets } from './ai-gallery-filter';
import './AiGallery.css';
import { intlLocale, tr, useT } from '../i18n';

/**
 * The provider gallery of Einstellungen → KI-Anbieter: search, filters (EU-Hosting, günstig, schnell, lokal, Abo-Anmeldung) and the
 * kind of provider, a card per preset with "Konto anlegen ↗" (the partner-link mechanism of modules/referrals.ts), an "EU-Hosting"
 * badge where the provider's own documentation says where data is processed, and the live model list with prices per million tokens.
 */

const KINDS: [string, string][] = [
  ['', 'Alle'],
  ['text', 'Text-Modelle'],
  ['local', 'Lokal & Proxy'],
  ['media', 'Bild, Video & Audio'],
  ['voice', 'Sprache'],
  ['custom', 'Eigene'],
];
const usd = (v?: number) => (v === undefined || v === null ? '–' : `$${v.toLocaleString(intlLocale(), { minimumFractionDigits: v < 1 ? 2 : 2, maximumFractionDigits: 4 })}`);
const tm = tr('media');
const tokens = (n?: number) => (n ? (n >= 1_000_000 ? tm('{n} Mio.', { n: (n / 1_000_000).toLocaleString(intlLocale(), { maximumFractionDigits: 1 }) }) : tm('{n} Tsd.', { n: Math.round(n / 1000).toLocaleString(intlLocale()) })) : '–');

export function Gallery({ presets, capLabels, onPick, onSubscription }: { presets: any[]; capLabels: Record<string, string>; onPick: (p: any) => void; onSubscription: (kind: 'chatgpt' | 'claude') => void }) {
  const tx = useT('media');
  const [q, setQ] = useState('');
  const [kind, setKind] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const shown = useMemo(() => filterPresets(presets, { q, kind, tags }), [presets, q, kind, tags]);
  const toggle = (t: string) => setTags((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]));
  const subCards = (!kind || kind === 'text') && tags.every((t) => t === 'sub') && !q.trim();
  return (
    <>
      <div className="aig-toolbar" data-tour="aig-filters">
        <input type="search" className="aig-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx('Anbieter suchen …')} aria-label={tx('Anbieter suchen')} />
      </div>
      <div className="aig-chips" role="group" aria-label={tx('Filter')}>
        <span className="lbl">{tx('Filter')}</span>
        {FILTERS.map(([k, l]) => (
          <button key={k} type="button" className={`aig-chip${k === 'eu' ? ' eu' : ''}`} aria-pressed={tags.includes(k)} onClick={() => toggle(k)} data-tour={k === 'eu' ? 'aig-eu' : undefined}>
            {tx(l)}
          </button>
        ))}
      </div>
      <div className="aig-chips" role="group" aria-label={tx('Art des Anbieters')}>
        <span className="lbl">{tx('Art')}</span>
        {KINDS.map(([k, l]) => (
          <button key={k} type="button" className="aig-chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
            {tx(l)}
          </button>
        ))}
      </div>
      <div className="aig-count" aria-live="polite">
        {tx('{length} von {length2} Anbietern', { length: shown.length, length2: presets.length })}
      </div>
      <div className="aig-grid" data-tour="aic-presets">
        {subCards && (
          <>
            <div className="aig-card pinned">
              <button type="button" className="aig-main" onClick={() => onSubscription('chatgpt')}>
                <span className="aig-name">
                  {tx('Mit ChatGPT anmelden')}
                  <span className="aig-badges">
                    <span className="aig-badge sub">{tx('Abo-Anmeldung')}</span>
                  </span>
                </span>
                <span className="aig-meta">{tx('Dein ChatGPT-Plan statt API-Schlüssel – persönlich, für deinen Agenten, Assistenten und die Werkstatt.')}</span>
              </button>
            </div>
            <div className="aig-card pinned">
              <button type="button" className="aig-main" onClick={() => onSubscription('claude')}>
                <span className="aig-name">
                  {tx('Mit Claude verbinden')}
                  <span className="aig-badges">
                    <span className="aig-badge sub">{tx('Abo-Anmeldung')}</span>
                  </span>
                </span>
                <span className="aig-meta">{tx('Claude Code auf deinem Rechner mit deinem Pro- oder Max-Abo (Bridge).')}</span>
              </button>
            </div>
          </>
        )}
        {shown.map((p) => (
          <div key={p.id} className={`aig-card${PINNED.includes(p.id) ? ' pinned' : ''}`}>
            <button type="button" className="aig-main" onClick={() => onPick(p)}>
              <span className="aig-name">
                {p.label}
                <span className="aig-badges">
                  {PINNED.includes(p.id) && <span className="aig-badge pin">{tx('Empfohlen')}</span>}
                  {p.eu && (
                    <span className="aig-badge eu" title={tx('{note} Quelle: {source}', { note: String(p.eu.note), source: String(p.eu.source) })} data-tour="aig-eu-badge">
                      {tx('EU-Hosting ·')} {p.eu.region}
                    </span>
                  )}
                  {SUB_PRESETS.has(p.id) && <span className="aig-badge sub">{tx('Abo möglich')}</span>}
                  {p.local && <span className="aig-badge">{tx('lokal')}</span>}
                  {(p.tags ?? []).includes('cheap') && <span className="aig-badge">{tx('günstig')}</span>}
                  {(p.tags ?? []).includes('fast') && <span className="aig-badge">{tx('schnell')}</span>}
                  {(p.tags ?? []).includes('gateway') && <span className="aig-badge">{tx('Gateway')}</span>}
                  {(p.realtime?.audio_tts || p.realtime?.stt) && <span className="aig-badge">{tx('Live')}</span>}
                </span>
              </span>
              <span className="aic-caps">
                {p.capabilities.map((c: string) => (
                  <span key={c} className="aic-cap">
                    {capLabels[c] ?? c}
                  </span>
                ))}
              </span>
              <span className="aig-meta">
                {p.group === 'text' || p.group === 'local' ? (tx('Richtwert ≈ {v0} / {v1} je 1 Mio. Tokens ·', { v0: usd(p.price.input), v1: usd(p.price.output) }) + ' ') : ''}
                {p.key_required ? p.key_hint : tx('Schlüssel optional')}
              </span>
            </button>
            <div className="aig-foot">
              <SignupLink id={p.referral || p.id} />
              {p.docs && (
                <a href={p.docs} target="_blank" rel="noopener noreferrer">
                  {tx('Doku ↗')}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      {!shown.length && !subCards && <div className="aig-empty">{tx('Kein Anbieter passt zu dieser Suche. Jede OpenAI-kompatible Adresse geht auch mit „Benutzerdefiniert“.')}</div>}
    </>
  );
}

/** Live model list of a connection with context size and prices per million tokens (where the provider's list has them). */
export function ModelsModal({ conn, preset, onClose, onChanged }: { conn: any; preset: any; onClose: () => void; onChanged: () => void }) {
  const tx = useT('media');
  const [q, setQ] = useState('');
  const [r, setR] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const load = async (refresh = false, text = q) => {
    setLoading(true);
    try {
      setR(await api.get(`/api/ai-connections/${conn.id}/models?${refresh ? 'refresh=1&' : ''}q=${encodeURIComponent(text)}`));
    } catch (e) {
      setR({ models: [], details: [], total: 0, live: false, error: (e as Error).message });
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const t = setTimeout(() => void load(false, q), q ? 300 : 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);
  const rows: any[] = r ? (r.details?.length ? r.details : (r.models ?? []).map((id: string) => ({ id }))) : [];
  const priced = rows.some((m) => m.in !== undefined);
  const current = conn.models?.text;
  const use = async (id: string) => {
    if (await act(() => api.patch(`/api/ai-connections/${conn.id}`, { models: { ...conn.models, text: id } }), tx('„{id}“ ist jetzt das Standard-Modell', { id }))) onChanged();
  };
  return (
    <Modal title={tx('Modelle von {v0}', { v0: String(conn.label || preset?.label || conn.provider) })} onClose={onClose} wide>
      <div className="aim-bar">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx('Modell suchen …')} aria-label={tx('Modell suchen')} />
        <button className="btn secondary aisub-btn" onClick={() => void load(true)} disabled={loading}>
          {loading ? tx('Lade …') : tx('Neu laden')}
        </button>
      </div>
      {r?.error && <p className="aisub-err">{tx('Liste nicht verfügbar:')} {r.error}</p>}
      {r && !r.live && !r.error && <p className="aisub-note">{tx('Dieser Anbieter hat keine Modell-Liste per Schnittstelle – hier stehen Vorschläge. Jede Modell-ID kannst du im Verbindungsformular selbst eintippen.')}</p>}
      {r?.live && !priced && <p className="aisub-note">{tx('Dieser Anbieter nennt in seiner Liste keine Preise. Eigene Preise (für die Kostenschätzung) trägst du im Formular unter „Erweitert“ ein.')}</p>}
      {!r ? (
        <Spinner />
      ) : (
        <>
          <div className="aim-wrap">
            <table className="aim-table">
              <thead>
                <tr>
                  <th>{tx('Modell')}</th>
                  <th className="num">{tx('Kontext')}</th>
                  <th className="num">{tx('Eingabe je 1 Mio.')}</th>
                  <th className="num">{tx('Ausgabe je 1 Mio.')}</th>
                  <th>{tx('Merkmale')}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((m) => (
                  <tr key={m.id}>
                    <td className="id aim-id">
                      {m.id}
                      {m.name && m.name !== m.id && <div className="aisub-note">{m.name}</div>}
                    </td>
                    <td className="num">{tokens(m.context)}</td>
                    <td className="num">{m.free ? tx('kostenlos') : usd(m.in)}</td>
                    <td className="num">{m.free ? tx('kostenlos') : usd(m.out)}</td>
                    <td>
                      {m.vision && <Badge tone="blue">{tx('Bilder')}</Badge>} {m.tools && <Badge tone="green">{tx('Werkzeuge')}</Badge>}
                    </td>
                    <td className="num">
                      {conn.editable && (m.id === current ? <Badge tone="green">{tx('Standard')}</Badge> : <button className="btn secondary aisub-btn" onClick={() => void use(m.id)}>{tx('Als Standard')}</button>)}
                    </td>
                  </tr>
                ))}
                {!rows.length && (
                  <tr>
                    <td colSpan={6} className="muted">
                      {tx('Keine Treffer.')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="aisub-note" style={{ marginTop: 8 }}>
            {r.total > rows.length ? (tx('{length} von {total} Modellen – oben suchen, um die Liste einzugrenzen.', { length: rows.length, total: String(r.total) }) + ' ') : (tx('{length} Modelle.', { length: rows.length }) + ' ')}
            {tx('Preise in US-Dollar je eine Million Tokens, wie der Anbieter sie nennt; die Kostenschätzung in HyperLevel nutzt sie, solange du keine eigenen einträgst.')}
          </p>
        </>
      )}
    </Modal>
  );
}

