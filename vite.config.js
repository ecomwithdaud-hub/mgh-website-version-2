import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // JSX goes through src/i18n, which translates the text
  plugins: [react({ jsxImportSource: '#i18n' })],
  resolve: { alias: { '#i18n': fileURLToPath(new URL('./src/i18n', import.meta.url)) } },
});
