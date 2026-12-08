import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

for (const path of ['/', '/courses', '/article', '/about', '/cart', '/checkout', '/does-not-exist']) {
  test(`SPA 啟動並呈現 ${path}`, () => {
    const script = `
      const root = { innerHTML: '', addEventListener() {} };
      globalThis.document = { getElementById: () => root };
      globalThis.localStorage = { getItem: () => null };
      globalThis.window = { location: { pathname: ${JSON.stringify(path)} }, addEventListener() {} };
      globalThis.location = window.location;
      await import('./app.mjs');
      if (!root.innerHTML.includes('<main id="main"')) throw Error('主內容未渲染');
      console.log(root.innerHTML.includes('404 / PAGE NOT FOUND') ? '404' : 'OK');
    `;
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], { cwd: new URL('..', import.meta.url), encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, path === '/does-not-exist' ? /404/ : /OK/);
  });
}

test('有選購項目時結帳表單包含參與方式與職業欄位', () => {
  const script = `
    const root = { innerHTML: '', addEventListener() {} };
    globalThis.document = { getElementById: () => root };
    globalThis.localStorage = { getItem: () => JSON.stringify([{ id: 'attack', quantity: 1 }]) };
    globalThis.window = { location: { pathname: '/checkout' }, addEventListener() {} };
    globalThis.location = window.location;
    await import('./app.mjs');
    console.log(root.innerHTML);
  `;
  const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], { cwd: new URL('..', import.meta.url), encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /id="checkout-form"/);
  for (const field of ['idNumber', 'attendance', 'organization', 'jobTitle', 'licenses', 'licenseOther']) assert.match(result.stdout, new RegExp(`name="${field}"`));
  assert.match(result.stdout, /<legend>02 \/ 課程參與方式（必填）<\/legend>/);
  assert.match(result.stdout, /<p class="attendance-hint">若非全程線上，或還不確定，請先選擇現場上課<\/p><\/fieldset>/);
});
