import { CheckCircle2, MapPin, Info } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';

export function PilotSection() {
  const { t } = useI18n();

  // 20 schematic dots representing segments along the 60 active nodes + 1 reserve
  const schematicNodes = Array.from({ length: 20 }, (_, i) => i + 1);

  return (
    <section
      id="pilot"
      className="border-b border-slate-200/80 bg-[#0B1F3A] py-20 text-white lg:py-28 bg-engineering-grid-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Header with Kazakhstan Pilot Emphasis */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-300">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.pilot.kazakhstanBadge}</span>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300/90">
                {t.pilot.eyebrow}
              </p>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2.25rem] lg:leading-tight">
                {t.pilot.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {t.pilot.subtitle}
              </p>
            </div>

            <div className="max-w-md rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs leading-relaxed text-slate-300">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{t.pilot.presentationNote}</span>
              </div>
            </div>
          </div>

          {/* Large KPI Infographics */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.pilot.kpis.map((kpi, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-xs"
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono-tech text-4xl font-bold tracking-tight text-white sm:text-[2.6rem]">
                    {kpi.value}
                  </span>
                  {kpi.unit && (
                    <span className="text-sm font-medium text-sky-300">{kpi.unit}</span>
                  )}
                </div>
                <div className="mt-3 text-sm font-semibold text-white">{kpi.label}</div>
                <div className="mt-1 text-xs text-slate-300">{kpi.detail}</div>
              </div>
            ))}
          </div>

          {/* Main Visual & Pilot Profile + Results */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: BAKAD Photograph & Profile */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#071529]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src="/images/bakad-corridor.jpg"
                    alt={t.pilot.imageAlt}
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <figcaption className="border-t border-white/10 px-4 py-3 text-xs text-slate-300">
                  {t.pilot.imageCaption}
                </figcaption>
              </figure>

              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  {t.pilot.profileTitle}
                </h3>
                <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {t.pilot.profile.map((item, idx) => (
                    <div key={idx} className="border-l-2 border-sky-400/40 pl-3.5">
                      <dt className="text-xs text-slate-400">{item.label}</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right: Reported Operational Results */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 sm:p-8 h-full">
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  {t.pilot.resultsTitle}
                </h3>
                <div className="mt-6 space-y-5">
                  {t.pilot.results.map((res, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 rounded-xl border border-white/8 bg-white/[0.03] p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-sky-400"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="text-sm font-semibold text-white sm:text-[15px]">
                          {res.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {res.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Schematic Corridor Layout (explicitly non-geographic conceptual schematic) */}
          <div className="mt-10 rounded-2xl border border-white/12 bg-[#071529]/85 p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-base font-semibold text-white">
                  {t.pilot.schematicTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  {t.pilot.schematicSubtitle}
                </p>
              </div>
              <span className="font-mono-tech self-start rounded-md border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-300 sm:self-auto">
                {t.pilot.schematicPowerSpec}
              </span>
            </div>

            {/* Linear Corridor Schematic SVG */}
            <div className="mt-6 overflow-x-auto pb-2">
              <div className="min-w-[640px]">
                <div className="relative flex items-center justify-between px-4 py-6">
                  {/* Highway corridor line */}
                  <div
                    className="absolute inset-x-4 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-slate-700/80"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-sky-400/50"
                    aria-hidden="true"
                  />

                  {/* Active cabinet cluster markers */}
                  <div className="relative z-10 flex flex-1 items-center justify-between pr-8">
                    {schematicNodes.map((n) => (
                      <div key={n} className="flex flex-col items-center gap-1.5">
                        <span
                          className="h-3.5 w-3.5 rounded-sm border border-sky-300 bg-[#0F4C81] shadow-[0_0_0_3px_rgba(11,31,58,0.9)]"
                          title={`#${n * 3}`}
                        />
                        {n % 5 === 0 || n === 1 ? (
                          <span className="font-mono-tech text-[10px] text-slate-400">
                            #{n === 1 ? '01' : n * 3}
                          </span>
                        ) : (
                          <span className="h-3.5" aria-hidden="true" />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Reserve cabinet node */}
                  <div className="relative z-10 flex flex-col items-center gap-1.5 border-l border-white/15 pl-6">
                    <span className="h-4 w-4 rounded-sm border-2 border-amber-300 bg-amber-500/80 shadow-[0_0_0_3px_rgba(11,31,58,0.9)]" />
                    <span className="font-mono-tech text-[10px] font-semibold text-amber-300">
                      #61
                    </span>
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-slate-300">
                  <div className="flex flex-wrap items-center gap-5">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-xs border border-sky-300 bg-[#0F4C81]" />
                      {t.pilot.schematicActiveLabel}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-xs border border-amber-300 bg-amber-500/80" />
                      {t.pilot.schematicReserveLabel}
                    </span>
                    <span className="font-mono-tech text-slate-400">
                      {t.pilot.schematicCorridorLabel}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">{t.pilot.schematicDisclaimer}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
