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
              <p className="text-sm font-medium text-[#0F4C81]">
                {t.solution.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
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
                  className="group flex flex-col rounded-xl border border-slate-200/90 bg-white p-6 transition-[border-color,box-shadow] hover:border-[#0F4C81]/50 hover:shadow-[0_8px_24px_-16px_rgba(11,31,58,0.18)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-[#0B1F3A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tech rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-[#0F4C81]">
                      {comp.metric}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-[#0B1F3A]">{comp.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{comp.description}</p>
                </div>
              );
            })}
          </div>

        </Reveal>
      </div>
    </section>
  );
}
