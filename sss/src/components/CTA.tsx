import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal relative overflow-hidden rounded-5xl border border-ink-200/70 bg-gradient-to-br from-ink-950 via-brand-950 to-ink-900 p-8 text-white shadow-lift sm:p-14 lg:p-20">
          {/* Decorative */}
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />
          <div className="absolute inset-0 bg-dots opacity-[0.06]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/80 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-accent-300" />
                Gotowy na transformację?
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl">
                Gotowy na{' '}
                <span className="relative">
                  <span className="bg-gradient-to-r from-accent-300 to-accent-500 bg-clip-text text-transparent">
                    transformację
                  </span>
                </span>
                ?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 text-pretty">
                Skontaktuj się z nami i dowiedz się, jak możemy pomóc Twojej firmie osiągnąć sukces.
                Zamień wizję na wartość w Twojej organizacji.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <a
                href="#kontakt"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-ink-950 shadow-lift transition-all duration-300 hover:bg-accent-300 hover:shadow-glow"
              >
                Porozmawiajmy
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="tel:+48796910620"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-4 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
              >
                +48 796 910 620
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
