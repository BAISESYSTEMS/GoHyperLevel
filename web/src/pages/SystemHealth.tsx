import { useEffect } from 'react';
import { api, dt } from '../api';
import { Badge, Empty, Spinner, useLoad } from '../ui';
import { SortableGrid } from '../sortable/Sortable';
import { intlLocale, tr, useT } from '../i18n';

/**
 * Agentur → System: how the server is doing (event-loop lag, slow requests and queries, background jobs,
 * SQLite settings, data volume). GET /api/admin/metrics; refreshes every 15 s. Sizing tips: docs/performance.md.
 */

interface Metrics {
  uptime_s: number;
  node: string;
  memory_mb: { rss: number; heap_used: number; heap_total: number; external: number };
  event_loop: { current: Loop; last_minute: Loop | null; monitoring: boolean };
  requests: { total: number; slow_ms: number; top_routes: { route: string; count: number; avg_ms: number; max_ms: number; slow: number }[]; slow: { at: string; method: string; route: string; status: number; ms: number }[] };
  jobs: { name: string; runs: number; avg_ms: number; max_ms: number; last_ms: number }[];
  queries: { slow_ms: number; enabled: boolean; top: { sql: string; count: number; avg_ms: number; max_ms: number }[]; slow: { at: string; sql: string; ms: number }[] };
  database: { file_mb: number; wal_mb: number; pragmas: Record<string, unknown>; rows: Record<string, number> };
}
interface Loop {
  p50_ms: number;
  p99_ms: number;
  max_ms: number;
  mean_ms: number;
  utilization: number;
}

const LABELS: Record<string, string> = {
  locations: 'Sub-Accounts',
  contacts: 'Kontakte',
  opportunities: 'Deals',
  messages: 'Nachrichten',
  tasks: 'Aufgaben',
  invoices: 'Rechnungen',
  workflow_runs: 'Automations-Läufe',
};

const uptime = (s: number) => (s >= 86400 ? tr('admin')('{d} T {h} h', { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600) }) : s >= 3600 ? `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min` : `${Math.max(1, Math.floor(s / 60))} min`);
const n = (v: number) => v.toLocaleString(intlLocale());
const tone = (ms: number, warn: number, bad: number) => (ms >= bad ? 'red' : ms >= warn ? 'yellow' : 'green');

function Stat({ label, value, sub, badge }: { label: string; value: string; sub?: string; badge?: 'green' | 'yellow' | 'red' }) {
  const tx = useT('admin');
  return (
    <div className="card" style={{ padding: 14 }}>
      <div className="muted small">{label}</div>
      <div style={{ fontSize: 22, fontWeight: 600, marginTop: 2 }}>
        {value} {badge && <Badge tone={badge}>{badge === 'green' ? tx('gut') : badge === 'yellow' ? tx('hoch') : tx('kritisch')}</Badge>}
      </div>
      {sub && <div className="muted small">{sub}</div>}
    </div>
  );
}

export function SystemHealth() {
  const tx = useT('admin');
  const m = useLoad(() => api.get<Metrics>('/api/admin/metrics'));
  useEffect(() => {
    const t = setInterval(() => void m.reload(), 15_000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (m.error && !m.data) return <Empty>{m.error}</Empty>;
  if (!m.data) return <Spinner />;
  const d = m.data;
  const loop = d.event_loop.last_minute ?? d.event_loop.current;
  const p = d.database.pragmas;
  return (
    <div data-tour="system-health">
      <p className="muted" style={{ marginTop: 0 }}>
        {tx('Wie gut der Server gerade läuft. Langsame Anfragen (über {slow_ms} ms) werden gezählt – nur mit der Route, nie mit Inhalten.', { slow_ms: d.requests.slow_ms })}
      </p>
      <SortableGrid id="system-stats" className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 12, marginBottom: 18 }} data-tour="system-stats">
        <Stat label={tx('Event-Loop-Verzögerung p99')} value={`${loop.p99_ms} ms`} sub={tx('Maximal {max_ms} ms · Auslastung {v0} %', { max_ms: loop.max_ms, v0: Math.round(loop.utilization * 100) })} badge={tone(loop.p99_ms, 50, 200)} />
        <Stat label={tx('Speicher (RSS)')} value={`${d.memory_mb.rss} MB`} sub={tx('Heap {heap_used} / {heap_total} MB', { heap_used: d.memory_mb.heap_used, heap_total: d.memory_mb.heap_total })} />
        <Stat label={tx('Datenbank')} value={`${d.database.file_mb} MB`} sub={tx('WAL {wal_mb} MB', { wal_mb: d.database.wal_mb })} />
        <Stat label={tx('Anfragen seit Start')} value={n(d.requests.total)} sub={tx('Laufzeit {v0} · Node {node}', { v0: uptime(d.uptime_s), node: d.node })} />
      </SortableGrid>

      <h3>{tx('Datenmenge')}</h3>
      <div className="row" style={{ flexWrap: 'wrap', gap: 8, marginBottom: 18 }} data-tour="system-rows">
        {Object.entries(d.database.rows).map(([k, v]) => (
          <Badge key={k}>
            {LABELS[k] ? tx(LABELS[k]) : k}{tx(':')} {n(v)}
          </Badge>
        ))}
      </div>

      <h3>{tx('Langsamste Routen')}</h3>
      {!d.requests.top_routes.length ? (
        <Empty>{tx('Noch keine Anfragen.')}</Empty>
      ) : (
        <div className="table-wrap" data-tour="system-routes">
          <table className="t">
            <thead>
              <tr>
                <th>{tx('Route')}</th>
                <th>{tx('Anfragen')}</th>
                <th>{tx('Ø ms')}</th>
                <th>{tx('Max ms')}</th>
                <th>{tx('Langsam')}</th>
              </tr>
            </thead>
            <tbody>
              {d.requests.top_routes.map((r) => (
                <tr key={r.route}>
                  <td>
                    <code>{r.route}</code>
                  </td>
                  <td>{n(r.count)}</td>
                  <td>
                    <Badge tone={tone(r.avg_ms, 100, 300)}>{r.avg_ms}</Badge>
                  </td>
                  <td>{r.max_ms}</td>
                  <td>{r.slow || '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!!d.requests.slow.length && (
        <>
          <h3>{tx('Letzte langsame Anfragen')}</h3>
          <div className="table-wrap">
            <table className="t">
              <tbody>
                {d.requests.slow.slice(0, 15).map((r, i) => (
                  <tr key={i}>
                    <td className="muted">{dt(r.at)}</td>
                    <td>
                      <code>
                        {r.method} {r.route}
                      </code>
                    </td>
                    <td>{r.status}</td>
                    <td>
                      <Badge tone="red">{r.ms} ms</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <h3>{tx('Hintergrund-Jobs')}</h3>
      {!d.jobs.length ? (
        <Empty>{tx('Der Scheduler hat noch nicht gelaufen.')}</Empty>
      ) : (
        <div className="table-wrap" data-tour="system-jobs">
          <table className="t">
            <thead>
              <tr>
                <th>{tx('Modul')}</th>
                <th>{tx('Läufe')}</th>
                <th>{tx('Ø ms')}</th>
                <th>{tx('Max ms')}</th>
                <th>{tx('Zuletzt ms')}</th>
              </tr>
            </thead>
            <tbody>
              {d.jobs.map((j) => (
                <tr key={j.name}>
                  <td>
                    <code>{j.name}</code>
                  </td>
                  <td>{n(j.runs)}</td>
                  <td>{j.avg_ms}</td>
                  <td>
                    <Badge tone={tone(j.max_ms, 500, 2000)}>{j.max_ms}</Badge>
                  </td>
                  <td>{j.last_ms}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h3>{tx('Datenbank-Abfragen')}</h3>
      {!d.queries.enabled ? (
        <p className="muted small">
          {tx('Die Abfrage-Messung ist aus. Mit')} <code>{tx('PGHL_SLOW_QUERY_MS=50')}</code> {tx('in der Umgebung werden Abfragen über 50 ms protokolliert (als Muster, ohne Werte).')}
        </p>
      ) : !d.queries.top.length ? (
        <Empty>{tx('Keine langsamen Abfragen (über {slow_ms} ms).', { slow_ms: d.queries.slow_ms })}</Empty>
      ) : (
        <div className="table-wrap" data-tour="system-queries">
          <table className="t">
            <thead>
              <tr>
                <th>{tx('Abfrage')}</th>
                <th>{tx('Anzahl')}</th>
                <th>{tx('Ø ms')}</th>
                <th>{tx('Max ms')}</th>
              </tr>
            </thead>
            <tbody>
              {d.queries.top.map((q) => (
                <tr key={q.sql}>
                  <td className="small">
                    <code>{q.sql}</code>
                  </td>
                  <td>{n(q.count)}</td>
                  <td>{q.avg_ms}</td>
                  <td>{q.max_ms}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h3>{tx('SQLite')}</h3>
      <p className="muted small" style={{ marginTop: 0 }}>
        {Object.entries(p)
          .filter(([k]) => ['journal_mode', 'synchronous', 'cache_size', 'temp_store', 'mmap_size'].includes(k))
          .map(([k, v]) => `${k} = ${String(v)}`)
          .join(' · ')}
      </p>
    </div>
  );
}
