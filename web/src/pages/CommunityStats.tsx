import { useState } from 'react';
import { api } from '../api';
import { ColumnChart } from '../charts/BarChart';
import { LineChart } from '../charts/LineChart';
import { color, type Shaped } from '../charts/core';
import { Empty, Select, Spinner, useLoad } from '../ui';
import { Kpi, Sec, euro } from './CommunityParts';
import { SortableGrid } from '../sortable/Sortable';
import { useT } from '../i18n';

/**
 * Community → Zahlen: members over time, MRR and churn, trial conversion, active members per day, posts and comments per day,
 * top contributors and engagement. The numbers come from /api/community/groups/:id/analytics (services/community-growth.ts).
 */

const dayLabel = (ymd: string) => `${ymd.slice(8, 10)}.${ymd.slice(5, 7)}.${ymd.slice(0, 4)}`;
const cats = (rows: { day: string }[]) => rows.map((r) => ({ k: r.day, l: dayLabel(r.day) }));
const shaped = (rows: { day: string }[], series: { key: string; label: string; values: number[] }[]): Shaped => ({
  categories: cats(rows),
  series: series.map((s, i) => ({ ...s, color: color(i) })),
  format: 'number',
  measures: [0],
  integer: true,
});
const pct = (v: number | null | undefined) => (v === null || v === undefined ? '–' : `${String(v).replace('.', ',')} %`);

export function StatsTab({ group }: { group: any }) {
  const tx = useT('community');
  const [days, setDays] = useState('30');
  const r = useLoad(() => api.get<any>(`/api/community/groups/${group.id}/analytics?days=${days}`), [group.id, days]);
  const a = r.data;
  return (
    <div className="cma">
      <div className="row" style={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <p className="muted" style={{ margin: 0 }}>
          {tx('Zeitraum:')} {a ? `${dayLabel(a.range.from)} – ${dayLabel(a.range.to)}` : '…'}
        </p>
        <div style={{ width: 200 }}>
          <Select value={days} onChange={setDays} options={[['7', tx('Letzte 7 Tage')], ['30', tx('Letzte 30 Tage')], ['90', tx('Letzte 90 Tage')], ['365', tx('Letztes Jahr')]]} />
        </div>
      </div>
      {r.error ? (
        <Empty>{r.error}</Empty>
      ) : !a ? (
        <Spinner />
      ) : (
        <>
          <SortableGrid id="community-stats" className="cma-kpis" data-tour="community-stats">
            <Kpi label={tx('Mitglieder')} value={a.totals.members} note={tx('{new_in_range} neu · {left_in_range} gegangen', { new_in_range: String(a.totals.new_in_range), left_in_range: String(a.totals.left_in_range) })} />
            <Kpi label={tx('Aktiv heute')} value={a.totals.dau_today} note={tx('Ø {n} pro Tag', { n: String(a.totals.dau_avg).replace('.', ',') })} />
            <Kpi label={tx('Engagement')} value={pct(a.totals.engagement_rate)} note={tx('{mau} von {members} in 30 Tagen aktiv', { mau: String(a.totals.mau), members: String(a.totals.members) })} />
            <Kpi label={tx('MRR (netto)')} value={euro(a.revenue.mrr_cents, a.revenue.currency)} note={tx('{v0} im Jahr', { v0: euro(a.revenue.arr_cents, a.revenue.currency) })} />
            <Kpi label={tx('Zahlende')} value={a.revenue.paying} note={tx('{trialing} in der Testphase{v0}', { trialing: String(a.revenue.trialing), v0: a.revenue.past_due ? ` · ${tx('{n} Zahlung offen', { n: String(a.revenue.past_due) })}` : '' })} />
            <Kpi label={tx('Abwanderung')} value={pct(a.churn.paying_rate)} note={tx('Zahlende · alle Mitglieder {v0}', { v0: pct(a.churn.members_rate) })} tone={a.churn.paying_rate > 10 ? 'red' : undefined} />
            <Kpi label={tx('Testphase → Abo')} value={pct(a.trials.conversion_rate)} note={tx('{started} gestartet · {converted} umgewandelt · {lost} verloren', { started: String(a.trials.started), converted: String(a.trials.converted), lost: String(a.trials.lost) })} />
            <Kpi label={tx('Beiträge pro Tag')} value={String(a.totals.posts_per_day).replace('.', ',')} note={tx('{n} Kommentare pro Tag', { n: a.totals.comments_per_day.toString().replace('.', ',') })} />
          </SortableGrid>
          {a.requests.pending > 0 && (
            <div className="cma-note">
              <strong>{a.requests.pending} {tx('Beitrittsanfragen warten auf dich.')}</strong> {tx('Du findest sie unter „Beitritt → Anfragen“.')}
            </div>
          )}
          <SortableGrid id="community.stats" className="cma-grid">
            <Sec title={tx('Mitglieder')} lead={tx('Alle, die zum Ende des Tages dabei waren.')}>
              <LineChart area height={240} data={shaped(a.members, [{ key: 'total', label: tx('Mitglieder'), values: a.members.map((x: any) => x.total) }])} />
            </Sec>
            <Sec title={tx('Neu und gegangen')} lead={tx('Wer pro Tag dazukam und wer ging (Kündigung, Zahlung fehlgeschlagen, Entfernung).')}>
              <ColumnChart stacked height={240} data={shaped(a.members, [{ key: 'joined', label: tx('Neu'), values: a.members.map((x: any) => x.joined) }, { key: 'left', label: tx('Gegangen'), values: a.members.map((x: any) => x.left) }])} />
            </Sec>
            <Sec title={tx('Aktive Mitglieder pro Tag')} lead={tx('Wer an dem Tag die Community geöffnet hat.')}>
              <LineChart height={240} data={shaped(a.dau, [{ key: 'dau', label: tx('Aktiv'), values: a.dau.map((x: any) => x.n) }])} />
            </Sec>
            <Sec title={tx('Beiträge und Kommentare pro Tag')}>
              <ColumnChart stacked height={240} data={shaped(a.activity, [{ key: 'posts', label: tx('Beiträge'), values: a.activity.map((x: any) => x.posts) }, { key: 'comments', label: tx('Kommentare'), values: a.activity.map((x: any) => x.comments) }])} />
            </Sec>
            <Sec title={tx('Umsatz nach Stufe')} lead={tx('Monatlich wiederkehrend, netto (Jahresbeiträge geteilt durch 12, ohne Testphasen und Einmalzahlungen).')}>
              {a.revenue.by_tier.length ? (
                <div className="table-wrap" style={{ border: 0 }}>
                  <table className="t cma-table">
                    <thead>
                      <tr>
                        <th>{tx('Stufe')}</th>
                        <th>{tx('Mitglieder')}</th>
                        <th>{tx('MRR')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {a.revenue.by_tier.map((t: any) => (
                        <tr key={t.tier_id}>
                          <td>{t.name}</td>
                          <td>{t.members}</td>
                          <td>{euro(t.mrr_cents, a.revenue.currency)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="muted">{tx('Noch keine Mitgliedschaften mit Stufe.')}</p>
              )}
              {a.revenue.trial_mrr_cents > 0 && <p className="muted small">{tx('Dazu kommen {v0} im Monat, sobald die laufenden Testphasen bezahlt werden. Einmalzahlungen im Zeitraum: {v1}.', { v0: euro(a.revenue.trial_mrr_cents, a.revenue.currency), v1: euro(a.revenue.one_time_cents, a.revenue.currency) })}</p>}
            </Sec>
            <Sec title={tx('Aktivste Mitglieder')} lead={tx('Nach Punkten im Zeitraum.')}>
              {a.top_contributors.length ? (
                <ul className="cma-list">
                  {a.top_contributors.map((c: any, i: number) => (
                    <li key={c.contact_id}>
                      <b style={{ width: 24, textAlign: 'right' }}>{i + 1}</b>
                      <div className="grow">
                        <div>
                          <strong>{c.name}</strong>
                        </div>
                        <div className="muted small">
                          {c.posts} {tx('Beiträge ·')} {c.comments} {tx('Kommentare')}
                        </div>
                      </div>
                      <b>{c.points}</b>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">{tx('Im Zeitraum hat noch niemand Punkte gesammelt.')}</p>
              )}
            </Sec>
          </SortableGrid>
        </>
      )}
    </div>
  );
}
