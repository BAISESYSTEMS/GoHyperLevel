import { useState } from 'react';
import { Icon } from '../icons';
import { api, currentLocation, d, money } from '../api';
import { Badge, Check, Field, Input, Link, Modal, Select, Spinner, Textarea, act, confirmAsk, navigate, toast, useLoad } from '../ui';
import { tr, useT } from '../i18n';

/**
 * The invoicing parts of the invoice screen that come with the GoBD rules: the lock banner, finalising, Storno, credit notes,
 * payments, the legal fields (service date, tax treatment, VAT ID, Leitweg-ID, Skonto, partial/final invoice), the downloads
 * (PDF, XRechnung) and the audit trail. German copy; every dialog is a Modal (✕ and Esc close it).
 */

export const toCents = (v: string) => Math.round(parseFloat(String(v).replace(',', '.')) * 100) || 0;
export const fromCents = (c: number) => (c / 100).toFixed(2).replace('.', ',');
const loc = () => encodeURIComponent(currentLocation());
const ymd = (iso?: string | null) => (iso ? String(iso).slice(0, 10) : '');

export const STATE_LABEL: Record<string, [string, 'gray' | 'green' | 'red' | 'blue' | 'yellow' | 'purple']> = {
  draft: ['Entwurf', 'gray'],
  open: ['offen', 'yellow'],
  partially_paid: ['teilweise bezahlt', 'blue'],
  paid: ['bezahlt', 'green'],
  cancelled: ['storniert', 'red'],
  credited: ['gutgeschrieben', 'gray'],
  discarded: ['verworfen', 'gray'],
  accepted: ['angenommen', 'green'],
};

export const TYPE_LABEL: Record<string, string> = { standard: 'Rechnung', partial: 'Abschlagsrechnung', final: 'Schlussrechnung' };

/** Invoice settings and the lists the editor needs (tax modes, units, ranges), loaded once per screen. */
export function useInvoiceSettings() {
  return useLoad(() => api.get<any>('/api/invoice-settings'), []);
}

// --- banner ----------------------------------------------------------------------------------------------------------------------------

export function LockBar({ inv }: { inv: any }) {
  const tx = useT('accounting');
  const verify = async () => {
    const r = await act(() => api.get<any>(`/api/invoices/${inv.id}/verify`));
    if (r) toast(r.ok ? tx('Unverändert ✓ – die Prüfsumme (SHA-256) stimmt') : tx('Achtung: {v0} weicht von der festgeschriebenen Fassung ab', { v0: String(r.checks.filter((c: any) => !c.ok).map((c: any) => c.name).join(', ')) }));
  };
  if (inv.status === 'void' && !inv.locked) return <div className="card notice-card" data-tour="invoice-lock">{tx('Dieser Entwurf wurde verworfen – es wurde nie eine Nummer vergeben.')}</div>;
  if (!inv.locked) return null;
  return (
    <div className="card notice-card lockbar" data-tour="invoice-lock">
      <Icon name="lock" />
      <div>
        <strong>{tx('{doc} {number} festgeschrieben', { doc: inv.doc_title, number: inv.number })}</strong> {tx('am {date}', { date: d(inv.finalised_at) })}
        {inv.doc_hash && <span className="muted mono"> {tx('· SHA-256 {v0}…', { v0: String(inv.doc_hash).slice(0, 12) })}</span>}
        <div className="muted small">
          {tx('Positionen, Beträge und Kundendaten sind gesperrt. Änderbar bleiben Hinweistext, Fälligkeit und Zahlungslink.')}
          {inv.kind === 'invoice' && inv.status !== 'void' ? (' ' + tx('Eine Korrektur geht nur per Stornorechnung oder Gutschrift.')) : ''}
          {inv.status === 'void' && inv.storno_id && (
            <>
              {' '}
              {tx('Storniert durch')} <Link to={`invoices/${inv.storno_id}`}>{tx('Stornorechnung')}</Link>.
            </>
          )}
          {inv.state === 'credited' && (' ' + tx('Vollständig gutgeschrieben – die Rechnung ist geschlossen, die Gutschriften stehen daneben.'))}
          {inv.ref && (
            <>
              {' '}
              {tx('Verweis auf')} <Link to={`invoices/${inv.ref.id}`}>{inv.ref.number}</Link>.
            </>
          )}
        </div>
      </div>
      <button className="btn small secondary" onClick={verify}>
        {tx('Prüfsumme prüfen')}
      </button>
    </div>
  );
}

// --- finalising --------------------------------------------------------------------------------------------------------------------------

export function FinaliseModal({ inv, onClose, onDone, send, email }: { inv: any; onClose: () => void; onDone: (r: any) => void; send?: boolean; email?: string }) {
  const tx = useT('accounting');
  const pre = useLoad(() => api.get<any>(`/api/invoices/${inv.id}/precheck`), [inv.id]);
  const [busy, setBusy] = useState(false);
  const p = pre.data;
  const blocked = !!p && (p.errors.length > 0 || (p.strict && p.warnings.length > 0));
  const go = async () => {
    setBusy(true);
    const r = await act(() => api.post<any>(send ? `/api/invoices/${inv.id}/send` : `/api/invoices/${inv.id}/finalise`, {}), send ? tx('Festgeschrieben und gesendet') : tx('Rechnung festgeschrieben'));
    setBusy(false);
    if (r) {
      if (r.warnings?.length) toast(tx('Hinweis: {v0}', { v0: String(r.warnings[0]) }));
      onDone(r);
    }
  };
  return (
    <Modal
      title={send ? `${inv.kind === 'credit_note' ? tx('Gutschrift') : tx('Rechnung')} ${tx('festschreiben und senden')}` : inv.kind === 'credit_note' ? tx('Gutschrift festschreiben') : tx('Rechnung festschreiben')}
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>
            {tx('Abbrechen')}
          </button>
          <button className="btn" data-tour="invoice-finalise-go" disabled={busy || !p || blocked} onClick={go}>
            <Icon name={send ? 'send' : 'lock'} /> {send ? tx('Festschreiben und senden') : tx('Jetzt festschreiben')}
          </button>
        </>
      }
    >
      {!p ? (
        <Spinner />
      ) : (
        <>
          <p style={{ marginTop: 0 }}>
            {inv.kind === 'credit_note' ? tx('Beim Festschreiben bekommt die Gutschrift ihre endgültige Nummer') : tx('Beim Festschreiben bekommt die Rechnung ihre endgültige Nummer')}
            {p.next_number ? (
              <>
                {' '}
                (<strong>{p.next_number}</strong>)
              </>
            ) : null}{' '}
            {tx('– fortlaufend und ohne Lücken.')} {send && email ? <>{tx('Danach geht sie per E-Mail an')} <strong>{email}</strong>. </>: null}{tx('Danach gilt:')}
          </p>
          <ul className="small" style={{ paddingInlineStart: 18 }}>
            <li>{tx('Positionen, Beträge, Kundendaten und Steuerbehandlung sind gesperrt (nur Hinweistext und Fälligkeit bleiben änderbar).')}</li>
            <li>{tx('Eine Prüfsumme (SHA-256) und eine Momentaufnahme halten den Stand fest.')}</li>
            <li>{tx('Löschen geht nicht mehr – korrigieren kannst du nur mit einer Stornorechnung oder Gutschrift.')}</li>
          </ul>
          {p.errors.length > 0 && (
            <div className="notice-warn">
              <strong>{tx('Das fehlt noch:')}</strong>
              <ul style={{ margin: '6px 0 0', paddingInlineStart: 18 }}>
                {p.errors.map((e: string) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}
          {p.warnings.length > 0 && (
            <div className="notice-warn">
              <strong>{p.strict ? tx('Pflichtangaben fehlen (strenge Prüfung ist an):') : tx('Bitte prüfen:')}</strong>
              <ul style={{ margin: '6px 0 0', paddingInlineStart: 18 }}>
                {p.warnings.map((e: string) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
              <div className="small">{tx('Anschrift und Steuernummer des Absenders ergänzt du unter Einstellungen → Rechnungen.')}</div>
            </div>
          )}
        </>
      )}
    </Modal>
  );
}

// --- Storno ------------------------------------------------------------------------------------------------------------------------------

export function StornoModal({ inv, onClose, onDone }: { inv: any; onClose: () => void; onDone: (r: any) => void }) {
  const tx = useT('accounting');
  const [reason, setReason] = useState('');
  const [send, setSend] = useState(false);
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true);
    const r = await act(() => api.post<any>(`/api/invoices/${inv.id}/storno`, { reason, send }), tx('Stornorechnung erstellt'));
    setBusy(false);
    if (r) {
      if (r.send_error) toast(tx('Stornorechnung erstellt, Versand fehlgeschlagen: {send_error}', { send_error: String(r.send_error) }));
      onDone(r);
    }
  };
  return (
    <Modal
      title={tx('Rechnung {number} stornieren', { number: String(inv.number) })}
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>
            {tx('Abbrechen')}
          </button>
          <button className="btn danger" disabled={busy} onClick={go}>
            {tx('Stornorechnung erstellen')}
          </button>
        </>
      }
    >
      <p style={{ marginTop: 0 }}>
        {tx('Es entsteht eine Stornorechnung mit eigener Nummer, Verweis auf {number} und den Beträgen mit umgekehrtem Vorzeichen ({v0}). Die Rechnung gilt danach als storniert, die Buchhaltung wird gegengebucht. Das lässt sich nicht rückgängig machen.', { number: inv.number, v0: money(-inv.total_cents, inv.currency) })}
      </p>
      <Field label={tx('Grund (steht auf dem Beleg)')}>
        <Textarea value={reason} onChange={setReason} placeholder={tx('z. B. Falscher Empfänger, Leistung nicht erbracht')} />
      </Field>
      <Check checked={send} onChange={setSend} label={tx('Stornorechnung gleich per E-Mail an den Kunden senden')} />
      {inv.paid_cents > 0 && <p className="notice-warn">{tx('Auf diese Rechnung sind {v0} gezahlt – die Erstattung veranlasst du separat.', { v0: money(inv.paid_cents, inv.currency) })}</p>}
    </Modal>
  );
}

// --- credit note --------------------------------------------------------------------------------------------------------------------------

export function CreditNoteModal({ inv, onClose }: { inv: any; onClose: () => void }) {
  const tx = useT('accounting');
  const left = inv.total_cents - (inv.credited_cents ?? 0);
  const [rows, setRows] = useState<any[]>(() => inv.items.map((x: any) => ({ ...x, price: fromCents(x.price_cents), take: false })));
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const picked = rows.filter((r) => r.take);
  const net = picked.reduce((a, r) => a + Math.round(Number(r.qty) * toCents(r.price)), 0);
  const gross = picked.reduce((a, r) => a + Math.round(Number(r.qty) * toCents(r.price)) + Math.round((Math.round(Number(r.qty) * toCents(r.price)) * (inv.tax_mode === 'standard' ? Number(r.tax_rate) : 0)) / 100), 0);
  const set = (i: number, patch: any) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const go = async () => {
    setBusy(true);
    const items = picked.map((r) => ({ name: r.name, description: r.description, qty: Number(r.qty), unit: r.unit, price_cents: toCents(r.price), tax_rate: r.tax_rate }));
    const r = await act(() => api.post<any>(`/api/invoices/${inv.id}/credit-note`, { items, reason }), tx('Gutschrift als Entwurf angelegt'));
    setBusy(false);
    if (r) navigate(`invoices/${r.id}`);
  };
  // with credit notes there is no Storno any more: the rest is credited as one more credit note (the server makes its lines)
  const rest = async () => {
    setBusy(true);
    const r = await act(() => api.post<any>(`/api/invoices/${inv.id}/credit-note`, { remainder: true, reason }), tx('Gutschrift als Entwurf angelegt'));
    setBusy(false);
    if (r) {
      if (r.warnings?.length) toast(r.warnings[0]);
      navigate(`invoices/${r.id}`);
    }
  };
  return (
    <Modal
      wide
      title={tx('Gutschrift zu {number}', { number: String(inv.number) })}
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>
            {tx('Abbrechen')}
          </button>
          {(inv.credited_cents ?? 0) > 0 && left > 0 && (
            <button className="btn secondary" disabled={busy} onClick={rest}>
              {tx('Restbetrag gutschreiben')}
            </button>
          )}
          <button className="btn" disabled={busy || !picked.length || gross <= 0 || gross > left} onClick={go}>
            {tx('Gutschrift als Entwurf anlegen')}
          </button>
        </>
      }
    >
      <p className="muted small" style={{ marginTop: 0 }}>
        {tx('Wähle die Positionen, die du gutschreiben willst, und passe Menge und Preis an (positiv eintragen – die Gutschrift macht daraus den Abzug). Du kannst die Gutschrift noch bearbeiten und schreibst sie dann fest. Noch gutschreibbar: {v0}.', { v0: money(left, inv.currency) })}
      </p>
      <table className="t">
        <thead>
          <tr>
            <th style={{ width: 36 }}></th>
            <th>{tx('Position')}</th>
            <th style={{ width: 90 }}>{tx('Menge')}</th>
            <th style={{ width: 120 }}>{tx('Preis netto (€)')}</th>
            <th style={{ width: 100, textAlign: 'end' }}>{tx('Netto')}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>
                <input type="checkbox" checked={r.take} onChange={(e) => set(i, { take: e.target.checked })} aria-label={tx('gutschreiben')} />
              </td>
              <td>{r.name}</td>
              <td>
                <Input type="number" value={r.qty} onChange={(v) => set(i, { qty: v, take: true })} />
              </td>
              <td>
                <Input value={r.price} onChange={(v) => set(i, { price: v, take: true })} inputMode="decimal" />
              </td>
              <td style={{ textAlign: 'end' }}>{money(Math.round(Number(r.qty) * toCents(r.price)), inv.currency)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ textAlign: 'end' }}>
        {tx('Gutschrift netto {v0} · brutto', { v0: money(net, inv.currency) })} <strong>{money(gross, inv.currency)}</strong>
        {gross > left && <span className="error"> {tx('– mehr als noch gutschreibbar')}</span>}
      </p>
      <Field label={tx('Grund (steht auf dem Beleg)')}>
        <Input value={reason} onChange={setReason} placeholder={tx('z. B. Kulanz, Mengenabweichung')} />
      </Field>
    </Modal>
  );
}

// --- payments --------------------------------------------------------------------------------------------------------------------------------

const PAY_METHODS = ['Überweisung', 'Lastschrift', 'Bar', 'PayPal', 'Karte', 'Verrechnung']; // stored as given; translated where shown

export function PaymentModal({ inv, onClose, onDone }: { inv: any; onClose: () => void; onDone: (r: any) => void }) {
  const tx = useT('accounting');
  const [amount, setAmount] = useState(fromCents(inv.open_cents));
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [method, setMethod] = useState('Überweisung'); // i18n-ignore (stored payment method value)
  const [note, setNote] = useState('');
  const [skonto, setSkonto] = useState(false);
  const [busy, setBusy] = useState(false);
  const hasSkonto = !!inv.skonto_percent && !!inv.skonto_days;
  const go = async () => {
    setBusy(true);
    const r = await act(() => api.post<any>(`/api/invoices/${inv.id}/payments`, { amount_cents: toCents(amount), paid_at: date ? `${date}T12:00:00.000Z` : undefined, method, note, skonto }), tx('Zahlung erfasst'));
    setBusy(false);
    if (r) onDone(r);
  };
  return (
    <Modal
      title={tx('Zahlung erfassen')}
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>
            {tx('Abbrechen')}
          </button>
          <button className="btn" disabled={busy || toCents(amount) <= 0} onClick={go}>
            {tx('✓ Zahlung speichern')}
          </button>
        </>
      }
    >
      <p className="muted small" style={{ marginTop: 0 }}>
        {tx('Offen:')} <strong>{money(inv.open_cents, inv.currency)}</strong>{tx('. Ein kleinerer Betrag ist eine Teilzahlung – die Rechnung bleibt dann „teilweise bezahlt“.')}
      </p>
      <div className="grid2">
        <Field label={tx('Betrag (€)')}>
          <Input value={amount} onChange={setAmount} inputMode="decimal" />
        </Field>
        <Field label={tx('Zahlungsdatum')}>
          <Input type="date" value={date} onChange={setDate} />
        </Field>
        <Field label={tx('Art')}>
          <Select value={method} onChange={setMethod} options={PAY_METHODS.map((m) => [m, tx(m)] as [string, string])} />
        </Field>
        <Field label={tx('Notiz')}>
          <Input value={note} onChange={setNote} />
        </Field>
      </div>
      {hasSkonto && <Check checked={skonto} onChange={setSkonto} label={tx('Kunde hat Skonto abgezogen ({v0} % bei Zahlung in {skonto_days} Tagen) – der Rest gilt als Skonto', { v0: String(inv.skonto_percent).replace('.', ','), skonto_days: String(inv.skonto_days) })} />}
    </Modal>
  );
}

export function PaymentsBox({ inv, onChanged }: { inv: any; onChanged: (r: any) => void }) {
  const tx = useT('accounting');
  const rows: any[] = inv.payments ?? [];
  if (inv.kind !== 'invoice' || (!rows.length && !inv.paid_cents)) return null;
  const reverted = new Set(rows.filter((r) => r.kind === 'reversal').map((r) => r.reverses_id));
  return (
    <div className="stripe-box" data-tour="invoice-payments">
      <strong>
        <Icon name="card" /> {tx('Zahlungen')}
      </strong>
      {rows.length === 0 && <p>{tx('Bezahlt am {v0}.', { v0: d(inv.paid_at) })}</p>}
      <table className="t" style={{ marginTop: 6 }}>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} style={reverted.has(r.id) ? { opacity: 0.55 } : undefined}>
              <td>{d(r.paid_at)}</td>
              <td>
                {r.kind === 'skonto' ? tx('Skonto') : r.kind === 'reversal' ? tx('zurückgenommen') : r.method || tx('Zahlung')}
                {r.note && r.kind !== 'reversal' ? <span className="muted"> · {r.note}</span> : null}
              </td>
              <td style={{ textAlign: 'end' }}>{money(r.amount_cents, inv.currency)}</td>
              <td style={{ width: 30 }}>
                {r.kind === 'payment' && !reverted.has(r.id) && inv.status !== 'void' && (
                  <button
                    className="icon-btn"
                    title={tx('Zahlung zurücknehmen')}
                    aria-label={tx('Zahlung zurücknehmen')}
                    onClick={async () => confirmAsk(tx('Zahlung zurücknehmen? Die Rechnung ist danach wieder offen (die Zahlung bleibt als Zeile im Protokoll).')) && onChanged(await act(() => api.post<any>(`/api/invoices/${inv.id}/payments/${r.id}/revert`, {}), tx('Zahlung zurückgenommen')))}
                  >
                    ↺
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {inv.status === 'sent' && inv.open_cents > 0 && <p className="small">{tx('Noch offen: {v0}', { v0: money(inv.open_cents, inv.currency) })}</p>}
    </div>
  );
}

// --- legal fields ---------------------------------------------------------------------------------------------------------------------------------

export function LegalFields({ inv, set, frozen, settings }: { inv: any; set: (patch: any) => void; frozen: boolean; settings: any }) {
  const tx = useT('accounting');
  const modes: any[] = settings?.tax_modes ?? [];
  const mode = modes.find((m) => m.key === inv.tax_mode);
  const [vat, setVat] = useState<any>(null);
  const isInvoice = inv.kind === 'invoice';
  const candidates: any[] = inv.deduction_candidates ?? [];
  const checkVat = async () => {
    const r = await act(() => api.post<any>('/api/invoices/vat-check', { vat_id: inv.buyer_vat_id }));
    if (r) setVat(r);
  };
  return (
    <div className="card" style={{ marginTop: 12 }} data-tour="invoice-legal">
      <h3 style={{ marginBottom: 8 }}>{tx('Rechnungsangaben')}</h3>
      <fieldset disabled={frozen} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
      {isInvoice && (
        <Field label={tx('Art')}>
          <Select value={inv.inv_type ?? 'standard'} onChange={(v) => set({ inv_type: v, ...(v !== 'final' ? { deduct_ids: [] } : {}) })} options={[['standard', tx('Rechnung')], ['partial', tx('Abschlagsrechnung')], ['final', tx('Schlussrechnung (zieht Abschläge ab)')]]} />
        </Field>
      )}
      {inv.inv_type === 'final' && !frozen && (
        <Field label={tx('Abschlagsrechnungen abziehen')} hint={tx('Nur festgeschriebene Abschlagsrechnungen dieses Kunden, die noch in keiner Schlussrechnung abgezogen wurden.')}>
          {candidates.length ? (
            candidates.map((c) => (
              <Check
                key={c.id}
                checked={(inv.deduct_ids ?? []).includes(c.id)}
                onChange={(on) => set({ deduct_ids: on ? [...(inv.deduct_ids ?? []), c.id] : (inv.deduct_ids ?? []).filter((x: string) => x !== c.id) })}
                label={tx('{number} vom {v0} · {v1}', { number: String(c.number), v0: d(c.issued_at), v1: money(c.total_cents, c.currency) })}
              />
            ))
          ) : (
            <span className="muted">{tx('Keine abziehbaren Abschlagsrechnungen gefunden.')}</span>
          )}
        </Field>
      )}
      {inv.inv_type === 'final' && frozen && (inv.deductions ?? []).length > 0 && (
        <p className="small">
          {tx('Abgezogen:')} {(inv.deductions as any[]).map((x) => `${x.number} (${money(x.total_cents, inv.currency)})`).join(', ')} {tx('· noch zu zahlen {v0}', { v0: money(inv.total_cents - inv.deducted_cents, inv.currency) })}
        </p>
      )}
      <div className="grid2">
        <Field label={tx('Leistungsdatum')}>
          <Input type="date" value={ymd(inv.supply_from)} onChange={(v) => set({ supply_from: v })} disabled={frozen} />
        </Field>
        <Field label={tx('… bis (Leistungszeitraum, optional)')}>
          <Input type="date" value={ymd(inv.supply_to)} onChange={(v) => set({ supply_to: v })} disabled={frozen} />
        </Field>
      </div>
      {!frozen && !inv.supply_from && <p className="muted small">{tx('Ohne Angabe gilt das Rechnungsdatum als Leistungsdatum (steht so auf der Rechnung).')}</p>}
      {inv.kind === 'credit_note' ? (
        <p className="small" data-tour="invoice-taxmode">
          {tx('Steuerbehandlung:')} <strong>{mode?.label ?? tx('Regelbesteuerung')}</strong> {tx('– von der Rechnung übernommen, eine Gutschrift ändert sie nicht.')}
          {inv.tax_note ? <span className="muted"> {inv.tax_note}</span> : null}
        </p>
      ) : (
        <>
          <Field label={tx('Steuerbehandlung')} tour="invoice-taxmode">
            <Select
              value={inv.tax_mode ?? 'standard'}
              onChange={(v) => {
                const m = modes.find((x) => x.key === v);
                set({ tax_mode: v, tax_note: m?.note ?? '', ...(v !== 'standard' ? { items: inv.items.map((x: any) => ({ ...x, tax_rate: 0 })) } : {}) });
              }}
              options={modes.map((m) => [m.key, m.label] as [string, string])}
            />
          </Field>
          {(inv.tax_mode ?? 'standard') !== 'standard' && (
            <Field label={tx('Pflichttext auf der Rechnung')} hint={mode?.needs_buyer_vat ? tx('Pflicht – dazu die USt-IdNr. von dir und vom Kunden.') : tx('Pflicht – ohne diesen Hinweis ist die Rechnung nicht zulässig.')}>
              <Textarea value={inv.tax_note} onChange={(v) => set({ tax_note: v })} disabled={frozen} />
            </Field>
          )}
        </>
      )}
      <div className="grid2">
        <Field label={tx('USt-IdNr. des Kunden')} hint={mode?.needs_buyer_vat ? tx('Pflicht bei dieser Steuerbehandlung') : undefined}>
          <div style={{ display: 'flex', gap: 6 }}>
            <Input value={inv.buyer_vat_id} onChange={(v) => set({ buyer_vat_id: v })} disabled={frozen} placeholder={tx('DE123456789')} />
            {!frozen && inv.buyer_vat_id && (
              <button className="btn small secondary" type="button" onClick={checkVat}>
                {tx('Prüfen')}
              </button>
            )}
          </div>
        </Field>
        <Field label={tx('Leitweg-ID (Behörden, B2G)')} hint={tx('Für XRechnung an öffentliche Auftraggeber')}>
          <Input value={inv.leitweg_id} onChange={(v) => set({ leitweg_id: v })} disabled={frozen} placeholder="04011000-1234512345-35" />
        </Field>
        <Field label={tx('Kundenreferenz / Bestellnummer')}>
          <Input value={inv.buyer_ref} onChange={(v) => set({ buyer_ref: v })} disabled={frozen} />
        </Field>
        {isInvoice && (
          <Field label={tx('Skonto (Prozent / Tage)')}>
            <div style={{ display: 'flex', gap: 6 }}>
              <Input value={inv.skonto_percent ?? ''} onChange={(v) => set({ skonto_percent: v === '' ? null : Number(v.replace(',', '.')), skonto_days: v === '' ? null : inv.skonto_days ?? 10 })} disabled={frozen} placeholder="2" />
              <Input value={inv.skonto_days ?? ''} onChange={(v) => set({ skonto_days: v === '' ? null : Number(v) })} disabled={frozen} placeholder={tx('10 Tage')} />
            </div>
          </Field>
        )}
      </div>
      {vat && (
        <p className="small" style={{ margin: '0 0 8px' }}>
          {vat.format_ok ? (
            <>
              <Badge tone="green">{tx('Format ok')}</Badge> {vat.vat_id}
              {vat.vies?.checked ? (
                <>
                  {' '}
                  {tx('· VIES:')} {vat.vies.valid ? <Badge tone="green">{tx('gültig')}{vat.vies.name ? ` – ${vat.vies.name}` : ''}</Badge> : <Badge tone="red">{tx('unbekannt')}</Badge>}
                </>
              ) : vat.vies_enabled ? (
                <span className="muted"> {tx('· VIES nicht erreichbar')}</span>
              ) : (
                <span className="muted"> {tx('· VIES-Abfrage unter Einstellungen → Rechnungen einschaltbar')}</span>
              )}
            </>
          ) : (
            <>
              <Badge tone="red">{tx('ungültig')}</Badge> {vat.reason}
            </>
          )}
        </p>
      )}
      </fieldset>
    </div>
  );
}

// --- downloads and the e-invoice ----------------------------------------------------------------------------------------------------------------------

export function DocsBox({ inv }: { inv: any }) {
  const tx = useT('accounting');
  const [check, setCheck] = useState<any>(null);
  const isQuote = inv.kind === 'estimate';
  const base = `/api/invoices/${inv.id}`;
  const open = async (syntax: 'cii' | 'ubl') => {
    const r = await act(() => api.get<any>(`${base}/einvoice/check?syntax=${syntax}`));
    if (r) setCheck(r);
  };
  return (
    <div className="stripe-box" data-tour="invoice-docs">
      <strong>
        <Icon name="download" /> {tx('Dokumente')}
      </strong>
      <div className="actions" style={{ marginTop: 8 }}>
        <a className="btn small secondary" href={`${base}/pdf?download=1&locationId=${loc()}`} target="_blank" rel="noreferrer">
          PDF
        </a>
        {!isQuote && inv.locked && (
          <>
            <a className="btn small secondary" href={`${base}/xrechnung?download=1&syntax=cii&locationId=${loc()}`} title={tx('UN/CEFACT CII – das Format von ZUGFeRD und Factur-X')}>
              {tx('XRechnung (CII)')}
            </a>
            <a className="btn small secondary" href={`${base}/xrechnung?download=1&syntax=ubl&locationId=${loc()}`} title={tx('UBL 2.1')}>
              {tx('XRechnung (UBL)')}
            </a>
            <a className="btn small secondary" href={`${base}/zugferd?download=1&locationId=${loc()}`} title={tx('ZUGFeRD 2.3 / Factur-X: das PDF mit eingebetteter E-Rechnung (EN 16931)')}>
              {tx('ZUGFeRD-PDF')}
            </a>
          </>
        )}
        {!isQuote && (
          <button className="btn small ghost" onClick={() => open('cii')}>
            {tx('E-Rechnung prüfen')}
          </button>
        )}
      </div>
      {!isQuote && !inv.locked && <p className="muted small">{tx('XRechnung und ZUGFeRD gibt es ab dem Festschreiben.')}</p>}
      {(inv.archive ?? []).length > 0 && (
        <p className="small muted" style={{ marginBottom: 0 }}>
          {tx('Archiviert (unveränderlich, Aufbewahrung bis {v0}):', { v0: d(inv.archive[0].retention_until) })}
          {(inv.archive as any[]).map((a) => (
            <a key={a.id} href={`${base}/documents/${a.id}/download?locationId=${loc()}`} title={tx('SHA-256 {sha256}', { sha256: String(a.sha256) })} style={{ marginInlineEnd: 8 }}>
              {a.kind === 'pdf' ? 'PDF' : a.kind === 'zugferd' ? 'ZUGFeRD' : a.kind === 'xrechnung-ubl' ? tx('UBL') : tx('CII')} {d(a.created_at)}
            </a>
          ))}
        </p>
      )}
      {check && (
        <Modal title={tx('E-Rechnung prüfen')} onClose={() => setCheck(null)}>
          {check.ready ? (
            <p>
              <Badge tone="green">{tx('bereit')}</Badge> {tx('Alle Pflichtangaben sind da, die Regeln der EN 16931 / XRechnung 3.0 (eigene Prüfung) sind erfüllt.')}
            </p>
          ) : (
            <p>
              <Badge tone="yellow">{tx('noch nicht bereit')}</Badge> {check.final ? '' : tx('Der Entwurf wird zuerst festgeschrieben – diese Vorschau zeigt, was dann fehlen würde.')}
            </p>
          )}
          {check.problems.length > 0 && (
            <>
              <strong>{tx('Es fehlt:')}</strong>
              <ul>
                {check.problems.map((p: string) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </>
          )}
          {check.errors.length > 0 && (
            <>
              <strong>{tx('Regelverstöße:')}</strong>
              <ul>
                {check.errors.map((e: any) => (
                  <li key={e.rule + e.message}>
                    <code>{e.rule}</code> {e.message}
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="muted small">{tx('Die Prüfung deckt die wichtigsten Regeln ab (Pflichtfelder, Summen, Steueraufschlüsselung, Codes) – sie ersetzt nicht den offiziellen KoSIT-Validator vor dem ersten produktiven Versand.')}</p>
        </Modal>
      )}
    </div>
  );
}

export function AuditBox({ inv }: { inv: any }) {
  const tx = useT('accounting');
  const [open, setOpen] = useState(false);
  const log = useLoad(() => (open ? api.get<any[]>(`/api/invoices/${inv.id}/audit`) : Promise.resolve([] as any[])), [inv.id, open, inv.updated_at, inv.status]);
  return (
    <div className="stripe-box">
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setOpen(!open);
        }}
      >
        <strong>{open ? '▾' : '▸'} {tx('Protokoll')}</strong>
      </a>
      {open && (
        <table className="t" style={{ marginTop: 6 }}>
          <tbody>
            {(log.data ?? []).map((a: any) => (
              <tr key={a.id}>
                <td className="muted small" style={{ whiteSpace: 'nowrap' }}>
                  {d(a.at)}
                </td>
                <td>
                  <span className="small">{ACTIONS[a.action] ? tx(ACTIONS[a.action]) : a.action}</span>
                  {a.detail && <div className="muted small">{a.detail}</div>}
                </td>
                <td className="muted small">{a.actor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const ACTIONS: Record<string, string> = {
  'invoice.created': 'angelegt',
  'invoice.created_from_quote': 'aus Angebot erstellt',
  'invoice.finalised': 'festgeschrieben',
  'invoice.adopted': 'festgeschrieben (nachträglich übernommen)',
  'invoice.migrated': 'beim Update festgeschrieben',
  'invoice.sent': 'versendet',
  'invoice.send_failed': 'Versand fehlgeschlagen',
  'invoice.amended': 'geändert',
  'invoice.cancelled': 'storniert',
  'credit_note.created': 'Gutschrift angelegt',
  'payment.recorded': 'Teilzahlung',
  'payment.completed': 'bezahlt',
  'payment.reverted': 'Zahlung zurückgenommen',
  'payment.mismatch': 'Zahlung weicht ab',
  'einvoice.generated': 'XRechnung erzeugt und archiviert',
  'einvoice.attach_skipped': 'XRechnung nicht angehängt',
  'draft.deleted': 'Entwurf gelöscht',
  'draft.discarded': 'Entwurf verworfen',
  'quote.converted': 'in Rechnung umgewandelt',
  'quote.accepted': 'angenommen',
  'quote.discarded': 'verworfen',
};

// --- list helpers ------------------------------------------------------------------------------------------------------------------------------------------

export const numberLabel = (i: any) => (i.number ? i.number : tr('invoices')('Entwurf'));

export function StateBadge({ i }: { i: any }) {
  // Shown in the invoice list and editor: translated with them (invoices catalog; STATE_LABEL's texts are its message ids).
  const t = useT('invoices');
  // a credit note is not "open" – it is final (its effect is the counter-booking)
  const [text, tone] = i.kind === 'credit_note' && i.state === 'open' ? (['festgeschrieben', 'blue'] as const) : (STATE_LABEL[i.state] ?? [i.state, 'gray']);
  return <Badge tone={tone}>{t(text)}</Badge>;
}
