import { useEffect, useRef, useState } from 'react';
import { navLinks } from '../data/siteData';
import { getContactCta } from '../lib/contact';
import Button from './Button';
import Icon from './Icons';
import Logo from './Logo';

const SECTION_IDS = ['inicio', 'servicos', 'projectos', 'sobre'];

function useScrolled(threshold) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

// The section crossing the middle of the viewport.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const active = useActiveSection(SECTION_IDS);
  const toggleRef = useRef(null);
  const cta = getContactCta();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white">
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-linear-to-b from-navy/60 to-transparent transition-opacity duration-300 ${solid ? 'opacity-0' : 'opacity-100'}`}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-navy/92 shadow-[0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-md transition-opacity duration-300 ${solid ? 'opacity-100' : 'opacity-0'}`}
      />

      <div className="wrap grid h-[4.5rem] grid-cols-[1fr_auto] items-center md:h-20 md:grid-cols-[1fr_auto_1fr]">
        <a href="#inicio" aria-label="Ir para o início" className="justify-self-start" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-10">
            {navLinks.map(({ label, href }) => {
              const isActive = href === `#${active}`;
              return (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group relative py-2 text-[0.95rem] font-medium transition-colors duration-200 hover:text-white ${isActive ? 'text-white' : 'text-white/70'}`}
                  >
                    {label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-teal transition-transform duration-300 ease-soft group-hover:scale-x-100 ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <Button size="sm" className="max-md:hidden" href={cta.href} external={cta.external}>
            Contacte-nos
          </Button>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-md transition-colors hover:bg-white/10 md:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} className="size-6" />
          </button>
        </div>
      </div>

      <div
        id="menu-movel"
        className={`absolute inset-x-0 top-full bg-navy transition-[opacity,transform,visibility] duration-300 ease-soft md:hidden ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}
      >
        <nav aria-label="Menu móvel" className="wrap pb-8 pt-2">
          <ul>
            {navLinks.map(({ label, href }) => (
              <li key={href} className="border-b border-white/10">
                <a href={href} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl font-medium">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Button className="mt-6 w-full" href={cta.href} external={cta.external} onClick={() => setOpen(false)}>
            Contacte-nos
          </Button>
        </nav>
      </div>
    </header>
  );
}
