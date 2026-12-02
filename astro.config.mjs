import { defineConfig } from 'astro/config';

// Todo en línea y sin minificar: dist/index.html se abre solo, sin servidor ni internet, y se puede editar a mano.
export default defineConfig({
  compressHTML: false,
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  vite: { build: { cssMinify: false } },
});
