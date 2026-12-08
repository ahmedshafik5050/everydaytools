import { defineConfig } from 'vite';
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

// Every generated HTML file is its own entry point, so each route is a real
// static page with its own URL (no client-side router).
function htmlEntries(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (['node_modules', 'dist', 'public', 'templates', 'scripts'].includes(name) || name.startsWith('.')) continue;
    if (statSync(full).isDirectory()) htmlEntries(full, files);
    else if (name.endsWith('.html')) files.push(relative('.', full));
  }
  return files;
}

const input = Object.fromEntries(
  htmlEntries('.').map((file) => [file.replace(/\.html$/, '').replace(/[\\/]/g, '-') || 'index', file]),
);

export default defineConfig({
  // Project site on GitHub Pages: https://USERNAME.github.io/everydaytools/
  // Set BASE=/ for a user site (USERNAME.github.io) or a custom domain.
  base: process.env.BASE || '/everydaytools/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    rollupOptions: { input },
  },
});
