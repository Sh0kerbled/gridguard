import { Lock, Shield, Layers, Cable } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';

export function SecuritySection() {
  const { t } = useI18n();

  return (
    <section className="border-b border-slate-200/80 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C81]">
              {t.security.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
              {t.security.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{t.security.lead}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Technical Cross-Section Engineering Illustration */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#0B1F3A]">
                  {t.security.illustrationTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  {t.security.illustrationSubtitle}
                </p>
              </div>

              <div className="my-6">
                <svg
                  viewBox="0 0 520 390"
                  className="w-full h-auto"
                  role="img"
                  aria-label={t.security.illustrationTitle}
                >
                  {/* Ground line */}
                  <line x1="20" y1="275" x2="500" y2="275" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="6 4" />
                  <rect x="20" y="275" width="480" height="105" fill="#E2E8F0" opacity="0.45" />

                  {/* Optional Outer Steel Shell */}
                  <rect
                    x="115"
                    y="28"
                    width="290"
                    height="247"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#0B1F3A"
                    strokeWidth="2.5"
                    strokeDasharray="8 4"
                  />
                  <text x="128" y="48" fill="#0B1F3A" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.outerShell}
                  </text>

                  {/* Inner Technical Cabinet IP65 */}
                  <rect
                    x="140"
                    y="60"
                    width="240"
                    height="215"
                    rx="6"
                    fill="#F8FAFC"
                    stroke="#0F4C81"
                    strokeWidth="2.5"
                  />
                  <text x="154" y="80" fill="#0F4C81" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.innerCabinet}
                  </text>

                  {/* Internal Camera + Door Sensor markers */}
                  <circle cx="352" cy="76" r="6" fill="#0891B2" />
                  <text x="276" y="80" fill="#0891B2" fontSize="9" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.camSensor}
                  </text>

                  {/* Climate Control Unit */}
                  <rect x="156" y="94" width="208" height="34" rx="4" fill="#E0F2FE" stroke="#0891B2" strokeWidth="1" />
                  <text x="166" y="115" fill="#0B1F3A" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.climateUnit}
                  </text>

                  {/* Power / Inverter / Regulator Module */}
                  <rect x="156" y="138" width="208" height="52" rx="4" fill="#0B1F3A" />
                  <text x="166" y="160" fill="#FFFFFF" fontSize="9.8" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.powerModuleTop}
                  </text>
                  <text x="166" y="177" fill="#7DD3FC" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.powerModuleSub}
                  </text>

                  {/* Battery Bank */}
                  <rect x="156" y="200" width="208" height="58" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
                  <rect x="168" y="212" width="54" height="34" rx="3" fill="#CBD5E1" />
                  <rect x="233" y="212" width="54" height="34" rx="3" fill="#CBD5E1" />
                  <rect x="298" y="212" width="54" height="34" rx="3" fill="#CBD5E1" />
                  <text x="183" y="233" fill="#0B1F3A" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.batteryShort}
                  </text>
                  <text x="248" y="233" fill="#0B1F3A" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.batteryShort}
                  </text>
                  <text x="313" y="233" fill="#0B1F3A" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.batteryShort}
                  </text>

                  {/* Reinforced Concrete Foundation B40 / M550 */}
                  <rect x="95" y="275" width="330" height="54" rx="4" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
                  {/* Bitumen waterproofing top band */}
                  <rect x="95" y="275" width="330" height="7" fill="#1E293B" />
                  <text x="260" y="308" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.foundation}
                  </text>

                  {/* Underground Conduits */}
                  <path d="M 190 275 L 190 356 L 55 356" fill="none" stroke="#0F4C81" strokeWidth="3.5" />
                  <path d="M 260 275 L 260 364 L 465 364" fill="none" stroke="#0891B2" strokeWidth="3.5" />
                  <path d="M 330 275 L 330 344 L 465 344" fill="none" stroke="#475569" strokeWidth="2.5" strokeDasharray="5 3" />

                  <text x="48" y="346" fill="#0F4C81" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.inPower}
                  </text>
                  <text x="392" y="338" fill="#334155" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.cat5}
                  </text>
                  <text x="392" y="378" fill="#0891B2" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {t.security.svgLabels.outPower}
                  </text>
                </svg>
              </div>

              {/* Threats protection strip */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F4C81]">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  <span>{t.security.threatsTitle}</span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {t.security.threats.map((threat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F4C81]" />
                      <span>{threat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Layers + Civil Engineering & Conduits */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {/* Enclosure & Security Layers */}
              <div className="space-y-4">
                {t.security.layers.map((layer, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-[#0F4C81]/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tech rounded bg-[#0F4C81]/10 px-2 py-0.5 text-[11px] font-semibold text-[#0F4C81]">
                        {layer.tag}
                      </span>
                      <h3 className="text-base font-semibold text-[#0B1F3A]">{layer.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {layer.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Civil Foundation */}
              <div className="rounded-xl border border-slate-200 bg-[#F6F8FB] p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]">
                  <Layers className="h-4 w-4 text-[#0F4C81]" aria-hidden="true" />
                  <h3>{t.security.civilTitle}</h3>
                </div>
                <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {t.security.civilSpecs.map((spec, idx) => (
                    <div key={idx} className="rounded-lg border border-slate-200/80 bg-white p-3.5">
                      <dt className="text-[11px] font-medium text-slate-500">{spec.label}</dt>
                      <dd className="font-mono-tech mt-1 text-sm font-semibold text-[#0B1F3A]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Underground Conduits */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]">
                  <Cable className="h-4 w-4 text-[#0891B2]" aria-hidden="true" />
                  <h3>{t.security.conduitsTitle}</h3>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {t.security.conduits.map((c, idx) => (
                    <div key={idx} className="rounded-lg bg-[#F6F8FB] p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A]">
                        <Lock className="h-3.5 w-3.5 text-[#0F4C81]" aria-hidden="true" />
                        <span>{c.name}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-snug text-slate-600">{c.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
