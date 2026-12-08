import { Building2, Check, Layers3, Radio } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';

export function ScalabilitySection() {
  const { t } = useI18n();

  return (
    <section className="border-b border-slate-200/80 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C81]">
              {t.scalability.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
              {t.scalability.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{t.scalability.lead}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {t.scalability.tiers.map((tier, idx) => {
              const Icon = idx === 0 ? Radio : Building2;
              const isThreePhase = idx === 1;
              return (
                <div
                  key={idx}
                  className={`flex flex-col justify-between rounded-2xl border p-7 sm:p-8 ${
                    isThreePhase
                      ? 'border-[#0B1F3A]/20 bg-[#F6F8FB]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#0F4C81]">
                        {tier.badge}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-[#0B1F3A]">{tier.title}</h3>
                    <div className="font-mono-tech mt-2 text-3xl font-bold tracking-tight text-[#0F4C81]">
                      {tier.power}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {tier.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200/80 pt-5">
                    {tier.applications.map((app, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                        <Check className="h-4 w-4 shrink-0 text-[#0891B2]" aria-hidden="true" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Unified Architecture Banner */}
          <div className="mt-8 rounded-2xl border border-[#0F4C81]/25 bg-[#0F4C81]/[0.04] p-6 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F4C81] text-white">
                <Layers3 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#0B1F3A]">
                  {t.scalability.unifiedBannerTitle}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {t.scalability.unifiedBannerText}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
