export function sanitizeText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength).replace(/[\r\n\u0000]/g, " ");
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function buildMailtoUrl({
  to,
  name,
  email,
  message,
}: {
  to: string;
  name: string;
  email: string;
  message: string;
}): string {
  const subject = `Photography Inquiry from ${name}`;
  const body = `${message}\n\nFrom: ${name} <${email}>`;
  return `${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
