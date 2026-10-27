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
