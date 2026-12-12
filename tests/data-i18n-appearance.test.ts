import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { APPEARANCE_TEXTS } from '../server/i18n/data/appearance';
import { LOCK_LABELS, MODULE_SECTIONS, PROFILES } from '../server/services/appearance-model';
import { DEPTS } from '../web/src/theme/depts';
import enAdmin from '../web/src/i18n/en/admin';
import esAdmin from '../web/src/i18n/es/admin';
import enShell from '../web/src/i18n/en/shell';
import esShell from '../web/src/i18n/es/shell';

const missing = (texts: string[], ...catalogs: Record<string, unknown>[]) => texts.filter((s) => !catalogs.every((c) => Object.hasOwn(c, s)));

describe('Darstellung in English and Spanish', () => {
  it('has a translation for every starter profile, menu section and area colour (the web app shows them from the model)', () => {
    const texts = [...PROFILES.flatMap((p) => [p.label, p.text]), ...MODULE_SECTIONS.map((s) => s.label), ...DEPTS.map((d) => d.label), ...Object.values(LOCK_LABELS)];
    expect(texts.length).toBeGreaterThan(30);
    expect(missing(texts, enAdmin, esAdmin)).toEqual([]);
  });

  it('names every menu entry that can be hidden exactly as the menu does (shell catalog)', () => {
    const modules = MODULE_SECTIONS.flatMap((s) => s.modules.map(([, label]) => label));
    expect(modules.length).toBeGreaterThan(50);
    expect(missing(modules, enShell, esShell)).toEqual([]);
    expect([enShell['Kontakte'], esShell['Kontakte']]).toEqual(['Contacts', 'Contactos']);
  });

  it('uses the same names for the locked groups as the page does', () => {
    for (const label of Object.values(LOCK_LABELS)) {
      expect(APPEARANCE_TEXTS.en[label], label).toBe((enAdmin as Record<string, string>)[label]);
      expect(APPEARANCE_TEXTS.es[label], label).toBe((esAdmin as Record<string, string>)[label]);
    }
  });
});

describe('the refusal for a locked setting', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  const login = async (email: string) => {
    t.api.clearCookie();
    expect((await t.api.post('/api/auth/login', { email, password: 'geheim123' })).status).toBe(200);
  };
  const patch = async (body: unknown, lang?: string) => {
    const r = await t.api.raw('/api/appearance', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json', 'x-pghl': '1', cookie: t.api.cookie, 'x-location-id': t.api.location, ...(lang ? { 'x-pghl-lang': lang } : {}) },
      body: JSON.stringify(body),
    });
    return { status: r.status, data: (await r.json()) as { error?: string } };
  };

  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
    expect((await t.api.post('/api/users', { email: 'kundin@example.com', name: 'Kundin', password: 'geheim123', role: 'member', locations: [t.api.location] })).status).toBe(200);
    expect((await t.api.patch('/api/agency/branding/look', { locks: { theme: true, icons: true } })).status).toBe(200);
    await login('kundin@example.com');
  });
  afterAll(() => t.close());

  it('names the locked groups in the language of the web app and stays German for everyone else', async () => {
    const body = { theme: 'wald', icons: 'bold' };
    const de = await patch(body);
    expect(de.status).toBe(403);
    expect(de.data.error).toBe('Von deiner Agentur festgelegt: Theme und Hell/Dunkel, Icon-Pack');
    expect((await patch(body, 'en')).data.error).toBe('Set by your agency: Theme and light/dark, Icon pack');
    expect((await patch(body, 'es')).data.error).toBe('Definido por tu agencia: Tema y claro/oscuro, Paquete de iconos');
    expect((await patch({ theme: 'wald' }, 'de')).data.error).toBe('Von deiner Agentur festgelegt: Theme und Hell/Dunkel');
  });
});
