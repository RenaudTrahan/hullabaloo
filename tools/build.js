// Bundle the game into dist/ (static site for GitHub Pages).
import { build } from 'esbuild';
import { mkdirSync, copyFileSync, writeFileSync, rmSync, readdirSync, existsSync } from 'fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: !process.argv.includes('--dev'), sourcemap: process.argv.includes('--dev'), format: 'esm', target: 'es2020', outfile: 'dist/game.js', logLevel: 'info' });
copyFileSync('index.html', 'dist/index.html');
copyFileSync('style.css', 'dist/style.css');
writeFileSync('dist/.nojekyll', '');
// textures that replace the procedural placeholders (see src/texslots.js)
mkdirSync('dist/tex', { recursive: true });
const tex = existsSync('assets/tex') ? readdirSync('assets/tex').filter((f) => /\.(png|jpe?g|webp)$/i.test(f)) : [];
for (const f of tex) copyFileSync('assets/tex/' + f, 'dist/tex/' + f);
writeFileSync('dist/tex/manifest.json', JSON.stringify(tex));
