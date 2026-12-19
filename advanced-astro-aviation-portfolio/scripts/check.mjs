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
  const cards = [...html.matchAll(/<article>([\s\S]*?)<\/article>/g)];
  assert.ok(cards.length, 'Missing project cards');
  for (const [, card] of cards) {
    const shots = [...card.matchAll(/href="([^"]+)" data-caption="([^"]+)" data-alt="([^"]+)"/g)];
    assert.ok(shots.length >= 2, 'Each gallery needs at least two captioned screenshots');
    assert.equal(new Set(shots.map(match => match[1])).size, shots.length, 'Repeated screenshot');
    assert.match(card, /<h3><a href="https:\/\/github.com\/teezyyoxo\//, 'Missing project repository');
  }
  assert.equal(html.match(/<h1\b/g)?.length, 1, 'Expected one main heading');
  console.log('Checked links and assets in ' + file);
}
