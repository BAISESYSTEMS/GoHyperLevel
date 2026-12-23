import { useEffect, useState } from 'react';
import { Icon } from '../icons';
import { api, d } from '../api';
import { Link, Select, useLoad } from '../ui';
import { PriorityBadge, SlaChip, StatusBadge } from './Tickets';
import { useT } from '../i18n';

/** Customer health score: badge, contact-list column + filter, and the "Service" card on the contact page. */

/** [German label (message id of the contacts catalog), css class] */
const BAND: Record<string, [string, string]> = { green: ['Gut', 'good'], yellow: ['Mittel', 'warn'], red: ['Kritisch', 'bad'] }; // i18n-ignore (translated through the contacts catalog in HealthBadge)

export function HealthBadge({ score, band, compact }: { score: number; band: string; compact?: boolean }) {
  // Badge and filter are part of the contact list: translated with it (contacts catalog).
  const t = useT('contacts');
  const [german, cls] = BAND[band] ?? ['–', 'none'];
  const label = t(german);
  return (
    <span className={`health ${cls}`} title={t('Health-Score {score}/100 · {label}', { score, label })}>
      <i aria-hidden="true" />
      {score}
      {!compact && <span className="health-label"> {label}</span>}
    </span>
  );
}

/** Filter for the contact list (and smart lists): green / yellow / red. */
export function HealthFilter({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const t = useT('contacts');
  return (
    <div style={{ width: 160 }} data-tour="contacts-health">
      <Select value={value} onChange={onChange} placeholder={t('Health: alle')} options={[['green', t('Health: gut')], ['yellow', t('Health: mittel')], ['red', t('Health: kritisch')]]} />
    </div>
  );
}

/** Scores for the contacts on the current page (one request). */
export function useHealthScores(ids: string[]) {
  const key = ids.join(',');
  const [map, setMap] = useState<Record<string, { score: number; band: string }>>({});
  useEffect(() => {
    if (!key) return setMap({});
    let on = true;
    api
      .get(`/api/health/scores?ids=${encodeURIComponent(key)}`)
      .then((r) => on && setMap(r))
      .catch(() => on && setMap({}));
    return () => {
      on = false;
    };
  }, [key]);
  return map;
}

const FACES = ['😞', '🙁', '😐', '🙂', '😄'];

export function ContactService({ contactId }: { contactId: string }) {
  const { data, error } = useLoad(() => api.get(`/api/contacts/${contactId}/service`), [contactId]);
  const [open, setOpen] = useState(false);
  const t = useT('contacts');
  if (error || !data) return null;
  const h = data.health;
  return (
    <div className="card contact-service" data-tour="contact-service">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>
          <Icon name="service" size={16} /> {t('Service')}
        </h2>
        {h && <HealthBadge score={h.score} band={h.band} />}
      </div>
      {h && (
        <>
          <div className="health-meter" aria-hidden="true">
            <div className={BAND[h.band]?.[1]} style={{ width: `${h.score}%` }} />
          </div>
          <button className="linkbtn small" onClick={() => setOpen(!open)}>
            {open ? t('Signale ausblenden') : t('Wie entsteht der Wert?')}
          </button>
          {open && (
            <table className="t health-signals">
              <tbody>
                {h.signals
                  .filter((s: any) => s.weight > 0)
                  .map((s: any) => (
                    <tr key={s.key}>
                      <td>{t(s.label)}</td>
                      <td style={{ textAlign: 'right' }}>{s.score === null ? <span className="muted">{t('keine Daten')}</span> : s.score}</td>
                      <td className="muted small" style={{ textAlign: 'right' }}>
                        ×{s.weight}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </>
      )}
      <h3 className="cs-sub">
        {t('Tickets')} {data.open ? <span className="muted">{t('({n} offen)', { n: data.open })}</span> : null}
      </h3>
      {data.tickets.length ? (
        data.tickets.slice(0, 5).map((tk: any) => (
          <div key={tk.id} className="cs-ticket">
            <Link to={`tickets/${tk.id}`}>
              #{tk.number} {tk.subject}
            </Link>
            <div className="row" style={{ gap: 6, alignItems: 'center' }}>
              <StatusBadge t={tk} /> <PriorityBadge p={tk.priority} /> <SlaChip t={tk} />
            </div>
          </div>
        ))
      ) : (
        <p className="muted" style={{ margin: 0 }}>
          {t('Keine Tickets.')}
        </p>
      )}
      {(data.surveys.csat.length > 0 || data.surveys.nps.length > 0) && (
        <>
          <h3 className="cs-sub">{t('Umfragen')}</h3>
          {data.surveys.csat.slice(0, 3).map((c: any) => (
            <div key={c.id} className="small">
              {/* i18n-ignore: CSAT is the same in every language */}
              {FACES[c.csat_score - 1]} CSAT {c.csat_score}/5 · #{c.number} <span className="muted">{d(c.csat_at)}</span>
            </div>
          ))}
          {data.surveys.nps.slice(0, 3).map((n: any, i: number) => (
            <div key={i} className="small">
              NPS {n.score}/10 · {n.campaign} <span className="muted">{d(n.updated_at)}</span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
