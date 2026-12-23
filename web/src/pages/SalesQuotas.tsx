import { useState } from 'react';
import { api } from '../api';
import { Badge, Empty, Field, Modal, Select, Spinner, Tabs, act, toast, useLoad } from '../ui';
import { Bar, Section, eur } from './SalesKit';
import { useT } from '../i18n';

/**
 * Quoten und Rangliste: Ziele je Person und Team für Monat oder Quartal, Zielerreichung mit Zeitfortschritt und Pipeline, Rangliste.
 * Gezählt wird, was jemand gewonnen hat (Datum des Abschlusses), in der Währung der Quote.
 */

const PACE_TONE: Record<string, 'green' | 'blue' | 'red' | 'yellow' | 'gray'> = { reached: 'green', ahead: 'green', on_track: 'blue', behind: 'red', closed: 'red', none: 'gray' };
const BAR_TONE: Record<string, string> = { reached: 'green', ahead: 'green', on_track: '', behind: 'red', closed: 'red', none: '' };

function QuotaEditor({ data, onClose, onSaved }: { data: any; onClose: () => void; onSaved: () => void }) {
  const tx = useT('sales');
  const money = data.metric === 'won_value';
  const initial: Record<string, string> = {};
  for (const x of data.quotas) initial[`${x.scope}:${x.subject_id}`] = String(x.target);
  const [v, setV] = useState<Record<string, string>>(initial);
  const [lb, setLb] = useState<string>(data.leaderboard ?? '');
  const subjects: { key: string; scope: 'user' | 'team'; id: string; name: string; sub?: string }[] = [
    ...data.people.map((p: any) => ({ key: `user:${p.id}`, scope: 'user' as const, id: p.id, name: p.name })),
    ...data.teams.map((t: any) => ({ key: `team:${t.id}`, scope: 'team' as const, id: t.id, name: t.name, sub: tx.plural(t.members, { one: 'Team · {n} Mitglied', other: 'Team · {n} Mitglieder' }) })),
  ];
  const save = async () => {
    const quotas = subjects.filter((s) => (v[s.key] ?? '') !== (initial[s.key] ?? '')).map((s) => ({ scope: s.scope, subject_id: s.id, target: v[s.key] === '' || v[s.key] === undefined ? 0 : Number(String(v[s.key]).replace(',', '.')) }));
    if (quotas.length && !(await act(() => api.put('/api/quotas', { period: data.period.kind, start: data.period.start, metric: data.metric, quotas }), tx('Quoten gespeichert')))) return;
    if ((data.leaderboard ?? '') !== lb) await act(() => api.put('/api/quota-settings', { leaderboard: lb || null }), tx('Einstellung gespeichert'));
    onSaved();
  };
  const copy = async () => {
    const r = await act(() => api.post('/api/quotas/copy', { period: data.period.kind, start: data.period.start, metric: data.metric }));
    if (r) (toast(tx('{copied} Quoten übernommen', { copied: String(r.copied) })), onSaved());
  };
  return (
    <Modal
      title={tx('Quoten {label}', { label: String(data.period.label) })}
      className="sales-modal"
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={copy}>
            {tx('Aus der Vorperiode übernehmen')}
          </button>
          <button className="btn" onClick={save} data-tour="quota-save">
            {tx('Speichern')}
          </button>
        </>
      }
    >
      <p className="muted">{tx('Ziel in')} {money ? data.currency : tx('Deals')} {tx('je Person und Team (')}{data.metric_labels[data.metric]}{tx('). Leer lassen oder 0 = keine Quote. Teams haben ein eigenes Ziel; ihr Erreichtes ist die Summe ihrer Mitglieder.')}</p>
      <table className="sales-table">
        <tbody>
          {subjects.map((s) => (
            <tr key={s.key}>
              <td>
                <b>{s.name}</b>
                {s.sub && <div className="muted small">{s.sub}</div>}
              </td>
              <td style={{ width: 170 }}>
                <input type="number" min={0} inputMode="decimal" aria-label={tx('Ziel {name}', { name: s.name })} value={v[s.key] ?? ''} onChange={(e) => setV({ ...v, [s.key]: e.target.value })} style={{ width: '100%' }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Field label={tx('Wer sieht die Zahlen der anderen?')} hint={tx('Ohne Auswahl: alle – außer Personen, deren Deals durch Datensatz-Zugriff eingeschränkt sind (sie sehen nur sich).')}>
        <Select value={lb} onChange={setLb} options={[['', tx('Standard')], ['all', tx('Alle sehen alle')], ['own', tx('Jeder sieht nur sich (und sein Team)')], ['off', tx('Niemand (nur Admins)')]]} />
      </Field>
    </Modal>
  );
}

export function SalesQuotas() {
  const tx = useT('sales');
  const [kind, setKind] = useState('month');
  const [start, setStart] = useState('');
  const [metric, setMetric] = useState('won_value');
  const qs = `period=${kind}&metric=${metric}${start ? `&start=${start}` : ''}`;
  const q = useLoad(() => api.get<any>(`/api/quotas?${qs}`), [qs]);
  const lb = useLoad(() => api.get<any>(`/api/leaderboard?${qs}`).catch(() => null), [qs]);
  const [edit, setEdit] = useState(false);
  const data = q.data;
  const money = metric === 'won_value';
  const fmt = (n: number | null | undefined) => (n === null || n === undefined ? '–' : money ? eur(n * 100, data?.currency) : String(n));
  const rows = (scope: string) => (data?.rows ?? []).filter((r: any) => r.scope === scope);
  const board: any[] = lb.data?.rows ?? [];
  const top = board.length ? Math.max(1, ...board.map((r: any) => r.achieved)) : 1;
  const table = (list: any[]) => (
    <div className="table-wrap">
      <table className="sales-table stack">
        <thead>
          <tr>
            <th>{tx('Name')}</th>
            <th className="r">{tx('Ziel')}</th>
            <th className="r">{tx('Erreicht')}</th>
            <th style={{ minWidth: 150 }}>{tx('Erreichung')}</th>
            <th>{tx('Stand')}</th>
            <th className="r">{tx('Pipeline (gewichtet)')}</th>
            <th className="r">{tx('Fehlt noch')}</th>
          </tr>
        </thead>
        <tbody>
          {list.map((r) => (
            <tr key={`${r.scope}${r.subject_id}`}>
              <td data-label={tx('Name')}><b>{r.name}</b></td>
              <td className="r" data-label={tx('Ziel')}>{fmt(r.target)}</td>
              <td className="r" data-label={tx('Erreicht')}>{fmt(r.achieved)}</td>
              <td data-label={tx('Erreichung')}>
                <Bar pct={r.attainment_pct} tone={BAR_TONE[r.pace]} /> <span className="small" style={{ whiteSpace: 'nowrap' }}>{r.attainment_pct === null ? '–' : `${r.attainment_pct} %`}</span>
              </td>
              <td data-label={tx('Stand')}><Badge tone={PACE_TONE[r.pace]}>{r.pace_label}</Badge></td>
              <td className="r" data-label={tx('Pipeline')}>{money ? eur(r.weighted_pipeline * 100, data.currency) : '–'}</td>
              <td className="r" data-label={tx('Fehlt noch')}>{r.gap === null ? '–' : fmt(r.gap)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <div data-tour="quota-page">
      <div className="sales-bar">
        <Tabs tabs={[['month', tx('Monat')], ['quarter', tx('Quartal')]]} value={kind} onChange={(v) => (setKind(v), setStart(''))} />
        {data && (
          <>
            <button className="btn secondary" onClick={() => setStart(data.period.prev)} aria-label={tx('Vorige Periode')}>‹</button>
            <b>{data.period.label}</b>
            <button className="btn secondary" onClick={() => setStart(data.period.next)} aria-label={tx('Nächste Periode')}>›</button>
            <span className="muted small">{tx('{v0} % der Zeit sind um', { v0: Math.round(data.period.elapsed_pct) })}{data.period.days_left ? (' ' + tx('· noch {days_left} Tage', { days_left: String(data.period.days_left) })) : ''}</span>
          </>
        )}
        <span className="grow" />
        <div style={{ flex: '1 1 210px', maxWidth: 260 }}>
          <Select value={metric} onChange={setMetric} options={Object.entries<string>(data?.metric_labels ?? { won_value: 'Gewonnener Umsatz', won_count: 'Gewonnene Deals' }).map(([k, l]): [string, string] => [k, tx(l)])} />
        </div>
        {data?.can_edit && (
          <button className="btn" onClick={() => setEdit(true)} data-tour="quota-edit">
            {tx('Quoten festlegen')}
          </button>
        )}
      </div>
      {!data ? (
        <Spinner />
      ) : (
        <>
          {data.visibility === 'off' ? (
            <Empty>{tx('Die Quoten sind in diesem Sub-Account ausgeschaltet.')}</Empty>
          ) : (
            <>
              <Section title={tx('Personen')} tour="quota-table">{rows('user').length ? table(rows('user')) : <Empty action={data.can_edit && <button className="btn" onClick={() => setEdit(true)}>{tx('Quoten festlegen')}</button>}>{tx('Für diese Periode gibt es noch keine Quoten und nichts Gewonnenes.')}</Empty>}</Section>
              {rows('team').length > 0 && <Section title={tx('Teams')}>{table(rows('team'))}</Section>}
              <Section title={tx('Rangliste')} tour="quota-board">
                {!board.length ? (
                  <p className="muted">{tx('Noch nichts gewonnen in dieser Periode.')}</p>
                ) : (
                  <table className="sales-table">
                    <tbody>
                      {board.map((r: any) => (
                        <tr key={r.subject_id} className={r.me ? 'me' : ''}>
                          <td style={{ width: 44 }}><b>{r.rank}.</b></td>
                          <td>{r.name}{r.me ? (' ' + tx('(du)')) : ''}</td>
                          <td style={{ minWidth: 140 }}><Bar pct={(r.achieved / top) * 100} /></td>
                          <td className="r"><b>{fmt(r.achieved)}</b></td>
                          <td className="r muted small">{r.attainment_pct === null ? tx('keine Quote') : `${r.attainment_pct} %`}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {lb.data && lb.data.visibility === 'own' && <p className="muted small">{tx('Du siehst nur deine Platzierung –')} {lb.data.total} {tx('Personen sind in der Rangliste.')}</p>}
              </Section>
            </>
          )}
          {edit && <QuotaEditor data={data} onClose={() => setEdit(false)} onSaved={() => (setEdit(false), q.reload(), lb.reload())} />}
        </>
      )}
    </div>
  );
}
