import { useState } from 'react';
import { MapPin, Mail, Phone, Linkedin, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="kontakt" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-50/50 to-white" />
      <div className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full bg-brand-100/40 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: info */}
          <div className="lg:col-span-5">
            <span className="reveal inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-700 shadow-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              Porozmawiajmy
            </span>
            <h2 className="reveal mt-5 font-display text-3xl font-extrabold tracking-tight text-ink-950 text-balance sm:text-4xl lg:text-5xl" data-delay="80">
              Zamień wizję na{' '}
              <span className="gradient-text">wartość</span> w Twojej organizacji
            </h2>
            <p className="reveal mt-5 text-base leading-relaxed text-ink-600 text-pretty" data-delay="160">
              Skontaktuj się z nami, aby omówić Twoje wyzwania i możliwości. Odpowiadamy
              rzetelnie i terminowo — dopasowujemy się do Twoich potrzeb.
            </p>

            {/* Contact items */}
            <div className="reveal mt-8 space-y-3" data-delay="220">
              <a
                href="https://maps.google.com/?q=ul.+Malinowa+1,+57-300+Kłodzko"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-ink-200/70 bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-100 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">Lokalizacja</div>
                  <div className="text-sm font-semibold text-ink-900">ul. Malinowa 1, 57-300 Kłodzko</div>
                </div>
              </a>

              <a
                href="mailto:kontakt@abcactivebusinessconsulting.com"
                className="group flex items-center gap-4 rounded-2xl border border-ink-200/70 bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-100 text-accent-700 transition-colors group-hover:bg-accent-600 group-hover:text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">Email</div>
                  <div className="truncate text-sm font-semibold text-ink-900">kontakt@abcactivebusinessconsulting.com</div>
                </div>
              </a>

              <a
                href="tel:+48796910620"
                className="group flex items-center gap-4 rounded-2xl border border-ink-200/70 bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-100 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">Telefon</div>
                  <div className="text-sm font-semibold text-ink-900">+48 796 910 620</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-ink-200/70 bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink-100 text-ink-700 transition-colors group-hover:bg-ink-950 group-hover:text-white">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">LinkedIn</div>
                  <div className="text-sm font-semibold text-ink-900">Odwiedź nasz profil na LinkedIn</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <div className="reveal relative overflow-hidden rounded-4xl border border-ink-200/70 bg-white p-7 shadow-lift sm:p-9" data-delay="120">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-100/50 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 text-white shadow-soft">
                    <Send className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink-950">Napisz do nas</h3>
                    <p className="text-xs text-ink-500">Odpowiadamy zwykle w 24 godziny</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Imię i nazwisko" name="name" placeholder="Jan Kowalski" />
                    <Field label="Firma" name="company" placeholder="Twoja firma" required={false} />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Email" name="email" type="email" placeholder="jan@firma.pl" />
                    <Field label="Telefon" name="phone" type="tel" placeholder="+48 600 000 000" required={false} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-ink-700">Wiadomość</label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      placeholder="Opisz krótko swoje wyzwania i oczekiwania..."
                      className="w-full resize-none rounded-2xl border border-ink-200 bg-ink-50/40 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-all duration-200 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-xs leading-relaxed text-ink-600">
                    <input
                      type="checkbox"
                      required
                      className="mt-0.5 h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-400"
                    />
                    <span>
                      Administratorem Twoich danych osobowych jest ABC Active Business Consulting
                      Oliwia Pijowczyk. Dane wpisane w formularzu będą przetwarzane w celu udzielenia
                      odpowiedzi na Twoje zapytanie. Masz prawo do wglądu w swoje dane, ich poprawiania
                      oraz żądania ich usunięcia. Szczegółowe informacje znajdziesz w naszej{' '}
                      <a href="#privacy" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
                        Polityce Prywatności
                      </a>
                      .
                    </span>
                  </label>

                  <button
                    type="submit"
                    className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold text-white shadow-lift transition-all duration-300 ${
                      sent ? 'bg-emerald-600' : 'bg-ink-950 hover:bg-brand-700 hover:shadow-glow'
                    }`}
                  >
                    {sent ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Wiadomość wysłana — dziękujemy!
                      </>
                    ) : (
                      <>
                        Wyślij wiadomość
                        <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* ISO note */}
            <div className="reveal mt-4 flex items-center gap-3 rounded-2xl border border-ink-200/70 bg-white/60 p-4 backdrop-blur" data-delay="200">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-100 text-accent-700">
                <ShieldCheck className="h-4.5 w-4.5" />
              </span>
              <p className="text-xs leading-relaxed text-ink-600">
                Twoje dane są bezpieczne. Działamy zgodnie z RODO oraz Systemem Zarządzania Jakością
                ISO 9001:2015.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-ink-700">
        {label} {required && <span className="text-brand-600">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-ink-200 bg-ink-50/40 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-all duration-200 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100"
      />
    </div>
  );
}
