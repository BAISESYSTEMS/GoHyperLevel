import { useState } from 'react';
import { ago, api, dt } from '../api';
import { Icon } from '../icons';
import { useSession } from '../session';
import { Badge, Copy, Empty, Field, Input, MergeHint, Modal, Select, Spinner, Tabs, Textarea, act, confirmAsk, toast, useLoad } from '../ui';
import { AgencyAiProvider } from './AiProvider';
import { SignupLink } from '../referrals';
import { tr, useT } from '../i18n';

/**
 * „KI-Werkzeuge verbinden“: Codex, Claude Code, Cursor (key + copy-paste setup), ChatGPT and Claude.ai
 * (OAuth, no key), connection test, keys with „zuletzt benutzt“, connected apps and – per sub-account –
 * GitHub for Codex. The same page exists for the agency (agency keys, admins only).
 */

const TOOLS: [string, string][] = [
  ['codex', 'Codex (CLI, IDE-Erweiterung)'],
  ['claude-code', 'Claude Code'],
  ['cursor', 'Cursor'],
  ['other', 'Anderes KI-Werkzeug'],
];
const TOOL_LABEL: Record<string, string> = { codex: 'Codex', 'claude-code': 'Claude Code', cursor: 'Cursor', other: 'Sonstiges' };

/** A copyable multi-line snippet. */
function Snippet({ text, label }: { text: string; label?: string }) {
  return (
    <div className="snippet">
      {label && <div className="snippet-label">{label}</div>}
      <pre>
        <code>{text}</code>
      </pre>
      <div className="snippet-copy">
        <Copy text={text} />
      </div>
    </div>
  );
}

export function codexToml(mcpUrl: string) {
  return `# ~/.codex/config.toml\n[mcp_servers.gohigh]\nurl = "${mcpUrl}"\nbearer_token_env_var = "GOHIGH_API_KEY"`;
}

function agentsMd(o: { brand: string; mcpUrl: string; agency: boolean; locName?: string; locId?: string }) {
  const t = tr('ai');
  const scope = o.agency
    ? t('Die Verbindung gilt für die ganze Agentur: jedes Projekt ist ein Sub-Account – die location_id kommt aus `ghl_list_projects`.')
    : t('Die Verbindung gilt nur für den Sub-Account „{locName}“ (location_id `{locId}`); andere Sub-Accounts sind nicht erreichbar.', { locName: o.locName ?? '', locId: o.locId ?? '' });
  return t(
    '## {brand} (CRM) über MCP\n\nDas CRM zu diesem Projekt läuft in {brand}. Der MCP-Server `gohigh` ({mcpUrl}) ist verbunden.\n{scope}\n\n- Projekt-Steckbrief zuerst lesen: `ghl_list_projects`, `ghl_get_project` (Ziele, Links, Repos, Kennzahlen).\n- Kontakte & Deals: `ghl_search_contacts`, `ghl_get_contact`, `ghl_upsert_contact`, `ghl_list_opportunities`, `ghl_create_opportunity`, `ghl_update_opportunity`.\n- Aufgaben: `ghl_list_tasks`, `ghl_create_task`, `ghl_complete_task`.\n- Posteingang: `ghl_list_conversations`, `ghl_get_conversation`; `ghl_send_message` verschickt echt – vorher fragen.\n- Inhalte: `ghl_create_social_post` und `ghl_create_blog_post` legen Entwürfe an.\n- Arbeit verknüpfen: diese Codex-Aufgabe bzw. Claude-Sitzung mit `ghl_update_project` (`codex_sessions` / `claude_sessions`) am Projekt eintragen.\n\nRegeln: Schreibende Werkzeuge wirken sofort und stehen im Protokoll. Den Schlüssel nie ins Repository schreiben – er liegt in der Umgebungsvariable `GOHIGH_API_KEY` (oder die Verbindung läuft per OAuth).',
    { brand: o.brand, mcpUrl: o.mcpUrl, scope },
  );
}

/** Copy-paste setup for every tool; with a fresh key it is filled in. */
function SetupGuide({ mcpUrl, apiKey, agency, tour }: { mcpUrl: string; apiKey?: string; agency: boolean; tour?: boolean }) {
  const t = useT('ai');
  const session = useSession();
  const [tab, setTab] = useState('codex');
  const key = apiKey || t('<DEIN-SCHLÜSSEL>');
  const loc = session.locations.find((l) => l.id === session.locationId);
  const brand = session.branding.name || 'HyperLevel';
  return (
    <div data-tour={tour ? 'ai-tools-setup' : undefined}>
      <Tabs
        tabs={[
          ['codex', 'Codex'],
          ['claude-code', t('Claude Code')],
          ['cursor', t('Cursor')],
          ['chatgpt', 'ChatGPT'],
          ['claude-ai', 'Claude.ai'],
          ['agents-md', 'AGENTS.md'],
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'codex' && (
        <>
          <p className="small">
            {t('Gilt für die')} <strong>Codex CLI</strong> {t('und die')} <strong>{t('Codex-Erweiterung')}</strong> {t('in VS Code, Cursor & Co. – beide lesen')} <code>~/.codex/config.toml</code>.
          </p>
          <Snippet label={t('1. In ~/.codex/config.toml eintragen')} text={codexToml(mcpUrl)} />
          {/* i18n-ignore (shell command, not translatable) */}
          <Snippet label={t('2. Schlüssel als Umgebungsvariable setzen (z. B. in ~/.zshrc oder ~/.bashrc)')} text={`export GOHIGH_API_KEY="${key}"`} />
          {/* i18n-ignore (shell command, not translatable) */}
          <Snippet label={t('Oder alles per Befehl')} text={`codex mcp add gohigh --url ${mcpUrl} --bearer-token-env-var GOHIGH_API_KEY`} />
          {/* i18n-ignore (shell command, not translatable) */}
          <Snippet label={t('Ohne Schlüssel (Anmeldung im Browser per OAuth)')} text={`codex mcp add gohigh --url ${mcpUrl}\ncodex mcp login gohigh`} />
          {/* i18n-ignore (command / code, not translatable) */}
          <p className="muted small">{t('Prüfen:')} <code>codex mcp list</code> {t('– in Codex fragt z. B. „Welche Aufgaben sind in {brand} offen?“.', { brand })}</p>
        </>
      )}
      {tab === 'claude-code' && (
        <>
          {/* i18n-ignore (shell command, not translatable) */}
          <Snippet label={t('Im Terminal')} text={`claude mcp add --transport http gohigh ${mcpUrl} --header "Authorization: Bearer ${key}"`} />
          <p className="muted small">
            {/* i18n-ignore (command / code, not translatable) */}
            {t('Mit')} <code>--scope project</code> {t('landet die Verbindung in')} <code>.mcp.json</code> {t('des Repos – dann den Schlüssel nicht einchecken. Ohne')} <code>--header</code> {t('meldet sich Claude Code per OAuth an (')}<code>/mcp</code> {t('→ „Authenticate“).')}
          </p>
        </>
      )}
      {tab === 'cursor' && (
        <>
          <Snippet label={t('~/.cursor/mcp.json (oder .cursor/mcp.json im Projekt)')} text={JSON.stringify({ mcpServers: { gohigh: { url: mcpUrl, headers: { Authorization: `Bearer ${key}` } } } }, null, 2)} />
          <p className="muted small">{t('Danach in Cursor unter Einstellungen → MCP den Server „gohigh“ einschalten. Projekt-Dateien mit Schlüssel nicht einchecken.')}</p>
        </>
      )}
      {tab === 'chatgpt' && (
        <ol className="steps small">
          <li>{t('ChatGPT → Einstellungen →')} <strong>{t('Apps & Konnektoren')}</strong> {t('→ Erweitert →')} <strong>{t('Entwicklermodus')}</strong>{t(' einschalten.')}</li>
          <li>
            {t('„Erstellen“ (Konnektor/App): Name')} <strong>{brand}</strong>{t(', MCP-Server-URL')} <code>{mcpUrl}</code>{t(', Authentifizierung')} <strong>OAuth</strong>.
          </li>
          <li>{t('ChatGPT öffnet die {brand}-Anmeldung: einloggen,', { brand })} {agency ? t('Agentur oder Sub-Account') : t('Sub-Account')} {t('wählen, „Zulassen“.')}</li>
          <li>{t('Im Chat über „+“ → Entwicklermodus den Konnektor auswählen. Getrennt wird hier unter „Verbundene Apps“.')}</li>
        </ol>
      )}
      {tab === 'claude-ai' && (
        <ol className="steps small">
          <li>{t('Claude.ai (oder Claude Desktop) → Einstellungen →')} <strong>{t('Konnektoren')}</strong> {t('→ „Benutzerdefinierten Konnektor hinzufügen“.')}</li>
          <li>
            {t('Name')} <strong>{brand}</strong>{t(', URL')} <code>{mcpUrl}</code> {t('– ohne Client-ID/Secret (die App registriert sich selbst).')}
          </li>
          <li>{t('„Verbinden“ → {brand}-Anmeldung →', { brand })} {agency ? t('Agentur oder Sub-Account') : t('Sub-Account')} {t('wählen → „Zulassen“.')}</li>
          <li>{t('Im Chat unter „Suchen und Werkzeuge“ den Konnektor einschalten.')}</li>
        </ol>
      )}
      {tab === 'agents-md' && (
        <>
          <p className="small">{t('In die')} <code>AGENTS.md</code> {t('(Codex) oder')} <code>CLAUDE.md</code> {t('(Claude Code) deiner Repos – damit der Agent weiß, was die {brand}-Werkzeuge können:', { brand })}</p>
          <Snippet text={agentsMd({ brand, mcpUrl, agency, locName: loc?.name, locId: loc?.id })} />
        </>
      )}
    </div>
  );
}

function TestResult({ r }: { r: any }) {
  const t = useT('ai');
  if (!r) return null;
  return r.ok ? (
    <p className="ai-test ok">
      <Icon name="ok" /> {t('Verbunden mit')} {r.server} {t('· Protokoll')} {r.protocol} · {r.tools} {t('Werkzeuge (')}{r.sample.slice(0, 4).join(', ')} …) · {r.ms} ms
    </p>
  ) : (
    <p className="ai-test err">
      {t('Fehler bei')} {r.step}: {r.error}
    </p>
  );
}

function TestConnection({ agency }: { agency: boolean }) {
  const t = useT('ai');
  const [key, setKey] = useState('');
  const [res, setRes] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  return (
    <div className="card" data-tour="ai-tools-test">
      <h2>{t('Verbindung testen')}</h2>
      <p className="muted small">{t('Schickt mit dem Schlüssel ein echtes MCP-„initialize“ und „tools/list“ an diese Instanz – genau wie Codex oder Claude Code.')}</p>
      <div className="row">
        <div className="grow">
          <Input type="password" autoComplete="off" value={key} onChange={setKey} placeholder={agency ? t('pghla_… oder pghl_…') : 'pghl_…'} />
        </div>
        <button
          className="btn secondary"
          disabled={!key.trim() || busy}
          onClick={async () => {
            setBusy(true);
            setRes(await act(() => api.post(agency ? '/api/agency/ai-tools/test' : '/api/ai-tools/test', { key: key.trim() })));
            setBusy(false);
          }}
        >
          {t('Testen')}
        </button>
      </div>
      <TestResult r={res} />
    </div>
  );
}

function NewKeyModal({ created, mcpUrl, agency, onClose }: { created: any; mcpUrl: string; agency: boolean; onClose: () => void }) {
  const t = useT('ai');
  const [res, setRes] = useState<any>(null);
  return (
    <Modal title={t('{name} – jetzt einrichten', { name: String(created.name) })} onClose={onClose} wide>
      <p>
        {t('Der Schlüssel wird')} <strong>{t('nur dieses eine Mal')}</strong> {t('angezeigt – gleich einrichten oder im Passwort-Manager speichern.')}{' '}
        {agency ? (created.scope === 'read' ? <Badge>{t('Agentur · nur lesen')}</Badge> : <Badge tone="purple">{t('Agentur · lesen & schreiben')}</Badge>) : <Badge tone="blue">{t('nur dieser Sub-Account')}</Badge>}
      </p>
      <Snippet text={created.key} />
      <p>
        <button className="btn secondary" onClick={async () => setRes(await act(() => api.post(agency ? '/api/agency/ai-tools/test' : '/api/ai-tools/test', { key: created.key })))}>
          {t('Verbindung testen')}
        </button>
      </p>
      <TestResult r={res} />
      <SetupGuide mcpUrl={mcpUrl} apiKey={created.key} agency={agency} />
    </Modal>
  );
}

export function AiTools({ agency = false }: { agency?: boolean }) {
  const t = useT('ai');
  const session = useSession();
  const base = agency ? '/api/agency/ai-tools' : '/api/ai-tools';
  const data = useLoad(() => api.get<any>(base), [session.locationId, agency]);
  const [tool, setTool] = useState('codex');
  const [label, setLabel] = useState('');
  const [scope, setScope] = useState('write');
  const [created, setCreated] = useState<any>(null);
  if (!data.data) return data.error ? <Empty>{data.error}</Empty> : <Spinner />;
  const d = data.data;
  const loc = session.locations.find((l) => l.id === session.locationId);
  const brand = session.branding.name || 'HyperLevel';
  return (
    <div className="ai-tools">
      <div className="card ai-tools-intro" data-tour="ai-tools-intro">
        <Icon name="aiTools" size={22} />
        <div className="grow">
          <h2>{t('KI-Werkzeuge verbinden')}</h2>
          <p className="muted small">
            {agency
              ? t('Codex, Claude Code, Cursor, ChatGPT oder Claude.ai arbeiten direkt mit {brand}: alle Projekte, Kontakte, Deals, Aufgaben, Posteingang, Berichte. Agentur-Schlüssel gelten für alle Sub-Accounts.', { brand })
              : t('Codex, Claude Code, Cursor, ChatGPT oder Claude.ai arbeiten direkt mit „{v0}“: Kontakte, Deals, Aufgaben, Posteingang, Inhalte – nur dieser Sub-Account. Jede Änderung steht im Protokoll.', { v0: loc?.name ?? t('diesem Sub-Account') })}
          </p>
          <div className="ai-tools-url">
            <span className="muted small">{t('MCP-Adresse')}</span>
            <code>{d.mcp_url}</code>
            <Copy text={d.mcp_url} />
          </div>
        </div>
      </div>

      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="card" style={{ flex: '1 1 340px' }} data-tour="ai-tools-new">
          <h2>
            <Icon name="key" size={18} /> {t('Mit Schlüssel: Codex, Claude Code, Cursor')}
          </h2>
          <p className="muted small">{t('Ein Klick erzeugt einen eigenen Schlüssel je Werkzeug und Gerät – so siehst du, was wann benutzt wurde, und kannst einzeln widerrufen.')}</p>
          <div className="grid2">
            <Field label={t('Werkzeug')}>
              <Select value={tool} onChange={setTool} options={TOOLS.map(([v, l]) => [v, t(l)])} />
            </Field>
            <Field label={t('Gerät / Zweck')}>
              <Input value={label} onChange={setLabel} placeholder={t('z. B. Laptop')} maxLength={60} />
            </Field>
          </div>
          {agency && (
            <Field label={t('Rechte')} hint={t('Agentur-Schlüssel gelten für alle Sub-Accounts.')}>
              <Select value={scope} onChange={setScope} options={[['write', t('Lesen & schreiben')], ['read', t('Nur lesen')]]} />
            </Field>
          )}
          <button
            className="btn"
            data-tour="ai-tools-create"
            onClick={async () => {
              const r = await act(() => api.post(`${base}/keys`, { tool, label: label.trim() || 'Laptop', ...(agency ? { scope } : {}) })); // i18n-ignore (stored default key label)
              if (r) {
                setCreated(r);
                setLabel('');
                data.reload();
              }
            }}
          >
            {agency ? t('Agentur-Schlüssel erzeugen') : t('Schlüssel erzeugen')}
          </button>
          {!agency && <p className="muted small">{t('Der Schlüssel gilt nur für diesen Sub-Account.')}{session.user.role === 'admin' ? (' ' + t('Agentur-Schlüssel für alle Sub-Accounts gibt es unter Agentur → KI-Werkzeuge.')) : ''}</p>}
        </div>
        <div className="card" style={{ flex: '1 1 340px' }} data-tour="ai-tools-oauth">
          <h2>
            <Icon name="consent" size={18} /> {t('Ohne Schlüssel: ChatGPT & Claude.ai')}
          </h2>
          <p className="muted small">
            {/* i18n-ignore (command / code, not translatable) */}
            {t('ChatGPT (Konnektoren im Entwicklermodus), Claude.ai-Konnektoren und')} <code>codex mcp login</code> {t('melden sich per')} <strong>OAuth</strong> {t('an: einfach die MCP-Adresse eintragen, dann öffnet sich die {brand}-Anmeldung. Dort wählst du', { brand })}
            {agency ? t('den Sub-Account oder die ganze Agentur') : t('den Sub-Account')} {t('und ob die App nur lesen darf.')}
          </p>
          <p className="muted small">{t('Zugänge laufen nach einer Stunde ab und werden von der App erneuert; trennen kannst du jederzeit unten unter „Verbundene Apps“.')}</p>
        </div>
      </div>

      <div className="card">
        <h2>{t('Einrichtung')}</h2>
        <SetupGuide mcpUrl={d.mcp_url} agency={agency} tour />
      </div>

      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="card" style={{ flex: '1 1 380px' }} data-tour="ai-tools-keys">
          <h2>{t('Schlüssel')}</h2>
          {d.keys.length ? (
            <div className="table-wrap">
              <table className="t">
                <tbody>
                  {d.keys.map((k: any) => (
                    <tr key={k.id}>
                      <td>
                        <strong>{k.name}</strong> {k.tool && <Badge tone="blue">{t(TOOL_LABEL[k.tool] ?? k.tool)}</Badge>} {agency && <Badge tone={k.scope === 'read' ? 'gray' : 'purple'}>{k.scope === 'read' ? t('lesen') : t('schreiben')}</Badge>}
                        <div className="muted small">
                          <span className="mono">{k.prefix}…</span> {t('· angelegt {v0} · zuletzt benutzt', { v0: dt(k.created_at) })} {k.last_used_at ? ago(k.last_used_at) : t('nie')}
                        </div>
                      </td>
                      <td className="actions">
                        <button className="btn small ghost" onClick={async () => confirmAsk(t('Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugang.', { name: String(k.name) })) && (await act(() => api.del(`${base}/keys/${k.id}`), t('Widerrufen'))) && data.reload()}>
                          {t('Widerrufen')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty>{t('Noch keine Schlüssel.')}</Empty>
          )}
        </div>
        <div className="card" style={{ flex: '1 1 380px' }} data-tour="ai-tools-apps">
          <h2>{t('Verbundene Apps (OAuth)')}</h2>
          {d.apps.length ? (
            <div className="table-wrap">
              <table className="t">
                <tbody>
                  {d.apps.map((a: any) => (
                    <tr key={a.id}>
                      <td>
                        <strong>{a.client_name}</strong> <Badge tone={a.access === 'read' ? 'gray' : 'purple'}>{a.access === 'read' ? t('nur lesen') : t('lesen & schreiben')}</Badge>
                        <div className="muted small">
                          {a.known ?? a.redirect_host} {t('· freigegeben von')} {a.user_name} {t('{v0} · zuletzt benutzt', { v0: ago(a.created_at) })} {a.last_used_at ? ago(a.last_used_at) : t('nie')}
                        </div>
                      </td>
                      <td className="actions">
                        <button className="btn small ghost" onClick={async () => confirmAsk(t('„{client_name}“ trennen? Die App verliert sofort den Zugang.', { client_name: String(a.client_name) })) && (await act(() => api.del(`${base}/apps/${a.id}`), t('Getrennt'))) && data.reload()}>
                          {t('Trennen')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty>{t('Noch keine App per OAuth verbunden.')}</Empty>
          )}
        </div>
      </div>

      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 380px' }}>
          <TestConnection agency={agency} />
        </div>
        <div style={{ flex: '1 1 380px' }}>{agency ? <AgencyAiProvider /> : <GithubCodex />}</div>
      </div>

      {created && <NewKeyModal created={created} mcpUrl={d.mcp_url} agency={agency} onClose={() => setCreated(null)} />}
    </div>
  );
}

/** GitHub token + default repository for the workflow action „GitHub-Issue für Codex anlegen“. */
export function GithubCodex() {
  const t = useT('ai');
  const s = useLoad(() => api.get<any>('/api/github-codex/settings'), []);
  const [token, setToken] = useState('');
  const [repo, setRepo] = useState<string | null>(null);
  if (!s.data) return s.error ? <Empty>{s.error}</Empty> : <Spinner />;
  const save = async (patch: any) => {
    const r = await act(() => api.put('/api/github-codex/settings', patch), t('Gespeichert'));
    if (r) (s.setData(r), setToken(''), setRepo(null));
  };
  return (
    <div className="card" data-tour="ai-tools-github">
      <h2>
        <Icon name="github" size={18} /> {t('GitHub für Codex')} <SignupLink id="github" />
      </h2>
      <p className="muted small">
        {/* i18n-ignore (command / code, not translatable) */}
        {t('Für die Workflow-Aktion „GitHub-Issue für Codex anlegen“: Sie legt ein Issue mit dem Kontext des Kontakts und einer Zeile')} <code>@codex …</code> {t('an – Codex übernimmt es als Aufgabe. Im Repository muss die Codex-GitHub-Integration eingeschaltet sein.')}
      </p>
      <Field label={t('GitHub-Token')} hint={t('Fein granularer Token mit „Issues: lesen & schreiben“ für die gewünschten Repositories. Wird verschlüsselt gespeichert und nie wieder angezeigt.')}>
        {s.data.token_set && !token ? (
          <div className="row" style={{ alignItems: 'center' }}>
            <Badge tone="green">{t('hinterlegt {hint}', { hint: s.data.token_hint ?? '' })}</Badge>
            <button className="btn small secondary" onClick={() => setToken(' ')}>
              {t('Ersetzen')}
            </button>
            <button className="btn small secondary" onClick={() => confirmAsk(t('Token entfernen?')) && save({ token: null })}>
              {t('Entfernen')}
            </button>
          </div>
        ) : (
          <Input type="password" autoComplete="off" value={token.trim()} onChange={setToken} placeholder="github_pat_…" />
        )}
      </Field>
      <Field label={t('Standard-Repository')}>
        <Input value={repo ?? s.data.default_repo} onChange={setRepo} placeholder={t('besitzer/repository')} />
      </Field>
      <div className="row">
        <button className="btn" onClick={() => save({ ...(token.trim() ? { token: token.trim() } : {}), ...(repo !== null ? { default_repo: repo } : {}) })}>
          {t('Speichern')}
        </button>
        <button
          className="btn secondary"
          disabled={!s.data.token_set}
          onClick={async () => {
            const r = await act(() => api.post('/api/github-codex/test', {}));
            if (r) toast(t('Zugriff ok: {repo}', { repo: String(r.repo) }));
          }}
        >
          {t('Zugriff prüfen')}
        </button>
      </div>
    </div>
  );
}

/** Workflow step „GitHub-Issue für Codex anlegen“. */
export function GithubIssueStep({ step, set }: { step: any; set: (p: any) => void }) {
  const t = useT('ai');
  const s = useLoad(() => api.get<any>('/api/github-codex/settings'), []);
  return (
    <>
      {s.data && !s.data.token_set && <p className="muted small">{t('Erst unter Einstellungen → KI-Werkzeuge → „GitHub für Codex“ einen Token hinterlegen.')}</p>}
      <Field label={t('Repository')} hint={t('besitzer/name – leer = Standard{v0}. Codex muss dort per GitHub-Integration aktiv sein.', { v0: s.data?.default_repo ? ` (${s.data.default_repo})` : '' })}>
        <Input value={step.repo} onChange={(v) => set({ repo: v })} placeholder={s.data?.default_repo || 'acme/website'} />
      </Field>
      <Field label={t('Titel')}>
        <Input value={step.title} onChange={(v) => set({ title: v })} placeholder={t('Fehler gemeldet von {{contact.first_name}}')} />
      </Field>
      <Field label={t('Beschreibung (optional)')} hint={t('Kontakt, E-Mail, Firma und ein Link zum Kontakt werden automatisch angehängt.')}>
        <Textarea value={step.body} onChange={(v) => set({ body: v })} rows={4} />
      </Field>
      <Field label={t('Coding-Agent')}>
        <Select value={step.agent ?? 'codex'} onChange={(v) => set({ agent: v })} options={[['codex', '@codex'], ['claude', '@claude']]} />
      </Field>
      <Field label={t('Auftrag an den Agenten')} hint={t('Steht im Issue als Zeile „@codex …“ bzw. „@claude …“ – der Agent übernimmt das Issue dann als Aufgabe.')}>
        <Textarea value={step.prompt} onChange={(v) => set({ prompt: v })} rows={3} placeholder={t('Bitte den Fehler finden, beheben und einen Pull Request öffnen.')} />
      </Field>
      <Field label={t('Labels (optional, mit Komma)')}>
        <Input value={step.labels} onChange={(v) => set({ labels: v })} placeholder={t('bug, kunde')} />
      </Field>
      <MergeHint />
    </>
  );
}
