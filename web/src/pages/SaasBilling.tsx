import { api } from '../api';
import { Icon } from '../icons';
import { Link, act } from '../ui';
import { useT } from '../i18n';

/**
 * SaaS mode, sub-account side: the plan state the shell needs (hidden areas, billing banner). Part of the first download,
 * so the "Abo & Rechnung" settings tab lives in SaasSubscription.tsx.
 */

export interface SaasAccount {
  plan: null | { id: string; name: string; description: string; currency: string; price_cents: number; interval: 'month' | 'year'; features: string[]; limits: Record<string, number | null>; overage: Record<string, string> };
  status?: 'trialing' | 'active' | 'past_due' | 'paused' | 'canceled';
  status_label?: string;
  billing?: 'stripe' | 'manual';
  current_period_end?: string | null;
  trial_end?: string | null;
  cancel_at_period_end?: boolean;
  grace_until?: string | null;
  read_only?: boolean;
  usage?: Record<string, number>;
  counts?: Record<string, number>;
  disabled_areas?: { key: string; label: string }[];
  blocked: string[];
  banner: null | { tone: 'info' | 'warn' | 'error'; text: string; action?: 'portal' | 'undo_cancel' };
  portal?: boolean;
  support_email?: string;
}

/** The current sub-account's plan state (null when it can't be read). */
export async function loadSaasAccount(): Promise<SaasAccount | null> {
  try {
    return await api.get<SaasAccount>('/api/saas/account');
  } catch {
    return null;
  }
}

/** Opens the Stripe customer portal. */
export async function openPortal() {
  const r = await act(() => api.post<{ url: string }>('/api/saas/account/portal'));
  if (r?.url) window.location.href = r.url;
}

/** Billing banner above every page of a sub-account (past due, paused, ending, trial ending). */
export function SaasBanner({ account, onChange }: { account?: SaasAccount | null; onChange?: () => void }) {
  const t = useT('agency');
  const b = account?.banner;
  if (!b) return null;
  return (
    <div className={`saas-banner ${b.tone}`} role={b.tone === 'info' ? 'status' : 'alert'}>
      <Icon name={b.tone === 'info' ? 'pending' : b.tone === 'warn' ? 'card' : 'lock'} size={18} />
      <span className="grow">{b.text}</span>
      {b.action === 'portal' && (
        <button className="btn small" onClick={openPortal}>
          {t('Zahlung aktualisieren')}
        </button>
      )}
      {b.action === 'undo_cancel' && (
        <button className="btn small secondary" onClick={() => act(() => api.post('/api/saas/account/cancel', { undo: true }), t('Abo läuft weiter')).then((r) => r && onChange?.())}>
          {t('Kündigung zurücknehmen')}
        </button>
      )}
      {b.action !== 'portal' && b.tone !== 'info' && <Link to="settings/subscription">{t('Abo & Rechnung')}</Link>}
    </div>
  );
}

/** Shown instead of a page the plan doesn't include. */
export function PlanLocked() {
  const t = useT('agency');
  return (
    <div className="card plan-locked">
      <Icon name="lock" size={28} />
      <h2>{t('Nicht in deinem Tarif')}</h2>
      <p className="muted">{t('Dieser Bereich ist in deinem aktuellen Tarif nicht enthalten. Mit einem größeren Tarif schaltest du ihn frei.')}</p>
      <Link to="settings/subscription" className="btn">
        {t('Tarif ansehen')}
      </Link>
    </div>
  );
}
