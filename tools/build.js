// Bundle the game into dist/ (static site for GitHub Pages).
import { build } from 'esbuild';
import { mkdirSync, copyFileSync, writeFileSync, rmSync } from 'fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: !process.argv.includes('--dev'), sourcemap: process.argv.includes('--dev'), format: 'esm', target: 'es2020', outfile: 'dist/game.js', logLevel: 'info' });
copyFileSync('index.html', 'dist/index.html');
copyFileSync('style.css', 'dist/style.css');
writeFileSync('dist/.nojekyll', '');
