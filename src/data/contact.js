// Options and validation shared by the contact form (client) and its server action.

export const CONTACT_SERVICES = [
  "Custom Software",
  "Website",
  "Mobile App",
  "UI/UX & Branding",
  "AI & Automation",
  "Cloud & DevOps",
  "Game Development",
  "Marketing & SEO",
];

export const CONTACT_BUDGETS = ["Under ₹50K", "₹50K – 2L", "₹2L – 5L", "₹5L+", "Not sure yet"];

export const CONTACT_TIMELINES = ["ASAP", "1 – 3 months", "3 – 6 months", "Flexible"];

export const MESSAGE_MAX = 2000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,}$/;

export function validateContact(data) {
  const errors = {};
  if (data.name.trim().length < 2) errors.name = "Tell us what to call you.";
  if (!EMAIL_RE.test(data.email.trim())) errors.email = "That email doesn't look right.";
  if (data.phone.trim() && !PHONE_RE.test(data.phone.trim()))
    errors.phone = "Check the phone number.";
  if (data.message.trim().length < 20)
    errors.message = "A couple of sentences helps us prepare (20+ characters).";
  return errors;
}
