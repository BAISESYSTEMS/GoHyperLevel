import { api, d, money } from '../api';
import { Icon } from '../icons';
import { useSession } from '../session';
import { Badge, Spinner, act, confirmAsk, useLoad } from '../ui';
import { intlLocale, useT } from '../i18n';
import { openPortal, type SaasAccount } from './SaasBilling';

/** SaaS mode, sub-account side: the "Abo & Rechnung" settings tab with usage, limits and the Stripe customer portal. */

export const SAAS_STATUS: Record<string, [string, 'green' | 'blue' | 'yellow' | 'red' | 'gray']> = {
  active: ['aktiv', 'green'],
  trialing: ['Testphase', 'blue'],
  past_due: ['Zahlung offen', 'yellow'],
  paused: ['pausiert', 'red'],
  canceled: ['beendet', 'gray'],
};

const METERS: [key: string, label: string, monthly: boolean][] = [
  ['contacts', 'Kontakte', false],
  ['users', 'Nutzer', false],
  ['funnels', 'Funnels & Websites', false],
  ['courses', 'Kurse', false],
  ['emails', 'E-Mails diesen Monat', true],
  ['sms', 'SMS diesen Monat', true],
  ['ai', 'KI-Aufrufe diesen Monat', true],
];

function Meter({ label, used, limit, billed }: { label: string; used: number; limit: number | null | undefined; billed: boolean }) {
  const t = useT('agency');
  const unlimited = limit === null || limit === undefined;
  const pct = unlimited ? 0 : limit === 0 ? 100 : Math.min(100, Math.round((used / limit) * 100));
  const over = !unlimited && used >= (limit ?? 0);
  return (
    <div className="saas-meter">
      <div className="saas-meter-head">
        <span>{label}</span>
        <strong>
          {used.toLocaleString(intlLocale())}
          <span className="muted"> / {unlimited ? t('unbegrenzt') : limit!.toLocaleString(intlLocale())}</span>
        </strong>
      </div>
      {!unlimited && (
        <div className={`bar${over ? ' full' : pct >= 80 ? ' high' : ''}`} title={`${pct} %`}>
          <div style={{ width: `${pct}%` }} />
        </div>
      )}
      {over && <small className="muted">{billed ? t('Darüber hinaus wird nach Verbrauch abgerechnet.') : t('Limit erreicht – für mehr bitte den Tarif wechseln.')}</small>}
    </div>
  );
}

/** Einstellungen → Abo & Rechnung. */
export function SubscriptionSettings() {
  const t = useT('agency');
  const session = useSession();
  const acc = useLoad(() => api.get<SaasAccount>('/api/saas/account'), []);
  const a = acc.data;
  if (!a) return <Spinner />;
  if (!a.plan) return <p className="muted">{t('Für diesen Sub-Account ist kein Tarif hinterlegt.')}</p>;
  const refresh = async () => {
    acc.reload();
    await session.reload();
  };
  const [label, tone] = SAAS_STATUS[a.status ?? 'active'];
  const every = a.plan.interval === 'year' ? t('Jahr') : t('Monat');
  const cancel = async () => {
    if (!confirmAsk(t('Abo „{name}“ zum Ende des Zeitraums{v0} kündigen? Bis dahin läuft alles weiter.', { name: a.plan!.name, v0: a.current_period_end ? ` (${d(a.current_period_end)})` : '' }))) return;
    if (await act(() => api.post('/api/saas/account/cancel'), t('Gekündigt'))) await refresh();
  };
  return (
    <div className="saas-billing">
      <div className="card">
        <div className="saas-plan-head">
          <div>
            <div className="muted small">{t('Dein Tarif')}</div>
            <h2>
              {a.plan.name} <Badge tone={tone}>{t(label)}</Badge> {a.cancel_at_period_end && <Badge tone="yellow">{t('gekündigt')}</Badge>}
            </h2>
            {a.plan.description && <p className="muted">{a.plan.description}</p>}
          </div>
          <div className="saas-price">
            {a.plan.price_cents ? (
              <>
                {money(a.plan.price_cents, a.plan.currency)}
                <span className="muted"> / {every}</span>
              </>
            ) : (
              t('Kostenlos')
            )}
          </div>
        </div>
        <ul className="saas-facts">
          {a.status === 'trialing' && a.trial_end && <li>{t('Testphase bis {v0}', { v0: d(a.trial_end) })}</li>}
          {a.current_period_end && <li>{a.cancel_at_period_end ? t('Endet am {v0}', { v0: d(a.current_period_end) }) : t('Nächste Verlängerung: {v0}', { v0: d(a.current_period_end) })}</li>}
          {a.status === 'past_due' && a.grace_until && <li>{t('Bitte Zahlung bis {v0} erledigen – danach wird das Konto pausiert.', { v0: d(a.grace_until) })}</li>}
          {a.read_only && <li>{t('Das Konto ist nur lesbar, bis die Zahlung da ist.')}</li>}
          <li>{a.billing === 'stripe' ? t('Abrechnung über Stripe (Karte, SEPA …)') : t('Abrechnung direkt über deine Agentur')}</li>
        </ul>
        <div className="actions">
          {a.portal ? (
            <>
              <button className="btn" onClick={openPortal}>
                <Icon name="card" /> {t('Zahlung & Rechnungen verwalten')}
              </button>
              {a.cancel_at_period_end ? (
                <button className="btn secondary" onClick={() => act(() => api.post('/api/saas/account/cancel', { undo: true }), t('Abo läuft weiter')).then((r) => r && refresh())}>
                  {t('Kündigung zurücknehmen')}
                </button>
              ) : (
                a.status !== 'canceled' && (
                  <button className="btn ghost" onClick={cancel}>
                    {t('Abo kündigen')}
                  </button>
                )
              )}
            </>
          ) : (
            <p className="muted small" style={{ margin: 0 }}>
              {t('Fragen zu Tarif oder Rechnung?')} {a.support_email ? <a href={`mailto:${a.support_email}`}>{a.support_email}</a> : t('Bitte wende dich an deine Agentur.')}
            </p>
          )}
        </div>
        {a.portal && <p className="muted small">{t('Im Stripe-Kundenportal änderst du Zahlungsmethode und Rechnungsadresse und lädst alle Rechnungen herunter.')}</p>}
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>{t('Verbrauch & Limits')}</h3>
        <div className="saas-meters">
          {METERS.filter(([k]) => (k === 'funnels' || k === 'courses' ? a.plan!.features.includes(k) : true)).map(([k, l, monthly]) => (
            <Meter key={k} label={t(l)} used={(monthly ? a.usage?.[k] : a.counts?.[k]) ?? 0} limit={a.plan!.limits[k]} billed={a.plan!.overage[k] === 'bill'} />
          ))}
        </div>
      </div>

      {!!a.disabled_areas?.length && (
        <div className="card">
          <h3 style={{ marginTop: 0 }}>{t('Nicht in deinem Tarif')}</h3>
          <div className="saas-locked-list">
            {a.disabled_areas.map((x) => (
              <span key={x.key}>
                <Icon name="lock" size={14} /> {x.label}
              </span>
            ))}
          </div>
          <p className="muted small" style={{ marginBottom: 0 }}>
            {t('Für diese Bereiche')} {a.support_email ? <a href={`mailto:${a.support_email}?subject=${encodeURIComponent('Tarif-Upgrade')}`}>{t('frag nach einem größeren Tarif')}</a> : t('frag deine Agentur nach einem größeren Tarif')}.
          </p>
        </div>
      )}
    </div>
  );
}
