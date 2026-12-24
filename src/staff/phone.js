export function phoneDigits(phone) {
  return String(phone || '').replace(/\D/g, '');
}

export function telHref(phone) {
  const raw = String(phone || '').trim();
  const digits = phoneDigits(raw);
  if (!digits) return '';
  return raw.startsWith('+') ? `tel:+${digits}` : `tel:${digits}`;
}

export function whatsappHref(phone) {
  let digits = phoneDigits(phone);
  if (!digits) return '';
  if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (digits.length === 10) {
    digits = `91${digits}`;
  }
  return `https://wa.me/${digits}`;
}

export function driverLabel(driver) {
  if (!driver) return '';
  return driver.phone ? `${driver.name} · ${driver.phone}` : driver.name;
}
