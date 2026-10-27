import test from 'node:test';
import assert from 'node:assert/strict';
import { courses, currency, normalizeCart, addItem, setQuantity, total } from '../store.mjs';

test('新增課程與重複加入增加數量', () => {
  const first = addItem([], 'attack');
  assert.deepEqual(first, [{ id: 'attack', quantity: 1 }]);
  assert.deepEqual(addItem(first, 'attack'), [{ id: 'attack', quantity: 2 }]);
  assert.deepEqual(first, [{ id: 'attack', quantity: 1 }]);
});
test('購物車數量上下限與移除', () => {
  assert.deepEqual(addItem([{ id: 'attack', quantity: 99 }], 'attack'), [{ id: 'attack', quantity: 99 }]);
  assert.deepEqual(setQuantity([{ id: 'attack', quantity: 1 }], 'attack', 0), []);
  assert.deepEqual(setQuantity([{ id: 'attack', quantity: 1 }], 'attack', 200), [{ id: 'attack', quantity: 99 }]);
});
test('丟棄不合法與重複的本機儲存資料', () => {
  assert.deepEqual(normalizeCart([{ id: 'attack', quantity: 2 }, { id: 'attack', quantity: 1 }, { id: 'bogus', quantity: 9 }, { id: 'freud', quantity: -1 }, null]), [{ id: 'attack', quantity: 2 }]);
  assert.deepEqual(normalizeCart({}), []);
});
test('商品價格與合計以可信資料為準', () => {
  assert.equal(total([{ id: 'attack', quantity: 2, price: 1 }, { id: 'freud', quantity: 1 }]), 4640);
  assert.equal(total([]), 0);
  assert.equal(currency(courses[0].price), 'NT$1,680');
});
