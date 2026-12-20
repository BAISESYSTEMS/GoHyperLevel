import { useState } from 'react';
import { api, dt } from '../api';
import { act, Badge, Empty, Input, Spinner, Stat, toast, useLoad } from '../ui';
import { SortableGrid } from '../sortable/Sortable';
import { useT } from '../i18n';

/**
 * Agentur → Cloud → Warteliste: whether the waitlist mode is on (and why), where the sign-ups go (the HQ form with Double-Opt-in, or the
 * built-in list), the built-in list with search, CSV export and delete (data protection). Server side: modules/cloud-waitlist.ts,
 * docs/cloud.md#waitlist-mode. German only, like the rest of the operator console.
 */

interface Item {
  id: string;
  email: string;
  name: string;
  plan: string;
  lang: string;
  source: string;
  consent_text: string;
  consent_at: string;
  created_at: string;
  updated_at: string;
  notified_at?: string | null;
}
interface Data {
  enabled: boolean;
  reason: 'env' | 'no_billing' | null;
  cloud: boolean;
  via: 'forms' | 'builtin';
  forms: { location_id: string; location_name: string; form_id: string; doi: boolean } | null;
  privacy_url: string;
  total: number;
  by_plan: Record<string, number>;
  items: Item[];
}

interface Announce {
  pending: number;
  notified: number;
  blocked: 'waitlist' | 'signup_closed' | 'no_mail' | null;
  blocked_text: string;
  mail_ready: boolean;
  preview: Record<'de' | 'en' | 'es', { subject: string; text: string }>;
}

const PLAN: Record<string, string> = { solo: 'Cloud Solo', team: 'Cloud Team & Company', agency: 'Cloud Agentur' };
const REASON: Record<string, string> = {
  env: 'PGHL_CLOUD_WAITLIST=1 ist gesetzt.',
  no_billing: 'Stripe ist nicht eingerichtet – ohne Abrechnung bleibt die Cloud automatisch auf der Warteliste.',
};

/**
 * The launch notice (docs/cloud.md#launch-notice): once the cloud is open, every entry gets one mail in its language. Preview, a test to
 * the own address, then the real send – it asks for the number once more and never sends an entry twice.
 */
function LaunchNotice({ onSent }: { onSent: () => void }) {
  const t = useT('cloud');
  const a = useLoad(() => api.get<Announce>('/api/cloud/waitlist/announce'), []);
  const [lang, setLang] = useState<'de' | 'en' | 'es'>('de');
  const [busy, setBusy] = useState(false);
  const x = a.data;
  if (!x) return null;
  const test = async () => {
    setBusy(true);
    const r = await act(() => api.post<{ to: string }>('/api/cloud/waitlist/announce/test', { lang }));
    setBusy(false);
    if (r) toast(t('Test an {to} gesendet', { to: r.to }));
  };
  const send = async () => {
    if (!window.confirm(t('Startnachricht jetzt an {n} Einträge senden? Jeder Eintrag bekommt sie genau einmal.', { n: x.pending }))) return;
    setBusy(true);
    const r = await act(() => api.post<{ sent: number; failed: { email: string; error: string }[] }>('/api/cloud/waitlist/announce', { confirm: x.pending }));
    setBusy(false);
    if (r) {
      toast(r.failed.length ? t('{sent} gesendet, {failed} fehlgeschlagen', { sent: r.sent, failed: r.failed.length }) : t('{sent} gesendet', { sent: r.sent }));
      a.reload();
      onSent();
    }
  };
  const p = x.preview[lang];
  return (
    <div className="card" style={{ marginTop: 12 }}>
      <h3 style={{ marginTop: 0 }}>{t('Startnachricht')}</h3>
      <p style={{ marginTop: 0 }}>
        {t('Wenn die Cloud offen ist, bekommt jeder Eintrag einmal eine Mail in seiner Sprache: Die Cloud ist offen, ein Knopf zur Anmeldung mit dem gewählten Tarif und ein Link, der den Eintrag löscht.')}{' '}
        <span className="muted">{t('{pending} warten, {notified} schon benachrichtigt.', { pending: x.pending, notified: x.notified })}</span>
      </p>
      {x.blocked && (
        <p className="muted small">
          {x.blocked === 'waitlist'
            ? t('Noch nicht möglich: Die Cloud ist auf der Warteliste. Erst Stripe einrichten, dann senden.')
            : x.blocked === 'signup_closed'
              ? t('Noch nicht möglich: Neue Anmeldungen sind pausiert (Einstellungen).')
              : t('Noch nicht möglich: Es ist kein Mailversand eingerichtet – der Absender der System-Mails speichert Mails nur („log“).')}
        </p>
      )}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
        <span className="muted small">{t('Vorschau')}:</span>
        {(['de', 'en', 'es'] as const).map((l) => (
          <button key={l} className={`btn small ${l === lang ? '' : 'secondary'}`} aria-pressed={l === lang} onClick={() => setLang(l)}>
            {l === 'de' ? t('Deutsch') : l === 'en' ? t('Englisch') : t('Spanisch')}
          </button>
        ))}
      </div>
      <div style={{ border: '1px solid var(--line, #e2e6ee)', borderRadius: 10, padding: 12, whiteSpace: 'pre-wrap', fontSize: 14 }} lang={lang}>
        <strong>{p.subject}</strong>
        {'\n\n'}
        {p.text}
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
        <button className="btn small secondary" disabled={busy || !x.mail_ready} onClick={test} title={x.mail_ready ? '' : t('Erst den Mailversand einrichten')}>
          {t('Test an mich senden')}
        </button>
        <button className="btn small" disabled={busy || !!x.blocked || !x.pending} onClick={send}>
          {t('An {n} Einträge senden', { n: x.pending })}
        </button>
      </div>
    </div>
  );
}

export function CloudWaitlist() {
  const t = useT('cloud');
  const [q, setQ] = useState('');
  const d = useLoad(() => api.get<Data>(`/api/cloud/waitlist${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`), [q]);
  const x = d.data;
  if (!x) return <Spinner />;
  const remove = async (it: Item) => {
    if (!window.confirm(t('{email} von der Warteliste löschen? Das lässt sich nicht rückgängig machen.', { email: it.email }))) return;
    if (await act(() => api.del(`/api/cloud/waitlist/${it.id}`), t('Gelöscht'))) d.reload();
  };
  return (
    <>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>
          {t('Warteliste')} {x.enabled ? <Badge tone="green">{t('aktiv')}</Badge> : <Badge tone="gray">{t('aus')}</Badge>}
        </h3>
        {x.enabled ? (
          <p style={{ margin: 0 }}>
            {t('Neue Anmeldungen, Zahlungen und Testphasen sind gesperrt; Preis- und Startseite zeigen die geplanten Tarife und das Wartelisten-Formular. Bestehende Kunden arbeiten normal weiter.')}{' '}
            <span className="muted">{x.reason ? t(REASON[x.reason]) : ''}</span>
          </p>
        ) : (
          <p style={{ margin: 0 }}>{t('Die Cloud ist offen: Kunden melden sich unter /start an. Das Formular nimmt keine Einträge an; die Liste unten bleibt erhalten.')}</p>
        )}
        <p className="muted small" style={{ marginBottom: 0 }}>
          {x.forms
            ? t('Einträge gehen in das Formular {form_id} des Sub-Accounts „{v0}“ (PGHL_LANDING_LOCATION){v1} – dort stehen sie als Kontakte mit Einwilligungsnachweis. Hier steht nur, was vorher in der eingebauten Liste gelandet ist.', { form_id: x.forms.form_id, v0: x.forms.location_name || x.forms.location_id, v1: x.forms.doi ? (' ' + t('mit Double-Opt-in')) : '' })
            : t('Einträge landen in der eingebauten Liste unten: E-Mail, optional Name und Tarif, Sprache, Einwilligungstext mit Zeitpunkt, IP nur als Hash. Die Liste verschickt nie selbst E-Mails.')}
          {x.privacy_url ? (' ' + t('Datenschutz-Link am Formular: {privacy_url}', { privacy_url: x.privacy_url })) : (' ' + t('Kein Datenschutz-Link gesetzt (PGHL_LANDING_PRIVACY_URL).'))}
        </p>
      </div>
      {x.via === 'builtin' && <LaunchNotice onSent={d.reload} />}
      <SortableGrid id="cloud-waitlist.stats" className="stats" style={{ margin: '12px 0' }}>
        <Stat label={t('Einträge')} value={x.total} />
        {Object.entries(PLAN).map(([k, n]) => (
          <Stat key={k} label={n} value={x.by_plan[k] ?? 0} />
        ))}
        <Stat label={t('Noch unsicher')} value={x.by_plan.none ?? 0} />
      </SortableGrid>
      <div className="card">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ flex: '1 1 240px' }}>
            <Input value={q} onChange={setQ} placeholder={t('Suchen (E-Mail oder Name)')} aria-label={t('Warteliste durchsuchen')} />
          </div>
          <a className="btn small secondary" href="/api/cloud/waitlist.csv" download>
            {t('CSV exportieren')}
          </a>
        </div>
        {x.items.length ? (
          <div className="table-wrap">
            <table className="t">
              <thead>
                <tr>
                  <th>{t('Eingetragen')}</th>
                  <th>{t('E-Mail')}</th>
                  <th>{t('Tarif')}</th>
                  <th>{t('Sprache')}</th>
                  <th>{t('Einwilligung')}</th>
                  <th>{t('Startnachricht')}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {x.items.map((it) => (
                  <tr key={it.id}>
                    <td className="nowrap">{dt(it.created_at)}</td>
                    <td>
                      {it.email}
                      {it.name && <div className="muted small">{it.name}</div>}
                    </td>
                    <td>{PLAN[it.plan] ? t(PLAN[it.plan]) : '–'}</td>
                    <td>{it.lang === 'en' ? t('Englisch') : it.lang === 'es' ? t('Spanisch') : t('Deutsch')}</td>
                    <td className="nowrap" title={it.consent_text}>
                      {dt(it.consent_at)}
                    </td>
                    <td className="nowrap">{it.notified_at ? dt(it.notified_at) : '–'}</td>
                    <td>
                      <button className="btn small secondary" onClick={() => remove(it)}>
                        {t('Löschen')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty>{q ? t('Nichts gefunden.') : t('Noch niemand auf der Warteliste.')}</Empty>
        )}
        <p className="muted small" style={{ marginBottom: 0 }}>
          {t('Auskunft und Löschung (DSGVO): Einträge einzeln löschen; der Export und jede Löschung stehen im Protokoll. Die eingebaute Liste sammelt ohne Double-Opt-in und sendet nie selbst – die Nachricht zum Start verschickst du einmal selbst, ohne weitere Werbung.')}
        </p>
      </div>
    </>
  );
}
