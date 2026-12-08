import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useI18n, type Language } from '../i18n';
import { Logo } from './Logo';

const LANGUAGES: { code: Language; label: string; aria: string }[] = [
  { code: 'kz', label: 'KZ', aria: 'Қазақша' },
  { code: 'ru', label: 'RU', aria: 'Русский' },
  { code: 'en', label: 'EN', aria: 'English' },
];

export function Header() {
  const { lang, setLang, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      <a
        href="#overview"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t.nav.skipToContent}
      </a>

      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          scrolled
            ? 'border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-[0_1px_12px_rgba(11,31,58,0.05)]'
            : 'border-b border-slate-200/70 bg-white'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="#overview"
            className="min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] rounded-lg"
            aria-label={t.brand.name}
          >
            <Logo hideSubtitleMobile />
          </a>

          <div className="hidden xl:flex items-center gap-7">
            <nav aria-label="Main navigation" className="flex items-center gap-6">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[13.5px] font-medium text-slate-600 transition-colors hover:text-[#0B1F3A] focus:outline-none focus-visible:text-[#0F4C81] whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="h-5 w-px bg-slate-200" aria-hidden="true" />

            <div
              role="group"
              aria-label={t.footer.languageTitle}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
            >
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    aria-label={item.aria}
                    aria-pressed={active}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0B1F3A] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex shrink-0 xl:hidden items-center gap-2">
            <div
              role="group"
              aria-label={t.footer.languageTitle}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
            >
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    aria-label={item.aria}
                    aria-pressed={active}
                    className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0B1F3A] text-white'
                        : 'text-slate-600 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.menuCloseLabel : t.nav.menuOpenLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 sm:px-6">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B1F3A]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
