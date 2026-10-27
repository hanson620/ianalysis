import test from 'node:test';
import assert from 'node:assert/strict';
import { demoMethods, reviewDetails } from '../checkout.mjs';

function fields(extra = {}) {
  return new Map(Object.entries({ name: ' 測試者 ', email: 'test@example.com', phone: '0912-345-678', idNumber: 'A123456789', attendance: 'online', occupation: 'education', jobTitle: '教師', method: 'card', ...extra }));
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

test('新增欄位必填且身分證字號不保留', () => {
  const details = reviewDetails(fields());
  assert.equal(details.attendance, 'online');
  assert.equal(details.occupation, 'education');
  assert.equal(details.jobTitle, '教師');
  assert.equal(JSON.stringify(details).includes('A123456789'), false);
  for (const value of ['', '1234567890', 'A323456789']) assert.equal(reviewDetails(fields({ idNumber: value })), null);
  for (const key of ['attendance', 'occupation', 'jobTitle']) assert.equal(reviewDetails(fields({ [key]: '' })), null);
  assert.equal(reviewDetails(fields({ attendance: 'unknown' })), null);
  assert.equal(reviewDetails(fields({ occupation: '<img>' })), null);
});
