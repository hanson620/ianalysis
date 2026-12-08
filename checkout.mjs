export const demoMethods = Object.freeze({ card: '信用卡（示範）', transfer: '銀行轉帳（示範）' });
export const attendanceOptions = Object.freeze({ inPerson: '現場參與', online: '線上參與' });
export const licenseOptions = Object.freeze({ counselor: '諮商心理師', clinical: '臨床心理師', psychiatrist: '精神科醫師', nurse: '護理師', socialWorker: '社工師', student: '心理相關科系在學學生', other: '其他' });
export const discoveryOptions = Object.freeze({ website: '官方網站', social: '社群媒體', friend: '親友推薦', email: '電子郵件', other: '其他' });
export function reviewDetails(form) {
  const name = String(form.get('name') || '').trim();
  const email = String(form.get('email') || '').trim();
  const phone = String(form.get('phone') || '').trim();
  const idNumber = String(form.get('idNumber') || '').trim();
  const attendance = String(form.get('attendance') || '');
  const organization = String(form.get('organization') || '').trim();
  const licenses = form.getAll('licenses').map(value => String(value));
  const licenseOther = String(form.get('licenseOther') || '').trim();
  const jobTitle = String(form.get('jobTitle') || '').trim();
  const discovery = String(form.get('discovery') || '');
  const method = String(form.get('method') || '');
  if (!name || name.length > 60 || !email || email.length > 120 || !/^[0-9+() -]{8,20}$/.test(phone) || !/^[A-Za-z][12][0-9]{8}$/.test(idNumber) || !Object.hasOwn(attendanceOptions, attendance) || !organization || organization.length > 120 || !jobTitle || jobTitle.length > 80 || licenses.some(value => !Object.hasOwn(licenseOptions, value)) || new Set(licenses).size !== licenses.length || licenseOther.length > 80 || (licenses.includes('other') ? !licenseOther : !!licenseOther) || (discovery && !Object.hasOwn(discoveryOptions, discovery)) || !Object.hasOwn(demoMethods, method)) return null;
  // 身分證字號只用於當下格式檢查，不進入核對畫面或任何儲存空間。
  return { name, email, phone, attendance, organization, jobTitle, licenses, licenseOther, discovery, method };
}
