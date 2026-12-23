import { useEffect, useState } from 'react';
import { api, d, dt, money } from '../api';
import { Icon } from '../icons';
import { act, Badge, Check, confirmAsk, Empty, Field, Input, Modal, navigate, PageHead, pressable, Select, Spinner, Stat, Tabs, Textarea, toast, useLoad } from '../ui';
import { Disclaimer, EuroInput, FileButton, dlHref, euroText, germanDate, parseEuro, signedMoney, ymdLocal } from './boCommon';
import { AccountsTab, BankTab, ExportTab, ReportsTab, SettingsTab } from './AccountingMore';
import { SortableGrid } from '../sortable/Sortable';
import { useT } from '../i18n';

/**
 * Buchhaltung light – Vorbereitung für den Steuerberater (docs/backoffice.md). Not certified software, no GoBD certification,
 * no ELSTER. Tabs: overview, receipts, journal, bank, reports, export & period lock, chart of accounts, settings.
 */

const TABS: [string, string][] = [
  ['overview', 'Übersicht'],
  ['receipts', 'Belege'],
  ['entries', 'Buchungen'],
  ['bank', 'Bank'],
  ['reports', 'Auswertungen'],
  ['export', 'Export & Festschreibung'],
  ['accounts', 'Konten'],
  ['settings', 'Einstellungen'],
];

export function Accounting({ tab }: { tab?: string }) {
  const tx = useT('accounting');
  const t = TABS.some(([k]) => k === tab) ? tab! : 'overview';
  const status = useLoad(() => api.get('/api/accounting/status'), []);
  const accounts = useLoad(() => (status.data?.enabled ? api.get('/api/accounting/accounts?active=1') : Promise.resolve([])), [status.data?.enabled]);
  const st = status.data;
  if (!st) return status.error ? <p style={{ color: 'var(--red)' }}>{status.error}</p> : <Spinner />;
  const reload = () => void status.reload();
  if (!st.enabled) return <Setup st={st} onDone={reload} />;
  const c = st.counts ?? {};
  const label = (k: string, l: string) => (k === 'receipts' && c.receipts_inbox ? `${l} (${c.receipts_inbox})` : k === 'bank' && c.bank_open ? `${l} (${c.bank_open})` : l);
  return (
    <>
      <PageHead title={tx('Buchhaltung')} sub={tx('Buchhaltung light, Vorbereitung für den Steuerberater · {v0}{v1}', { v0: String(st.standard.toUpperCase()), v1: st.vat_mode === 'small' ? (' ' + tx('· Kleinunternehmer')) : '' })} />
      <Disclaimer compact={t !== 'overview'} text={st.disclaimer} />
      <Tabs tabs={TABS.map(([k, l]) => [k, label(k, tx(l))])} value={t} onChange={(v) => navigate(`accounting/${v}`)} />
      <datalist id="acc-accounts">
        {(accounts.data ?? []).map((a: any) => (
          <option key={a.number} value={a.number}>
            {a.name}
          </option>
        ))}
      </datalist>
      {t === 'overview' && <Overview st={st} />}
      {t === 'receipts' && <Receipts accounts={accounts.data ?? []} onChange={reload} />}
      {t === 'entries' && <Entries accounts={accounts.data ?? []} lockedThrough={st.locked_through} />}
      {t === 'bank' && <BankTab accounts={accounts.data ?? []} onChange={reload} />}
      {t === 'reports' && <ReportsTab />}
      {t === 'export' && <ExportTab st={st} onChange={reload} />}
      {t === 'accounts' && <AccountsTab onChange={() => void accounts.reload()} />}
      {t === 'settings' && <SettingsTab onChange={reload} />}
    </>
  );
}

function Setup({ st, onDone }: { st: any; onDone: () => void }) {
  const tx = useT('accounting');
  const [standard, setStandard] = useState('skr03');
  const [vat, setVat] = useState(st.invoice_small_business ? 'small' : 'regular');
  return (
    <>
      <PageHead title={tx('Buchhaltung')} sub={tx('Belege sammeln, Buchungen vorbereiten, Auswertungen und DATEV-Export für den Steuerberater.')} />
      <Disclaimer text={st.disclaimer} />
      <div className="card" style={{ maxWidth: 620 }} data-tour="acc-setup">
        <h2>{tx('Buchhaltung einrichten')}</h2>
        <p className="muted">
          {tx('Beim Einrichten wird der Kontenrahmen angelegt. Er lässt sich bis zur ersten Buchung noch wechseln. Rechnungen und Zahlungen aus HyperLevel werden danach automatisch gebucht (in den Einstellungen abschaltbar).')}
        </p>
        <div className="grid2">
          <Field label={tx('Kontenrahmen')} hint={tx('Frag deinen Steuerberater, womit er arbeitet. SKR03 ist in kleinen Betrieben am häufigsten.')}>
            <Select value={standard} onChange={setStandard} options={[['skr03', tx('SKR03 (Prozessgliederung)')], ['skr04', tx('SKR04 (Abschlussgliederung)')]]} />
          </Field>
          <Field label={tx('Umsatzsteuer')} hint={st.invoice_small_business ? tx('In den Rechnungs-Einstellungen ist Kleinunternehmer eingetragen.') : undefined}>
            <Select value={vat} onChange={setVat} options={[['regular', tx('Regelbesteuerung (19 % / 7 %)')], ['small', tx('Kleinunternehmer (§ 19 UStG)')]]} />
          </Field>
        </div>
        <button className="btn" onClick={async () => (await act(() => api.post('/api/accounting/setup', { standard, vat_mode: vat }), tx('Buchhaltung eingerichtet'))) && onDone()}>
          {tx('Einrichten')}
        </button>
      </div>
    </>
  );
}

// --- overview ---------------------------------------------------------------------------------------------------------------

function Overview({ st }: { st: any }) {
  const tx = useT('accounting');
  const year = new Date().getFullYear();
  const sum = useLoad(() => api.get(`/api/accounting/summary?from=${year}-01-01&to=${year}-12-31`), []);
  const audit = useLoad(() => api.get('/api/accounting/audit?limit=12'), []);
  const [verify, setVerify] = useState<any>();
  const s = sum.data;
  const c = st.counts;
  return (
    <>
      <SortableGrid id="acc-stats" className="stats" data-tour="acc-stats">
        <Stat label={tx('Erträge {year}', { year })} value={money(s?.income_cents ?? 0)} sub={tx('netto, nach Buchungsdatum')} />
        <Stat label={tx('Aufwand {year}', { year })} value={money(s?.expenses_cents ?? 0)} />
        <Stat label={tx('Ergebnis')} value={signedMoney(s?.result_cents ?? 0)} sub={tx('{v0} Buchungen', { v0: String(s?.entries ?? 0) })} />
        <Stat label={tx('Offene Forderungen')} value={money(s?.open_receivables_cents ?? 0)} />
        <Stat label={tx('Offene Verbindlichkeiten')} value={money(s?.open_payables_cents ?? 0)} />
      </SortableGrid>
      <div className="row" style={{ marginBottom: 14 }}>
        <div className="card grow" data-tour="acc-todo">
          <h2>{tx('Zu erledigen')}</h2>
          <ul className="bo-list">
            <li>
              <a href="#" onClick={(e) => (e.preventDefault(), navigate('accounting/receipts'))}>
                <Icon name="inbox" /> {c.receipts_inbox} {c.receipts_inbox === 1 ? tx('Beleg wartet') : tx('Belege warten')} {tx('auf Prüfung')}
              </a>
            </li>
            <li>
              <a href="#" onClick={(e) => (e.preventDefault(), navigate('accounting/bank'))}>
                <Icon name="bank" /> {c.bank_open} {tx('Bankumsätze ohne Buchung')}
              </a>
            </li>
            <li>
              <Icon name="lock" /> {tx('Festgeschrieben bis:')} <strong>{st.locked_through ? `${st.locked_through.slice(5, 7)}/${st.locked_through.slice(0, 4)}` : tx('noch nichts')}</strong>
            </li>
            <li>
              <Icon name="download" /> {tx('DATEV:')} {st.datev_ready ? tx('Berater- und Mandantennummer sind eingetragen') : tx('Berater-/Mandantennummer fehlen noch (Einstellungen)')}
            </li>
          </ul>
        </div>
        <div className="card grow" data-tour="acc-verify">
          <h2>{tx('Integrität')}</h2>
          <p className="muted small">{tx('Buchungen sind unveränderbar und verkettet (SHA-256). Die Prüfung rechnet die Kette nach und meldet den ersten Bruch.')}</p>
          <div className="row" style={{ alignItems: 'center' }}>
            <button className="btn secondary" onClick={async () => setVerify(await act(() => api.get('/api/accounting/verify')))}>
              <Icon name="ok" /> {tx('Kette prüfen')}
            </button>
            <button className="btn secondary" title={tx('Rechnungen, Zahlungen und Stripe-Auszahlungen nachbuchen, falls etwas fehlt')} onClick={async () => (await act(() => api.post('/api/accounting/autopost/run'), tx('Nachgebucht'))) && (void sum.reload(), void audit.reload())}>
              <Icon name="refresh" /> {tx('Automatik nachholen')}
            </button>
          </div>
          {verify && (
            <p className={verify.ok ? 'bo-ok' : 'bo-bad'}>
              {verify.ok ? tx('In Ordnung: {checked} Buchungen und {documents} archivierte Belege geprüft.', { checked: String(verify.checked), documents: String(verify.documents) }) : tx('Bruch in der Kette bei {broken_at}: {reason}', { broken_at: String(verify.broken_at), reason: String(verify.reason) })}
            </p>
          )}
        </div>
      </div>
      {!!s?.top_expenses?.length && (
        <div className="card" style={{ marginBottom: 14 }}>
          <h2>{tx('Größte Kostenarten {year}', { year })}</h2>
          <div className="bo-scroll"><table className="t">
            <tbody>
              {s.top_expenses.map((e: any) => (
                <tr key={e.account}>
                  <td className="mono">{e.account}</td>
                  <td>{e.name}</td>
                  <td className="num">{money(e.cents)}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>
      )}
      <div className="card" data-tour="acc-audit">
        <h2>{tx('Änderungsprotokoll')}</h2>
        <p className="muted small">{tx('Wer hat wann was getan – unveränderbar, wird nie gelöscht.')}</p>
        {(audit.data ?? []).length ? (
          <div className="bo-scroll"><table className="t">
            <tbody>
              {(audit.data as any[]).map((a) => (
                <tr key={a.id}>
                  <td className="muted small" style={{ whiteSpace: 'nowrap' }}>{dt(a.at)}</td>
                  <td>{a.actor}</td>
                  <td>
                    <Badge>{a.action}</Badge>
                  </td>
                  <td className="muted">{a.detail}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        ) : (
          <Empty>{tx('Noch keine Einträge.')}</Empty>
        )}
      </div>
    </>
  );
}

// --- receipts -------------------------------------------------------------------------------------------------------------

const R_STATUS: Record<string, [string, 'gray' | 'green' | 'red' | 'blue' | 'yellow']> = { inbox: ['Neu', 'blue'], review: ['Zu prüfen', 'yellow'], booked: ['Gebucht', 'green'], discarded: ['Verworfen', 'gray'] };
const METHOD: Record<string, string> = { xrechnung: 'E-Rechnung (exakt gelesen)', zugferd: 'ZUGFeRD (exakt gelesen)', ai: 'KI gelesen – bitte prüfen', manual: 'von Hand' };

function Receipts({ accounts, onChange }: { accounts: any[]; onChange: () => void }) {
  const tx = useT('accounting');
  const [filter, setFilter] = useState('open');
  const [open, setOpen] = useState<string>();
  const list = useLoad(() => api.get(`/api/accounting/receipts?status=${filter === 'all' ? '' : filter}`), [filter]);
  const rows: any[] = list.data ?? [];
  // The AI reads in the background: look again shortly after an upload.
  const later = () => setTimeout(() => void list.reload(), 3500);
  return (
    <>
      <div className="row" style={{ marginBottom: 12, alignItems: 'center' }}>
        <FileButton label={tx('Beleg hochladen')} accept="application/pdf,image/*,.xml,text/xml" multiple secondary={false} tour="acc-upload" onFile={async (f) => (await api.post('/api/accounting/receipts', { name: f.name, data: f.data }), void list.reload(), later(), onChange())} />
        <div className="tabs" style={{ margin: 0, border: 0 }} data-tour="acc-receipt-filter">
          {[['open', tx('Offen')], ['booked', tx('Gebucht')], ['discarded', tx('Verworfen')], ['all', tx('Alle')]].map(([k, l]) => (
            <button key={k} className={k === filter ? 'on' : ''} onClick={() => setFilter(k)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <p className="muted small">
        {tx('PDF, Foto (auch vom Handy), XRechnung oder ZUGFeRD. Jede Datei wird sofort mit Prüfsumme archiviert und nie verändert. E-Rechnungen werden exakt ausgelesen, Fotos und PDFs von der KI (wenn eine Verbindung mit Bilderkennung eingerichtet ist) – sonst trägst du die Werte von Hand ein.')}
      </p>
      {list.loading && !list.data ? (
        <Spinner />
      ) : rows.length ? (
        <div className="table-wrap" data-tour="acc-receipt-list">
          <table className="t">
            <thead>
              <tr>
                <th>{tx('Status')}</th>
                <th>{tx('Lieferant')}</th>
                <th>{tx('Rechnung')}</th>
                <th>{tx('Datum')}</th>
                <th className="num">{tx('Brutto')}</th>
                <th>{tx('Konto')}</th>
                <th>{tx('Eingang')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="click" {...pressable(() => setOpen(r.id))}>
                  <td>
                    <Badge tone={R_STATUS[r.status]?.[1]}>{R_STATUS[r.status] ? tx(R_STATUS[r.status][0]) : r.status}</Badge>
                  </td>
                  <td>
                    <strong>{r.supplier || <span className="muted">{r.doc_name}</span>}</strong>
                  </td>
                  <td>{r.invoice_no || '–'}</td>
                  <td>{germanDate(r.invoice_date)}</td>
                  <td className="num">{r.gross_cents === null ? '–' : money(r.gross_cents)}</td>
                  <td className="mono">{r.account || '–'}</td>
                  <td className="muted small">
                    {{ upload: tx('Upload'), mobile: tx('Handy'), email: tx('E-Mail') }[r.source as string] ?? r.source}, {d(r.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty>{filter === 'open' ? tx('Keine offenen Belege – lade einen hoch oder leite Rechnungen per E-Mail weiter (Einstellungen).') : tx('Nichts gefunden.')}</Empty>
      )}
      {open && <ReceiptEditor id={open} accounts={accounts} onClose={() => (setOpen(undefined), void list.reload(), onChange())} />}
    </>
  );
}

function ReceiptEditor({ id, accounts, onClose }: { id: string; accounts: any[]; onClose: () => void }) {
  const tx = useT('accounting');
  const r = useLoad(() => api.get(`/api/accounting/receipts/${id}`), [id]);
  const [f, setF] = useState<any>();
  useEffect(() => {
    const x = r.data;
    if (x && !f)
      setF({
        supplier: x.supplier ?? '',
        invoice_no: x.invoice_no ?? '',
        invoice_date: x.invoice_date ?? '',
        due_date: x.due_date ?? '',
        net: euroText(x.net_cents),
        vat: euroText(x.vat_cents),
        gross: euroText(x.gross_cents),
        vat_rate: x.vat_rate === null || x.vat_rate === undefined ? '19' : String(x.vat_rate),
        reverse_charge: !!x.reverse_charge,
        credit_note: !!x.credit_note,
        account: x.account ?? '',
        payment: x.payment || 'open',
        note: x.note ?? '',
      });
  }, [r.data]);
  const x = r.data;
  if (!x || !f) return <Modal title={tx('Beleg')} onClose={onClose}>{r.error ? <p style={{ color: 'var(--red)' }}>{r.error}</p> : <Spinner />}</Modal>;
  const locked = x.status === 'booked' || x.status === 'discarded';
  const set = (k: string) => (v: any) => setF((s: any) => ({ ...s, [k]: v }));
  const body = () => ({
    supplier: f.supplier,
    invoice_no: f.invoice_no,
    invoice_date: f.invoice_date || null,
    due_date: f.due_date || null,
    net_cents: parseEuro(f.net),
    vat_cents: parseEuro(f.vat),
    gross_cents: parseEuro(f.gross),
    vat_rate: Number(f.vat_rate),
    reverse_charge: f.reverse_charge,
    credit_note: f.credit_note,
    account: f.account,
    payment: f.payment,
    note: f.note,
  });
  const save = () => act(() => api.patch(`/api/accounting/receipts/${id}`, body()));
  const ex = x.extraction ?? {};
  const accountName = accounts.find((a) => a.number === f.account)?.name;
  return (
    <Modal
      wide
      title={x.document?.name ?? tx('Beleg')}
      onClose={onClose}
      footer={
        <>
          {!locked && (
            <button className="btn ghost danger-text" onClick={async () => confirmAsk(tx('Beleg verwerfen? Die Datei bleibt archiviert.')) && (await act(() => api.post(`/api/accounting/receipts/${id}/discard`, {}), tx('Verworfen'))) && onClose()}>
              {tx('Verwerfen')}
            </button>
          )}
          <span style={{ flex: 1 }} />
          {!locked && (
            <>
              <button className="btn secondary" onClick={async () => (await save()) && toast(tx('Gespeichert'))}>
                {tx('Speichern')}
              </button>
              <button
                className="btn"
                data-tour="acc-book"
                onClick={async () => {
                  if (!(await save())) return;
                  if (await act(() => api.post(`/api/accounting/receipts/${id}/book`, { account: f.account, payment: f.payment }), tx('Gebucht'))) onClose();
                }}
              >
                {tx('Buchen')}
              </button>
            </>
          )}
          {locked && <button className="btn secondary" onClick={onClose}>{tx('Schließen')}</button>}
        </>
      }
    >
      <div className="row" style={{ marginBottom: 10, alignItems: 'center' }}>
        <Badge tone={R_STATUS[x.status]?.[1]}>{R_STATUS[x.status] ? tx(R_STATUS[x.status][0]) : x.status}</Badge>
        {ex.method && <Badge tone={ex.method === 'ai' ? 'yellow' : 'green'}>{METHOD[ex.method] ? tx(METHOD[ex.method]) : ex.method}</Badge>}
        {x.document && (
          <a className="btn small secondary" href={dlHref(x.document.url)} target="_blank" rel="noreferrer">
            <Icon name="external" /> {tx('Original ansehen')}
          </a>
        )}
        {x.document?.sha256 && <span className="mono muted" title={tx('SHA-256 der archivierten Datei')}>{tx('SHA-256')} {x.document.sha256.slice(0, 16)}…</span>}
        {!locked && (
          <button className="btn small secondary" onClick={async () => (await act(() => api.post(`/api/accounting/receipts/${id}/extract`, { overwrite: true }))) && (setF(undefined), void r.reload())}>
            <Icon name="ai" /> {tx('Neu auslesen')}
          </button>
        )}
      </div>
      {(ex.warnings ?? []).map((w: string) => (
        <p key={w} className="bo-warn">{w}</p>
      ))}
      {ex.note && <p className="muted small">{ex.note}</p>}
      {x.entry && (
        <p className="bo-ok">
          {tx('Gebucht als')} {x.entry.number} {tx('vom {v0}. Zum Ändern die Buchung unter „Buchungen“ stornieren.', { v0: germanDate(x.entry.date) })}
        </p>
      )}
      <fieldset disabled={locked} style={{ border: 0, padding: 0, margin: 0 }}>
        <div className="grid2">
          <Field label={tx('Lieferant')}>
            <Input value={f.supplier} onChange={set('supplier')} />
          </Field>
          <Field label={tx('Rechnungsnummer')}>
            <Input value={f.invoice_no} onChange={set('invoice_no')} />
          </Field>
          <Field label={tx('Rechnungsdatum')}>
            <Input type="date" value={f.invoice_date} onChange={set('invoice_date')} />
          </Field>
          <Field label={tx('Fällig am')}>
            <Input type="date" value={f.due_date} onChange={set('due_date')} />
          </Field>
        </div>
        <div className="grid3">
          <Field label={tx('Netto (€)')}>
            <EuroInput value={f.net} onChange={set('net')} />
          </Field>
          <Field label={tx('Steuer (€)')}>
            <EuroInput value={f.vat} onChange={set('vat')} />
          </Field>
          <Field label={tx('Brutto (€)')}>
            <EuroInput value={f.gross} onChange={set('gross')} />
          </Field>
        </div>
        <div className="grid3">
          <Field label={tx('Steuersatz')}>
            <Select value={f.vat_rate} onChange={set('vat_rate')} options={[['19', '19 %'], ['7', '7 %'], ['0', tx('0 % / ohne')]]} />
          </Field>
          <Field label={tx('Konto (Aufwand / Anlage)')} hint={accountName}>
            <Input list="acc-accounts" value={f.account} onChange={set('account')} placeholder={tx('z. B. 4980')} />
          </Field>
          <Field label={tx('Bezahlt')}>
            <Select value={f.payment} onChange={set('payment')} options={[['open', tx('Noch offen (Verbindlichkeit)')], ['bank', tx('Per Bank')], ['cash', tx('Bar (Kasse)')], ['private', tx('Privat ausgelegt')]]} />
          </Field>
        </div>
        <div className="row">
          <Check checked={f.reverse_charge} onChange={set('reverse_charge')} label={tx('Reverse Charge (§ 13b UStG) – Betrag ist netto, Steuer schuldet der Empfänger')} />
          <Check checked={f.credit_note} onChange={set('credit_note')} label={tx('Gutschrift des Lieferanten')} />
        </div>
        <Field label={tx('Notiz')}>
          <Textarea value={f.note} onChange={set('note')} rows={2} />
        </Field>
      </fieldset>
    </Modal>
  );
}

// --- journal --------------------------------------------------------------------------------------------------------------

const SOURCES: Record<string, string> = { manual: 'Von Hand', invoice: 'Rechnung', payment: 'Zahlung', receipt: 'Beleg', bank: 'Bank', stripe: 'Stripe', opening: 'Eröffnung', storno: 'Storno' };

function Entries({ accounts, lockedThrough }: { accounts: any[]; lockedThrough: string | null }) {
  const tx = useT('accounting');
  const year = new Date().getFullYear();
  const [q, setQ] = useState('');
  const [from, setFrom] = useState(`${year}-01-01`);
  const [to, setTo] = useState(`${year}-12-31`);
  const [source, setSource] = useState('');
  const [modal, setModal] = useState<{ kind: 'new' } | { kind: 'view' | 'storno'; entry: any }>();
  const qs = new URLSearchParams({ from, to, ...(q ? { q } : {}), ...(source ? { source } : {}), limit: '200' }).toString();
  const list = useLoad(() => api.get(`/api/accounting/entries?${qs}`), [qs]);
  const rows: any[] = list.data?.entries ?? [];
  const acc = (n: string) => accounts.find((a) => a.number === n)?.name ?? '';
  const done = () => (setModal(undefined), void list.reload());
  return (
    <>
      <div className="row" style={{ alignItems: 'flex-end', marginBottom: 8 }}>
        <div style={{ width: 200 }}>
          <Field label={tx('Suche')}>
            <Input value={q} onChange={setQ} placeholder={tx('Text, Beleg, Nummer')} />
          </Field>
        </div>
        <div style={{ width: 150 }}>
          <Field label={tx('Von')}>
            <Input type="date" value={from} onChange={setFrom} />
          </Field>
        </div>
        <div style={{ width: 150 }}>
          <Field label={tx('Bis')}>
            <Input type="date" value={to} onChange={setTo} />
          </Field>
        </div>
        <div style={{ width: 150 }}>
          <Field label={tx('Quelle')}>
            <Select value={source} onChange={setSource} placeholder={tx('Alle')} options={Object.entries(SOURCES).filter(([k]) => k !== 'storno').map(([k, v]) => [k, tx(v)] as [string, string])} />
          </Field>
        </div>
        <div style={{ marginInlineStart: 'auto', marginBottom: 12, display: 'flex', gap: 8 }}>
          <a className="btn secondary" data-tour="acc-journal-csv" href={dlHref('/api/accounting/reports/journal.csv', { from, to })}>
            <Icon name="download" /> {tx('Journal (CSV)')}
          </a>
          <button className="btn" data-tour="acc-new-entry" onClick={() => setModal({ kind: 'new' })}>
            {tx('Neue Buchung')}
          </button>
        </div>
      </div>
      {list.loading && !list.data ? (
        <Spinner />
      ) : rows.length ? (
        <div className="table-wrap" data-tour="acc-entries">
          <table className="t">
            <thead>
              <tr>
                <th>{tx('Nr.')}</th>
                <th>{tx('Datum')}</th>
                <th>{tx('Text')}</th>
                <th>{tx('Beleg')}</th>
                <th>{tx('Soll / Haben')}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.id} className="click" {...pressable(() => setModal({ kind: 'view', entry: e }))}>
                  <td className="mono">{e.number}</td>
                  <td>{germanDate(e.date)}</td>
                  <td>
                    <strong>{e.text}</strong>
                    <div className="muted small">
                      {SOURCES[e.source] ? tx(SOURCES[e.source]) : e.source}
                      {e.party_name ? ` · ${e.party_name}` : ''} {e.reverses_id && <Badge tone="purple">{tx('Storno')}</Badge>} {e.reversed_by && <Badge tone="red">{tx('storniert')}</Badge>}
                    </div>
                  </td>
                  <td>{e.doc_ref || '–'}</td>
                  <td className="small">
                    {e.lines.filter((l: any) => !l.is_tax).map((l: any, i: number) => (
                      <div key={i} className="mono" title={acc(l.account)}>
                        {l.side === 'S' ? 'S' : 'H'} {l.account} {money(l.cents)}
                      </div>
                    ))}
                  </td>
                  <td onClick={(ev) => ev.stopPropagation()}>
                    {!e.reversed_by && !e.reverses_id && (
                      <button className="btn small secondary" onClick={() => setModal({ kind: 'storno', entry: e })}>
                        {tx('Storno')}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty>{tx('Keine Buchungen im Zeitraum.')}</Empty>
      )}
      {list.data && list.data.total > rows.length && <p className="muted small">{tx('{n} von {total}', { n: rows.length, total: list.data.total })} {tx('Buchungen – Zeitraum oder Suche eingrenzen.')}</p>}
      {modal?.kind === 'new' && <NewEntry accounts={accounts} lockedThrough={lockedThrough} onClose={() => setModal(undefined)} onDone={done} />}
      {modal?.kind === 'view' && <EntryView entry={modal.entry} accounts={accounts} onClose={() => setModal(undefined)} />}
      {modal?.kind === 'storno' && <StornoModal entry={modal.entry} onClose={() => setModal(undefined)} onDone={done} />}
    </>
  );
}

function NewEntry({ accounts, lockedThrough, onClose, onDone }: { accounts: any[]; lockedThrough: string | null; onClose: () => void; onDone: () => void }) {
  const tx = useT('accounting');
  const codes = useLoad(() => api.get('/api/accounting/tax-codes'), []);
  const [f, setF] = useState({ date: ymdLocal(), text: '', doc_ref: '' });
  const [rows, setRows] = useState([{ debit: '', credit: '', amount: '', tax_code: 'none', text: '' }]);
  const upd = (i: number, k: string, v: string) => setRows((r) => r.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const name = (n: string) => accounts.find((a) => a.number === n)?.name ?? '';
  return (
    <Modal
      wide
      title={tx('Neue Buchung')}
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>{tx('Abbrechen')}</button>
          <button
            className="btn"
            onClick={async () => {
              const postings = rows.map((r) => ({ debit: r.debit, credit: r.credit, amount_cents: parseEuro(r.amount), tax_code: r.tax_code, text: r.text }));
              if (await act(() => api.post('/api/accounting/entries', { ...f, postings }), tx('Gebucht'))) onDone();
            }}
          >
            {tx('Buchen')}
          </button>
        </>
      }
    >
      <p className="muted small">
        {tx('Eine Buchung ist danach unveränderbar – Fehler korrigierst du mit einer Storno-Buchung.')}{lockedThrough ? (' ' + tx('Bis {v0}/{v1} ist festgeschrieben.', { v0: lockedThrough.slice(5, 7), v1: lockedThrough.slice(0, 4) })) : ''}
      </p>
      <div className="grid3">
        <Field label={tx('Buchungsdatum')}>
          <Input type="date" value={f.date} onChange={(v) => setF({ ...f, date: v })} />
        </Field>
        <Field label={tx('Buchungstext')}>
          <Input value={f.text} onChange={(v) => setF({ ...f, text: v })} placeholder={tx('z. B. Büromaterial')} />
        </Field>
        <Field label={tx('Belegnummer')}>
          <Input value={f.doc_ref} onChange={(v) => setF({ ...f, doc_ref: v })} />
        </Field>
      </div>
      <div className="table-wrap">
        <table className="t">
          <thead>
            <tr>
              <th>{tx('Soll')}</th>
              <th>{tx('Haben')}</th>
              <th>{tx('Betrag (€, brutto)')}</th>
              <th>{tx('Steuer')}</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>
                  <Input list="acc-accounts" value={r.debit} onChange={(v) => upd(i, 'debit', v)} placeholder={tx('Konto')} />
                  <div className="muted small">{name(r.debit)}</div>
                </td>
                <td>
                  <Input list="acc-accounts" value={r.credit} onChange={(v) => upd(i, 'credit', v)} placeholder={tx('Konto')} />
                  <div className="muted small">{name(r.credit)}</div>
                </td>
                <td>
                  <EuroInput value={r.amount} onChange={(v) => upd(i, 'amount', v)} />
                </td>
                <td>
                  <Select value={r.tax_code} onChange={(v) => upd(i, 'tax_code', v)} options={(codes.data ?? [{ code: 'none', label: tx('ohne Steuer') }]).map((c: any) => [c.code, c.label] as [string, string])} />
                </td>
                <td>
                  {rows.length > 1 && (
                    <button className="icon-btn" aria-label={tx('Zeile entfernen')} onClick={() => setRows((x) => x.filter((_, j) => j !== i))}>
                      ✕
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="btn small secondary" style={{ marginTop: 8 }} onClick={() => setRows((r) => [...r, { debit: '', credit: '', amount: '', tax_code: 'none', text: '' }])}>
        {tx('+ Zeile')}
      </button>
      <p className="muted small">
        {tx('Steuerschlüssel: bei Umsatz- und Vorsteuer-Schlüsseln ist der Betrag der Bruttobetrag, die Steuer wird herausgerechnet und auf die Steuerkonten gebucht (Reverse Charge: Betrag netto). Die Buchung muss ausgeglichen sein – das prüft das System.')}
      </p>
    </Modal>
  );
}

function EntryView({ entry, accounts, onClose }: { entry: any; accounts: any[]; onClose: () => void }) {
  const tx = useT('accounting');
  const name = (n: string) => accounts.find((a) => a.number === n)?.name ?? '';
  return (
    <Modal wide title={tx('Buchung {number}', { number: String(entry.number) })} onClose={onClose}>
      <div className="grid2">
        <p>
          <strong>{entry.text}</strong>
          <br />
          <span className="muted">{tx('{v0} · Beleg', { v0: germanDate(entry.date) })} {entry.doc_ref || '–'} · {SOURCES[entry.source] ? tx(SOURCES[entry.source]) : entry.source}</span>
        </p>
        <p className="small muted">
          {entry.reverses_id && <>{tx('Storno zu einer früheren Buchung.')}<br /></>}
          {entry.reversed_by && <>{tx('Diese Buchung wurde storniert.')}<br /></>}
          {tx('Erfasst {v0}', { v0: dt(entry.created_at) })}
        </p>
      </div>
      <table className="t">
        <thead>
          <tr>
            <th>{tx('Konto')}</th>
            <th className="num">{tx('Soll')}</th>
            <th className="num">{tx('Haben')}</th>
            <th>{tx('Steuer')}</th>
          </tr>
        </thead>
        <tbody>
          {entry.lines.map((l: any, i: number) => (
            <tr key={i}>
              <td>
                <span className="mono">{l.account}</span> {name(l.account)} {l.is_tax ? <Badge>{tx('Steuer')}</Badge> : null}
              </td>
              <td className="num">{l.side === 'S' ? money(l.cents) : ''}</td>
              <td className="num">{l.side === 'H' ? money(l.cents) : ''}</td>
              <td className="muted small">{l.tax_code !== 'none' ? l.tax_code : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {entry.document_id && (
        <p>
          <a href={dlHref(`/api/accounting/documents/${entry.document_id}`)} target="_blank" rel="noreferrer">
            <Icon name="external" /> {tx('Archivierter Beleg')}
          </a>
        </p>
      )}
      <p className="mono muted small" title={tx('Jede Buchung trägt den Hash der vorherigen – so fällt jede Änderung auf.')}>
        {tx('Hash')} {entry.hash?.slice(0, 24)}{tx('… · vorher')} {entry.prev_hash ? `${entry.prev_hash.slice(0, 12)}…` : '–'}
      </p>
    </Modal>
  );
}

function StornoModal({ entry, onClose, onDone }: { entry: any; onClose: () => void; onDone: () => void }) {
  const tx = useT('accounting');
  const [reason, setReason] = useState('');
  const [date, setDate] = useState(ymdLocal());
  return (
    <Modal
      title={tx('Buchung {number} stornieren', { number: String(entry.number) })}
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>{tx('Abbrechen')}</button>
          <button className="btn danger" onClick={async () => (await act(() => api.post(`/api/accounting/entries/${entry.id}/storno`, { reason, date }), tx('Storniert'))) && onDone()}>
            {tx('Stornieren')}
          </button>
        </>
      }
    >
      <p>
        <strong>{entry.text}</strong> {tx('wird nicht gelöscht: Es entsteht eine Gegenbuchung (Soll und Haben vertauscht), beide bleiben im Journal sichtbar.')}
      </p>
      <Field label={tx('Datum der Storno-Buchung')} hint={tx('In einem festgeschriebenen Monat ist das nicht möglich – dann bitte im laufenden Monat.')}>
        <Input type="date" value={date} onChange={setDate} />
      </Field>
      <Field label={tx('Grund')}>
        <Input value={reason} onChange={setReason} placeholder={tx('z. B. falsches Konto')} />
      </Field>
    </Modal>
  );
}
