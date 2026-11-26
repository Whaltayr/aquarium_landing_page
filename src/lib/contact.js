import { contact } from '../data/siteData';

const digits = (value) => value.replace(/\D/g, '');

export const whatsappUrl = () =>
  contact.whatsapp
    ? `https://wa.me/${digits(contact.whatsapp)}?text=${encodeURIComponent(contact.whatsappMessage)}`
    : null;
export const phoneUrl = () => (contact.phone ? `tel:${contact.phone.replace(/[^\d+]/g, '')}` : null);
export const mailUrl = () => (contact.email ? `mailto:${contact.email}` : null);

// Where "Contacte-nos" goes: the best configured channel, else the footer contact area.
export function getContactCta() {
  const wa = whatsappUrl();
  if (wa) return { href: wa, external: true };
  return { href: mailUrl() ?? phoneUrl() ?? '#contacto' };
}
