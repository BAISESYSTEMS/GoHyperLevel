import { useState } from 'react';
import { api, dt } from '../api';
import { Check, Field, Input, Modal, Spinner, act, confirmAsk, useLoad } from '../ui';
import { useT } from '../i18n';

/**
 * LeadOcean (docs/integrations.md#leadocean): the card with the API key under Agentur → Integrationen → Einrichtung, and the button
 * "Daten anreichern" on contacts and companies, which fills in empty fields and lists what it added.
 */

export function LeadOceanAgencySetup() {
  const tx = useT('objects');
  const s = useLoad(() => api.get<any>('/api/agency/leadocean'), []);
  const [key, setKey] = useState('');
  const [busy, setBusy] = useState(false);
  if (!s.data) return <Spinner />;
  const v = s.data;
  const run = async (fn: () => Promise<unknown>, ok: string) => {
    setBusy(true);
    const r = await act(fn, ok);
    setBusy(false);
    return r;
  };
  return (
    <div className="card" style={{ flex: '1 1 420px' }} data-tour="leadocean-agency">
      <h2>{tx('LeadOcean (Daten anreichern)')}</h2>
      <p className="muted small">
        {tx('Ergänzt leere Felder an Kontakten und Firmen per Knopfdruck. Name, E-Mail-Adresse, Firma, Domain, Ort oder LinkedIn-Profil des Eintrags gehen dafür an LeadOcean. Jeder gelieferte Eintrag zählt im LeadOcean-Konto als ein Datensatz, und jeder Nutzer mit Zugriff auf Kontakte kann sie auslösen.')}
      </p>
      <Field label={tx('LeadOcean-API-Schlüssel')} hint={tx('Wird verschlüsselt gespeichert und nie wieder angezeigt.')}>
        <Input type="password" value={key} onChange={setKey} autoComplete="new-password" placeholder={v.configured ? `•••••••• ${v.hint}` : ''} />
      </Field>
      <div className="row" style={{ gap: 6, marginTop: 8 }}>
        <button
          className="btn"
          disabled={busy || !key.trim()}
          onClick={async () => {
            if (!(await run(() => api.put('/api/agency/leadocean', { api_key: key.trim() }), tx('Schlüssel geprüft und gespeichert')))) return;
            setKey('');
            void s.reload();
          }}
        >
          {tx('Schlüssel speichern')}
        </button>
        {v.configured && (
          <button className="btn secondary" disabled={busy} onClick={() => run(() => api.post('/api/agency/leadocean/test', {}), tx('LeadOcean nimmt den Schlüssel an'))}>
            {tx('Schlüssel testen (kostenlos)')}
          </button>
        )}
        {v.configured && (
          <button className="btn ghost" disabled={busy} onClick={async () => confirmAsk(tx('LeadOcean-Schlüssel entfernen?')) && (await run(() => api.del('/api/agency/leadocean'), tx('Schlüssel entfernt'))) && s.reload()}>
            {tx('Schlüssel entfernen')}
          </button>
        )}
      </div>
      {v.configured && v.updated_at && <p className="muted small">{tx('Hinterlegt am {date}', { date: dt(v.updated_at) })}</p>}
    </div>
  );
}

const LABELS: Record<string, string> = {
  first_name: 'Vorname',
  last_name: 'Nachname',
  email: 'E-Mail',
  phone: 'Telefon',
  company: 'Firma',
  website: 'Webseite',
  address: 'Adresse',
  postal_code: 'PLZ',
  city: 'Ort',
  country: 'Land',
  domain: 'Domain',
  industry: 'Branche',
  size: 'Größe',
  description: 'Beschreibung',
  job: 'Position im Unternehmen',
  linkedin: 'LinkedIn-Profil',
};

const NOTES: Record<string, string> = {
  phone_not_found: 'LeadOcean hat keine Telefonnummer zu dieser Person.',
  phone_check: 'LeadOcean prüft keine Werbesperrlisten. Bitte vor einem Werbeanruf selbst prüfen, ob die Nummer angerufen werden darf.',
  email_not_found: 'LeadOcean hat keine Firmen-E-Mail zu dieser Person.',
  email_in_use: 'Die gefundene E-Mail gehört schon zu einem anderen Kontakt und wurde nicht eingetragen.',
  other_company: 'LeadOcean führt die Person bei einer anderen Firma. Firma, Webseite und Position wurden deshalb nicht übernommen.',
  name_only: 'Die Firma wurde nur über den Namen gefunden. Bitte kurz prüfen, ob es die richtige ist.',
  domain_in_use: 'Die gefundene Domain gehört schon zu einer anderen Firma und wurde nicht eingetragen.',
  other_address: 'Ort und Land wurden nicht übernommen, weil sie nicht sicher zur vorhandenen Adresse gehören.',
};

export function EnrichButton({ kind, id, onDone }: { kind: 'contact' | 'company'; id: string; onDone: () => unknown }) {
  const tx = useT('objects');
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="btn secondary" data-tour={`${kind}-enrich`} onClick={() => setOpen(true)}>
        {tx('Daten anreichern')}
      </button>
      {open && <EnrichDialog kind={kind} id={id} onDone={onDone} onClose={() => setOpen(false)} />}
    </>
  );
}

function EnrichDialog({ kind, id, onDone, onClose }: { kind: 'contact' | 'company'; id: string; onDone: () => unknown; onClose: () => void }) {
  const tx = useT('objects');
  const status = useLoad(() => api.get<any>('/api/leadocean/status'), []);
  const [phone, setPhone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [r, setR] = useState<any>(null);
  const start = async () => {
    setBusy(true);
    setError('');
    try {
      const out = await api.post<any>(`/api/${kind === 'contact' ? 'contacts' : 'companies'}/${id}/enrich`, kind === 'contact' ? { phone } : {});
      setR(out);
      void onDone();
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
  };
  const list = (rows: any[]) => (
    <ul style={{ margin: '4px 0 12px', paddingInlineStart: 18 }}>
      {rows.map((x) => (
        <li key={x.key} style={{ overflowWrap: 'anywhere' }}>
          <strong>{x.label ?? tx(LABELS[x.key] ?? x.key)}:</strong> {x.value}
        </li>
      ))}
    </ul>
  );
  const ready = status.data?.configured;
  return (
    <Modal
      title={tx('Daten anreichern')}
      onClose={onClose}
      footer={
        <>
          <button className={r ? 'btn' : 'btn secondary'} onClick={onClose}>
            {tx('Schließen')}
          </button>
          {!r && (
            <button className="btn" disabled={busy || !ready} onClick={start} data-tour="enrich-start">
              {busy ? tx('Suche läuft…') : tx('Jetzt suchen')}
            </button>
          )}
        </>
      }
    >
      {!status.data && <Spinner />}
      {status.data && !ready && <p>{tx('LeadOcean ist noch nicht verbunden. Ein Agentur-Admin hinterlegt den API-Schlüssel unter Agentur → Integrationen → Einrichtung.')}</p>}
      {ready && !r && (
        <>
          <p>{tx('Sucht diesen Eintrag bei LeadOcean und füllt nur leere Felder. Vorhandene Angaben bleiben, wie sie sind.')}</p>
          <p className="muted small">{tx('Zählt in der Regel als 1 bis 6 Datensätze. Wird nichts gefunden, kostet es nichts.')}</p>
          {kind === 'contact' && <Check checked={phone} onChange={setPhone} label={tx('Auch die Telefonnummer eintragen (ohne Aufpreis)')} />}
        </>
      )}
      {error && (
        <p role="alert" style={{ color: 'var(--danger, #c0392b)' }}>
          {error}
        </p>
      )}
      {r && (
        <div role="status">
          {r.filled.length ? <p>{tx('Ergänzt:')}</p> : <p>{tx('Keine leeren Felder ergänzt.')}</p>}
          {list(r.filled)}
          {r.found.length > 0 && (
            <>
              <p>{tx('Gefunden, aber ohne passendes Feld:')}</p>
              {list(r.found)}
            </>
          )}
          {r.notes.map((n: string) => (
            <p key={n} className="small">
              {tx(NOTES[n] ?? n)}
            </p>
          ))}
          {r.warning && (
            <p role="alert" className="small">
              {tx('Danach brach die Abfrage ab:')} {r.warning}
            </p>
          )}
          <p className="muted small">{tx('Verbrauchte Datensätze: {n}', { n: r.credits })}</p>
        </div>
      )}
    </Modal>
  );
}
