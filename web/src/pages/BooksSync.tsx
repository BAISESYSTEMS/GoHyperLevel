import { useEffect, useState } from 'react';
import { api, dt, money } from '../api';
import { Icon } from '../icons';
import { Badge, Check, Empty, Field, Input, Modal, Select, Spinner, act, confirmAsk, useLoad } from '../ui';
import { useT } from '../i18n';

/**
 * Apps → Buchhaltung: live sync with Lexware Office or sevDesk. Connect with the API key (sealed on the server, never shown
 * again), choose the mapping, test the connection; finalised invoices and credit notes go over by themselves, payments come
 * back every two hours. Queue with retry and the error log below. Server: modules/books-sync.ts, docs/integrations.md.
 */

type Json = Record<string, any>;
type Provider = 'lexware' | 'sevdesk';

const STATUS: Record<string, [string, 'gray' | 'green' | 'red' | 'blue' | 'yellow']> = {
  pending: ['wartet', 'blue'],
  running: ['läuft', 'blue'],
  retry: ['neuer Versuch geplant', 'yellow'],
  done: ['übertragen', 'green'],
  failed: ['Fehler', 'red'],
  skipped: ['übersprungen', 'gray'],
};
const BLURB: Record<Provider, string> = {
  lexware: 'Jede festgeschriebene Rechnung wird in Lexware Office als Beleg gebucht – mit deiner Rechnungsnummer, Kunde, einem Posten je Steuersatz und deinem PDF. Lexware erzeugt keine zweite Rechnung.',
  sevdesk: 'Jede festgeschriebene Rechnung wird in sevDesk mit deiner Nummer, Kunde und allen Positionen angelegt und als versendet markiert (ohne sie zu verschicken). Gutschriften werden zu sevDesk-Gutschriften.',
};

export function BooksSync() {
  const t = useT('integrations');
  const st = useLoad(() => api.get<Json>('/api/books-sync'), []);
  const jobs = useLoad(() => api.get<Json[]>('/api/books-sync/jobs?limit=50'), []);
  const log = useLoad(() => api.get<Json[]>('/api/books-sync/log?limit=50'), []);
  const [edit, setEdit] = useState<Provider | null>(null);
  const [backfill, setBackfill] = useState(false);
  const [busy, setBusy] = useState('');
  const reload = () => (st.reload(), jobs.reload(), log.reload());
  const run = async (key: string, fn: () => Promise<any>, ok?: string) => {
    setBusy(key);
    const r = await act(fn, ok);
    setBusy('');
    reload();
    return r;
  };
  if (st.error) return <Empty>{st.error}</Empty>;
  if (!st.data) return <Spinner />;
  const s = st.data;
  const active: Provider | '' = s.connected ? s.provider : '';
  const counts: Json = s.counts ?? {};
  return (
    <div className="books" data-tour="books-sync">
      <p className="muted">
        {t('Rechnungen bleiben in HyperLevel – deine Buchhaltung bekommt sie automatisch: festgeschriebene Rechnungen und Gutschriften gehen sofort rüber, Zahlungseingänge kommen zurück und werden hier als Zahlung verbucht. Der API-Schlüssel wird verschlüsselt gespeichert und nie wieder angezeigt.')}
      </p>
      <div className="books-providers">
        {(s.providers as Json[]).map((p) => {
          const on = active === p.key;
          const other = !!active && !on;
          return (
            <div className="card books-provider" key={p.key} data-tour={`books-${p.key}`}>
              <div className="books-head">
                <span className="integ-ico">
                  <Icon name="invoices" size={18} />
                </span>
                <strong>{p.name}</strong>
                {on ? <Badge tone={!s.enabled ? 'gray' : s.last_test_ok === false || counts.failed ? 'red' : 'green'}>{!s.enabled ? t('pausiert') : s.last_test_ok === false ? t('Test fehlgeschlagen') : counts.failed ? t('{failed} Fehler', { failed: String(counts.failed) }) : t('verbunden')}</Badge> : <Badge>{t('nicht verbunden')}</Badge>}
              </div>
              <p className="small">{t(BLURB[p.key as Provider])}</p>
              {on && s.last_test_at && (
                <p className="muted small">
                  {t('Letzter Test {v0}:', { v0: dt(s.last_test_at) })} {s.last_test_result}
                </p>
              )}
              {on && s.last_pull_at && <p className="muted small">{t('Zahlungen zuletzt abgeglichen {v0}', { v0: dt(s.last_pull_at) })}</p>}
              <div className="books-actions">
                <button className={on ? 'btn secondary' : 'btn'} disabled={other} title={other ? t('Es ist schon ein anderes Programm verbunden') : undefined} onClick={() => setEdit(p.key)}>
                  {on ? t('Einstellungen') : t('Verbinden')}
                </button>
                {on && (
                  <>
                    <button className="btn secondary" disabled={!!busy} onClick={() => run('test', () => api.post('/api/books-sync/test'), t('Verbindung klappt'))}>
                      {t('Verbindung testen')}
                    </button>
                    <button className="btn secondary" disabled={!!busy || !s.options.pull_payments} onClick={() => run('pull', () => api.post('/api/books-sync/pull'), t('Zahlungen abgeglichen'))}>
                      <Icon name="refresh" /> {t('Zahlungen abgleichen')}
                    </button>
                    <button className="btn secondary" disabled={!!busy} onClick={() => setBackfill(true)}>
                      {t('Ältere Rechnungen übertragen')}
                    </button>
                    <button className="btn ghost" disabled={!!busy} onClick={() => confirmAsk(t('{name} trennen? Bereits übertragene Belege bleiben dort, neue gehen nicht mehr rüber.', { name: String(p.name) })) && run('del', () => api.del('/api/books-sync'), t('Getrennt'))}>
                      {t('Trennen')}
                    </button>
                  </>
                )}
              </div>
              <p className="muted small">
                {t(p.key_help)}{' '}
                <a href={p.docs} target="_blank" rel="noreferrer noopener">
                  {t('API-Doku ↗')}
                </a>
              </p>
            </div>
          );
        })}
      </div>

      {active && (
        <div className="card" data-tour="books-queue">
          <div className="books-head">
            <h2 style={{ margin: 0 }}>{t('Übertragungen')}</h2>
            <span className="muted small">
              {counts.done ?? 0} {t('übertragen ·')} {(counts.pending ?? 0) + (counts.running ?? 0) + (counts.retry ?? 0)} {t('in Arbeit ·')} {counts.failed ?? 0} {t('Fehler')}
            </span>
          </div>
          {!jobs.data ? (
            <Spinner />
          ) : !jobs.data.length ? (
            <p className="muted">{t('Noch nichts übertragen – die nächste festgeschriebene Rechnung geht automatisch rüber.')}</p>
          ) : (
            <div className="table-wrap">
              <table className="t">
                <thead>
                  <tr>
                    <th>{t('Beleg')}</th>
                    <th>{t('Betrag')}</th>
                    <th>{t('Status')}</th>
                    <th>{t('Hinweis')}</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {jobs.data.map((j) => (
                    <tr key={j.id}>
                      <td>
                        {j.kind === 'credit_note' ? t('Gutschrift') : t('Rechnung')} {j.number}
                        <div className="muted small">{dt(j.created_at)}</div>
                      </td>
                      <td>{money(j.total_cents, j.currency)}</td>
                      <td>
                        <Badge tone={STATUS[j.status]?.[1] ?? 'gray'}>{t(STATUS[j.status]?.[0] ?? j.status)}</Badge>
                        {j.status === 'retry' && <div className="muted small">{t('nächster Versuch {v0}', { v0: dt(j.next_at) })}</div>}
                      </td>
                      <td className="small">{j.last_error || (j.remote_id ? t('ID {remote_id}', { remote_id: String(j.remote_id) }) : '')}</td>
                      <td>
                        {['failed', 'retry', 'skipped'].includes(j.status) && (
                          <button className="btn secondary" disabled={!!busy} onClick={() => run(`retry-${j.id}`, () => api.post(`/api/books-sync/jobs/${j.id}/retry`), t('Neuer Versuch gestartet'))}>
                            {t('Erneut versuchen')}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {active && (
        <div className="card" data-tour="books-log">
          <h2>{t('Protokoll')}</h2>
          {!log.data?.length ? (
            <p className="muted">{t('Noch keine Einträge.')}</p>
          ) : (
            <ul className="books-log">
              {log.data.map((l) => (
                <li key={l.id} className={l.level === 'error' ? 'err' : ''}>
                  <span className="muted small">{dt(l.created_at)}</span> <Badge tone={l.level === 'error' ? 'red' : 'gray'}>{l.level === 'error' ? t('Fehler') : t('Info')}</Badge> {l.message}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {edit && <ConnectModal provider={edit} state={s} onClose={() => setEdit(null)} onSaved={reload} />}
      {backfill && <BackfillModal onClose={() => setBackfill(false)} onDone={reload} />}
    </div>
  );
}

function ConnectModal({ provider, state, onClose, onSaved }: { provider: Provider; state: Json; onClose: () => void; onSaved: () => void }) {
  const t = useT('integrations');
  const def = (state.providers as Json[]).find((p) => p.key === provider)!;
  const same = state.provider === provider && state.connected;
  const [key, setKey] = useState('');
  const [o, setO] = useState<Json>(same ? state.options : { ...state.options, contact_match: 'auto' });
  const [enabled, setEnabled] = useState<boolean>(same ? state.enabled : true);
  const [busy, setBusy] = useState(false);
  useEffect(() => setKey(''), [provider]);
  const set = (k: string, v: unknown) => setO({ ...o, [k]: v });
  const save = async (test: boolean) => {
    setBusy(true);
    const r = await act(() => api.put('/api/books-sync', { provider, enabled, options: o, ...(key ? { api_key: key } : {}) }), test ? undefined : t('Gespeichert'));
    if (r && test) await act(() => api.post('/api/books-sync/test'), t('Verbindung klappt'));
    setBusy(false);
    onSaved();
    if (r) onClose();
  };
  return (
    <Modal
      title={t('{name} verbinden', { name: String(def.name) })}
      onClose={onClose}
      wide
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>
            {t('Abbrechen')}
          </button>
          <button className="btn secondary" disabled={busy || (!same && !key)} onClick={() => save(false)}>
            {t('Speichern')}
          </button>
          <button className="btn" disabled={busy || (!same && !key)} onClick={() => save(true)}>
            {t('Speichern & testen')}
          </button>
        </>
      }
    >
      <div className="books-form" data-tour="books-connect">
        <Field label={t(def.key_label)} hint={t(def.key_help)}>
          <Input type="password" autoComplete="off" value={key} onChange={setKey} placeholder={same ? t('•••••••• gespeichert ({hint})', { hint: String(state.hint) }) : t('Schlüssel einfügen')} />
        </Field>
        <Check checked={enabled} onChange={setEnabled} label={t('Automatisch übertragen (aus = pausiert, nichts geht rüber)')} />
        <h4>{t('Zuordnung')}</h4>
        <div className="grid2">
          <Field label={t('Kunde in der Buchhaltung')} hint={t('Erst die gespeicherte Verknüpfung, dann Kundennummer, dann E-Mail – sonst wird der Kunde angelegt.')}>
            <Select value={o.contact_match} onChange={(v) => set('contact_match', v)} options={provider === 'lexware' ? [['auto', t('Kunden abgleichen oder anlegen')], ['collective', t('Sammelkunde (ohne Kundendaten)')]] : [['auto', t('Kunden abgleichen oder anlegen')]]} />
          </Field>
          <Field label={t('Eigenes Feld mit der Kundennummer')} hint={t('Schlüssel des eigenen Kontaktfelds (der Umzug füllt customer_number)')}>
            <Input value={o.customer_number_field} onChange={(v) => set('customer_number_field', v)} placeholder="customer_number" />
          </Field>
          {provider === 'lexware' && (
            <Field label={t('Buchungskategorie (ID)')} hint={t('Standard: Einnahmen. Andere IDs liefert GET /v1/posting-categories.')}>
              <Input value={o.category_id} onChange={(v) => set('category_id', v)} />
            </Field>
          )}
          {provider === 'sevdesk' && (
            <>
              <Field label={t('Ansprechpartner (sevDesk-Benutzer-ID)')} hint={t('Leer = wird beim Test automatisch gesetzt')}>
                <Input value={o.sev_user_id} onChange={(v) => set('sev_user_id', v)} />
              </Field>
              <Field label={t('Einheit der Positionen (ID)')} hint={t('1 = Stück')}>
                <Input value={o.unity_id} onChange={(v) => set('unity_id', v)} />
              </Field>
            </>
          )}
        </div>
        <Check checked={!!o.push_credit_notes} onChange={(v) => set('push_credit_notes', v)} label={t('Gutschriften und Stornorechnungen übertragen')} />
        <Check checked={!!o.pull_payments} onChange={(v) => set('pull_payments', v)} label={t('Zahlungseingänge zurückholen und hier als Zahlung verbuchen (alle 2 Stunden)')} />
        {provider === 'lexware' && <Check checked={!!o.attach_pdf} onChange={(v) => set('attach_pdf', v)} label={t('PDF der Rechnung an den Beleg hängen')} />}
        {provider === 'sevdesk' && <Check checked={!!o.mark_sent} onChange={(v) => set('mark_sent', v)} label={t('In sevDesk als versendet markieren (es wird nichts verschickt)')} />}
        <p className="muted small">{t('Übertragen werden nur festgeschriebene Belege – nie doppelt: jede Rechnung hat genau einen Auftrag, und vor dem Anlegen wird nach der Rechnungsnummer gesucht.')}</p>
      </div>
    </Modal>
  );
}

function BackfillModal({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  const t = useT('integrations');
  const [since, setSince] = useState(`${new Date().getFullYear()}-01-01`);
  const [busy, setBusy] = useState(false);
  return (
    <Modal
      title={t('Ältere Rechnungen übertragen')}
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>
            {t('Abbrechen')}
          </button>
          <button
            className="btn"
            disabled={busy || !/^\d{4}-\d\d-\d\d$/.test(since)}
            onClick={async () => {
              setBusy(true);
              const r = await act(() => api.post<Json>('/api/books-sync/backfill', { since }));
              setBusy(false);
              if (r) {
                onDone();
                onClose();
              }
            }}
          >
            {t('Übertragen')}
          </button>
        </>
      }
    >
      <Field label={t('Rechnungsdatum ab')} hint={t('Festgeschriebene Rechnungen ab diesem Datum, die noch nirgends verknüpft sind (höchstens 200 auf einmal).')}>
        <Input type="date" value={since} onChange={setSince} />
      </Field>
    </Modal>
  );
}
