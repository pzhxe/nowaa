import { ArrowUpRight, Compass, KanbanSquare, LineChart, Factory } from 'lucide-react';

const AREAS = [
  {
    icon: Compass,
    title: 'Doradztwo Strategiczne',
    desc: 'Analizujemy sytuację Twojej firmy, identyfikujemy wyzwania i tworzymy spersonalizowane strategie wzrostu. Działamy od diagnozy po egzekucję.',
    tags: ['Diagnoza', 'Strategia wzrostu', 'Egzekucja'],
    accent: 'from-brand-500 to-brand-700',
  },
  {
    icon: KanbanSquare,
    title: 'Zarządzanie Projektami',
    desc: 'Prowadzimy złożone projekty transformacyjne, wdrażamy zmiany i optymalizujemy procesy. Bierzemy odpowiedzialność za rezultaty.',
    tags: ['Transformacje', 'Wdrażanie zmian', 'Optymalizacja'],
    accent: 'from-accent-500 to-accent-700',
  },
  {
    icon: LineChart,
    title: 'Wsparcie PE/VC',
    desc: 'Wspieramy inwestorów w analizie due diligence, przygotowaniu spółek do transakcji i realizacji planów tworzenia wartości (VCP).',
    tags: ['Due diligence', 'VCP', 'Przygotowanie do transakcji'],
    accent: 'from-emerald-500 to-emerald-700',
  },
  {
    icon: Factory,
    title: 'Optymalizacja Produkcji',
    desc: 'Pomagamy fabrykom OEM zwiększać efektywność, redukować koszty i wdrażać najlepsze praktyki zarządzania operacyjnego.',
    tags: ['Efektywność', 'Redukcja kosztów', 'OEM'],
    accent: 'from-ink-700 to-ink-900',
  },
];

export default function Expertise() {
  return (
    <section id="ekspertyzy" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="reveal inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-700 shadow-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              Obszary ekspertyzy
            </span>
            <h2 className="reveal mt-5 font-display text-3xl font-extrabold tracking-tight text-ink-950 text-balance sm:text-4xl lg:text-5xl" data-delay="80">
              Łączymy doświadczenie zarządcze z{' '}
              <span className="gradient-text">pragmatyzmem operacyjnym</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="reveal text-base leading-relaxed text-ink-600 text-pretty" data-delay="160">
              Działamy tam, gdzie strategia spotyka się z operacją. Każdy obszar prowadzimy od diagnozy
              po wdrożenie — z odpowiedzialnością za rezultaty, nie za same rekomendacje.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area, i) => (
            <article
              key={area.title}
              className="reveal group relative flex flex-col overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-ink-300 hover:shadow-lift"
              data-delay={`${i * 90}`}
            >
              {/* Hover gradient backdrop */}
              <div className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${area.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-[0.04]`} />
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-ink-100 to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              {/* Icon */}
              <div className="relative mb-5">
                <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${area.accent} text-white shadow-soft`}>
                  <area.icon className="h-6 w-6" />
                </div>
                <span className="absolute right-0 top-0 grid h-8 w-8 place-items-center rounded-full border border-ink-200 bg-white text-ink-400 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <h3 className="font-display text-lg font-bold leading-snug text-ink-950">
                {area.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{area.desc}</p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-ink-100 pt-4">
                {area.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-ink-50 px-2.5 py-1 text-[11px] font-medium text-ink-600"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Number watermark */}
              <span className="pointer-events-none absolute -bottom-3 right-4 font-display text-6xl font-extrabold text-ink-50">
                {String(i + 1).padStart(2, '0')}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
