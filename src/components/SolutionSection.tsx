import { Activity, BatteryCharging, Cpu, Gauge, Shield, Wrench } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';

const COMPONENT_ICONS = [Gauge, Cpu, BatteryCharging, Shield, Activity, Wrench];

export function SolutionSection() {
  const { t } = useI18n();

  return (
    <section id="solution" className="border-b border-slate-200/80 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C81]">
                {t.solution.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
                {t.solution.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t.solution.lead}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl border-l-4 border-[#0F4C81] bg-[#F6F8FB] p-5 text-sm leading-relaxed text-slate-700">
                {t.solution.platformNote}
              </div>
            </div>
          </div>

          {/* 6 Core Platform Components */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.solution.components.map((comp, idx) => {
              const Icon = COMPONENT_ICONS[idx] ?? Shield;
              return (
                <div
                  key={comp.code}
                  className="group flex flex-col rounded-xl border border-slate-200/90 bg-white p-6 transition-all hover:border-[#0F4C81]/50 hover:shadow-[0_8px_24px_-16px_rgba(11,31,58,0.18)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tech rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-[#0F4C81]">
                      {comp.metric}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-[#0B1F3A]">{comp.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{comp.description}</p>
                </div>
              );
            })}
          </div>

          {/* Component Interaction Architecture Diagram */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#0B1F3A] sm:text-lg">
                  {t.solution.diagramTitle}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{t.solution.diagramSubtitle}</p>
              </div>
              <span className="font-mono-tech text-xs font-medium text-[#0F4C81]">
                {t.solution.diagramBadge}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {t.solution.diagramLayers.map((layer, idx) => (
                <div
                  key={idx}
                  className="relative rounded-xl border border-slate-200/90 bg-white p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-tech flex h-6 w-6 items-center justify-center rounded-md bg-[#0F4C81]/10 text-xs font-semibold text-[#0F4C81]">
                      0{idx + 1}
                    </span>
                    <h4 className="text-sm font-semibold text-[#0B1F3A]">{layer.label}</h4>
                  </div>
                  <div className="mt-4 space-y-2">
                    {layer.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 text-xs font-medium text-slate-700"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0891B2]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
