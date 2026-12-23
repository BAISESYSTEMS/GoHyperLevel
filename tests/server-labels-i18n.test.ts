import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { readCatalog } from '../scripts/i18n-check.mjs';
import { NAMES } from '../server/services/werkstatt/names';
import { diffSummary } from '../server/modules/wfx-tools';

/**
 * Labels the server sends in German and the web app translates where it shows them: `t(kind.label)`. The check over the source
 * files cannot see such a key, so a new notification kind, agent tool or webhook trigger without an entry is noticed here.
 */
const LANGS = ['en', 'es'] as const;
const missing = (ns: string, texts: Iterable<string>) =>
  LANGS.flatMap((l) => {
    const known = new Set([ns, 'core'].flatMap((n) => [...readCatalog(`web/src/i18n/${l}/${n}.ts`).keys()]));
    return [...new Set(texts)].filter((x) => x && !known.has(x)).map((x) => `${l}/${ns}.ts: ${x}`);
  });

describe('labels from the server have an entry in the web catalogs', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  const get = async (path: string, headers?: Record<string, string>) => (await t.api.get(path, headers)).data;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
  });
  afterAll(() => t.close());

  it('push notification kinds', async () => {
    const kinds: Record<string, string> = (await get('/api/push')).kinds;
    expect(Object.keys(kinds).length).toBeGreaterThan(15);
    expect(missing('settings', Object.values(kinds))).toEqual([]);
    expect(kinds.werkstatt.startsWith(`${NAMES.werkstatt}: `)).toBe(true);
  });

  it('titles and groups of the agent tools', async () => {
    const tools: { title: string; group: string }[] = await get('/api/agent/tools');
    expect(tools.length).toBeGreaterThan(100);
    expect(missing('agenttools', tools.flatMap((x) => [x.title, x.group]))).toEqual([]);
  });

  it('webhook triggers and their filters', async () => {
    const triggers: { label: string; description: string; filters: { label: string }[] }[] = await get('/api/hooks/triggers');
    expect(triggers.length).toBeGreaterThan(5);
    expect(missing('integrations', triggers.flatMap((x) => [x.label, x.description, ...x.filters.map((f) => f.label)]))).toEqual([]);
  });

  it('font names and collection templates of the website editor', async () => {
    const site = (await t.api.post('/api/funnels', { name: 'Testseite', kind: 'website' })).data;
    const { presets } = await get(`/api/funnels/${site.id}/collection-presets`);
    expect(presets.length).toBeGreaterThan(3);
    expect(missing('sites', presets.flatMap((p: any) => [p.name, p.description, ...p.fields.map((f: any) => f.label)]))).toEqual([]);
    const { fonts } = await get(`/api/funnels/${site.id}/design`);
    expect(fonts.length).toBeGreaterThan(5);
    expect(missing('sites', fonts.map((f: any) => f.label))).toEqual([]);
  });

  it('says why the AI cannot work in the language of the web app', async () => {
    for (const path of ['/api/workflow-ai/status', '/api/agent-ai/status']) {
      const de = await get(path);
      expect(de.ready, path).toBe(false);
      expect(de.reason, path).toMatch(/KI|Schlüssel/);
      const en = await get(path, { 'x-pghl-lang': 'en' });
      expect(en.reason, path).toMatch(/AI|API key/);
      expect(en.reason, path).not.toMatch(/KI|Schlüssel/);
    }
  });
});

describe('what changed between two versions of a workflow', () => {
  const step = (id: string, minutes = 1) => ({ id, type: 'wait', config: { minutes } }) as any;
  const before = { trigger: { type: 'a' }, steps: [step('1'), step('2')] };
  const after = { trigger: { type: 'b' }, steps: [step('1', 2), step('3')], settings: { x: 1 } };

  it('is translated part by part', () => {
    expect(diffSummary(before, after)).toBe('Auslöser geändert · 1 Schritt neu · 1 entfernt · 1 geändert · Einstellungen geändert');
    expect(diffSummary(before, after, 'en')).toBe('Trigger changed · 1 new step · 1 removed · 1 changed · Settings changed');
    expect(diffSummary(undefined, before, 'es')).toBe('Primera versión · 2 pasos');
    expect(diffSummary(before, before, 'en')).toBe('No change to the content');
  });
});
