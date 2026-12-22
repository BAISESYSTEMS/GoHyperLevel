import { useEffect, useState } from 'react';
import { api, d, name } from '../api';
import { Slot } from '../slots';
import { act, Badge, CodeBox, confirmAsk, Empty, Field, Input, Link, Modal, navigate, PageHead, pressable, Select, Spinner, Tabs, Textarea, toast, useLoad } from '../ui';
import { useT } from '../i18n';

const STATUS: Record<string, [string, any]> = {
  draft: ['Entwurf', 'gray'],
  sent: ['gesendet', 'yellow'],
  viewed: ['geöffnet', 'blue'],
  signed: ['unterschrieben', 'green'],
  declined: ['abgelehnt', 'red'],
  void: ['storniert', 'red'],
};

// i18n-ignore (starter contract: stored content, German by design)
const STARTER = `# Dienstleistungsvertrag

zwischen **{{location.name}}** (Auftragnehmer) und **{{contact.full_name}}**{{contact.company| }} (Auftraggeber).

## 1. Leistungen
- Erstellung einer Website mit bis zu 5 Seiten
- Einrichtung von Kontaktformular und Terminbuchung

## 2. Vergütung
Die Vergütung beträgt 1.490 € zzgl. USt. 50 % sind bei Auftragserteilung fällig, der Rest bei Abnahme.

## 3. Laufzeit
Der Vertrag beginnt mit Unterschrift und endet mit Abnahme der Leistungen.

Ort, Datum: ________________`;

export function Contracts() {
  const tx = useT('sales');
  const [kind, setKind] = useState('contract');
  const list = useLoad(() => api.get<any[]>(`/api/contracts?kind=${kind}`), [kind]);
  const templates = useLoad(() => api.get<any[]>('/api/contracts?kind=template'), []);
  const [modal, setModal] = useState(false);
  return (
    <>
      <PageHead title={tx('Verträge')} sub={tx('Online unterschreiben lassen – mit Prüfsumme und Protokoll')}>
        <button
          className="btn"
          data-tour="contracts-new"
          onClick={async () => {
            if (kind === 'template') {
              const r = await act(() => api.post('/api/contracts', { kind: 'template', title: 'Neue Vorlage', content: STARTER })); // i18n-ignore (stored default name)
              if (r) navigate(`contracts/${r.id}`);
            } else setModal(true);
          }}
        >
          + {kind === 'template' ? tx('Vorlage') : tx('Vertrag')}
        </button>
      </PageHead>
      <Tabs tabs={[['contract', tx('Verträge')], ['template', tx('Vorlagen')]]} value={kind} onChange={setKind} />
      {!list.data ? (
        <Spinner />
      ) : list.data.length ? (
        <div className="table-wrap" data-tour="contracts-list">
          <table className="t">
            <thead>
              <tr>
                <th>{tx('Titel')}</th>
                {kind === 'contract' && <th>{tx('Kunde')}</th>}
                {kind === 'contract' && <th>{tx('Status')}</th>}
                <th>{tx('Geändert')}</th>
              </tr>
            </thead>
            <tbody>
              {list.data.map((c) => (
                <tr key={c.id} className="click" {...pressable(() => navigate(`contracts/${c.id}`))}>
                  <td>
                    <strong>{c.title}</strong>
                  </td>
                  {kind === 'contract' && <td>{c.contact_id ? name(c) : <span className="muted">–</span>}</td>}
                  {kind === 'contract' && (
                    <td>
                      <Badge tone={STATUS[c.status]?.[1]}>{STATUS[c.status]?.[0] ? tx(STATUS[c.status][0]) : c.status}</Badge>
                    </td>
                  )}
                  <td className="muted">{d(c.updated_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty>{kind === 'template' ? tx('Noch keine Vorlagen – z. B. Website-Vertrag, Wartungsvertrag, AV-Vertrag.') : tx('Noch keine Verträge.')}</Empty>
      )}
      {modal && <NewContract templates={templates.data ?? []} onClose={() => setModal(false)} />}
    </>
  );
}

function NewContract({ templates, onClose }: { templates: any[]; onClose: () => void }) {
  const tx = useT('sales');
  const [tpl, setTpl] = useState('');
  return (
    <Modal
      title={tx('Neuer Vertrag')}
      onClose={onClose}
      footer={
        <button
          className="btn"
          onClick={async () => {
            const r = await act(() => api.post('/api/contracts', tpl ? { template_id: tpl } : { title: 'Vertrag', content: STARTER })); // i18n-ignore (stored default name)
            if (r) navigate(`contracts/${r.id}`);
          }}
        >
          {tx('Anlegen')}
        </button>
      }
    >
      <Field label={tx('Vorlage')}>
        <Select value={tpl} onChange={setTpl} placeholder={tx('Beispiel-Vertrag')} options={templates.map((t) => [t.id, t.title])} />
      </Field>
    </Modal>
  );
}

function ContactPick({ value, onChange, disabled }: { value: string | null; onChange: (id: string | null) => void; disabled?: boolean }) {
  const tx = useT('sales');
  const [contact, setContact] = useState<any>();
  const [q, setQ] = useState('');
  const [found, setFound] = useState<any[]>([]);
  useEffect(() => {
    if (value) api.get(`/api/contacts/${value}`).then(setContact).catch(() => {});
    else setContact(undefined);
  }, [value]);
  useEffect(() => {
    if (!q) return setFound([]);
    const t = setTimeout(() => api.get(`/api/contacts?q=${encodeURIComponent(q)}&limit=6`).then((r) => setFound(r.contacts)), 200);
    return () => clearTimeout(t);
  }, [q]);
  if (value && contact)
    return (
      <div>
        <Link to={`contacts/${contact.id}`}>{contact.name || name(contact)}</Link> <span className="muted">{contact.email}</span>{' '}
        {!disabled && (
          <a href="#" onClick={(e) => (e.preventDefault(), onChange(null))}>
            {tx('ändern')}
          </a>
        )}
      </div>
    );
  return (
    <>
      <Input value={q} onChange={setQ} placeholder={tx('Kontakt suchen…')} />
      {found.map((c) => (
        <a key={c.id} href="#" style={{ display: 'block' }} onClick={(e) => (e.preventDefault(), onChange(c.id), setQ(''))}>
          {name(c)} <span className="muted">{c.email}</span>
        </a>
      ))}
    </>
  );
}

export function ContractEditor({ id }: { id: string }) {
  const tx = useT('sales');
  const c = useLoad(() => api.get<any>(`/api/contracts/${id}`), [id]);
  const [send, setSend] = useState(false);
  if (!c.data) return <Spinner />;
  const v = c.data;
  const template = v.kind === 'template';
  const locked = v.status !== 'draft';
  const set = (p: any) => c.setData({ ...v, ...p });
  const save = () => act(() => api.patch(`/api/contracts/${v.id}`, { title: v.title, content: v.content, contact_id: v.contact_id }), tx('Gespeichert'));
  return (
    <>
      <PageHead title={v.title} sub={<Link to="contracts">← {template ? tx('Vorlagen') : tx('Verträge')}</Link>}>
        {!template && <Badge tone={STATUS[v.status]?.[1]}>{tx(STATUS[v.status]?.[0] ?? '')}</Badge>}
        {!locked && (
          <button className="btn secondary" onClick={save}>
            {tx('Speichern')}
          </button>
        )}
        {!template && ['draft', 'sent', 'viewed'].includes(v.status) && (
          <button className="btn" onClick={async () => (locked || (await save())) && setSend(true)}>
            {v.status === 'draft' ? tx('Senden') : tx('Erneut senden')}
          </button>
        )}
        {!template && v.status !== 'draft' && (
          <a className="btn secondary" href={v.url} target="_blank" rel="noreferrer">
            {tx('Ansehen')}
          </a>
        )}
        {!template && ['sent', 'viewed'].includes(v.status) && (
          <button className="btn ghost" onClick={async () => confirmAsk(tx('Vertrag stornieren? Der Link funktioniert dann nicht mehr.')) && (await act(() => api.patch(`/api/contracts/${v.id}`, { status: 'void' }))) && c.reload()}>
            {tx('Stornieren')}
          </button>
        )}
        {(template || ['draft', 'void'].includes(v.status)) && (
          <button className="btn ghost" onClick={async () => confirmAsk(tx('Löschen?')) && (await act(() => api.del(`/api/contracts/${v.id}`))) && navigate('contracts')}>
            {tx('Löschen')}
          </button>
        )}
      </PageHead>
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="card" style={{ flex: '2 1 480px' }}>
          <Field label={tx('Titel')}>
            <Input value={v.title} onChange={(x) => set({ title: x })} disabled={locked} />
          </Field>
          {!template && (
            <Field label={tx('Unterzeichner (Kontakt)')}>
              <ContactPick value={v.contact_id} onChange={(x) => set({ contact_id: x })} disabled={locked} />
            </Field>
          )}
          <Field label={tx('Vertragstext')} hint={tx('# Überschrift · - Liste · **fett** · Platzhalter wie {{contact.full_name}}, {{contact.company}}, {{location.name}} werden beim Senden eingesetzt.')}>
            <Textarea className="mono" value={v.content} onChange={(x) => set({ content: x })} rows={22} disabled={locked} />
          </Field>
        </div>
        {!template && (
          <div className="card" style={{ flex: '1 1 260px' }}>
            <h2>{tx('Status')}</h2>
            {v.status === 'signed' ? (
              <>
                <img src={v.signature} alt={tx('Unterschrift')} style={{ maxWidth: '100%', background: '#fff', borderRadius: 8 }} />
                <div dangerouslySetInnerHTML={{ __html: v.audit }} />
              </>
            ) : v.status === 'declined' ? (
              <>
                <p>{tx('Abgelehnt am {v0}.', { v0: d(v.signed_at) })}</p>
                {v.decline_reason && <p className="muted">„{v.decline_reason}“</p>}
              </>
            ) : v.status === 'draft' ? (
              <p className="muted">{tx('Noch nicht gesendet. Nach dem Senden ist der Text fest – Änderungen nur per neuem Vertrag.')}</p>
            ) : (
              <>
                <p>{tx('Gesendet am {v0}', { v0: d(v.sent_at) })}{v.viewed_at ? tx(', geöffnet am {v0}', { v0: d(v.viewed_at) }) : tx(', noch nicht geöffnet')}.</p>
                <Field label={tx('Link zum Unterschreiben')}>
                  <CodeBox text={v.url} />
                </Field>
              </>
            )}
          </div>
        )}
        {!template && <Slot name="contract.signers" contract={v} onChanged={c.reload} />}
      </div>
      {send && (
        <SendContract
          contract={v}
          onClose={() => setSend(false)}
          onSent={() => {
            setSend(false);
            c.reload();
          }}
        />
      )}
    </>
  );
}

function SendContract({ contract, onClose, onSent }: { contract: any; onClose: () => void; onSent: () => void }) {
  const tx = useT('sales');
  const [channel, setChannel] = useState('email');
  const [subject, setSubject] = useState('Bitte unterschreiben: {{contract.title}}'); // i18n-ignore (default mail subject sent to the customer, German by design)
  // i18n-ignore (default mail text sent to the customer, German by design)
  const [body, setBody] = useState('Hallo {{contact.first_name|}},\n\nhier ist der Vertrag „{{contract.title}}“ zum Lesen und Unterschreiben:\n{{contract.url}}\n\nViele Grüße\n{{location.name}}');
  return (
    <Modal
      title={tx('Vertrag senden')}
      onClose={onClose}
      footer={
        <button
          className="btn"
          onClick={async () => {
            const r = await act(() => api.post(`/api/contracts/${contract.id}/send`, { channel, subject, body }));
            if (r) {
              toast(r.message?.status === 'failed' ? tx('Nicht gesendet: {error}', { error: String(r.message.error) }) : tx('Gesendet'));
              onSent();
            }
          }}
        >
          {tx('Senden')}
        </button>
      }
    >
      <Tabs tabs={[['email', tx('E-Mail')], ['sms', 'SMS']]} value={channel} onChange={setChannel} />
      {channel === 'email' && (
        <Field label={tx('Betreff')}>
          <Input value={subject} onChange={setSubject} />
        </Field>
      )}
      <Field label={tx('Nachricht ({{contract.url}} = Link)')}>
        <Textarea value={body} onChange={setBody} rows={7} />
      </Field>
    </Modal>
  );
}
