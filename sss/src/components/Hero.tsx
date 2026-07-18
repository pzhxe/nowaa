import { ArrowRight, Sparkles, TrendingUp, ShieldCheck, Layers } from 'lucide-react';

const STATS = [
  { value: 'ISO 9001:2015', label: 'Certyfikowany system jakości' },
  { value: '4', label: 'Obszary ekspertyzy' },
  { value: 'PE / VC', label: 'Wsparcie inwestorów' },
];

const BADGES = [
  { icon: Layers, text: 'Doradztwo strategiczne' },
  { icon: TrendingUp, text: 'Zarządzanie projektami' },
  { icon: ShieldCheck, text: 'Compliance & jakość' },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 lg:pt-44 lg:pb-28">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/60 via-white to-white" />
      <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
      <div className="absolute -top-32 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-200/40 via-brand-100/30 to-transparent blur-3xl" />
      <div className="absolute -right-24 top-24 -z-10 h-72 w-72 rounded-full bg-accent-200/30 blur-3xl animate-float-slow" />
      <div className="absolute -left-24 top-40 -z-10 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl animate-float-slow" style={{ animationDelay: '2s' }} />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <div className="reveal inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-soft backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-brand-500" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
              </span>
              Butikowe doradztwo i szkolenia
            </div>

            <h1 className="reveal mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-950 text-balance sm:text-5xl lg:text-6xl xl:text-7xl" data-delay="80">
              Przekształcamy biznes w{' '}
              <span className="relative whitespace-nowrap">
                <span className="gradient-text">realną wartość</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full text-brand-400"
                  viewBox="0 0 300 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M2 9C70 3 230 2 298 6"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="reveal mt-7 max-w-xl text-lg leading-relaxed text-ink-600 text-pretty" data-delay="160">
              Butikowe doradztwo i szkolenia, które zamieniają strategię w realne wyniki,
              a potencjał organizacji w trwałą przewagę konkurencyjną.
            </p>

            <div className="reveal mt-8 flex flex-wrap items-center gap-3" data-delay="240">
              <a
                href="#kontakt"
                className="group inline-flex items-center gap-2 rounded-full bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white shadow-lift transition-all duration-300 hover:bg-brand-700 hover:shadow-glow"
              >
                Zaczynamy transformację
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#ekspertyzy"
                className="group inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/70 px-6 py-3.5 text-sm font-semibold text-ink-800 backdrop-blur transition-all duration-300 hover:border-ink-300 hover:bg-white"
              >
                Poznaj obszary ekspertyzy
                <span className="grid h-5 w-5 place-items-center rounded-full bg-ink-100 text-ink-700 transition-colors group-hover:bg-brand-100 group-hover:text-brand-700">
                  <ArrowRight className="h-3 w-3" />
                </span>
              </a>
            </div>

            {/* Badges */}
            <div className="reveal mt-10 flex flex-wrap gap-2.5" data-delay="320">
              {BADGES.map((b) => (
                <span
                  key={b.text}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-200/80 bg-white/60 px-3.5 py-2 text-xs font-medium text-ink-700 backdrop-blur"
                >
                  <b.icon className="h-3.5 w-3.5 text-brand-600" />
                  {b.text}
                </span>
              ))}
            </div>
          </div>

          {/* Right: visual card */}
          <div className="lg:col-span-5">
            <div className="reveal relative" data-delay="200">
              {/* Main card */}
              <div className="relative overflow-hidden rounded-4xl border border-ink-200/70 bg-gradient-to-br from-ink-950 via-brand-950 to-ink-900 p-7 text-white shadow-lift">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/30 blur-3xl" />
                <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-accent-500/20 blur-3xl" />
                <div className="absolute inset-0 bg-dots opacity-[0.07]" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/80">
                      <Sparkles className="h-3 w-3 text-accent-300" />
                      Wartość dla biznesu
                    </div>
                    <span className="text-[11px] font-medium text-white/50">v.2025</span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold leading-tight">
                    Od diagnozy do <span className="text-accent-300">egzekucji</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    Prowadzimy kompleksowe projekty transformacyjne — od analizy, przez strategię,
                    po wdrożenie i mierzalne rezultaty.
                  </p>

                  {/* Mini process */}
                  <div className="mt-6 grid grid-cols-4 gap-2">
                    {['Diagnoza', 'Strategia', 'Egzekucja', 'Rezultaty'].map((step, i) => (
                      <div key={step} className="group/step relative">
                        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-center transition-colors hover:bg-white/[0.08]">
                          <div className="mx-auto mb-1.5 grid h-6 w-6 place-items-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                            {i + 1}
                          </div>
                          <div className="text-[10px] font-medium text-white/80">{step}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                    {STATS.map((s) => (
                      <div key={s.label}>
                        <div className="font-display text-lg font-bold text-white">{s.value}</div>
                        <div className="mt-0.5 text-[10px] leading-tight text-white/55">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating accent card */}
              <div className="absolute -bottom-6 -left-6 hidden w-56 rotate-[-3deg] rounded-2xl border border-ink-200/70 bg-white p-4 shadow-lift sm:block">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent-100 text-accent-700">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-ink-900">ISO 9001:2015</div>
                    <div className="text-[10px] text-ink-500">Certyfikowana jakość</div>
                  </div>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-accent-400 to-accent-600" />
                </div>
              </div>

              {/* Floating top-right pill */}
              <div className="absolute -right-4 -top-4 hidden rotate-[4deg] items-center gap-2 rounded-full border border-ink-200/70 bg-white px-3.5 py-2 shadow-lift sm:flex">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-100 text-brand-700">
                  <TrendingUp className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold text-ink-800">Trwały wzrost</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div className="reveal mt-20 border-t border-ink-200/70 pt-8" data-delay="120">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-500">
              Zgodne z wymaganiami Systemu Zarządzania Jakością
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-ink-400">
              <span className="font-display text-sm font-bold tracking-tight text-ink-700">ISO 9001:2015</span>
              <span className="h-4 w-px bg-ink-200" />
              <span className="text-sm font-medium">Lean Six Sigma</span>
              <span className="h-4 w-px bg-ink-200" />
              <span className="text-sm font-medium">Zarządzanie Jakością</span>
              <span className="h-4 w-px bg-ink-200" />
              <span className="text-sm font-medium">Zarządzanie Sprzedażą</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
