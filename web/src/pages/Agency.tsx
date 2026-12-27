import { useState } from 'react';
import { ago, api, d, dt, euro } from '../api';
import { useSession, type Branding } from '../session';
import { useAppInfo } from '../demo';
import { LearnLink } from '../tour/learn';
import { AcademyWelcome } from '../tour/welcome';
// The default tab is in this chunk; every other tab loads when opened (web/src/lazy.tsx).
import { PageSuspense, lazyPages } from '../lazy';
const { AllTasks, ApiAndMcp, AuditLog, MailAccounts } = lazyPages(() => import('./AgencyPlatform'), 'AllTasks', 'ApiAndMcp', 'AuditLog', 'MailAccounts');
import { ProjectsOverview } from './Project';
const { AllContacts, AllDeals } = lazyPages(() => import('./AgencyLists'), 'AllContacts', 'AllDeals');
const { AgencyDocs } = lazyPages(() => import('./Docs'), 'AgencyDocs');
const { SupabaseMirror } = lazyPages(() => import('./SupabaseMirror'), 'SupabaseMirror');
const { SaasAdmin } = lazyPages(() => import('./Saas'), 'SaasAdmin');
const { CloudConsole } = lazyPages(() => import('./CloudConsole'), 'CloudConsole');
const { OAuthApps } = lazyPages(() => import('./OAuthConnect'), 'OAuthApps');
const { MailboxAgencyCard } = lazyPages(() => import('./Mailboxes'), 'MailboxAgencyCard');
const { LoginSettings } = lazyPages(() => import('./LoginSettings'), 'LoginSettings');
const { TodoistSync } = lazyPages(() => import('./TodoistSync'), 'TodoistSync');
const { OpenShortsSetup } = lazyPages(() => import('./VideoStudio'), 'OpenShortsSetup');
const { AgencyIntegrationsHub } = lazyPages(() => import('./Integrations'), 'AgencyIntegrationsHub');
const { AiTools } = lazyPages(() => import('./AiTools'), 'AiTools');
const { AiConnections } = lazyPages(() => import('./AiConnections'), 'AiConnections');
const { ComposioAgencySetup } = lazyPages(() => import('./Composio'), 'ComposioAgencySetup');
const { NangoAgencySetup } = lazyPages(() => import('./Nango'), 'NangoAgencySetup');
const { CogneeAgencySetup } = lazyPages(() => import('./CogneeAgency'), 'CogneeAgencySetup');
const { McpServers } = lazyPages(() => import('./McpServers'), 'McpServers');
const { PartnerLinks } = lazyPages(() => import('./PartnerLinks'), 'PartnerLinks');
const { BrandingLook, LogoPreview, LogoSet } = lazyPages(() => import('../theme/BrandingLook'), 'BrandingLook', 'LogoPreview', 'LogoSet');
import { SignupLink } from '../referrals';
import { Badge, Check, CodeBox, Empty, Field, Input, Modal, PageHead, Select, Spinner, Textarea, act, confirmAsk, navigate, toast, useLoad } from '../ui';
import { SnapshotTemplates } from './SnapshotTemplates';
import { Slot } from '../slots';
import { AgencyTabs } from '../areas/SettingsTabs';
import { MoreFields } from '../areas/fields';
import { DEFAULT_CLIENT_PERMS, PermissionPicker } from './PermissionPicker';
import { useT } from '../i18n';
const { AgencyFeedback } = lazyPages(() => import('./FeedbackAdmin'), 'AgencyFeedback');
const { SystemHealth } = lazyPages(() => import('./SystemHealth'), 'SystemHealth');
const { UmzugAssistent } = lazyPages(() => import('./UmzugAssistent'), 'UmzugAssistent');


export function DomainBadge({ status }: { status?: { status: string; message?: string } }) {
  const tx = useT('agency');
  if (!status) return null;
  const map: Record<string, [string, any]> = {
    active: ['HTTPS aktiv', 'green'],
    pending_dns: ['wartet auf DNS', 'yellow'],
    pending: ['wird eingerichtet', 'blue'],
    unverified: ['nicht bestätigt', 'yellow'],
    error: ['Fehler', 'red'],
  };
  const [label, tone] = map[status.status] ?? [status.status, 'gray'];
  return (
    <span title={status.message}>
      <Badge tone={tone}>{tx(label)}</Badge>
    </span>
  );
}

function randomPassword() {
  const a = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from(crypto.getRandomValues(new Uint32Array(14)), (n) => a[n % a.length]).join('');
}


function NewClient({ snapshots, onClose, onDone }: { snapshots: any[]; onClose: () => void; onDone: (r: any) => void }) {
  const tx = useT('agency');
  const [f, setF] = useState<any>({ name: '', timezone: 'Europe/Berlin', email: '', phone: '', website: '', snapshot_id: '', activate_workflows: false });
  const [login, setLogin] = useState(false);
  const [u, setU] = useState<any>({ email: '', name: '', password: randomPassword(), permissions: DEFAULT_CLIENT_PERMS });
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    const r = await act(() => api.post('/api/agency/clients', { ...f, user: login ? u : undefined }));
    setBusy(false);
    if (r) onDone({ ...r, password: login ? u.password : undefined });
  };
  return (
    <Modal
      title={tx('Neuer Kunde')}
      onClose={onClose}
      wide
      footer={
        <button className="btn" disabled={!f.name || busy} onClick={save}>
          {tx('Kunde anlegen')}
        </button>
      }
    >
      <div className="grid2">
        <Field label={tx('Firmenname *')}>
          <Input value={f.name} onChange={(v) => setF({ ...f, name: v })} autoFocus />
        </Field>
        <Field label={tx('E-Mail der Firma (bekommt Benachrichtigungen)')}>
          <Input value={f.email} onChange={(v) => setF({ ...f, email: v })} />
        </Field>
      </div>
      <MoreFields id="agency-new-client" values={[f.website, f.timezone !== 'Europe/Berlin' && f.timezone]}>
        <div className="grid2">
          <Field label={tx('Zeitzone')}>
            <Input value={f.timezone} onChange={(v) => setF({ ...f, timezone: v })} />
          </Field>
          <Field label={tx('Webseite')}>
            <Input value={f.website} onChange={(v) => setF({ ...f, website: v })} />
          </Field>
        </div>
      </MoreFields>
      <Field label={tx('Startpaket (Snapshot)')} hint={tx('Kopiert Websites (mit Blog), Funnels, Formulare, Kalender, Workflows, Pipelines, Vorlagen, Kurse und Community-Gruppen – keine Kontakte, Teilnehmer oder Beiträge.')}>
        <Select value={f.snapshot_id} onChange={(v) => setF({ ...f, snapshot_id: v })} placeholder={tx('– leer starten –')} options={snapshots.map((s) => [s.id, `${s.name} (${s.summary.funnels} Seiten-Projekte, ${s.summary.workflows} Workflows)`])} />
      </Field>
      {f.snapshot_id && <Check checked={f.activate_workflows} onChange={(v) => setF({ ...f, activate_workflows: v })} label={tx('Workflows gleich aktivieren (sonst als Entwurf)')} />}
      <hr />
      <Check checked={login} onChange={setLogin} label={tx('Login für den Kunden anlegen')} />
      {login && (
        <>
          <div className="grid3">
            <Field label={tx('E-Mail')}>
              <Input value={u.email} onChange={(v) => setU({ ...u, email: v })} />
            </Field>
            <Field label={tx('Name')}>
              <Input value={u.name} onChange={(v) => setU({ ...u, name: v })} />
            </Field>
            <Field label={tx('Passwort')}>
              <Input value={u.password} onChange={(v) => setU({ ...u, password: v })} />
            </Field>
          </div>
          <MoreFields id="agency-new-client-perms" label={tx('Bereiche einschränken')}>
            <Field label={tx('Darf sehen')}>
              <PermissionPicker value={u.permissions} onChange={(v) => setU({ ...u, permissions: v })} />
            </Field>
          </MoreFields>
        </>
      )}
    </Modal>
  );
}

function Clients() {
  const tx = useT('agency');
  const session = useSession();
  const overview = useLoad(() => api.get<any[]>('/api/agency/overview'), []);
  const snapshots = useLoad(() => api.get<any[]>('/api/snapshots'), []);
  const [modal, setModal] = useState(false);
  const [done, setDone] = useState<any>(null);
  const [brand, setBrand] = useState<any>(null);
  const open = (id: string) => session.switchLocation(id);
  if (!overview.data) return <Spinner />;
  const list = overview.data;
  return (
    <>
      <div className="row" style={{ marginBottom: 12, justifyContent: 'space-between' }}>
        <span className="muted">
          {tx('{length} Kunden ·', { length: list.length })} {list.reduce((n, l) => n + l.contacts, 0)} {tx('Kontakte ·')} {list.reduce((n, l) => n + l.funnels.length, 0)} {tx('Websites/Funnels')}
        </span>
        <button className="btn" data-tour="clients-new" onClick={() => setModal(true)}>
          {tx('+ Neuer Kunde')}
        </button>
      </div>
      <div className="table-wrap" data-tour="clients-list">
        <table className="t">
          <thead>
            <tr>
              <th>{tx('Kunde')}</th>
              <th>{tx('Kontakte')}</th>
              <th>{tx('Leads (30 T.)')}</th>
              <th>Pipeline</th>
              <th>{tx('Termine')}</th>
              <th>{tx('Websites & Funnels')}</th>
              <th>{tx('Logins')}</th>
              <th>{tx('Aktiv')}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {list.map((l) => (
              <tr key={l.id}>
                <td>
                  <strong>{l.name}</strong>
                  {l.unread > 0 && (
                    <>
                      {' '}
                      <Badge tone="blue">{tx.plural(l.unread, { other: '{n} ungelesen' })}</Badge>
                    </>
                  )}
                  <div className="muted small">{tx('seit {date}', { date: d(l.created_at) })}</div>
                </td>
                <td>{l.contacts}</td>
                <td>
                  {l.new_contacts} <span className="muted small">· {l.submissions} {tx('Formulare')}</span>
                </td>
                <td>{euro(l.open_value)}</td>
                <td>{l.appointments}</td>
                <td className="small">
                  {l.funnels.map((f: any) => (
                    <div key={f.id}>
                      <a href={f.url} target="_blank" rel="noreferrer">
                        {f.domain || f.name}
                      </a>{' '}
                      {f.domain && <DomainBadge status={f.domain_status} />}
                    </div>
                  ))}
                  {!l.funnels.length && <span className="muted">–</span>}
                </td>
                <td>{l.users}</td>
                <td className="muted small">{l.last_activity ? ago(l.last_activity) : '–'}</td>
                <td className="actions">
                  <button className="btn small" onClick={() => open(l.id)}>
                    {tx('Öffnen')}
                  </button>
                  <button
                    className="btn small secondary"
                    onClick={async () => {
                      const r = await act(() => api.post('/api/snapshots', { location_id: l.id, name: `${l.name} – Vorlage` }), tx('Snapshot erstellt'));
                      if (r) snapshots.reload();
                    }}
                  >
                    {tx('Als Vorlage')}
                  </button>
                  <button className="btn small secondary" onClick={() => setBrand(l)}>
                    {tx('Branding')}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {brand && (
        <Modal title={tx('Branding: {name}', { name: String(brand.name) })} onClose={() => setBrand(null)} wide>
          <BrandingSettings locationId={brand.id} onSaved={() => setBrand(null)} />
        </Modal>
      )}
      {modal && (
        <NewClient
          snapshots={snapshots.data ?? []}
          onClose={() => setModal(false)}
          onDone={(r) => {
            setModal(false);
            setDone(r);
            overview.reload();
            session.reload();
          }}
        />
      )}
      {done && (
        <Modal title={tx('{name} ist angelegt', { name: String(done.location.name) })} onClose={() => setDone(null)} footer={<button className="btn" onClick={() => (setDone(null), open(done.location.id))}>{tx('Zum Kunden wechseln')}</button>}>
          {done.created && (
            <p>
              {tx('Aus dem Snapshot:')} {done.created.funnels.length} {tx('Websites/Funnels,')} {done.created.forms.length} {tx('Formulare,')} {done.created.calendars.length} {tx('Kalender,')} {done.created.workflows.length} {tx('Workflows.')}
            </p>
          )}
          {done.user && (
            <>
              <p>{tx('Zugang für den Kunden (jetzt notieren, das Passwort wird nicht noch mal angezeigt):')}</p>
              <CodeBox text={tx('{origin}/app  ·  {email}  ·  {password}', { origin: location.origin, email: String(done.user.email), password: String(done.password) })} />
            </>
          )}
          <p className="muted">{tx('Nächster Schritt: beim Kunden unter Funnels & Websites die Domain eintragen.')}</p>
        </Modal>
      )}
    </>
  );
}

/** A snapshot made with "Wissen mitnehmen" (agents, notes, wiki, help centre, learnings – server/modules/knowledge-snapshot.ts). */
const hasKnowledge = (s: any) => !!(s?.summary?.agents || s?.summary?.memories || s?.summary?.wiki_pages || s?.summary?.kb_articles || s?.summary?.learnings);

function Snapshots() {
  const tx = useT('agency');
  const session = useSession();
  const list = useLoad(() => api.get<any[]>('/api/snapshots'), []);
  const [src, setSrc] = useState(session.locationId);
  const [nameV, setName] = useState('');
  const [apply, setApply] = useState<any>(null);
  const [target, setTarget] = useState('');
  const [activate, setActivate] = useState(false);
  const [knowledge, setKnowledge] = useState(false);
  const [lang, setLang] = useState('');
  const importFile = async (file: File) => {
    const text = await file.text();
    let name = file.name.replace(/\.json$/, '');
    try {
      name = JSON.parse(text).name || name;
    } catch {
      /* the server reports bad files */
    }
    const r = await act(() => api.post('/api/snapshots/import', { name, data: text }), tx('Snapshot importiert'));
    if (r) list.reload();
  };
  return (
    <>
      <SnapshotTemplates />
      <p className="muted">{tx('Ein Snapshot ist ein Startpaket: Websites mit Blog-Beiträgen, Funnels, Formulare, Kalender, Workflows, Pipelines, Vorlagen, Produkte, eigene Felder, Kurse (Module & Lektionen) und die Struktur der Community-Gruppen eines Sub-Accounts – ohne Kontakte, Kursteilnehmer oder Community-Beiträge. Damit legst du neue Kunden in Sekunden an.')}</p>
      <p className="muted">
        <b>{tx('Wissen mitnehmen')}</b> {tx('packt zusätzlich das Gelernte ein: KI-Agenten mit ihren Anweisungen, ihr Gedächtnis und gemerkte Notizen, das Wiki, die Hilfe-Artikel und eine Learnings-Seite aus deinen Zahlen (beste Betreffzeilen, Lead-Quellen, Kanäle). Ideal für ein neues Land oder eine neue Marke – beim Anwenden lässt sich alles übersetzen. Solche Snapshots enthalten internes Wissen: nicht an Kunden weitergeben.')}
      </p>
      <div className="card row" style={{ alignItems: 'flex-end' }} data-tour="snapshots-create">
        <Field label={tx('Aus Sub-Account')}>
          <Select value={src} onChange={setSrc} options={session.locations.map((l) => [l.id, l.name])} />
        </Field>
        <div className="grow">
          <Field label={tx('Name')}>
            <Input value={nameV} onChange={setName} placeholder={tx('z. B. Handwerker-Website')} />
          </Field>
        </div>
        <button className="btn" style={{ marginBottom: 12 }} onClick={() => act(() => api.post('/api/snapshots', { location_id: src, name: nameV, include_knowledge: knowledge }), tx('Snapshot erstellt')).then(() => (setName(''), list.reload()))}>
          {tx('Snapshot erstellen')}
        </button>
        <div style={{ marginBottom: 12 }}>
          <Check checked={knowledge} onChange={setKnowledge} label={tx('Wissen mitnehmen')} />
        </div>
        <label className="btn secondary" style={{ marginBottom: 12 }}>
          {tx('JSON importieren')}
          <input type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} />
        </label>
      </div>
      {list.data?.length ? (
        <div className="table-wrap" style={{ marginTop: 12 }}>
          <table className="t">
            <thead>
              <tr>
                <th>{tx('Name')}</th>
                <th>{tx('Inhalt')}</th>
                <th>{tx('Erstellt')}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {list.data.map((s) => (
                <tr key={s.id}>
                  <td>
                    <strong>{s.name}</strong>
                    {s.description && <div className="muted small">{s.description}</div>}
                  </td>
                  <td className="small">
                    {s.summary.funnels} {tx('Websites/Funnels (')}{s.summary.pages} {tx('Seiten) ·')} {s.summary.forms} {tx('Formulare ·')} {s.summary.calendars} {tx('Kalender ·')} {s.summary.workflows} {tx('Workflows ·')} {s.summary.pipelines} {tx('Pipelines ·')} {s.summary.templates} {tx('Vorlagen')}
                    {s.summary.blog_posts ? (' ' + tx('· {blog_posts} Blog-Beiträge', { blog_posts: String(s.summary.blog_posts) })) : ''}
                    {s.summary.courses ? (' ' + tx('· {courses} Kurse ({lessons} Lektionen)', { courses: String(s.summary.courses), lessons: String(s.summary.lessons) })) : ''}
                    {s.summary.community_groups ? (' ' + tx('· {community_groups} Community-Gruppen', { community_groups: String(s.summary.community_groups) })) : ''}
                    {hasKnowledge(s) && (
                      <div className="muted">
                        {tx('Wissen:')} {s.summary.agents} {tx('KI-Agenten ·')} {s.summary.memories} {tx('Notizen ·')} {s.summary.wiki_pages} {tx('Wiki-Seiten ·')} {s.summary.kb_articles} {tx('Hilfe-Artikel')}{s.summary.learnings ? (' ' + tx('· Learnings-Seite')) : ''}
                      </div>
                    )}
                  </td>
                  <td className="muted">{dt(s.created_at)}</td>
                  <td className="actions">
                    <button className="btn small" onClick={() => (setApply(s), setTarget(''), setLang(''))}>
                      {tx('Anwenden')}
                    </button>
                    <a className="btn small secondary" href={`/api/snapshots/${s.id}/download`}>
                      {tx('Download')}
                    </a>
                    <button className="btn small ghost" onClick={() => confirmAsk(tx('Snapshot löschen?')) && act(() => api.del(`/api/snapshots/${s.id}`)).then(list.reload)}>
                      {tx('Löschen')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty>{tx('Noch keine Snapshots. Bau einen Muster-Kunden mit Website & Workflows auf und speichere ihn als Vorlage.')}</Empty>
      )}
      {apply && (
        <Modal
          title={tx('„{name}“ anwenden', { name: String(apply.name) })}
          onClose={() => setApply(null)}
          footer={
            <button
              className="btn"
              disabled={!target}
              onClick={async () => {
                const r = await act(() => api.post(`/api/snapshots/${apply.id}/apply`, { location_id: target, activate_workflows: activate, translate_to: lang }));
                if (r) {
                  const k = hasKnowledge(apply) ? `, ${tx('{n} KI-Agenten', { n: String(r.knowledge_agents ?? 0) })}, ${tx('{n} Wiki-Seiten', { n: String(r.knowledge_wiki ?? 0) })}${r.translated ? `, ${tx('{n} Texte übersetzt', { n: String(r.translated) })}` : ''}` : '';
                  toast(tx('Kopiert: {length} Websites/Funnels, {length2} Formulare, {length3} Workflows{k}', { length: String(r.funnels.length), length2: String(r.forms.length), length3: String(r.workflows.length), k }));
                  setApply(null);
                }
              }}
            >
              {tx('Hinzufügen')}
            </button>
          }
        >
          <p className="muted">{tx('Fügt alles als Kopie zum Sub-Account hinzu. Bestehendes bleibt unverändert.')}</p>
          <Field label={tx('Ziel-Sub-Account')}>
            <Select value={target} onChange={setTarget} placeholder={tx('wählen…')} options={session.locations.map((l) => [l.id, l.name])} />
          </Field>
          <Check checked={activate} onChange={setActivate} label={tx('Workflows gleich aktivieren')} />
          {hasKnowledge(apply) && (
            <Field label={tx('Wissen übersetzen in')} hint={tx('Agenten-Anweisungen, Notizen, Wiki, Hilfe-Artikel und Learnings – mit dem KI-Assistenten des Ziel-Sub-Accounts (kostet KI-Guthaben). Leer: unverändert übernehmen.')}>
              <Select value={lang} onChange={setLang} options={[['', tx('– nicht übersetzen –')], ['Englisch', tx('Englisch')], ['Französisch', tx('Französisch')], ['Spanisch', tx('Spanisch')], ['Italienisch', tx('Italienisch')], ['Niederländisch', tx('Niederländisch')], ['Polnisch', tx('Polnisch')], ['Deutsch', tx('Deutsch')]]} />
            </Field>
          )}
        </Modal>
      )}
    </>
  );
}

function Domains() {
  const tx = useT('agency');
  const data = useLoad(() => api.get('/api/agency/domains'), []);
  if (!data.data) return <Spinner />;
  const { server_ip, agent, domains } = data.data;
  return (
    <>
      <div className="card" data-tour="domains-howto">
        <h2>{tx('So kommt eine Kundendomain online')}</h2>
        <ol>
          <li>{tx('Beim Kunden unter Funnels & Websites → Einstellungen & Domain die Domain eintragen (z. B.')} <code>malerbetrieb-meier.de</code>).</li>
          <li>
            {tx('Beim Domain-Anbieter einen')} <strong>{tx('A-Record')}</strong> {tx('auf')} <code>{server_ip || tx('die Server-IP')}</code> {tx('setzen – für')} <code>@</code> {tx('und')} <code>www</code>.
          </li>
          <li>{tx('Fertig: Innerhalb weniger Minuten richtet der Domain-Agent nginx und das SSL-Zertifikat ein. Der Status steht unten.')}</li>
        </ol>
        {!agent && <p style={{ color: 'var(--red)' }}>{tx('Der Domain-Agent ist auf diesem Server nicht eingerichtet (PGHL_AGENT_TOKEN fehlt) – Domains müssen dann von Hand im Proxy eingetragen werden.')}</p>}
      </div>
      <div className="table-wrap" style={{ marginTop: 12 }} data-tour="domains-list">
        <table className="t">
          <thead>
            <tr>
              <th>{tx('Domain')}</th>
              <th>{tx('Art')}</th>
              <th>{tx('Kunde')}</th>
              <th>{tx('Status')}</th>
              <th>{tx('Geprüft')}</th>
            </tr>
          </thead>
          <tbody>
            {domains.map((x: any) => (
              <tr key={x.domain}>
                <td>
                  <a href={`https://${x.domain}`} target="_blank" rel="noreferrer">
                    {x.domain}
                  </a>
                  {x.alias && <div className="muted small">+ {x.alias}</div>}
                </td>
                <td>{x.kind === 'app' ? tx('Agentur-App') : tx('Website/Funnel')}</td>
                <td>{x.location ?? '–'}</td>
                <td>
                  <DomainBadge status={x} />
                  <div className="muted small">{x.message}</div>
                </td>
                <td className="muted">{x.checked_at ? ago(x.checked_at) : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!domains.length && <Empty>{tx('Noch keine eigenen Domains.')}</Empty>}
      </div>
      <p>
        <button className="btn small secondary" onClick={() => data.reload()}>
          {tx('Aktualisieren')}
        </button>
      </p>
    </>
  );
}

function BrandingSettings({ locationId, onSaved }: { locationId?: string; onSaved?: () => void }) {
  const tx = useT('agency');
  const session = useSession();
  const url = locationId ? `/api/agency/locations/${locationId}/branding` : '/api/agency/branding';
  const b = useLoad(() => api.get(url), [url]);
  const agency = useLoad(() => (locationId ? api.get('/api/agency/branding') : Promise.resolve(null)), [locationId]);
  const info = useLoad(() => api.get('/api/agency/domains'), []);
  if (!b.data || (locationId && !agency.data)) return <Spinner />;
  const v = b.data;
  const fb = agency.data ?? {};
  const shown = { ...v, name: v.name || fb.name || '', color: v.color || fb.color || '#2563eb', logo_url: v.logo_url || fb.logo_url || '' };
  const set = (p: any) => b.setData({ ...v, ...p });
  // The client's own values over the agency's: what the logins actually see.
  const merged = (locationId ? { ...fb, ...Object.fromEntries(Object.entries(v).filter(([, x]) => x !== '' && x !== undefined && x !== null)) } : v) as Branding;
  return (
    <>
    <div className="row" style={{ alignItems: 'flex-start' }}>
      <div className="card" style={{ flex: '2 1 420px' }} data-tour="branding-form">
        <div className="grid2">
          <Field label={locationId ? tx('App-Name für diesen Kunden') : tx('Name deiner Agentur / App')}>
            <Input value={v.name} onChange={(x) => set({ name: x })} placeholder={fb.name} />
          </Field>
          <Field label={tx('Markenfarbe')}>
            <input type="color" value={shown.color} onChange={(e) => set({ color: e.target.value })} />
            {locationId && v.color && (
              <button className="btn small secondary" onClick={() => set({ color: '' })}>
                {tx('Agentur-Farbe')}
              </button>
            )}
          </Field>
        </div>
        <h3 style={{ margin: '4px 0 8px' }}>{tx('Logos und Favicon')}</h3>
        <LogoSet v={v as Branding} fb={fb} set={set} client={!!locationId} />
        <MoreFields id="agency-branding-login" label={tx('Texte der Login-Seite')} values={[v.login_title, v.login_text, v.support_email]}>
          <Field label={tx('Login: Überschrift')}>
            <Input value={v.login_title} onChange={(x) => set({ login_title: x })} placeholder={tx('Anmelden bei {name}', { name: String(shown.name) })} />
          </Field>
          <Field label={tx('Login: Text')}>
            <Textarea value={v.login_text} onChange={(x) => set({ login_text: x })} rows={2} placeholder={tx('Willkommen in deinem Kundenportal.')} />
          </Field>
          <Field label={tx('Support-E-Mail (auf der Login-Seite)')}>
            <Input value={v.support_email} onChange={(x) => set({ support_email: x })} />
          </Field>
        </MoreFields>
        <Field
          tour="branding-domain"
          label={locationId ? tx('Login-Domain des Kunden (optional)') : tx('Eigene App-Domain')}
          hint={
            locationId ? (
              <>
                {tx('z. B.')} <code>crm.kunde.de</code> {tx('– A-Record auf')} <code>{info.data?.server_ip || tx('die Server-IP')}</code>{tx('. Die Login-Seite dort zeigt das Branding des Kunden.')}
              </>
            ) : (
              <>
                {tx('z. B.')} <code>app.deine-agentur.de</code> {tx('– A-Record auf')} <code>{info.data?.server_ip || tx('die Server-IP')}</code>{tx('. Kunden loggen sich dann dort ein, und Links in Mails (Buchung, Rechnung) nutzen diese Domain, sobald HTTPS aktiv ist.')}
              </>
            )
          }
        >
          <Input value={v.app_domain} onChange={(x) => set({ app_domain: x })} />
        </Field>
        {v.app_domain && <DomainBadge status={v.app_domain_status} />}
        <p>
          <button
            className="btn"
            onClick={async () => {
              const r = await act(() => api.patch(url, v), tx('Branding gespeichert'));
              if (r) {
                b.setData(r);
                if (onSaved) onSaved();
                else session.reload();
              }
            }}
          >
            {tx('Speichern')}
          </button>
        </p>
      </div>
      <div className="card" style={{ flex: '1 1 260px' }} data-tour="branding-preview">
        <h2>{tx('Vorschau')}</h2>
        <LogoPreview shown={{ ...merged, name: shown.name, color: shown.color }} />
        <p className="muted small">{locationId ? tx('Das sehen die Logins dieses Kunden. Leere Felder = dein Agentur-Branding.') : tx('„HyperLevel“ taucht danach nirgends mehr auf – auch nicht für Kunden-Logins.')}</p>
      </div>
    </div>
    <BrandingLook locationId={locationId} />
    </>
  );
}

function Integrations() {
  const tx = useT('agency');
  const s = useLoad(() => api.get<any>('/api/agency/social'), []);
  const locs = useLoad(() => api.get<any[]>('/api/agency/overview'), []);
  const [url, setUrl] = useState<string | null>(null);
  const [key, setKey] = useState('');
  const [akey, setAkey] = useState('');
  const [workspace, setWorkspace] = useState<string | null>(null);
  if (!s.data || !locs.data) return <Spinner />;
  const v = s.data;
  const a = v.adaptlypost ?? {};
  const adaptly = v.provider === 'adaptlypost';
  return (
    <>
    <div className="card" data-tour="integrations-provider">
      <h2>{tx('Posting-Dienst des Social Planners')}</h2>
      <p className="muted small">{tx('Postiz (selbst gehostet) oder AdaptlyPost (gehostet): Du nutzt jeweils einen der beiden. Kunden merken keinen Unterschied.')}</p>
      <Select
        value={v.provider}
        onChange={async (p) => {
          if (p && p !== v.provider && (await act(() => api.patch('/api/agency/social', { provider: p }), tx('Gespeichert')))) s.reload();
        }}
        options={[['postiz', 'Postiz'], ['adaptlypost', 'AdaptlyPost']]}
      />
    </div>
    <div className="row" style={{ alignItems: 'flex-start' }}>
      {/* With AdaptlyPost chosen the page shows no Postiz card, link or wording; switching back is done in the card above. */}
      {!adaptly && (
      <div className="card" style={{ flex: '1 1 340px', opacity: 1 }} data-tour="integrations-postiz">
        <h2>{tx('Postiz (Social Planner)')} <SignupLink id="postiz" /></h2>
        <p className="muted small">{tx('Postiz veröffentlicht die Posts. Deine Kunden planen im Social Planner, ohne Postiz zu sehen.')}</p>
        <Field label={tx('Adresse')}>
          <Input value={url ?? v.url} onChange={setUrl} placeholder="https://postiz.deine-domain.de" />
        </Field>
        <Field label={tx('API-Schlüssel')} hint={tx('Postiz → Einstellungen → Public API')}>
          <Input type="password" value={key} onChange={setKey} placeholder={v.key_set ? tx('•••••••• (gespeichert)') : ''} autoComplete="off" />
        </Field>
        <p>
          <button
            className="btn"
            onClick={async () => {
              const r = await act(() => api.patch('/api/agency/social', { url: url ?? v.url, ...(key ? { api_key: key } : {}) }), tx('Verbunden'));
              if (r) (setKey(''), setUrl(null), s.reload());
            }}
          >
            {tx('Speichern & testen')}
          </button>{' '}
          {v.key_set && !adaptly && (v.connected ? <Badge tone="green">{tx('verbunden')}</Badge> : <Badge tone="red">{v.error || tx('nicht erreichbar')}</Badge>)}
        </p>
      </div>
      )}
      <div className="card" style={{ flex: '1 1 340px', opacity: adaptly ? 1 : 0.6 }} data-tour="integrations-adaptlypost">
        <h2>{tx('AdaptlyPost (Social Planner)')} <SignupLink id="adaptlypost" /></h2>
        <p className="muted small">
          {tx('Konten verbindest du in AdaptlyPost.')}{' '}
          <a href="https://adaptlypost.com" target="_blank" rel="noreferrer">adaptlypost.com</a>
        </p>
        <Field label={tx('API-Schlüssel')} hint={tx('AdaptlyPost → Einstellungen → API-Schlüssel')}>
          <Input type="password" value={akey} onChange={setAkey} placeholder={a.key_set ? tx('•••••••• (gespeichert)') : ''} autoComplete="off" />
        </Field>
        <Field label={tx('Workspace-ID (optional)')}>
          <Input value={workspace ?? a.workspace_id ?? ''} onChange={setWorkspace} />
        </Field>
        <p>
          <button
            className="btn"
            onClick={async () => {
              const r = await act(() => api.patch('/api/agency/social/adaptlypost', { workspace_id: workspace ?? a.workspace_id ?? '', ...(akey ? { api_key: akey } : {}) }), tx('Verbunden'));
              if (r) (setAkey(''), setWorkspace(null), s.reload());
            }}
          >
            {tx('Speichern & testen')}
          </button>{' '}
          {a.key_set && (a.error ? <Badge tone="red">{a.error}</Badge> : <Badge tone="green">{a.role ? `${tx('verbunden')} · ${a.role}` : tx('verbunden')}</Badge>)}
        </p>
        {a.missing?.length > 0 && <p className="muted small">{tx('Dem Schlüssel fehlen Berechtigungen:')} {a.missing.join(', ')}</p>}
      </div>
      {v.connected && (
        <div className="card" style={{ flex: '2 1 480px' }}>
          <h2>{tx('Kanäle → Projekte')}</h2>
          <p className="muted small">{tx('Ein Kanal kann mehreren Projekten dienen (z. B. dein X-Account für die Agentur und ein Produkt). Verbindet ein Kunde selbst einen Kanal, wird er automatisch zugeordnet.')}</p>
          {v.channels.length ? (
            <table className="t">
              <tbody>
                {v.channels.map((c: any) => (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.name}</strong> <span className="muted small">{c.identifier}{c.profile ? ` · ${c.profile}` : ''}</span>
                      {!c.supported && <div className="muted small">{tx(adaptly ? 'Posten nur direkt in AdaptlyPost' : 'Planen nur in Postiz (Video/Newsletter)')}</div>}
                    </td>
                    <td style={{ width: 280 }}>
                      <div className="row" style={{ gap: 4, flexWrap: 'wrap' }}>
                        {(c.location_ids ?? []).map((id: string) => (
                          <span key={id} className="social-chip" style={{ padding: '2px 8px' }}>
                            {locs.data!.find((l: any) => l.id === id)?.name ?? id}
                            <button
                              className="btn small ghost"
                              style={{ padding: '0 4px' }}
                              aria-label={tx('Zuordnung entfernen')}
                              onClick={async () => (await act(() => api.put(`/api/agency/social/channels/${c.id}`, { location_ids: c.location_ids.filter((x: string) => x !== id) }), tx('Entfernt'))) && s.reload()}
                            >
                              ✕
                            </button>
                          </span>
                        ))}
                      </div>
                      <Select
                        value=""
                        placeholder={tx('+ Projekt zuordnen')}
                        onChange={async (loc) => {
                          if (loc && (await act(() => api.put(`/api/agency/social/channels/${c.id}`, { location_ids: [...(c.location_ids ?? []), loc] }), tx('Zugeordnet')))) s.reload();
                        }}
                        options={locs.data!.filter((l: any) => !(c.location_ids ?? []).includes(l.id)).map((l: any) => [l.id, l.name])}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <Empty>{tx(adaptly ? 'In AdaptlyPost sind noch keine Konten verbunden.' : 'In Postiz sind noch keine Kanäle verbunden.')}</Empty>
          )}
        </div>
      )}
    </div>
    </>
  );
}

export function Agency({ tab = 'projects' }: { tab?: string }) {
  const tx = useT('agency');
  const cloud = !!useAppInfo()?.cloud?.enabled;
  return (
    <>
      <PageHead title={tx('Agentur')} sub={tx('Alle Projekte und Kunden, Vorlagen, Domains, White-Label, API und Protokoll an einem Ort')}>
        <LearnLink label="learn" />
      </PageHead>
      {tab === 'projects' && <AcademyWelcome />}
      <AgencyTabs
        tabs={[
          ['projects', tx('Projekte')],
          ['contacts', tx('Kontakte')],
          ['deals', tx('Deals')],
          ['tasks', tx('Aufgaben')],
          ['docs', tx('Dokumente')],
          ['clients', tx('Kunden')],
          ['saas', tx('SaaS')],
          ...(cloud ? ([['cloud', tx('Cloud')]] as [string, string][]) : []),
          ['snapshots', tx('Snapshots')],
          ['umzug', tx('Umzug')],
          ['domains', tx('Domains')],
          ['branding', tx('White-Label')],
          ['login', tx('Anmeldung')],
          ['integrations', tx('Integrationen')],
          ['partner-links', tx('Partner-Links')],
          ['api', tx('API & MCP')],
          ['mcp-servers', tx('MCP-Server')],
          ['ai-tools', tx('KI-Werkzeuge')],
          ['ai-providers', tx('KI-Anbieter (BYOK)')],
          ['feedback', tx('Fehler & Wünsche')],
          ['audit', tx('Protokoll')],
          ['system', tx('System')],
        ]}
        value={tab}
        onChange={(t) => navigate(`agency/${t}`)}
      />
      <PageSuspense key={tab}>
      {tab === 'projects' && <ProjectsOverview />}
      {tab === 'contacts' && <AllContacts />}
      {tab === 'deals' && <AllDeals />}
      {tab === 'tasks' && <AllTasks />}
      {tab === 'docs' && <AgencyDocs />}
      {tab === 'clients' && (
        <>
          <Clients />
          <Slot name="agency.clients" />
        </>
      )}
      {tab === 'saas' && <SaasAdmin />}
      {tab === 'cloud' && cloud && <CloudConsole />}
      {tab === 'snapshots' && <Snapshots />}
      {tab === 'umzug' && <UmzugAssistent embedded />}
      {tab === 'domains' && <Domains />}
      {tab === 'branding' && (
        <>
          <BrandingSettings />
          <Slot name="agency.branding" />
        </>
      )}
      {tab === 'login' && <LoginSettings />}
      {tab === 'integrations' && (
        <AgencyIntegrationsHub>
          <Integrations />
          <OAuthApps />
          <MailAccounts />
          <MailboxAgencyCard />
          <SupabaseMirror />
          <TodoistSync />
          <OpenShortsSetup />
          <ComposioAgencySetup />
          <NangoAgencySetup />
          <CogneeAgencySetup />
        </AgencyIntegrationsHub>
      )}
      {tab === 'partner-links' && <PartnerLinks />}
      {tab === 'api' && <ApiAndMcp />}
      {tab === 'mcp-servers' && <McpServers agency />}
      {tab === 'ai-tools' && <AiTools agency />}
      {tab === 'ai-providers' && <AiConnections agency />}
      {tab === 'feedback' && <AgencyFeedback />}
      {tab === 'audit' && <AuditLog />}
      {tab === 'system' && (
        <>
          <SystemHealth />
          <Slot name="agency.system" />
        </>
      )}
      </PageSuspense>
    </>
  );
}
