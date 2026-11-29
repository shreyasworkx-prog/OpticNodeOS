import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const config = await readFile(new URL('../vite.config.ts', import.meta.url), 'utf8');
const baseMatch = config.match(/\bbase\s*:\s*['"]([^'"]+)['"]/);
if (!baseMatch) {
  throw new Error('Could not read the Vite base path from vite.config.ts');
}

const base = baseMatch[1].endsWith('/') ? baseMatch[1] : `${baseMatch[1]}/`;
const distDir = path.resolve('dist');
const textExtensions = new Set(['.html', '.js', '.css', '.mjs', '.json', '.svg', '.xml', '.txt']);

async function rewriteAssets(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await rewriteAssets(filePath);
      continue;
    }

    if (!textExtensions.has(path.extname(entry.name).toLowerCase())) continue;

    const contents = await readFile(filePath, 'utf8');
    // Rewrite only origin-root /assets paths; leave already base-prefixed paths alone.
    const updated = contents.replace(/(^|[^A-Za-z0-9_./-])\/assets\//g, `$1${base}assets/`);
    if (updated !== contents) await writeFile(filePath, updated);
  }
}

await rewriteAssets(distDir);
console.log(`Rewrote root-relative asset paths to ${base}assets/ in production output.`);
