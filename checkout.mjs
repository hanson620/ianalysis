export const demoMethods = Object.freeze({ card: '信用卡（示範）', transfer: '銀行轉帳（示範）' });
export const attendanceOptions = Object.freeze({ inPerson: '現場參與', online: '線上參與' });
export const occupationOptions = Object.freeze({ medical: '醫療業', counseling: '諮商業', education: '教育業', other: '其他' });
export function reviewDetails(form) {
  const name = String(form.get('name') || '').trim();
  const email = String(form.get('email') || '').trim();
  const phone = String(form.get('phone') || '').trim();
  const idNumber = String(form.get('idNumber') || '').trim();
  const attendance = String(form.get('attendance') || '');
  const occupation = String(form.get('occupation') || '');
  const jobTitle = String(form.get('jobTitle') || '').trim();
  const method = String(form.get('method') || '');
  if (!name || name.length > 60 || !email || email.length > 120 || !/^[0-9+() -]{8,20}$/.test(phone) || !/^[A-Za-z][12][0-9]{8}$/.test(idNumber) || !Object.hasOwn(attendanceOptions, attendance) || !Object.hasOwn(occupationOptions, occupation) || !jobTitle || jobTitle.length > 80 || !Object.hasOwn(demoMethods, method)) return null;
  // 身分證字號只用於當下格式檢查，不進入核對畫面或任何儲存空間。
  return { name, email, phone, attendance, occupation, jobTitle, method };
}
