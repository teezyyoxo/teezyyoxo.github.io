import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

for (const file of ['../dist/index.html', '../../index.html']) {
  const url = new URL(file, import.meta.url);
  const html = await readFile(url, 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'Duplicate element IDs in ' + file);
  for (const [, target] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    assert.ok(target, 'Empty URL in ' + file);
    if (target.startsWith('#')) {
      assert.ok(ids.includes(target.slice(1)), 'Broken anchor ' + target + ' in ' + file);
    } else if (!target.startsWith('https://')) {
      await access(new URL(target, url));
    }
  }
  assert.equal(html.match(/<h1\b/g)?.length, 1, 'Expected one main heading');
  console.log('Checked links and assets in ' + file);
}
