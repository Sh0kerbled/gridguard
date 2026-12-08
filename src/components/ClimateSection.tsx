import { Check, Flame, ShieldCheck, Snowflake, Thermometer } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';

const ENCLOSURE_ICONS = [ShieldCheck, ShieldCheck, Snowflake, Flame, Thermometer];

export function ClimateSection() {
  const { t } = useI18n();

  return (
    <section className="border-b border-slate-200/80 bg-[#F6F8FB] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C81]">
              {t.climate.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
              {t.climate.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{t.climate.lead}</p>
          </div>

          {/* Climate Range Bar */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm font-semibold text-[#0B1F3A]">{t.climate.rangeLabel}</div>
              <div className="text-xs text-slate-500">{t.climate.rangeNote}</div>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <span className="font-mono-tech text-xl font-bold text-[#0F4C81] sm:text-2xl">
                {t.climate.rangeMin}
              </span>
              <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #0F4C81 0%, #0891B2 48%, #D97706 100%)',
                  }}
                />
              </div>
              <span className="font-mono-tech text-xl font-bold text-amber-700 sm:text-2xl">
                {t.climate.rangeMax}
              </span>
            </div>
          </div>

          {/* IP65 Outdoor Enclosure Features */}
          <div className="mt-10">
            <h3 className="text-lg font-semibold text-[#0B1F3A]">{t.climate.enclosureTitle}</h3>
            <p className="mt-1 text-sm text-slate-600">{t.climate.enclosureSubtitle}</p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {t.climate.enclosureFeatures.map((feat, idx) => {
                const Icon = ENCLOSURE_ICONS[idx] ?? ShieldCheck;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200/90 bg-white p-5"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F4C81]/[0.08] text-[#0F4C81]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 text-sm font-semibold text-[#0B1F3A]">{feat.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {feat.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Battery Technology Comparison */}
          <div className="mt-14">
            <h3 className="text-lg font-semibold text-[#0B1F3A]">{t.climate.batteriesTitle}</h3>
            <p className="mt-1 text-sm text-slate-600">{t.climate.batteriesSubtitle}</p>

            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {t.climate.batteryOptions.map((opt, idx) => {
                const isStandard = idx === 0;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border p-6 sm:p-8 ${
                      isStandard
                        ? 'border-[#0F4C81]/40 bg-white shadow-xs'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-lg font-semibold text-[#0B1F3A]">{opt.name}</h4>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isStandard
                            ? 'bg-[#0B1F3A] text-white'
                            : 'border border-slate-300 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {opt.badge}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{opt.description}</p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                      {opt.specs.map((spec, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0891B2]"
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
