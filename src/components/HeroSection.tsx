import { ArrowRight, BarChart3, ShieldCheck } from 'lucide-react';
import { useI18n } from '../i18n';

export function HeroSection() {
  const { t } = useI18n();

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white bg-engineering-grid"
    >
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Authoritative Typography & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F4C81]/20 bg-[#0F4C81]/[0.05] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0F4C81]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
              {t.hero.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#solution"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#122E54] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] focus-visible:ring-offset-2"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#pilot"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0F4C81] hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] focus-visible:ring-offset-2"
              >
                <BarChart3 className="h-4 w-4 text-[#0F4C81]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right column: High-resolution Institutional Visual */}
          <div className="lg:col-span-6 xl:col-span-6">
            <figure className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-[0_20px_50px_-24px_rgba(11,31,58,0.22)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/hero-highway.jpg"
                  alt={t.hero.imageAlt}
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 bg-white px-4 py-3 text-xs text-slate-600">
                <span className="font-medium text-slate-700">{t.hero.imageCaption}</span>
                <span className="font-mono-tech rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-[#0F4C81]">
                  {t.hero.imageTag}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Compact Key Indicators Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200/90 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.hero.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_1px_3px_rgba(11,31,58,0.03)]"
            >
              <div className="font-mono-tech text-2xl font-semibold tracking-tight text-[#0B1F3A] sm:text-[1.65rem]">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs leading-snug text-slate-600 sm:text-[13px]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
