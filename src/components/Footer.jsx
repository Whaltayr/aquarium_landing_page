import { company, contact, footer, footerLinks } from '../data/siteData';
import { getContactCta, mailUrl, phoneUrl, whatsappUrl } from '../lib/contact';
import Button from './Button';
import Icon from './Icons';
import Logo from './Logo';

const linkClass = 'transition-colors duration-200 hover:text-white';

function contactRows() {
  return [
    { icon: 'whatsapp', label: 'WhatsApp', value: contact.whatsapp, href: whatsappUrl(), external: true },
    { icon: 'phone', label: 'Telefone', value: contact.phone, href: phoneUrl() },
    { icon: 'mail', label: 'Email', value: contact.email, href: mailUrl() },
    { icon: 'pin', label: 'Localização', value: contact.location },
  ].filter((row) => row.value);
}

function socialRows() {
  return [
    { icon: 'instagram', label: 'Instagram', href: contact.instagram },
    { icon: 'facebook', label: 'Facebook', href: contact.facebook },
  ].filter((row) => row.href);
}

export default function Footer() {
  const cta = getContactCta();
  const rows = contactRows();
  const social = socialRows();

  return (
    <footer id="contacto" className="bg-navy text-white/70">
      <div className="wrap py-20 lg:py-28">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-14 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-[16ch] font-display text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.04] tracking-tight text-white">
            {footer.lead}
          </h2>
          <Button href={cta.href} external={cta.external} className="w-full md:w-auto">
            Contacte-nos
          </Button>
        </div>

        <div className="grid gap-12 pt-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="text-white" />
            <p className="mt-5 max-w-[34ch] leading-relaxed">{company.description}</p>
          </div>

          <nav aria-label="Rodapé" className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Navegação</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className={linkClass}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Contactos</h3>
            {rows.length === 0 && social.length === 0 ? (
              <p className="mt-5">{footer.emptyContacts}</p>
            ) : (
              <>
                <ul className="mt-5 space-y-3">
                  {rows.map(({ icon, label, value, href, external }) => (
                    <li key={label} className="flex items-start gap-3">
                      <Icon name={icon} className="mt-0.5 size-5 shrink-0 text-teal" />
                      {href ? (
                        <a
                          href={href}
                          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className={linkClass}
                        >
                          <span className="sr-only">{label}: </span>
                          {value}
                        </a>
                      ) : (
                        <span>
                          <span className="sr-only">{label}: </span>
                          {value}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                {social.length > 0 && (
                  <ul className="mt-6 flex gap-3">
                    {social.map(({ icon, label, href }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="grid size-11 place-items-center rounded-md border border-white/15 transition-colors duration-200 hover:border-teal hover:text-white"
                        >
                          <Icon name={icon} />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        </div>

        <p className="mt-16 text-sm text-white/50">
          © {new Date().getFullYear()} {company.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
