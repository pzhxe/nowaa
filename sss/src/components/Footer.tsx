import { Linkedin, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import logoMobile from './logomobile.png';

const LINKS = [
  { label: 'Obszary ekspertyzy', href: '#ekspertyzy' },
  { label: 'O nas', href: '#o-nas' },
  { label: 'Jak działamy', href: '#jak-dzialamy' },
  { label: 'Kontakt', href: '#kontakt' },
];

const EXPERTISE = [
  'Doradztwo Strategiczne',
  'Zarządzanie Projektami',
  'Wsparcie PE/VC',
  'Optymalizacja Produkcji',
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white">
      {/* Top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent" />
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-600/15 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl" />
      <div className="absolute inset-0 bg-dots opacity-[0.04]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href="#top" className="group inline-flex items-center gap-3" aria-label="ABC Active Business Consulting">
              <img src={logoMobile} alt="Active Business Consulting" className="h-12 w-auto rounded-xl bg-white/5 p-2 object-contain" />
              <span className="hidden flex-col leading-tight sm:flex">
                <span className="font-display text-base font-bold">Active Business Consulting</span>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
                  Butikowe doradztwo
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60 text-pretty">
              Butikowe doradztwo i szkolenia, które zamieniają strategię w realne wyniki,
              a potencjał organizacji w trwałą przewagę konkurencyjną.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {['ISO 9001:2015', 'Lean Six Sigma'].map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white/70"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">Linki</h4>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-brand-400 transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">Ekspertyza</h4>
            <ul className="mt-4 space-y-2.5">
              {EXPERTISE.map((e) => (
                <li key={e}>
                  <a
                    href="#ekspertyzy"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {e}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">Kontakt</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>ul. Malinowa 1<br />57-300 Kłodzko</span>
              </li>
              <li>
                <a href="tel:+48796910620" className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                  +48 796 910 620
                </a>
              </li>
              <li>
                <a href="mailto:kontakt@abcactivebusinessconsulting.com" className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                  <span className="break-all">kontakt@abcactivebusinessconsulting.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-brand-400" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs text-white/50">
            © 2025 Active Business Consulting. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex items-center gap-5 text-xs text-white/50">
            <a href="#privacy" className="transition-colors hover:text-white">Polityka Prywatności</a>
            <span className="h-3 w-px bg-white/20" />
            <a href="#top" className="group inline-flex items-center gap-1.5 transition-colors hover:text-white">
              Do góry
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-brand-500">
                <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3">
                  <path d="M12 19V5m0 0-6 6m6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
