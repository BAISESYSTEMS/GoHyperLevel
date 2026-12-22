import { useEffect, useRef, useState } from 'react';
import { api, dt } from '../api';
import { Badge, Check, CodeBox, Empty, Field, Input, Select, Spinner, Textarea, act, confirmAsk, toast, useLoad } from '../ui';
import { LegalNotice } from './ConsentKit';
import { useT } from '../i18n';

/** Settings → Einwilligung & Recht → Cookie-Banner: the editor with a live preview, the script-blocking howto and the consent log. */

const CATS: [string, string][] = [['statistics', 'Statistik'], ['marketing', 'Marketing'], ['external_media', 'Externe Medien']];
const CHOICE: Record<string, string> = { accept_all: 'Alle akzeptiert', reject_all: 'Nur notwendige', custom: 'Eigene Auswahl' };

const SNIPPET = `<!-- Statistik: wird erst nach Zustimmung geladen -->` + // i18n-ignore (code sample the user copies)
`
<script type="text/plain" data-category="statistics" src="https://stats.example.com/script.js"></script>

<!-- Marketing: Inline-Code geht genauso -->
<script type="text/plain" data-category="marketing">
  /* z. B. ein Werbe-Pixel */
</script>

<!-- Externe Medien: Einbettungen werden durch einen Platzhalter ersetzt -->
<iframe data-category="external_media" data-src="https://www.youtube-nocookie.com/embed/VIDEO_ID"></iframe>

<!-- Link zum erneuten Öffnen, z. B. im Footer -->
<a href="#cookie-settings">Cookie-Einstellungen</a>`;

function Preview({ settings }: { settings: any }) {
  const tx = useT('consent');
  const [doc, setDoc] = useState('');
  const seq = useRef(0);
  useEffect(() => {
    const mine = ++seq.current;
    const t = setTimeout(() => {
      api
        .text('POST', '/api/cmp/preview', { settings })
        .then((h) => mine === seq.current && setDoc(h))
        .catch(() => undefined);
    }, 350);
    return () => clearTimeout(t);
  }, [JSON.stringify(settings)]);
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }} data-tour="cmp-preview">
      <div className="muted small" style={{ padding: '8px 12px' }}>{tx('Vorschau (so sieht ein Besucher das Banner)')}</div>
      <iframe title={tx('Vorschau Cookie-Banner')} srcDoc={doc} sandbox="allow-scripts" style={{ width: '100%', height: 460, border: 0, background: '#f3f4f6' }} />
    </div>
  );
}

export function CmpEditor() {
  const tx = useT('consent');
  const { data, reload } = useLoad(() => api.get('/api/cmp/settings'), []);
  const log = useLoad(() => api.get('/api/cmp/log?limit=50'), []);
  const [s, setS] = useState<any>();
  useEffect(() => {
    if (data) setS(data.settings);
  }, [data]);
  if (!s) return <Spinner />;
  const set = (patch: any) => setS({ ...s, ...patch });
  const cat = (k: string, patch: any) => set({ categories: { ...s.categories, [k]: { ...s.categories[k], ...patch } } });
  const color = (k: string, v: string) => set({ colors: { ...s.colors, [k]: v } });
  const save = async () => {
    const r = await act(() => api.put('/api/cmp/settings', s));
    if (r) {
      setS(r.settings);
      void reload();
      void log.reload();
      toast(r.settings.version !== data.settings.version ? tx('Gespeichert – der Wortlaut hat sich geändert, alle Besucher werden neu gefragt') : tx('Gespeichert'));
    }
  };
  const reask = async () => {
    if (!confirmAsk(tx('Alle Besucher beim nächsten Besuch erneut nach ihrer Auswahl fragen?'))) return;
    const r = await act(() => api.post('/api/cmp/reask'), tx('Alle werden neu gefragt'));
    if (r) (setS(r.settings), void reload());
  };
  const stats = log.data?.last_30_days ?? {};
  return (
    <>
      <LegalNotice />
      <div className="card" data-tour="cmp-intro">
        <h2>{tx('Cookie-Banner (Einwilligungsverwaltung)')}</h2>
        <p className="muted">
          {tx('Eigene Einwilligungsverwaltung für Funnels, Websites, Buchungsseiten, Kunden- und Community-Portale – ohne Drittanbieter. Skripte mit')} <code>{tx('type="text/plain"')}</code> {tx('und')} <code>data-category</code> {tx('laufen erst nach Zustimmung; eingebettete Videos und Karten werden bis dahin durch einen Platzhalter ersetzt. Der Banner ersetzt den bisherigen Hinweis der Besucher-Statistik – es gibt immer nur einen.')}
        </p>
        <Check checked={s.enabled} onChange={(v) => set({ enabled: v })} label={<strong>{tx('Cookie-Banner auf allen öffentlichen Seiten anzeigen')}</strong>} tour="cmp-enabled" />
        <p className="muted small">{tx('Version')} {s.version} {tx('· Ändert sich der Wortlaut oder die Kategorien, entsteht eine neue Version und alle Besucher werden erneut gefragt.')}</p>
      </div>

      <div className="grid2" style={{ alignItems: 'start' }}>
        <div>
          <div className="card" data-tour="cmp-texts">
            <h3>{tx('Texte')}</h3>
            <Field label={tx('Überschrift')}><Input value={s.title} onChange={(v) => set({ title: v })} /></Field>
            <Field label={tx('Text')}><Textarea rows={5} value={s.text} onChange={(v) => set({ text: v })} /></Field>
            <div className="grid2">
              <Field label={tx('Button „Alle akzeptieren“')}><Input value={s.accept_all} onChange={(v) => set({ accept_all: v })} /></Field>
              <Field label={tx('Button „Nur notwendige“')} hint={tx('Gleichwertig zum Akzeptieren-Button – ablehnen muss genauso einfach sein.')}><Input value={s.reject_all} onChange={(v) => set({ reject_all: v })} /></Field>
              <Field label={tx('Button „Einstellungen“')}><Input value={s.customize} onChange={(v) => set({ customize: v })} /></Field>
              <Field label={tx('Button „Auswahl speichern“')}><Input value={s.save} onChange={(v) => set({ save: v })} /></Field>
            </div>
            <div className="grid2">
              <Field label={tx('Datenschutzerklärung (Adresse)')} hint={tx('Leer lassen, um den Link wegzulassen.')}><Input value={s.policy_url} onChange={(v) => set({ policy_url: v })} placeholder={tx('https://… oder /datenschutz')} /></Field>
              <Field label={tx('Linktext')}><Input value={s.policy_label} onChange={(v) => set({ policy_label: v })} /></Field>
              <Field label={tx('Impressum (Adresse)')}><Input value={s.imprint_url} onChange={(v) => set({ imprint_url: v })} placeholder={tx('https://… oder /impressum')} /></Field>
            </div>
          </div>

          <div className="card" data-tour="cmp-categories">
            <h3>{tx('Kategorien')}</h3>
            <p className="muted small">{tx('„Notwendig“ ist immer aktiv. Die anderen sind vorab aus und werden erst durch einen Klick des Besuchers eingeschaltet.')}</p>
            <Field label={tx('Notwendig – Beschreibung')}><Textarea rows={2} value={s.categories.necessary.description} onChange={(v) => cat('necessary', { description: v })} /></Field>
            {CATS.map(([k, l]) => (
              <div key={k} className="grid2">
                <Field label={tx('{l} – Name', { l: tx(l) })}><Input value={s.categories[k].label} onChange={(v) => cat(k, { label: v })} /></Field>
                <Field label={tx('{l} – Beschreibung', { l: tx(l) })}><Textarea rows={2} value={s.categories[k].description} onChange={(v) => cat(k, { description: v })} /></Field>
              </div>
            ))}
          </div>

          <div className="card" data-tour="cmp-look">
            <h3>{tx('Aussehen')}</h3>
            <div className="grid2">
              <Field label={tx('Form')}><Select value={s.layout} onChange={(v) => set({ layout: v })} options={[['box', tx('Karte')], ['bar', tx('Leiste unten')], ['center', tx('Mitte (Dialog)')]]} /></Field>
              <Field label={tx('Position (bei Karte)')}><Select value={s.position} onChange={(v) => set({ position: v })} options={[['left', tx('Unten links')], ['right', tx('Unten rechts')], ['middle', tx('Unten mittig')]]} /></Field>
            </div>
            <div className="grid2">
              {([['bg', 'Hintergrund'], ['text', 'Text'], ['accent', 'Akzent (Buttons)'], ['accent_text', 'Text auf Akzent']] as [string, string][]).map(([k, l]) => (
                <Field key={k} label={tx(l)}>
                  <span className="row" style={{ gap: 8 }}>
                    <input type="color" value={s.colors[k]} onChange={(e) => color(k, e.target.value)} aria-label={tx(l)} />
                    <Input value={s.colors[k]} onChange={(v) => color(k, v)} />
                  </span>
                </Field>
              ))}
            </div>
            <Check checked={s.reopen.enabled} onChange={(v) => set({ reopen: { ...s.reopen, enabled: v } })} label={tx('Kleinen Knopf zum erneuten Öffnen einblenden (Widerruf muss jederzeit möglich sein)')} />
            {s.reopen.enabled && <Field label={tx('Beschriftung des Knopfs')}><Input value={s.reopen.label} onChange={(v) => set({ reopen: { ...s.reopen, label: v } })} /></Field>}
          </div>

          <div className="card" data-tour="cmp-tech">
            <h3>{tx('Technik')}</h3>
            <Check checked={s.consent_mode} onChange={(v) => set({ consent_mode: v })} label={tx('Google Consent Mode v2 – alles startet auf „denied“ und wird nach der Auswahl aktualisiert')} />
            <Field label={tx('Skripte ohne Kategorie')} hint={tx('Unbekannte Skripte von Dritten, die nicht mit data-category markiert sind.')}>
              <Select value={s.unknown_scripts} onChange={(v) => set({ unknown_scripts: v })} options={[['block', tx('Blockieren, bis „Marketing“ erlaubt ist (empfohlen)')], ['allow', tx('Nicht eingreifen (nur markierte Skripte werden gesteuert)')]]} />
            </Field>
            <Field label={tx('Auswahl gilt für … Tage')}><Input type="number" value={s.expiry_days} onChange={(v) => set({ expiry_days: Number(v) })} /></Field>
          </div>

          <p className="row" style={{ gap: 8 }}>
            <button className="btn" onClick={save} data-tour="cmp-save">{tx('Speichern')}</button>
            <button className="btn secondary" onClick={reask} data-tour="cmp-reask">{tx('Alle neu fragen')}</button>
          </p>
        </div>

        <div style={{ position: 'sticky', top: 12 }}>
          <Preview settings={s} />
          <div className="card" data-tour="cmp-howto">
            <h3>{tx('Eigene Skripte steuern')}</h3>
            <p className="muted small">{tx('Trage Skripte so in den Head-Code der Seite oder in HTML-Blöcke ein. Statistik- und Reichweiten-Cookies von HyperLevel selbst folgen automatisch der Auswahl.')}</p>
            <CodeBox text={SNIPPET} />
          </div>
        </div>
      </div>

      <div className="card" data-tour="cmp-log">
        <h3>{tx('Nachweis der Auswahlen')}</h3>
        <p className="muted small">{tx('Jede Entscheidung wird pseudonym mit Version, Auswahl, Seite und gekürzter IP protokolliert und 3 Jahre aufbewahrt.')}</p>
        <p className="row small" style={{ gap: 14 }}>
          {Object.keys(stats).length ? Object.entries(stats).map(([k, n]) => <span key={k}><Badge>{String(n)}</Badge> {CHOICE[k] ? tx(CHOICE[k]) : k}</span>) : <span className="muted">{tx('Letzte 30 Tage: noch keine Auswahlen')}</span>}
        </p>
        {!log.data?.rows?.length ? (
          <Empty>{tx('Noch keine Auswahlen protokolliert.')}</Empty>
        ) : (
          <div className="table-wrap">
            <table className="t">
              <thead><tr><th>{tx('Wann')}</th><th>{tx('Auswahl')}</th><th>{tx('Statistik')}</th><th>{tx('Marketing')}</th><th>{tx('Medien')}</th><th>{tx('Seite')}</th><th>V</th></tr></thead>
              <tbody>
                {log.data.rows.map((r: any) => (
                  <tr key={r.id}>
                    <td className="small" style={{ whiteSpace: 'nowrap' }}>{dt(r.created_at)}</td>
                    <td>{CHOICE[r.choice] ? tx(CHOICE[r.choice]) : r.choice}</td>
                    <td>{r.statistics ? tx('ja') : tx('nein')}</td>
                    <td>{r.marketing ? tx('ja') : tx('nein')}</td>
                    <td>{r.external_media ? tx('ja') : tx('nein')}</td>
                    <td className="small muted">{r.page}</td>
                    <td className="small">{r.version}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
