import { useEffect, useState } from 'react';
import { useWorld } from '@/world/WorldContext';
import { useLang, LangToggle } from '@/i18n';

const LINKS = [
  { href: '#projects-section', label: { en: 'Projects', pt: 'Projetos' } },
  { href: '#experience-section', label: { en: 'Experience', pt: 'Experiência' } },
  { href: '#skills-section', label: { en: 'Skills', pt: 'Habilidades' } },
  { href: '#contact-section', label: { en: 'Contact', pt: 'Contato' } },
];

/**
 * Compact mobile nav — logo + hamburger. Opening the menu slides in a
 * simple overlay of section anchors.
 */
export function MobileNav() {
  const { closeRoom, openRoom } = useWorld();
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goHome = () => {
    if (openRoom) closeRoom();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setOpen(false);
  };

  const goTo = (href: string) => {
    if (openRoom) closeRoom();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[80] transition-colors ${
          scrolled ? 'bg-paper/90 backdrop-blur-sm' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={goHome}
            className="flex items-center gap-2 font-display font-bold text-base tracking-tight text-ink"
            aria-label={t({ en: 'Home', pt: 'Início' })}
          >
            <span className="inline-block h-5 w-5 rounded-full border-[1.5px] border-ink" />
            Ricardo
          </button>

          <div className="flex items-center gap-3">
          <LangToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex flex-col items-end gap-[5px] p-2"
            aria-label={open ? t({ en: 'Close menu', pt: 'Fechar menu' }) : t({ en: 'Open menu', pt: 'Abrir menu' })}
            aria-expanded={open}
          >
            <span
              className={`block h-[1.5px] bg-ink transition-all ${open ? 'w-6 rotate-45 translate-y-[7px]' : 'w-6'}`}
            />
            <span className={`block h-[1.5px] bg-ink transition-opacity ${open ? 'opacity-0' : 'w-4 opacity-100'}`} />
            <span
              className={`block h-[1.5px] bg-ink transition-all ${open ? 'w-6 -rotate-45 -translate-y-[7px]' : 'w-5'}`}
            />
          </button>
          </div>
        </div>
      </header>

      {/* Menu overlay */}
      <div
        className={`fixed inset-0 z-[79] transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          background: 'radial-gradient(120% 90% at 50% 50%, #faf6ea 0%, #ebe6d8 100%)',
        }}
      >
        <nav className="flex flex-col items-start justify-center h-full pl-8 gap-4">
          {LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => goTo(link.href)}
              className="font-display font-black text-4xl leading-none tracking-tightest text-ink text-left"
            >
              {t(link.label)}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
