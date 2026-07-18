import { Search, Map, Rocket, BarChart3 } from 'lucide-react';

const STEPS = [
  {
    icon: Search,
    title: 'Diagnoza',
    desc: 'Przeprowadzamy kompleksową analizę sytuacji. Identyfikujemy wyzwania, szanse i priorytety działań.',
  },
  {
    icon: Map,
    title: 'Strategia',
    desc: 'Tworzymy spersonalizowany plan działania z konkretnymi celami i kamieniami milowymi.',
  },
  {
    icon: Rocket,
    title: 'Egzekucja',
    desc: 'Wdrażamy zmiany wspólnie z zespołem klienta. Monitorujemy postępy i dostosowujemy działania.',
  },
  {
    icon: BarChart3,
    title: 'Rezultaty',
    desc: 'Mierzymy efekty i raportujemy wyniki. Zapewniamy ciągłe doskonalenie.',
  },
];

export default function Process() {
  return (
    <section id="jak-dzialamy" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white to-ink-50/50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-700 shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
            Jak działamy
          </span>
          <h2 className="reveal mt-5 font-display text-3xl font-extrabold tracking-tight text-ink-950 text-balance sm:text-4xl lg:text-5xl" data-delay="80">
            Od diagnozy do{' '}
            <span className="gradient-text">mierzalnych rezultatów</span>
          </h2>
          <p className="reveal mt-5 text-base leading-relaxed text-ink-600 text-pretty" data-delay="160">
            Pracujemy blisko z zespołami klientów, koncentrując się na trwałych efektach
            i długofalowej wartości dla organizacji.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16">
          {/* Connector line */}
          <div className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-ink-200 to-transparent lg:block" />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                className="reveal group relative"
                data-delay={`${i * 100}`}
              >
                <div className="relative h-full overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lift">
                  {/* Step number */}
                  <div className="relative z-10 mb-5 flex items-center justify-between">
                    <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 text-white shadow-glow transition-transform duration-500 group-hover:scale-110">
                      <step.icon className="h-5.5 w-5.5" />
                      <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-accent-400 text-[10px] font-bold text-ink-950">
                        {i + 1}
                      </span>
                    </div>
                    <span className="font-display text-5xl font-extrabold text-ink-50 transition-colors duration-500 group-hover:text-brand-50">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-ink-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.desc}</p>

                  {/* Bottom accent */}
                  <div className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 transition-all duration-500 group-hover:w-full" />
                </div>

                {/* Arrow between steps (desktop) */}
                {i < STEPS.length - 1 && (
                  <div className="pointer-events-none absolute -right-3 top-9 z-10 hidden h-6 w-6 place-items-center rounded-full border border-ink-200 bg-white text-ink-400 shadow-soft lg:grid">
                    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
                      <path d="M5 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
