import { defineConfig } from 'vitest/config';
import { englishGaps } from './scripts/i18n-english';

export default defineConfig({ plugins: [englishGaps()], test: { include: ['tests/**/*.test.ts'], testTimeout: 20000, hookTimeout: 60000 } });
