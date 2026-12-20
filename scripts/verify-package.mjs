import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const sourceManifest = JSON.parse(await readFile('package.json', 'utf8'));
const [pack] = JSON.parse(await readFile(process.argv[2], 'utf8'));
const archive = `packed/${pack.filename}`;
const manifest = JSON.parse(
  execFileSync('tar', ['-xOf', archive, 'package/package.json'], {
    encoding: 'utf8',
  }),
);

assert.equal(manifest.name, sourceManifest.name);
assert.equal(manifest.version, sourceManifest.version);
assert.equal(manifest.repository.url, sourceManifest.repository.url);
assert.ok(!manifest.private);

const files = pack.files.map(({ path }) => path);
for (const path of ['README.md', 'LICENSE']) {
  assert.ok(files.includes(path), `Missing ${path}`);
}
for (const exportPaths of Object.values(manifest.exports)) {
  for (const path of Object.values(exportPaths)) {
    assert.ok(
      files.includes(path.replace(/^\.\//, '')),
      `Missing exported file ${path}`,
    );
  }
}
assert.ok(
  files.some((path) => path.endsWith('.module.css')),
  'Missing CSS',
);
assert.ok(
  !files.some((path) =>
    /(?:^|\/)(?:src|fixtures|node_modules)\/|\.(?:test|spec)\./.test(path),
  ),
  'Packed development files',
);
