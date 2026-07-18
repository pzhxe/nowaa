import { useEffect, useState } from 'react';
import { Menu, X, Globe, ArrowUpRight } from 'lucide-react';
import logoMain from './logomain.png';
import logoMobile from './logomobile.png';

const NAV = [
  { label: 'Obszary ekspertyzy', href: '#ekspertyzy' },
  { label: 'O nas', href: '#o-nas' },
  { label: 'Jak działamy', href: '#jak-dzialamy' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass border-b border-ink-200/70 shadow-soft'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20">
        {/* Logo */}
        <a href="#top" className="group flex items-center gap-3" aria-label="ABC Active Business Consulting">
          <img src={logoMobile} alt="Active Business Consulting" className="block h-10 w-auto sm:hidden" />
          <img src={logoMain} alt="Active Business Consulting" className="hidden h-20 w-auto sm:block" />
          
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative rounded-full px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:text-ink-950"
            >
              <span className="relative z-10">{item.label}</span>
              <span className="absolute inset-0 scale-90 rounded-full bg-ink-100 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button
            className="hidden items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-semibold text-ink-700 transition-colors hover:border-ink-300 hover:bg-white sm:flex"
            aria-label="Zmień język"
          >
            <Globe className="h-3.5 w-3.5" />
            PL
          </button>
          <a
            href="#kontakt"
            className="group hidden items-center gap-1.5 rounded-full bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-brand-700 hover:shadow-glow sm:inline-flex"
          >
            Porozmawiajmy
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 bg-white/70 text-ink-800 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Otwórz menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
            <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
              <img src={logoMobile} alt="Active Business Consulting" className="h-10 w-auto rounded-xl object-contain" />
              <span className="font-display text-base font-bold text-ink-900">Menu</span>
            </a>
            <button
              className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 text-ink-700"
              onClick={() => setOpen(false)}
              aria-label="Zamknij menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 p-4">
            {NAV.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium text-ink-800 transition-colors hover:bg-ink-50"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 text-ink-400" />
              </a>
            ))}
          </nav>
          <div className="mt-auto space-y-3 border-t border-ink-100 p-5">
            <a
              href="#kontakt"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-ink-950 px-5 py-3 text-sm font-semibold text-white"
            >
              Porozmawiajmy
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="flex items-center justify-between text-xs text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" /> Polski
              </span>
              <span>ul. Malinowa 1, Kłodzko</span>
            </div>
          </div>
        </aside>
      </div>
    </header>
  );
}
