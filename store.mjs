export const courses = [
  { id: 'attack', category: '當代精神分析', title: '攻擊：幸福的簡單方法', subtitle: '第一季｜攻擊是什麼？', price: 1680, color: 'rust', number: '01', description: '從關係中的衝突開始，重新理解那些說不出口的感受。' },
  { id: 'freud', category: '佛洛伊德系列', title: '認識我們的潛意識', subtitle: '一堂精神分析入門課', price: 1280, color: 'sage', number: '02', description: '從日常生活中的夢與失誤，走近精神分析的起點。' },
  { id: 'listen', category: '實務臨床專題', title: '學會聽見，才會理解', subtitle: '關於傾聽與對話', price: 1480, color: 'blue', number: '03', description: '練習停下來，聽懂話語之間的空白。' }
];

export const currency = amount => `NT$${new Intl.NumberFormat('zh-TW', { maximumFractionDigits: 0 }).format(amount)}`;

export function normalizeCart(input) {
  if (!Array.isArray(input)) return [];
  const ids = new Set();
  return input.filter(item => {
    if (!item || !courses.some(course => course.id === item.id) || ids.has(item.id) || !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) return false;
    ids.add(item.id);
    return true;
  }).map(({ id, quantity }) => ({ id, quantity }));
}

export function addItem(cart, id) {
  const safe = normalizeCart(cart);
  if (!courses.some(course => course.id === id)) return safe;
  const item = safe.find(item => item.id === id);
  if (item) item.quantity = Math.min(99, item.quantity + 1);
  else safe.push({ id, quantity: 1 });
  return safe;
}

export function setQuantity(cart, id, quantity) {
  const safe = normalizeCart(cart);
  if (!Number.isSafeInteger(quantity)) return safe;
  if (quantity <= 0) return safe.filter(item => item.id !== id);
  return safe.map(item => item.id === id ? { ...item, quantity: Math.min(99, quantity) } : item);
}

export function total(cart) {
  return normalizeCart(cart).reduce((sum, item) => sum + courses.find(course => course.id === item.id).price * item.quantity, 0);
}
