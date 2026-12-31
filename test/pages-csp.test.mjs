import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'vite';

test('production HTML restricts scripts before loading any resources', async () => {
  const { output } = await build({ build: { write: false }, logLevel: 'silent' });
  const html = output.find(file => file.fileName === 'index.html').source;
  const policy = /<meta http-equiv="Content-Security-Policy" content="([^"]+)"/i.exec(html);
  assert.ok(policy && policy.index < html.search(/<(script|link)\b/i));
  const rules = policy[1].replaceAll('&#39;', "'").split(';').map(rule => rule.trim());
  assert.ok(rules.includes("default-src 'none'"));
  assert.deepEqual(rules.filter(rule => rule.startsWith('script-src')), ["script-src 'self'"]);
  assert.ok(rules.includes('connect-src https://api.github.com'));
});
