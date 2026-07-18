import { Target, Eye, BadgeCheck, Download, FileText } from 'lucide-react';

export default function About() {
  return (
    <section id="o-nas" className="relative overflow-hidden py-20 sm:py-28">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-ink-50/60 to-white" />
      <div className="absolute -left-32 top-1/3 -z-10 h-96 w-96 rounded-full bg-brand-100/40 blur-3xl" />
      <div className="absolute -right-32 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-accent-100/40 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Intro */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="reveal inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-700 shadow-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              Kim jesteśmy
            </span>
            <h2 className="reveal mt-5 font-display text-3xl font-extrabold tracking-tight text-ink-950 text-balance sm:text-4xl lg:text-5xl" data-delay="80">
              Butikowa firma doradczo-szkoleniowa
            </h2>
            <p className="reveal mt-5 text-base leading-relaxed text-ink-600 text-pretty" data-delay="160">
              ABC Active Business Consulting to butikowa firma doradczo-szkoleniowa, która wspiera
              producentów, inwestorów oraz właścicieli fabryk w podejmowaniu trafnych decyzji
              strategicznych i operacyjnych oraz w budowaniu skutecznych systemów zarządzania.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="reveal grid gap-4 sm:grid-cols-2" data-delay="120">
              {/* Mission */}
              <div className="group relative overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-100/60 blur-2xl transition-opacity duration-500 group-hover:bg-brand-200/80" />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-600 text-white shadow-soft">
                      <Target className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-ink-950">Misja</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-600">
                    Wspieramy firmy w podejmowaniu właściwych decyzji strategicznych i operacyjnych.
                    Świadczymy profesjonalne usługi konsultingowe i szkoleniowe w sposób rzetelny,
                    terminowy i dopasowany do potrzeb klienta, z ciągłym doskonaleniem jakości usług.
                  </p>
                </div>
              </div>

              {/* Vision */}
              <div className="group relative overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-100/60 blur-2xl transition-opacity duration-500 group-hover:bg-accent-200/80" />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-600 text-white shadow-soft">
                      <Eye className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-ink-950">Wizja</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-600">
                    Pomagamy przedsiębiorstwom i liderom rozwijać się w dynamicznym otoczeniu rynkowym —
                    zmieniając dane w wiedzę, ryzyka w szanse, a plany w trwały wzrost.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Person + ISO */}
        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          {/* Person card */}
          <div className="reveal lg:col-span-7">
            <div className="group relative h-full overflow-hidden rounded-4xl border border-ink-200/70 bg-gradient-to-br from-ink-950 via-brand-950 to-ink-900 p-7 text-white shadow-lift sm:p-9">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
              <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-accent-500/15 blur-3xl" />
              <div className="absolute inset-0 bg-dots opacity-[0.06]" />

              <div className="relative grid gap-7 sm:grid-cols-5 sm:items-center">
                <div className="sm:col-span-2">
                  <div className="relative mx-auto aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-lift">
                    <img
                      src="https://www.abcactivebusinessconsulting.com/assets/osoba2.jpg"
                      alt="Oliwia Pijowczyk — Owner & Project Manager"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/80 to-transparent" />
                  </div>
                </div>
                <div className="sm:col-span-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/80">
                    <BadgeCheck className="h-3.5 w-3.5 text-accent-300" />
                    Zespół
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">Oliwia Pijowczyk</h3>
                  <p className="mt-1 text-sm font-medium text-brand-200">Owner &amp; Project Manager</p>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">
                    Pomagamy organizacjom zwiększać efektywność procesów, rozwijać sprzedaż oraz
                    porządkować obszary jakości, compliance i współpracy zespołowej, dostarczając
                    rozwiązania dopasowane do realnych potrzeb biznesu.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {['Lean Six Sigma', 'Zarządzanie Jakością', 'Zarządzanie Sprzedażą'].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ISO card */}
          <div className="reveal lg:col-span-5" data-delay="120">
            <div className="group relative flex h-full flex-col overflow-hidden rounded-4xl border border-ink-200/70 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-8">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent-100/60 blur-3xl" />
              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-700">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Certyfikat
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-ink-950 sm:text-3xl">
                      ISO 9001:2015
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      Nasze procesy są zgodne z wymaganiami Systemu Zarządzania Jakością ISO 9001:2015,
                      co gwarantuje najwyższą jakość usług.
                    </p>
                  </div>
                  <div className="relative grid h-20 w-20 shrink-0 place-items-center">
                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent-300/70" />
                    <img
                      src="https://www.abcactivebusinessconsulting.com/assets/9001%20(2).png"
                      alt="Certyfikat ISO 9001"
                      className="h-16 w-16 rounded-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-ink-100 bg-ink-50/60 p-4">
                  <p className="text-xs font-medium text-ink-600">
                    Pobierz oficjalny certyfikat w wersji PL lub EN.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href="#kontakt"
                      className="group/dl inline-flex items-center gap-1.5 rounded-full bg-ink-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Wersja PL
                    </a>
                    <a
                      href="#kontakt"
                      className="group/dl inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-4 py-2 text-xs font-semibold text-ink-800 transition-colors hover:border-ink-300"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Wersja EN
                    </a>
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <div className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-3">
                    <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-brand-700">
                      <BadgeCheck className="h-4.5 w-4.5" />
                    </div>
                    <div className="text-xs leading-tight text-ink-600">
                      <span className="font-semibold text-ink-900">Ciągłe doskonalenie</span>
                      <br />
                      jakości usług
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
