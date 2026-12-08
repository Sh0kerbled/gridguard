import { ArrowRight, Compass, Cpu, Factory, GraduationCap, ShieldCheck } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';

const PILLAR_ICONS = [Factory, Cpu, GraduationCap, ShieldCheck];

export function VisionSection() {
  const { t } = useI18n();

  return (
    <section id="vision" className="border-b border-slate-200/80 bg-[#F6F8FB] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C81]">
                {t.vision.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
                {t.vision.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{t.vision.lead}</p>
            </div>
            <div className="max-w-sm rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
              {t.vision.strategicNote}
            </div>
          </div>

          {/* 4 Strategic Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.vision.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Compass;
              return (
                <div
                  key={pillar.number}
                  className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F4C81]/[0.08] text-[#0F4C81]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tech text-xs font-semibold text-slate-400">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-[#0B1F3A]">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Implementation Model Pipeline */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-[#0B1F3A]">{t.vision.modelTitle}</h3>
                <p className="mt-1 text-sm text-slate-600">{t.vision.modelSubtitle}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {t.vision.modelSteps.map((step, idx) => (
                <div
                  key={step.step}
                  className="relative flex flex-col justify-between rounded-xl border border-slate-200/90 bg-[#F6F8FB] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-semibold text-[#0F4C81]">
                      {step.step}
                    </span>
                    {idx < t.vision.modelSteps.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-slate-400 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="mt-3">
                    <div className="text-sm font-semibold text-[#0B1F3A]">{step.title}</div>
                    <div className="mt-1 text-xs text-slate-600">{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* National Transport Corridor Perspective */}
          <div className="mt-8 rounded-2xl border border-[#0B1F3A]/15 bg-[#0B1F3A] p-6 text-white sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300 border border-sky-400/30">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  {t.vision.perspectiveTitle}
                </h3>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {t.vision.perspectiveText}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
