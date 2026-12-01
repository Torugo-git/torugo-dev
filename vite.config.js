import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Static demo subprojects hosted alongside the portfolio on GitHub Pages
const STATIC_SUBPROJECTS = [
  'cianela-doceria',
  'danicia',
  'gymprogress',
  'ja-financas',
  'lumina-oticas',
  'precificar',
  'rv-saude',
  'supremo3d',
];

// Internal documentation inside demo folders must never be published
const INTERNAL_FILE_PATTERN = /\.(md|sql|rules)$/i;

function copySubprojectsPlugin() {
  return {
    name: 'copy-static-subprojects',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      for (const folder of STATIC_SUBPROJECTS) {
        const src = path.resolve(__dirname, folder);
        const dest = path.join(distDir, folder);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, {
            recursive: true,
            force: true,
            filter: (source) => !INTERNAL_FILE_PATTERN.test(source),
          });
        }
      }
    },
  };
}

export default defineConfig({
  base: '/torugo-dev/',
  plugins: [react(), copySubprojectsPlugin()],
});
