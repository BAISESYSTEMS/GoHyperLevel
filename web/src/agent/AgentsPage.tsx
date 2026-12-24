import { Suspense, useState } from 'react';
import { Bot, Download, Laptop, MessageSquare, Plus, Upload } from 'lucide-react';
import { ago, api, dt } from '../api';
import { Icon } from '../icons';
import { useSession, can } from '../session';
import { Slot } from '../slots';
import { Badge, Check, CodeBox, Copy, Empty, Field, Input, Modal, PageHead, Select, Spinner, Stat, Tabs, Textarea, act, confirmAsk, navigate, toast, useLoad } from '../ui';
import { AgentEditor } from './AgentEditor';
import { toolSummary } from './context';
import { MODE_LABEL } from './Panel';
import { AiConnections } from '../pages/AiConnections';
import { lazyPages } from '../lazy';
import './agent.css';
import { SortableGrid } from '../sortable/Sortable';
import { intlLocale, useT } from '../i18n';

// "Mit KI erstellen" (docs/agent.md#build-with-ai) – a chunk of its own.
const { AgentAiCreate } = lazyPages(() => import('./AgentAiCreate'), 'AgentAiCreate');

/**
 * „KI-Agenten“: your own AI co-workers (like Custom GPTs) with a template gallery, approvals from
 * automations, how to use HyperLevel from ChatGPT/Claude with your subscription (connector, Custom GPT
 * actions, local bridge), models (KI-Anbieter) and usage.
 */

const openAgent = (agentId: string | null, prompt?: string) => window.dispatchEvent(new CustomEvent('pghl:agent', { detail: { agentId, prompt, reload: true } }));
const VIS: Record<string, string> = { private: 'Nur ich', team: 'Agentur-Team', location: 'Alle im Sub-Account' };

function AgentList() {
  const tx = useT('agents');
  const list = useLoad(() => api.get<any[]>('/api/agents'), []);
  const boot = useLoad(() => api.get('/api/agent/bootstrap'), []);
  const [edit, setEdit] = useState<any | null>(null);
  const [importing, setImporting] = useState(false);
  const [aiCreate, setAiCreate] = useState(false);
  const download = async (a: any) => {
    const data = await act(() => api.get(`/api/agents/${a.id}/export`));
    if (!data) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${a.name.replace(/[^\wäöüÄÖÜß-]+/g, '-')}.agent.json`;
    link.click();
    URL.revokeObjectURL(url);
  };
  if (!list.data) return <Spinner />;
  const d = boot.data?.default_agent;
  return (
    <>
      <div className="row" style={{ marginBottom: 14 }}>
        <button className="btn" onClick={() => setEdit({})} data-tour="agents-new">
          <Plus size={15} /> {tx('Neuer Agent')}
        </button>
        <button className="btn ai" onClick={() => setAiCreate(true)} data-tour="agents-ai">
          <Icon name="ai" size={15} /> {tx('Mit KI erstellen')}
        </button>
        <button className="btn secondary" onClick={() => navigate('agents/templates')}>
          {tx('Aus Vorlage')}
        </button>
        <button className="btn secondary" onClick={() => setImporting(true)}>
          <Upload size={15} /> {tx('Importieren')}
        </button>
      </div>
      {boot.data && !boot.data.connection && !(boot.data.models ?? []).length && (
        <div className="card" style={{ marginBottom: 14 }}>
          <strong>{tx('Noch kein KI-Modell verbunden.')}</strong> {tx('Trag unter')} <a href="/app/settings/ai-providers" onClick={(e) => (e.preventDefault(), navigate('settings/ai-providers'))}>{tx('KI-Anbieter (BYOK)')}</a> {tx('einen Schlüssel ein – OpenAI, Anthropic, Gemini, OpenRouter, Groq, Mistral, ein lokales Modell (Ollama) … – oder nutze dein ChatGPT/Claude-Abo über die')} <a href="/app/agents/bridge" onClick={(e) => (e.preventDefault(), navigate('agents/bridge'))}>{tx('Bridge')}</a>.
        </div>
      )}
      <SortableGrid id="agents-list" className="agents-grid" data-tour="agents-list">
        {d && (
          <div className="card">
            <div className="agent-card-head">
              <span className="agent-card-avatar">{d.emoji}</span>
              <div>
                <h3>{d.name}</h3>
                <span className="muted small">{tx('Eingebaut · {v0}', { v0: tx(MODE_LABEL[d.mode]) })}</span>
              </div>
            </div>
            <div className="agent-card-desc">{d.description}</div>
            <div className="agent-card-actions">
              <button className="btn small" onClick={() => openAgent(null)}>
                <MessageSquare size={13} /> {tx('Chat')}
              </button>
            </div>
          </div>
        )}
        {list.data.map((a) => (
          <div key={a.id} className="card" data-tour="agent-card">
            <div className="agent-card-head">
              <span className="agent-card-avatar" style={a.color ? { background: `${a.color}22` } : undefined}>
                {a.emoji}
              </span>
              <div style={{ minWidth: 0 }}>
                <h3>{a.name}</h3>
                <span className="muted small">
                  {tx(MODE_LABEL[a.mode])} · {tx(VIS[a.visibility])}
                  {a.owner_id !== undefined && !a.can_edit ? (' ' + tx('· von {owner}', { owner: String(a.owner) })) : ''}
                </span>
              </div>
            </div>
            <div className="agent-card-desc">{a.description || <span className="muted">{tx('Keine Rolle beschrieben.')}</span>}</div>
            <div className="row small muted">
              {a.schedules?.length ? <Badge tone="blue">{a.schedules.length} {tx('Zeitplan')}</Badge> : null}
              {a.responder?.enabled ? <Badge tone="purple">{tx('Auto-Antwort:')} {a.responder.channels.join(', ')}</Badge> : null}
              {a.tools ? <Badge>{a.tools.length} {tx('Werkzeuge')}</Badge> : <Badge>{tx('alle Werkzeuge')}</Badge>}
            </div>
            <div className="agent-card-actions">
              <button className="btn small" onClick={() => openAgent(a.id)}>
                <MessageSquare size={13} /> {tx('Chat')}
              </button>
              {a.can_edit && (
                <button className="btn small secondary" onClick={() => setEdit(a)}>
                  {tx('Bearbeiten')}
                </button>
              )}
              <button
                className="btn small secondary"
                onClick={async () => {
                  const c = await act(() => api.post(`/api/agents/${a.id}/clone`), tx('Kopie angelegt'));
                  if (c) void list.reload();
                }}
              >
                {tx('Klonen')}
              </button>
              <button className="btn small ghost" title={tx('Als JSON exportieren')} onClick={() => void download(a)}>
                <Download size={13} />
              </button>
              {a.can_edit && (
                <button
                  className="btn small ghost"
                  onClick={async () => {
                    if (confirmAsk(tx('„{name}“ löschen?', { name: String(a.name) })) && (await act(() => api.del(`/api/agents/${a.id}`), tx('Gelöscht')))) void list.reload();
                  }}
                >
                  {tx('Löschen')}
                </button>
              )}
            </div>
          </div>
        ))}
      </SortableGrid>
      {!list.data.length && <Empty>{tx('Noch keine eigenen Agenten. Leg einen an oder nimm eine Vorlage – z. B. „Vertriebs-Assistent“ oder „Support-Agent“.')}</Empty>}
      {edit && (
        <AgentEditor
          agent={edit}
          onClose={() => setEdit(null)}
          onSaved={() => {
            setEdit(null);
            void list.reload();
            window.dispatchEvent(new CustomEvent('pghl:agent-changed'));
          }}
        />
      )}
      {aiCreate && (
        <Suspense fallback={null}>
          <AgentAiCreate onClose={() => setAiCreate(false)} onCreated={(a) => (setAiCreate(false), void list.reload(), setEdit(a))} />
        </Suspense>
      )}
      {importing && <ImportAgent onClose={() => setImporting(false)} onDone={() => (setImporting(false), void list.reload())} />}
    </>
  );
}

function ImportAgent({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  const tx = useT('agents');
  const [text, setText] = useState('');
  return (
    <Modal
      title={tx('Agent importieren')}
      onClose={onClose}
      footer={
        <button
          className="btn"
          disabled={!text.trim()}
          onClick={async () => {
            let data: any;
            try {
              data = JSON.parse(text);
            } catch {
              return toast(tx('Das ist kein gültiges JSON.'));
            }
            if (await act(() => api.post('/api/agents/import', data), tx('Importiert'))) onDone();
          }}
        >
          {tx('Importieren')}
        </button>
      }
    >
      <Field label={tx('Exportierte Datei (.agent.json)')}>
        <input type="file" accept=".json,application/json" onChange={async (e) => setText((await e.target.files?.[0]?.text()) ?? '')} />
      </Field>
      <Field label={tx('… oder JSON einfügen')}>
        <Textarea value={text} onChange={setText} rows={8} />
      </Field>
      <p className="muted small">{tx('Sichtbarkeit, Modell-Verbindung und Auto-Antwort werden nicht übernommen – der Agent ist erst einmal privat.')}</p>
    </Modal>
  );
}

function Templates() {
  const tx = useT('agents');
  const list = useLoad(() => api.get<any[]>('/api/agents/templates'), []);
  const [edit, setEdit] = useState<any | null>(null);
  if (!list.data) return <Spinner />;
  return (
    <>
      <p className="muted">{tx('Fertige KI-Mitarbeiter mit passenden Werkzeugen, Anweisungen und Startfragen. Danach kannst du alles anpassen.')}</p>
      <div className="agents-grid" data-tour="agents-templates">
        {list.data.map((t) => (
          <div key={t.key} className="card agent-template" style={{ ['--tpl' as any]: t.color }}>
            <div className="agent-card-head">
              <span className="agent-card-avatar">{t.emoji}</span>
              <div>
                <h3>{t.name}</h3>
                <span className="muted small">{tx(MODE_LABEL[t.mode])}</span>
              </div>
            </div>
            <div className="agent-card-desc">{t.description}</div>
            {t.suggestion && <div className="small muted">{tx('Idee:')} {t.suggestion}</div>}
            <div className="agent-card-actions">
              <button
                className="btn small"
                data-tour="template-use"
                onClick={async () => {
                  const a = await act(() => api.post('/api/agents', { template: t.key }), tx('„{name}“ angelegt', { name: String(t.name) }));
                  if (a) setEdit(a);
                }}
              >
                {tx('Verwenden')}
              </button>
            </div>
          </div>
        ))}
      </div>
      {edit && <AgentEditor agent={edit} onClose={() => (setEdit(null), navigate('agents'))} onSaved={() => (setEdit(null), navigate('agents'))} />}
    </>
  );
}

function Approvals() {
  const tx = useT('agents');
  const tool = useT('agenttools');
  const list = useLoad(() => api.get<any[]>('/api/agent/approvals'), []);
  if (!list.data) return <Spinner />;
  return (
    <>
      <p className="muted">{tx('Wenn Agenten automatisch laufen (Workflows, Zeitpläne, MCP), führen sie nichts aus, was eine Bestätigung braucht – es landet hier. Du siehst genau, was passieren würde.')}</p>
      {!list.data.length && <Empty>{tx('Nichts wartet auf dich.')}</Empty>}
      {list.data.map((p) => (
        <div key={p.id} className="card agent-confirm" style={{ marginBottom: 10 }}>
          <div className="agent-confirm-head">
            {p.agent} · {ago(p.created_at)}
          </div>
          <div className="agent-confirm-title">{toolSummary(tool, p.summary)}</div>
          <dl className="agent-args">
            {Object.entries(p.args ?? {}).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{typeof v === 'string' ? v : JSON.stringify(v)}</dd>
              </div>
            ))}
          </dl>
          <div className="row">
            <button className="btn" onClick={async () => (await act(() => api.post(`/api/agent/approvals/${p.id}`, { approve: true }), tx('Ausgeführt'))) && list.reload()}>
              {tx('Ausführen')}
            </button>
            <button className="btn secondary" onClick={async () => (await act(() => api.post(`/api/agent/approvals/${p.id}`, { approve: false }), tx('Abgelehnt'))) && list.reload()}>
              {tx('Ablehnen')}
            </button>
          </div>
        </div>
      ))}
    </>
  );
}

const LEGAL =
  'ChatGPT- und Claude-Abos (Plus, Pro, Max) sind für die persönliche Nutzung in den Apps der Anbieter gedacht. HyperLevel nutzt sie nur auf den offiziellen Wegen: als Werkzeug in ChatGPT/Claude (Konnektor, Custom GPT) oder über die offiziellen CLIs auf deinem eigenen Rechner. HyperLevel speichert keine Abo-Zugangsdaten. Für Automationen, Teams und Kunden bitte API-Schlüssel (KI-Anbieter) nutzen.';

function ConnectInfo() {
  const tx = useT('agents');
  const tool = useT('agenttools');
  const session = useSession();
  const info = useLoad(() => api.get('/api/agent/connect'), []);
  const keys = useLoad(() => api.get<any[]>('/api/agent/gpt-actions/keys'), []);
  const tools = useLoad(() => api.get<any[]>('/api/agent/gpt-actions/tools'), []);
  const [creating, setCreating] = useState(false);
  const [sel, setSel] = useState<string[] | null>(null);
  const [allowWrite, setAllowWrite] = useState(false);
  const [name, setName] = useState('Mein HyperLevel-GPT');
  const [fresh, setFresh] = useState<any>(null);
  if (!info.data) return <Spinner />;
  const i = info.data;
  const chosen = sel ?? (tools.data ?? []).filter((t) => t.default).map((t) => t.name);
  return (
    <>
      <div className="card" data-tour="agent-connector">
        <h2>{tx('1. HyperLevel als Werkzeug in ChatGPT oder Claude (empfohlen)')}</h2>
        <p>
          {tx('Du chattest in')} <strong>ChatGPT</strong> {tx('oder')} <strong>{tx('Claude.ai')}</strong> {tx('mit deinem eigenen Abo – HyperLevel ist dort ein Konnektor (MCP, Anmeldung per OAuth). Die Einrichtung steht auf der Seite')}{' '}
          <a href={`/app/${i.ai_tools_page}`} onClick={(e) => (e.preventDefault(), navigate(i.ai_tools_page))}>
            {tx('KI-Werkzeuge')}
          </a>
          .
        </p>
        <Field label={tx('Konnektor-Adresse (MCP-Server)')}>
          <CodeBox text={i.mcp_url} />
        </Field>
        <ol className="agent-steps small">
          <li>{tx('ChatGPT: Einstellungen → Apps & Konnektoren → Entwicklermodus → „Erstellen“ → URL einfügen, Authentifizierung OAuth.')}</li>
          <li>{tx('Claude.ai: Einstellungen → Konnektoren → „Benutzerdefinierten Konnektor hinzufügen“ → URL einfügen.')}</li>
          <li>{tx('Bei HyperLevel anmelden, Sub-Account wählen, „Zulassen“ – fertig. Die KI kann dann Kontakte suchen, Deals pflegen, Aufgaben anlegen … mit deinen Rechten.')}</li>
        </ol>
        {!i.oauth && <p className="muted small">{tx('Hinweis: Auf diesem Server ist OAuth für MCP nicht aktiv – dann mit einem Schlüssel (KI-Werkzeuge) verbinden.')}</p>}
      </div>
      <div className="card" data-tour="agent-gpt-actions">
        <h2>{tx('2. Eigener Custom GPT mit HyperLevel-Aktionen')}</h2>
        <p className="small">{tx('In ChatGPT unter „GPTs erstellen“ → Konfigurieren → „Aktion erstellen“: das Schema per URL importieren, Authentifizierung „API-Schlüssel“ → Typ „Bearer“ und den Schlüssel von hier eintragen. ChatGPT fragt vor jeder Aktion, die etwas ändert.')}</p>
        {!i.gpt_actions.enabled && <p className="muted">{tx('Custom-GPT-Aktionen sind für diese Agentur ausgeschaltet.')}</p>}
        {fresh && (
          <div className="card" style={{ background: 'var(--brand-soft)' }}>
            <strong>{tx('Schlüssel – wird nur jetzt angezeigt:')}</strong>
            <CodeBox text={fresh.key} />
            <Field label={tx('Schema-URL für „Aus URL importieren“')}>
              <CodeBox text={fresh.openapi_url} />
            </Field>
          </div>
        )}
        {i.gpt_actions.enabled && (
          <button className="btn small" onClick={() => setCreating(true)}>
            {tx('Schlüssel & Schema anlegen')}
          </button>
        )}
        {!!keys.data?.length && (
          <table className="agent-table-plain" style={{ marginTop: 10 }}>
            <thead>
              <tr>
                <th>{tx('Name')}</th>
                <th>{tx('Werkzeuge')}</th>
                <th>{tx('Rechte')}</th>
                <th>{tx('Zuletzt')}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {keys.data.map((k) => (
                <tr key={k.id}>
                  <td>
                    {k.name} <span className="muted small">{k.prefix}…</span>
                  </td>
                  <td>{k.tools.length}</td>
                  <td>{k.allow_sensitive ? tx('auch versenden') : k.allow_write ? tx('lesen & ändern') : tx('nur lesen')}</td>
                  <td>{k.last_used_at ? ago(k.last_used_at) : '–'}</td>
                  <td>
                    <Copy text={k.openapi_url} label={tx('Schema-URL')} />{' '}
                    <button className="btn small ghost" onClick={async () => confirmAsk(tx('Schlüssel löschen? Der GPT verliert den Zugriff.')) && (await act(() => api.del(`/api/agent/gpt-actions/keys/${k.id}`))) && keys.reload()}>
                      {tx('Löschen')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {creating && (
          <Modal
            title={tx('Schlüssel für einen Custom GPT')}
            onClose={() => setCreating(false)}
            wide
            footer={
              <button
                className="btn"
                onClick={async () => {
                  const r = await act(() => api.post('/api/agent/gpt-actions/keys', { name, tools: chosen, allow_write: allowWrite }));
                  if (r) {
                    setFresh(r);
                    setCreating(false);
                    void keys.reload();
                  }
                }}
              >
                {tx('Anlegen')}
              </button>
            }
          >
            <Field label={tx('Name')}>
              <Input value={name} onChange={setName} />
            </Field>
            <Check checked={allowWrite} onChange={setAllowWrite} label={tx('Darf ändern (Kontakte, Aufgaben, Deals …) – sonst nur lesen')} />
            <p className="muted small">{tx('Höchstens')} {i.gpt_actions.max_operations} {tx('Aktionen (Grenze von ChatGPT). Versenden/Löschen gibt nur ein Agentur-Admin frei.')}</p>
            <div className="agent-tool-groups">
              {Object.entries(
                (tools.data ?? []).reduce((m: Record<string, any[]>, t) => ((m[t.group] ??= []).push(t), m), {}),
              ).map(([g, list]) => (
                <div key={g} className="agent-tool-group">
                  <div className="agent-tool-group-head">{tool(g)}</div>
                  {(list as any[]).map((t) => (
                    <Check key={t.name} checked={chosen.includes(t.name)} onChange={(v) => setSel(v ? [...chosen, t.name].slice(0, i.gpt_actions.max_operations) : chosen.filter((x) => x !== t.name))} label={<span>{tool(t.title)}{t.klass !== 'read' && <span className={`agent-klass k-${t.klass}`}>{t.klass === 'sensitive' ? tx('versendet') : tx('ändert')}</span>}</span>} />
                  ))}
                </div>
              ))}
            </div>
          </Modal>
        )}
      </div>
      <div className="card">
        <h2>{tx('3. Mit deinem Abo direkt hier im Chat')}</h2>
        <p className="small">
          {tx('Experimentell: Die')} <a href="/app/agents/bridge" onClick={(e) => (e.preventDefault(), navigate('agents/bridge'))}>{tx('lokale Bridge')}</a> {tx('startet Codex CLI (ChatGPT-Abo) oder Claude Code (Claude-Abo) auf deinem Rechner und streamt die Antwort in diesen Chat.')}
        </p>
      </div>
      <p className="agent-legal">{tx(LEGAL)}</p>
      {session.user.role === 'admin' && <AgencySwitches />}
    </>
  );
}

function AgencySwitches() {
  const tx = useT('agents');
  const s = useLoad(() => api.get('/api/agent/agency-settings'), []);
  if (!s.data) return null;
  const save = async (patch: any) => {
    const r = await act(() => api.put('/api/agent/agency-settings', patch), tx('Gespeichert'));
    if (r) s.setData(r);
  };
  return (
    <div className="card">
      <h3>{tx('Für die ganze Agentur (Admin)')}</h3>
      <Check checked={!!s.data.bridge_enabled} onChange={(v) => void save({ bridge_enabled: v })} label={tx('Lokale Bridge erlauben (experimentell)')} tour="agent-bridge-toggle" />
      <Check checked={s.data.gpt_actions_enabled !== false} onChange={(v) => void save({ gpt_actions_enabled: v })} label={tx('Custom-GPT-Aktionen erlauben')} />
      <Check checked={s.data.web_fetch_allowed !== false} onChange={(v) => void save({ web_fetch_allowed: v })} label={tx('Agenten dürfen Webseiten lesen (wenn am Agenten eingeschaltet)')} />
    </div>
  );
}

function Bridge() {
  const tx = useT('agents');
  const session = useSession();
  const st = useLoad(() => api.get('/api/agent/bridge'), []);
  const [code, setCode] = useState<any>(null);
  if (!st.data) return <Spinner />;
  return (
    <>
      <div className="card" data-tour="agent-bridge">
        <h2>
          <Laptop size={18} style={{ verticalAlign: -3 }} /> {tx('Mit deinem eigenen Abo (lokale Bridge)')}
        </h2>
        <p>
          <Badge tone="yellow">{tx('Experimentell')}</Badge> <strong>{tx('Läuft auf deinem Rechner mit deinem eigenen Abo – nur für dich selbst.')}</strong>
        </p>
        <p className="small">
          {tx('Die Bridge ist ein kleines Node-Skript ohne Abhängigkeiten. Sie hält eine ausgehende Verbindung zu HyperLevel (keine offenen Ports), nimmt deine Chat-Aufträge an und startet die offizielle CLI, bei der du schon angemeldet bist:')} <strong>{tx('Codex CLI')}</strong> {tx('(„Sign in with ChatGPT“, Plus/Pro) oder')} <strong>{tx('Claude Code')}</strong> {tx('(Claude Pro/Max). Die CLI arbeitet nur mit den HyperLevel-Werkzeugen – mit deinen Rechten und Bestätigungen hier im Chat. Deine Abo-Anmeldung verlässt deinen Rechner nie.')}
        </p>
        {!st.data.enabled ? (
          <p className="muted">{session.user.role === 'admin' ? tx('Erst unter „In ChatGPT & Claude“ → „Lokale Bridge erlauben“ einschalten.') : tx('Die Bridge ist für diese Agentur nicht freigeschaltet – frag deinen Agentur-Admin.')}</p>
        ) : (
          <>
            <ol className="agent-steps small">
              <li>
                {tx('Node.js 18+ und')} <strong>{tx('Codex CLI')}</strong> (<code>{tx('npm i -g @openai/codex')}</code>{tx(', dann')} <code>{tx('codex login')}</code>{tx(') oder')} <strong>{tx('Claude Code')}</strong> (<code>{tx('npm i -g @anthropic-ai/claude-code')}</code>{tx(', dann')} <code>claude</code> {tx('und anmelden) installieren.')}
              </li>
              <li>
                {tx('Skript laden:')} <a href={st.data.script_url}>{tx('gohigh-bridge.mjs herunterladen')}</a>
              </li>
              <li>
                {tx('Koppeln:')}{' '}
                <button
                  className="btn small"
                  onClick={async () => {
                    const r = await act(() => api.post('/api/agent/bridge/code', {}));
                    if (r) setCode(r);
                  }}
                  data-tour="agent-bridge-code"
                >
                  {tx('Einmal-Code erzeugen')}
                </button>
                {code && (
                  <div style={{ marginTop: 8 }}>
                    <CodeBox text={code.command} />
                    <span className="muted small">{tx('Gültig bis {v0}.', { v0: dt(code.expires_at) })}</span>
                  </div>
                )}
              </li>
              <li>
                {tx('Starten:')} <code>{tx('node gohigh-bridge.mjs')}</code> {tx('– laufen lassen, solange du sie nutzen willst. Im Chat dann oben als Modell „Mein Abo über die Bridge“ wählen.')}
              </li>
            </ol>
            <h3>{tx('Deine Geräte')}</h3>
            {!st.data.devices.length && <p className="muted small">{tx('Noch kein Gerät gekoppelt.')}</p>}
            {st.data.devices.map((d: any) => (
              <div key={d.id} className="row" style={{ alignItems: 'center', marginBottom: 6 }}>
                <Badge tone={d.online ? 'green' : 'gray'}>{d.online ? tx('verbunden') : tx('offline')}</Badge>
                <strong>{d.name}</strong>
                <span className="muted small">{tx('zuletzt {date}', { date: d.last_seen_at ? ago(d.last_seen_at) : '–' })}</span>
                <Select value={d.cli} onChange={async (v) => (await act(() => api.patch(`/api/agent/bridge/devices/${d.id}`, { cli: v }))) && st.reload()} options={[['claude', 'Claude Code'], ['codex', 'Codex CLI']]} /* i18n-ignore (product names) */ />
                <button className="btn small ghost" onClick={async () => confirmAsk(tx('Gerät entfernen?')) && (await act(() => api.del(`/api/agent/bridge/devices/${d.id}`))) && st.reload()}>
                  {tx('Entfernen')}
                </button>
              </div>
            ))}
          </>
        )}
      </div>
      <p className="agent-legal">{tx(LEGAL)}</p>
    </>
  );
}

function Usage() {
  const tx = useT('agents');
  const session = useSession();
  const u = useLoad(() => api.get('/api/agent/usage'), []);
  const s = useLoad(() => api.get('/api/agent/settings'), []);
  if (!u.data) return <Spinner />;
  const d = u.data;
  const usd = (v: number) => `${(v ?? 0).toLocaleString(intlLocale(), { minimumFractionDigits: 2, maximumFractionDigits: 4 })} $`;
  const saveSettings = async (patch: any) => {
    const r = await act(() => api.put('/api/agent/settings', patch), tx('Gespeichert'));
    if (r) s.setData({ ...s.data, ...r });
  };
  return (
    <>
      <SortableGrid id="agents.kpis" className="agent-kpis">
        <Stat label={tx('KI-Agent diesen Monat')} value={usd(d.agent.cost_usd)} sub={tx('{calls} Modell-Aufrufe · {v0} Tokens', { calls: String(d.agent.calls), v0: String(d.agent.tokens.toLocaleString(intlLocale())) })} tour="agent-usage" />
        <Stat label={tx('Alle KI-Aufrufe')} value={usd(d.total.cost_usd)} sub={tx('Monatslimit {v0}', { v0: usd(d.limit_usd) })} />
      </SortableGrid>
      <p className="muted small">{tx('Agent-Aufrufe zählen auf das Monatslimit des KI-Assistenten (Einstellungen → KI-Assistent). Kosten je Verbindung siehst du unter KI-Anbieter.')}</p>
      <SortableGrid id="agents.costs" className="grid2">
        <div className="card">
          <h3>{tx('Je Agent')}</h3>
          <table className="agent-table-plain">
            <tbody>
              {d.by_agent.map((a: any) => (
                <tr key={a.agent_id ?? 'default'}>
                  <td>{a.name}</td>
                  <td>{a.runs} {tx('Läufe')}</td>
                  <td>{usd(a.cost_usd)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h3>{tx('Je Person')}</h3>
          <table className="agent-table-plain">
            <tbody>
              {d.by_user.map((a: any) => (
                <tr key={a.user_id}>
                  <td>{a.name}</td>
                  <td>{a.runs} {tx('Läufe')}</td>
                  <td>{usd(a.cost_usd)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SortableGrid>
      {s.data && can(session, 'settings') && (
        <div className="card">
          <h3>{tx('Einstellungen für diesen Sub-Account')}</h3>
          <Check checked={s.data.enabled !== false} onChange={(v) => void saveSettings({ enabled: v })} label={tx('KI-Agent im Sub-Account einschalten')} />
          <Field label={tx('Modus des eingebauten HyperLevel Agent')}>
            <Select value={s.data.default_mode} onChange={(v) => void saveSettings({ default_mode: v })} options={Object.entries(MODE_LABEL).map(([k, l]) => [k, tx(l)])} />
          </Field>
          <Check checked={!!s.data.web_fetch} onChange={(v) => void saveSettings({ web_fetch: v })} label={tx('HyperLevel Agent darf öffentliche Webseiten lesen')} />
        </div>
      )}
      <div className="card">
        <h3>{tx('Letzte Läufe')}</h3>
        <table className="agent-table-plain">
          <thead>
            <tr>
              <th>{tx('Wann')}</th>
              <th>{tx('Agent')}</th>
              <th>{tx('Weg')}</th>
              <th>{tx('Status')}</th>
              <th>{tx('Schritte')}</th>
              <th>{tx('Kosten')}</th>
            </tr>
          </thead>
          <tbody>
            {d.recent.map((r: any) => (
              <tr key={r.id}>
                <td>{dt(r.started_at)}</td>
                <td>{r.agent}</td>
                <td>{r.source}</td>
                <td>{r.error ? <span title={r.error}>{r.status}</span> : r.status}</td>
                <td>{r.steps}</td>
                <td>{usd(r.cost_usd)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function AgentsPage({ tab = 'agents' }: { tab?: string }) {
  const tx = useT('agents');
  const session = useSession();
  const tabs: [string, string][] = [
    ['agents', 'Agenten'],
    ['templates', 'Vorlagen'],
    ['approvals', 'Freigaben'],
    ['connect', 'In ChatGPT & Claude'],
    ['bridge', 'Mit deinem Abo'],
    ...(can(session, 'settings') ? ([['models', 'Modelle'], ['tests', 'Prompt-Tests']] as [string, string][]) : []),
    ['usage', 'Nutzung'],
  ];
  return (
    <>
      <PageHead title={tx('KI-Agenten')} sub={tx('Dein KI-Team: erledigt Aufgaben im CRM mit deinen Rechten – mit Bestätigung vor Änderungen.')}>
        <button className="btn" onClick={() => openAgent(null)} data-tour="agents-chat">
          <Bot size={15} /> {tx('Chat öffnen')}
        </button>
      </PageHead>
      <Tabs tabs={tabs.map(([k, l]) => [k, tx(l)])} value={tab} onChange={(t) => navigate(t === 'agents' ? 'agents' : `agents/${t}`)} />
      {tab === 'agents' && <AgentList />}
      {tab === 'templates' && <Templates />}
      {tab === 'approvals' && <Approvals />}
      {tab === 'connect' && <ConnectInfo />}
      {tab === 'bridge' && <Bridge />}
      {tab === 'models' && <AiConnections />}
      {tab === 'tests' && <Slot name="agents.tests" />}
      {tab === 'usage' && <Usage />}
    </>
  );
}
