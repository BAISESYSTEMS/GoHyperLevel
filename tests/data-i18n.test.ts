import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { dataLang, dataText, localizeData, localizeErrors, type DataDict } from '../server/i18n/data';

const DICT: DataDict = {
  en: { 'Kein Stripe-Schlüssel': 'No Stripe key', 'Fehlt: {v0}': 'Missing: {v0}', 'Auth Token': 'Auth token', Zahlungen: 'Payments' },
  es: { 'Kein Stripe-Schlüssel': 'Sin clave de Stripe', 'Fehlt: {v0}': 'Falta: {v0}', 'Auth Token': 'Token de autenticación', Zahlungen: 'Pagos' },
};

describe('server texts in the web app language', () => {
  it('reads the language from the x-pghl-lang header only for en and es', () => {
    expect(dataLang({ headers: { 'x-pghl-lang': 'es' } } as never)).toBe('es');
    expect(dataLang({ headers: { 'x-pghl-lang': 'en' } } as never)).toBe('en');
    expect(dataLang({ headers: { 'x-pghl-lang': 'de' } } as never)).toBeNull();
    expect(dataLang({ headers: {} } as never)).toBeNull();
    expect(dataLang(undefined)).toBeNull();
  });

  it('translates only the named fields and leaves ids, values and unknown texts alone', () => {
    const body = {
      items: [
        { key: 'Zahlungen', category: 'Zahlungen', status: { detail: 'Kein Stripe-Schlüssel' } },
        { key: 'x', category: 'Eigene Kategorie', status: { detail: 'Fehlt: Auth Token' } },
      ],
      missing: ['Auth Token'],
    };
    const es = localizeData(body, 'es', DICT, ['category', 'detail', 'missing']);
    expect(es.items[0]).toEqual({ key: 'Zahlungen', category: 'Pagos', status: { detail: 'Sin clave de Stripe' } });
    expect(es.items[1]).toEqual({ key: 'x', category: 'Eigene Kategorie', status: { detail: 'Falta: Token de autenticación' } });
    expect(es.missing).toEqual(['Token de autenticación']);
    expect(body.items[0].category).toBe('Zahlungen');
    expect(localizeData(body, null, DICT, ['category'])).toBe(body);
    expect(dataText('Zahlungen', 'en', DICT)).toBe('Payments');
    expect(dataText('Zahlungen', null, DICT)).toBe('Zahlungen');
  });

  it('walks database rows too, which have no prototype', () => {
    const row = Object.assign(Object.create(null), { id: 'Zahlungen', label: 'Zahlungen' });
    expect(localizeData({ rows: [row] }, 'en', DICT, ['label']).rows[0]).toEqual({ id: 'Zahlungen', label: 'Payments' });
  });

  it('translates errors inside an answer with the error dictionaries', () => {
    const log = { rows: [{ line: 3, error: 'Kontakt nicht gefunden' }], problems: ['Betreff fehlt'], name: 'Betreff fehlt' };
    expect(localizeErrors(log, 'en')).toEqual({ ...log, rows: [{ line: 3, error: 'Contact not found' }] });
    expect(localizeErrors(log, 'en', ['problems']).problems).toEqual(['Subject is missing']);
    expect(localizeErrors(log, null)).toBe(log);
  });
});

describe('every area dictionary under server/i18n/data', () => {
  const dir = join(__dirname, '../server/i18n/data');
  const files = readdirSync(dir).filter((f) => f.endsWith('.ts'));

  it.each(files)('%s has the same German keys in English and Spanish, with the same placeholders', async (file) => {
    const mod = (await import(pathToFileURL(join(dir, file)).href)) as Record<string, unknown>;
    const dicts = Object.values(mod).filter((v): v is DataDict => !!v && typeof v === 'object' && 'en' in v && 'es' in v);
    expect(dicts.length).toBeGreaterThan(0);
    for (const d of dicts) {
      expect(Object.keys(d.es)).toEqual(Object.keys(d.en));
      for (const [de, en] of Object.entries(d.en)) {
        const es = d.es[de];
        expect(en.trim(), de).not.toBe('');
        expect(es.trim(), de).not.toBe('');
        const marks = (s: string) => (s.match(/\{v\d\}/g) ?? []).sort().join();
        expect(marks(en), `${de} (en)`).toBe(marks(de));
        expect(marks(es), `${de} (es)`).toBe(marks(de));
      }
    }
  });
});
