import { AlertTriangle, Camera, CreditCard, Network, TrafficCone, ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';

const DEPENDENCY_ICONS = [CreditCard, Camera, Network, TrafficCone];

export function ProblemSection() {
  const { t } = useI18n();

  return (
    <section id="problem" className="border-b border-slate-200/80 bg-[#F6F8FB] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C81]">
              {t.problem.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
              {t.problem.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t.problem.lead}
            </p>
          </div>

          {/* 4 Critical Highway Dependencies */}
          <div className="mt-12">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              {t.problem.dependenciesTitle}
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.problem.dependencies.map((dep, idx) => {
                const Icon = DEPENDENCY_ICONS[idx] ?? Network;
                return (
                  <div
                    key={idx}
                    className="flex flex-col rounded-xl border border-slate-200/90 bg-white p-6 transition-colors hover:border-[#0F4C81]/40"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F4C81]/[0.08] text-[#0F4C81]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 text-base font-semibold text-[#0B1F3A]">{dep.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{dep.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Problem -> Consequences -> Need Flow */}
          <div className="mt-14">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              {t.problem.flowTitle}
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {t.problem.flowSteps.map((step, idx) => {
                const isLast = idx === 2;
                return (
                  <div
                    key={idx}
                    className={`relative rounded-xl border p-6 ${
                      isLast
                        ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                        : 'border-slate-200 bg-white text-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-tech text-xs font-semibold uppercase tracking-wider ${
                          isLast ? 'text-sky-300' : 'text-[#0F4C81]'
                        }`}
                      >
                        {step.stage}
                      </span>
                      {idx < 2 && (
                        <ArrowRight
                          className="hidden h-4 w-4 text-slate-400 lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h4
                      className={`mt-3 text-lg font-semibold ${
                        isLast ? 'text-white' : 'text-[#0B1F3A]'
                      }`}
                    >
                      {step.title}
                    </h4>
                    <ul className="mt-4 space-y-2.5">
                      {step.items.map((item, i) => (
                        <li
                          key={i}
                          className={`flex items-start gap-2.5 text-sm leading-snug ${
                            isLast ? 'text-slate-200' : 'text-slate-600'
                          }`}
                        >
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isLast ? 'bg-sky-400' : idx === 1 ? 'bg-amber-600' : 'bg-[#0F4C81]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 50 ms Critical Callout */}
          <div className="mt-10 rounded-xl border border-amber-200/90 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex shrink-0 items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200/80">
                  <AlertTriangle className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                    {t.problem.criticalStatBadge}
                  </div>
                  <div className="font-mono-tech text-3xl font-bold text-[#0B1F3A]">
                    {t.problem.criticalStatValue}
                  </div>
                </div>
              </div>
              <div className="hidden h-12 w-px bg-slate-200 sm:block" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {t.problem.criticalStatText}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
