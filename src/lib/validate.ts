// Contact field checks shared by the browser forms and /api/lead, so both sides agree on what a valid lead is.
// Each validator returns an error message for the visitor, or "" when the value is fine.

export const cleanName = (s: string) => s.replace(/\s+/g, " ").trim();

export function validateName(raw: string) {
  const name = cleanName(raw);
  if (!name) return "What should we call you?";
  if (/[0-9@/:\\<>{}[\]_=+*#$%^&|~]/.test(name)) return "Please use letters only for your name.";
  if (!/^[\p{L}][\p{L}\p{M}' .-]*$/u.test(name)) return "Please use letters only for your name.";
  if ((name.match(/\p{L}/gu) ?? []).length < 2) return "Please enter your name.";
  if (name.length > 60) return "That name is too long.";
  return "";
}

/** Australian number in national format (0XXXXXXXXX), or "" if it can't be one. Accepts +61 / 61 / 0 prefixes. */
export function auNational(raw: string) {
  let d = raw.replace(/[\s().-]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  if (!/^\d+$/.test(d)) return "";
  if (d.startsWith("61")) d = `0${d.slice(2).replace(/^0/, "")}`;
  else if (d.length === 9 && /^[2-478]/.test(d)) d = `0${d}`;
  return d;
}

/** +61XXXXXXXXX for GoHighLevel, so it matches existing contacts and can send SMS. */
export const auE164 = (raw: string) => {
  const n = auNational(raw);
  return n && !validatePhone(raw) ? `+61${n.slice(1)}` : "";
};

export function validatePhone(raw: string) {
  if (!raw.trim()) return "We need a phone number to send your price.";
  const n = auNational(raw);
  if (!n) return "Please enter a phone number using digits only.";
  // Mobiles are 04XXXXXXXX; landlines 02, 03, 07, 08 + 8 digits. 13/1300/1800 numbers can't receive a callback text.
  if (!/^0[2-478]\d{8}$/.test(n)) {
    if (n.length > 10) return "That number looks too long. Mobiles have 10 digits, e.g. 0412 345 678.";
    if (n.length < 10) return "That number looks too short. Mobiles have 10 digits, e.g. 0412 345 678.";
    return "Please enter an Australian mobile or landline number.";
  }
  // Obvious fakes: the same digit repeated, e.g. 0400 000 000 or 0411 111 111.
  if (/^0[2-478](\d)\1{7}$/.test(n) || /^04(\d)\1{7}$/.test(n)) return "Please enter your real number so we can send your price.";
  return "";
}

const EMAIL_RE = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,}$/i;

// Common misspellings of the big email providers, for a "Did you mean …?" hint.
const DOMAIN_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com",
  "gmail.cm": "gmail.com", "gnail.com": "gmail.com", "gmaill.com": "gmail.com", "gmail.com.au": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com", "hotmail.co": "hotmail.com", "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com", "outlook.co": "outlook.com", "outlook.con": "outlook.com",
  "yaho.com": "yahoo.com", "yahoo.co": "yahoo.com", "yahoo.con": "yahoo.com", "yahooo.com": "yahoo.com",
  "bigpond.co": "bigpond.com", "bigpond.con": "bigpond.com", "bigpond.com.a": "bigpond.com",
  "icloud.co": "icloud.com", "iclod.com": "icloud.com", "icoud.com": "icloud.com",
};

export const cleanEmail = (s: string) => s.trim().toLowerCase();

export function validateEmail(raw: string, required = false) {
  const email = cleanEmail(raw);
  if (!email) return required ? "We need an email to send your written quote." : "";
  if (email.length > 254 || !EMAIL_RE.test(email) || email.includes("..")) return "That email doesn't look right. Check for typos, e.g. name@gmail.com.";
  const domain = email.split("@")[1];
  if (DOMAIN_TYPOS[domain]) return `Did you mean ${email.split("@")[0]}@${DOMAIN_TYPOS[domain]}?`;
  return "";
}
