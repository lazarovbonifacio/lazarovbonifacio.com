import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.resolve('public');

test('build outputs root redirect and localized entrypoints', () => {
  assert.ok(fs.existsSync(path.join(PUBLIC_DIR, 'index.html')), 'missing public/index.html');
  assert.ok(fs.existsSync(path.join(PUBLIC_DIR, 'pt', 'index.html')), 'missing public/pt/index.html');
  assert.ok(fs.existsSync(path.join(PUBLIC_DIR, 'en', 'index.html')), 'missing public/en/index.html');
});
