import test from 'node:test';
import assert from 'node:assert/strict';
import { demoMethods, discoveryOptions, reviewDetails } from '../checkout.mjs';

function fields(extra = {}) {
  const map = new Map(Object.entries({ name: ' 測試者 ', email: 'test@example.com', phone: '0912-345-678', idNumber: 'A123456789', attendance: 'online', organization: '測試學校', jobTitle: '教師', method: 'card', ...extra }));
  map.getAll = key => key === 'licenses' ? (extra.licenses || []) : (map.has(key) ? [map.get(key)] : []);
  return map;
}
test('活動來源可選填，但拒絕未知選項', () => {
  assert.equal(reviewDetails(fields()).discovery, '');
  for (const [key, label] of Object.entries(discoveryOptions)) {
    assert.ok(label);
    assert.equal(reviewDetails(fields({ discovery: key })).discovery, key);
  }
  assert.equal(reviewDetails(fields({ discovery: '<script>' })), null);
});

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
  assert.equal(details.organization, '測試學校');
  assert.equal(details.jobTitle, '教師');
  assert.equal(JSON.stringify(details).includes('A123456789'), false);
  for (const value of ['', '1234567890', 'A323456789']) assert.equal(reviewDetails(fields({ idNumber: value })), null);
  for (const key of ['attendance', 'organization', 'jobTitle']) assert.equal(reviewDetails(fields({ [key]: '' })), null);
  assert.equal(reviewDetails(fields({ attendance: 'unknown' })), null);
  assert.equal(reviewDetails(fields({ organization: 'x'.repeat(121) })), null);
});

test('專業執照可複選或略過，其他需說明', () => {
  assert.deepEqual(reviewDetails(fields({ licenses: ['counselor', 'nurse'] })).licenses, ['counselor', 'nurse']);
  assert.equal(reviewDetails(fields({ licenses: ['unknown'] })), null);
  assert.equal(reviewDetails(fields({ licenses: ['nurse', 'nurse'] })), null);
  assert.equal(reviewDetails(fields({ licenses: ['other'] })), null);
  assert.equal(reviewDetails(fields({ licenseOther: '測試' })), null);
  assert.equal(reviewDetails(fields({ licenses: ['other'], licenseOther: ' 測試 ' })).licenseOther, '測試');
});
