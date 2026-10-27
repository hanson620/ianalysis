export const demoMethods = Object.freeze({ card: '信用卡（示範）', transfer: '銀行轉帳（示範）' });
export function reviewDetails(form) {
  const name = String(form.get('name') || '').trim();
  const email = String(form.get('email') || '').trim();
  const phone = String(form.get('phone') || '').trim();
  const method = String(form.get('method') || '');
  if (!name || !email || !/^[0-9+() -]{8,20}$/.test(phone) || !Object.hasOwn(demoMethods, method)) return null;
  return { name: name.slice(0, 60), email: email.slice(0, 120), phone, method };
}
