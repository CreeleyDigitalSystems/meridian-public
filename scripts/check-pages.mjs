import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstatSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { PUBLIC_ASSETS } from './public-asset-manifest.mjs';

// The tab build contains the fictional kernel itself, including its synthetic IDs.
// The separately hosted viewer still goes through audit-public-artifact.mjs.
const root = resolve(process.argv[2] ?? 'apps/web/dist-pages');
const allowed = new Map(PUBLIC_ASSETS.map(asset => [asset.path, asset.sha256]));
const files = new Set();
function check(folder = '') {
  const directory = join(root, folder);
  assert.ok(lstatSync(directory).isDirectory(), 'Expected a real build directory');
  for (const entry of readdirSync(directory, {withFileTypes: true})) {
    const name = folder + entry.name;
    if (entry.isDirectory() && name === 'assets') {
      check('assets/');
      continue;
    }
    assert.ok(entry.isFile(), 'Unexpected directory or link ' + name);
    const bytes = readFileSync(join(root, name));
    if (allowed.has(name)) {
      assert.equal(createHash('sha256').update(bytes).digest('hex'), allowed.get(name), name);
      allowed.delete(name);
      continue;
    }
    assert.ok(name === 'index.html' || /^assets\/[\w-]+-[\w-]{8}\.(js|css)$/.test(name), name);
    const text = bytes.toString('utf8');
    if (/PRIVATE_ARCHIVE_CANARY|view=(?:luna-letters|intentions)|meridian-child-|\/Users\/|file:\/\/|private-journals|sourceMappingURL|OPENAI_API_KEY|api\.openai\.com|sk-[\w-]{24,}|BEGIN [A-Z ]*PRIVATE KEY/i.test(text)) {
      throw new Error('Unexpected data in ' + name);
    }
    files.add(name);
  }
}
check();
assert.equal(allowed.size, 0, 'Missing notices');
const html = readFileSync(join(root, 'index.html'), 'utf8');
assert.match(html, /http-equiv="Content-Security-Policy" content="default-src 'none';[^"]*connect-src 'none';/);
const icon = /<link rel="icon" href="data:image\/svg\+xml,[\w%.-]+">/;
assert.match(html, icon);
const refs = Array.from(html.replace(icon, '').matchAll(/(?:src|href)="([^"]+)"/g), m => m[1]);
assert.ok(refs.some(name => name.endsWith('.js')) && refs.some(name => name.endsWith('.css')));
for (const ref of refs) assert.ok(ref.startsWith('./assets/') && files.has(ref.slice(2)), ref);
console.log('Checked static city files, asset paths, connection policy and dependency notices.');
