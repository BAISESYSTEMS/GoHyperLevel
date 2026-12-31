import { AsyncLocalStorage } from 'node:async_hooks';
import type { App } from './app.js';

/**
 * Which app a piece of work belongs to when one process runs several (the public demo gives every visitor an app of their own:
 * services/demo-visitors.ts). Only process-wide helpers that get no `app` need it, e.g. the `custom_values` template namespace.
 * Undefined in a normal install.
 */
const store = new AsyncLocalStorage<App>();
export const runInApp = <T>(app: App, fn: () => T): T => store.run(app, fn);
export const currentApp = (): App | undefined => store.getStore();
