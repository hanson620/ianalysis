import test from 'node:test';
import assert from 'node:assert/strict';
import { demoMethods, reviewDetails } from '../checkout.mjs';

function fields(extra = {}) {
  return new Map(Object.entries({ name: ' 測試者 ', email: 'test@example.com', phone: '0912-345-678', method: 'card', ...extra }));
}
test('付款方式只提供安全的示範選項', () => {
  assert.deepEqual(Object.keys(demoMethods), ['card', 'transfer']);
  assert.equal(reviewDetails(fields()).name, '測試者');
  assert.equal(reviewDetails(fields({ method: 'transfer' })).method, 'transfer');
});
test('拒絕不明付款方式與無效資料', () => {
  assert.equal(reviewDetails(fields({ method: 'real-card' })), null);
  assert.equal(reviewDetails(fields({ name: ' ' })), null);
  assert.equal(reviewDetails(fields({ phone: 'abc' })), null);
});
