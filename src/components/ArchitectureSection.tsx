import { useState } from 'react';
import { Check, ShieldAlert, Zap, ZapOff } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';

export function ArchitectureSection() {
  const { t } = useI18n();
  const [outageMode, setOutageMode] = useState(false);

  return (
    <section id="technology" className="border-b border-slate-200/80 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C81]">
                {t.architecture.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
                {t.architecture.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t.architecture.lead}
              </p>
            </div>

            {/* Interactive Mode Switcher */}
            <div className="flex shrink-0 flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
              <button
                type="button"
                onClick={() => setOutageMode(false)}
                aria-pressed={!outageMode}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  !outageMode
                    ? 'bg-[#0B1F3A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                <Zap className="h-4 w-4" aria-hidden="true" />
                <span>{t.architecture.modeNormal}</span>
              </button>
              <button
                type="button"
                onClick={() => setOutageMode(true)}
                aria-pressed={outageMode}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  outageMode
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                <ZapOff className="h-4 w-4" aria-hidden="true" />
                <span>{t.architecture.modeOutage}</span>
              </button>
            </div>
          </div>

          {/* Interactive SVG Double-Conversion Flow Diagram */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F6F8FB] p-5 sm:p-8">
            <div className="flex flex-col gap-3 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`font-mono-tech inline-flex items-center gap-2 rounded-md px-3 py-1 text-xs font-semibold ${
                    outageMode
                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                      : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      outageMode ? 'bg-amber-600' : 'bg-emerald-600 animate-status-pulse'
                    }`}
                  />
                  {outageMode ? t.architecture.gridStatusOffline : t.architecture.gridStatusOnline}
                </span>

                <span className="font-mono-tech inline-flex items-center gap-2 rounded-md border border-[#0F4C81]/20 bg-white px-3 py-1 text-xs font-semibold text-[#0B1F3A]">
                  <span className="h-2 w-2 rounded-full bg-[#0891B2] animate-status-pulse" />
                  {t.architecture.outputStatusLabel}: {t.architecture.outputStatusValue}
                </span>
              </div>

              <div className="font-mono-tech text-xs font-semibold text-[#0F4C81]">
                {t.architecture.transferTimeLabel}: {t.architecture.transferTimeValue}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              {outageMode ? t.architecture.modeOutageDesc : t.architecture.modeNormalDesc}
            </p>

            {/* Animated SVG Flow Schematic */}
            <div className="mt-6 overflow-x-auto">
              <svg
                viewBox="0 0 960 275"
                className="w-full min-w-[700px] h-auto"
                role="img"
                aria-label={t.architecture.title}
              >
                {/* Connecting lines */}
                {/* 1 -> 2 */}
                <line
                  x1="185"
                  y1="82"
                  x2="245"
                  y2="82"
                  stroke={outageMode ? '#CBD5E1' : '#0F4C81'}
                  strokeWidth="3"
                  className={outageMode ? '' : 'animate-power-flow'}
                />
                {/* 2 -> 3 */}
                <line
                  x1="425"
                  y1="82"
                  x2="485"
                  y2="82"
                  stroke={outageMode ? '#CBD5E1' : '#0F4C81'}
                  strokeWidth="3"
                  className={outageMode ? '' : 'animate-power-flow'}
                />
                {/* 3 -> 5 */}
                <line
                  x1="675"
                  y1="82"
                  x2="755"
                  y2="82"
                  stroke="#0891B2"
                  strokeWidth="3.5"
                  className="animate-power-flow"
                />
                {/* 4 (Battery) <-> 3 (Online Inverter) */}
                <line
                  x1="580"
                  y1="142"
                  x2="580"
                  y2="188"
                  stroke={outageMode ? '#D97706' : '#0891B2'}
                  strokeWidth={outageMode ? '3.5' : '2.5'}
                  className={outageMode ? 'animate-power-flow' : 'animate-power-flow-slow'}
                />

                {/* Node 1: Grid Input */}
                <g transform="translate(15, 24)">
                  <rect
                    width="170"
                    height="116"
                    rx="12"
                    fill={outageMode ? '#FFFBEB' : '#FFFFFF'}
                    stroke={outageMode ? '#F59E0B' : '#CBD5E1'}
                    strokeWidth="1.5"
                  />
                  <text x="16" y="28" fill="#64748B" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {t.architecture.nodes[0].step}
                  </text>
                  <text x="16" y="54" fill="#0B1F3A" fontSize="13.5" fontWeight="700">
                    {t.architecture.nodes[0].title}
                  </text>
                  <text
                    x="16"
                    y="78"
                    fill={outageMode ? '#B45309' : '#0F4C81'}
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {outageMode ? '0 V AC' : t.architecture.nodes[0].spec}
                  </text>
                  <text x="16" y="100" fill="#64748B" fontSize="10.5">
                    {t.architecture.nodes[0].detail.slice(0, 28)}
                  </text>
                </g>

                {/* Node 2: Voltage Regulator */}
                <g transform="translate(245, 24)">
                  <rect
                    width="180"
                    height="116"
                    rx="12"
                    fill="#FFFFFF"
                    stroke={outageMode ? '#E2E8F0' : '#0F4C81'}
                    strokeWidth="1.5"
                    opacity={outageMode ? 0.6 : 1}
                  />
                  <text x="16" y="28" fill="#64748B" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {t.architecture.nodes[1].step}
                  </text>
                  <text x="16" y="54" fill="#0B1F3A" fontSize="13.5" fontWeight="700">
                    {t.architecture.nodes[1].title}
                  </text>
                  <text x="16" y="78" fill="#0F4C81" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {t.architecture.nodes[1].spec}
                  </text>
                  <text x="16" y="100" fill="#64748B" fontSize="10.5">
                    {t.architecture.nodes[1].detail.slice(0, 28)}
                  </text>
                </g>

                {/* Node 3: Online Inverter (Core) */}
                <g transform="translate(485, 20)">
                  <rect
                    width="190"
                    height="124"
                    rx="12"
                    fill="#0B1F3A"
                    stroke="#0891B2"
                    strokeWidth="2"
                  />
                  <text x="16" y="28" fill="#7DD3FC" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {t.architecture.nodes[2].step} • {t.architecture.transferTimeValue}
                  </text>
                  <text x="16" y="55" fill="#FFFFFF" fontSize="14" fontWeight="700">
                    {t.architecture.nodes[2].title}
                  </text>
                  <text x="16" y="79" fill="#38BDF8" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {t.architecture.nodes[2].spec}
                  </text>
                  <text x="16" y="103" fill="#CBD5E1" fontSize="10.5">
                    {t.architecture.nodes[2].detail.slice(0, 30)}
                  </text>
                </g>

                {/* Node 4: Battery Bank (Below Inverter) */}
                <g transform="translate(465, 188)">
                  <rect
                    width="230"
                    height="76"
                    rx="12"
                    fill={outageMode ? '#FFFBEB' : '#FFFFFF'}
                    stroke={outageMode ? '#D97706' : '#0891B2'}
                    strokeWidth={outageMode ? '2' : '1.5'}
                  />
                  <text
                    x="16"
                    y="25"
                    fill={outageMode ? '#B45309' : '#0891B2'}
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {t.architecture.nodes[3].step} • {t.architecture.nodes[3].spec}
                  </text>
                  <text x="16" y="47" fill="#0B1F3A" fontSize="13.5" fontWeight="700">
                    {t.architecture.nodes[3].title}
                  </text>
                  <text x="16" y="65" fill="#64748B" fontSize="10.5">
                    {t.architecture.nodes[3].detail}
                  </text>
                </g>

                {/* Node 5: Critical Loads */}
                <g transform="translate(755, 24)">
                  <rect
                    width="190"
                    height="116"
                    rx="12"
                    fill="#FFFFFF"
                    stroke="#0891B2"
                    strokeWidth="2"
                  />
                  <text x="16" y="28" fill="#0891B2" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {t.architecture.nodes[4].step} • 220 V AC
                  </text>
                  <text x="16" y="54" fill="#0B1F3A" fontSize="13.5" fontWeight="700">
                    {t.architecture.nodes[4].title}
                  </text>
                  <text x="16" y="78" fill="#0891B2" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {t.architecture.nodes[4].spec}
                  </text>
                  <text x="16" y="100" fill="#64748B" fontSize="10.5">
                    {t.architecture.nodes[4].detail.slice(0, 30)}
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* 0 ms Highlight + Outage Scenario + Prevented Failures */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 0 ms Card */}
            <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-[#0B1F3A] bg-[#0B1F3A] p-7 text-white">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  {t.architecture.transferTimeLabel}
                </div>
                <div className="font-mono-tech mt-3 text-5xl font-bold tracking-tight text-white">
                  {t.architecture.transferTimeValue}
                </div>
                <p className="mt-2 text-sm text-slate-300">{t.architecture.transferTimeSub}</p>
              </div>
              <div className="mt-6 border-t border-white/15 pt-4 text-xs leading-relaxed text-slate-300">
                {t.architecture.topologyTag}
              </div>
            </div>

            {/* Outage Scenario */}
            <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-semibold text-[#0B1F3A]">
                {t.architecture.outageScenarioTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {t.architecture.outagePoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C81]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prevents */}
            <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-[#0891B2]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#0B1F3A]">
                  {t.architecture.preventsTitle}
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {t.architecture.prevents.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2.5 rounded-lg bg-[#F6F8FB] px-3.5 py-2.5 text-sm font-medium text-slate-700"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0891B2]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
