import { useState } from 'react';
import { ArrowRight, FileText, MessageCircle, Printer, X } from 'lucide-react';
import { useI18n, type Language } from '../i18n';
import { Logo } from './Logo';
import { Reveal } from './Reveal';

const LANGUAGES: { code: Language; label: string; full: string }[] = [
  { code: 'kz', label: 'KZ', full: 'Қазақша' },
  { code: 'ru', label: 'RU', full: 'Русский' },
  { code: 'en', label: 'EN', full: 'English' },
];

const WHATSAPP_NUMBER = '77019954217';

export function CtaFooterSection() {
  const { lang, setLang, t } = useI18n();
  const [specsOpen, setSpecsOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t.cta.whatsappMessage
  )}`;

  const navLinks = [
    { href: '#overview', label: t.nav.overview },
    { href: '#problem', label: t.nav.problem },
    { href: '#solution', label: t.nav.solution },
    { href: '#pilot', label: t.nav.pilot },
    { href: '#technology', label: t.nav.technology },
    { href: '#vision', label: t.nav.vision },
  ];

  return (
    <>
      {/* Block 12: Final Institutional CTA */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-8 sm:p-12 lg:p-14">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C81]">
                    {t.cta.eyebrow}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-[2.25rem] lg:leading-tight">
                    {t.cta.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    {t.cta.subtitle}
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#122E54] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="h-4 w-4 text-sky-300" aria-hidden="true" />
                      <span>{t.cta.primaryButton}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSpecsOpen(true)}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0F4C81] hover:bg-slate-50 cursor-pointer"
                    >
                      <FileText className="h-4 w-4 text-[#0F4C81]" aria-hidden="true" />
                      <span>{t.cta.secondaryButton}</span>
                    </button>
                  </div>
                </div>

                {/* Project Contacts Block */}
                <div className="lg:col-span-5">
                  <div className="rounded-xl border border-slate-200 bg-white p-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t.cta.contactsPlaceholderTitle}
                    </div>
                    <dl className="mt-4 space-y-3.5">
                      {t.cta.contactsPlaceholderItems.map((item, idx) => (
                        <div
                          key={idx}
                          className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0"
                        >
                          <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
                          <dd className="mt-0.5 text-sm">
                            {item.href ? (
                              <a
                                href={item.href.startsWith('https://wa.me/') ? whatsappUrl : item.href}
                                target={item.href.startsWith('http') ? '_blank' : undefined}
                                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="font-mono-tech font-medium text-[#0B1F3A] hover:text-[#0F4C81] transition-colors"
                              >
                                {item.value}
                              </a>
                            ) : (
                              <span className="text-slate-700">{item.value}</span>
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Institutional Footer */}
      <footer className="border-t border-slate-800 bg-[#071529] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Logo inverted />
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                {t.brand.country} • {t.brand.presentationDate}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">{t.footer.disclaimer}</p>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                {t.footer.navigationTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-slate-300 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Language Switcher Column */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                {t.footer.languageTitle}
              </h3>
              <div className="mt-4 flex flex-col gap-2">
                {LANGUAGES.map((item) => {
                  const active = lang === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      aria-pressed={active}
                      className={`inline-flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-sky-400/50 bg-sky-400/15 text-white'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span>{item.full}</span>
                      <span className="font-mono-tech text-[11px] text-sky-300">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contacts Column */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                {t.footer.contactsTitle}
              </h3>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky-300 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>+7 (701) 995 42 17</span>
              </a>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {t.footer.contactsNote}
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <div>{t.footer.copyright}</div>
            <div className="font-mono-tech text-[11px] text-slate-500">
              {t.brand.name} — {t.brand.country}
            </div>
          </div>
        </div>
      </footer>

      {/* Modal: Technical Specification Summary */}
      {specsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="specs-modal-title"
        >
          <div className="relative w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSpecsOpen(false)}
              aria-label={t.modals.close}
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 id="specs-modal-title" className="text-xl font-bold text-[#0B1F3A] pr-8">
              {t.modals.specsTitle}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">{t.modals.specsSubtitle}</p>

            <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-200">
                  {t.modals.specsRows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F6F8FB]'}>
                      <th
                        scope="row"
                        className="px-4 py-3 font-medium text-slate-700 w-5/12 align-top"
                      >
                        {row.parameter}
                      </th>
                      <td className="font-mono-tech px-4 py-3 text-xs font-semibold text-[#0B1F3A] sm:text-[13px]">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">{t.modals.specsDisclaimer}</p>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
              >
                <Printer className="h-4 w-4 text-[#0F4C81]" aria-hidden="true" />
                <span>{t.modals.printButton}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
