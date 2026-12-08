import { useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Battery,
  Bell,
  DoorClosed,
  Gauge,
  Info,
  Thermometer,
  Zap,
} from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';

const SNMP_ICONS = [Zap, Gauge, Battery, Thermometer, DoorClosed, Bell];

export function MonitoringSection() {
  const { t } = useI18n();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeNode = t.monitoring.demoNodes[selectedIndex] ?? t.monitoring.demoNodes[0];

  return (
    <section className="border-b border-slate-200/80 bg-[#F6F8FB] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C81]">
              {t.monitoring.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
              {t.monitoring.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{t.monitoring.lead}</p>
          </div>

          {/* 6 SNMP Monitored Parameters */}
          <div className="mt-10">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.monitoring.snmpTitle}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
              {t.monitoring.snmpParameters.map((param, idx) => {
                const Icon = SNMP_ICONS[idx] ?? Activity;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200/90 bg-white p-4"
                  >
                    <Icon className="h-4.5 w-4.5 text-[#0F4C81]" aria-hidden="true" />
                    <div className="mt-3 text-xs font-semibold text-[#0B1F3A]">{param.label}</div>
                    <div className="mt-1 text-[11px] leading-snug text-slate-500">
                      {param.detail}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Conceptual Control Center Dashboard (Explicitly Demo) */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-300/80 bg-[#0B1F3A] text-white shadow-[0_18px_40px_-24px_rgba(11,31,58,0.45)]">
            {/* Explicit Demo Notice Banner */}
            <div className="flex items-start gap-2.5 border-b border-white/10 bg-sky-500/15 px-5 py-3 text-xs text-sky-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
              <span>{t.monitoring.demoBanner}</span>
            </div>

            <div className="p-5 sm:p-8">
              <div className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {t.monitoring.dashboardTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300">{t.monitoring.dashboardSubtitle}</p>
                </div>
                <span className="font-mono-tech self-start rounded bg-white/10 px-2.5 py-1 text-[11px] font-medium text-sky-300 sm:self-auto">
                  {t.monitoring.dashboardBadge}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Node selector list */}
                <div className="lg:col-span-4 space-y-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {t.monitoring.nodeSelectorLabel}
                  </div>
                  {t.monitoring.demoNodes.map((node, idx) => {
                    const selected = idx === selectedIndex;
                    const dotColor =
                      node.statusType === 'nominal'
                        ? 'bg-emerald-400'
                        : node.statusType === 'warning'
                          ? 'bg-amber-400'
                          : 'bg-sky-400';

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        aria-pressed={selected}
                        className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-sky-400/60 bg-white/10'
                            : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-xs font-semibold text-sky-300">
                            {node.id}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-200">
                            <span className={`h-2 w-2 rounded-full ${dotColor}`} />
                            {node.statusText}
                          </span>
                        </div>
                        <div className="mt-1 text-sm font-semibold text-white">{node.name}</div>
                        <div className="mt-0.5 text-[11px] text-slate-400">{node.role}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Node Telemetry & Events */}
                <div className="lg:col-span-8 flex flex-col gap-5 rounded-xl border border-white/10 bg-[#071529]/75 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <div className="font-mono-tech text-xs text-sky-300">
                        {activeNode.id} • {activeNode.zone}
                      </div>
                      <div className="mt-0.5 text-base font-semibold text-white">
                        {activeNode.name}
                      </div>
                    </div>
                    <span
                      className={`font-mono-tech rounded-md px-2.5 py-1 text-xs font-semibold ${
                        activeNode.statusType === 'warning'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                          : activeNode.statusType === 'standby'
                            ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                      }`}
                    >
                      {t.monitoring.metricsLabels.status}: {activeNode.statusText}
                    </span>
                  </div>

                  {/* Telemetry grid */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-lg border border-white/8 bg-white/[0.04] p-3.5">
                      <div className="text-[11px] text-slate-400">
                        {t.monitoring.metricsLabels.inputVoltage}
                      </div>
                      <div className="font-mono-tech mt-1 text-lg font-semibold text-white">
                        {activeNode.inputV}
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/8 bg-white/[0.04] p-3.5">
                      <div className="text-[11px] text-slate-400">
                        {t.monitoring.metricsLabels.outputVoltage}
                      </div>
                      <div className="font-mono-tech mt-1 text-lg font-semibold text-sky-300">
                        {activeNode.outputV}
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/8 bg-white/[0.04] p-3.5">
                      <div className="text-[11px] text-slate-400">
                        {t.monitoring.metricsLabels.load}
                      </div>
                      <div className="font-mono-tech mt-1 text-lg font-semibold text-white">
                        {activeNode.loadPct}
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/8 bg-white/[0.04] p-3.5">
                      <div className="text-[11px] text-slate-400">
                        {t.monitoring.metricsLabels.batteryHealth}
                      </div>
                      <div className="font-mono-tech mt-1 text-lg font-semibold text-emerald-300">
                        {activeNode.batteryPct}
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/8 bg-white/[0.04] p-3.5">
                      <div className="text-[11px] text-slate-400">
                        {t.monitoring.metricsLabels.internalTemp}
                      </div>
                      <div className="font-mono-tech mt-1 text-lg font-semibold text-white">
                        {activeNode.tempC}
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/8 bg-white/[0.04] p-3.5">
                      <div className="text-[11px] text-slate-400">
                        {t.monitoring.metricsLabels.doorStatus}
                      </div>
                      <div className="mt-1 text-base font-semibold text-white">
                        {activeNode.door}
                      </div>
                    </div>
                  </div>

                  {/* Event History */}
                  <div className="border-t border-white/10 pt-4">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {t.monitoring.eventLogTitle}
                    </div>
                    <div className="mt-2.5 space-y-2">
                      {activeNode.events.map((ev, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 rounded-lg bg-white/[0.03] px-3 py-2 text-xs text-slate-200"
                        >
                          <span className="font-mono-tech shrink-0 text-slate-400">{ev.time}</span>
                          {ev.type === 'warn' ? (
                            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                          ) : (
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                          )}
                          <span>{ev.message}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reactive -> Preventive Maintenance */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <h3 className="text-lg font-semibold text-[#0B1F3A]">
                {t.monitoring.maintenanceTitle}
              </h3>
              <div className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-md bg-slate-100 px-3 py-1.5 text-slate-600">
                  {t.monitoring.maintenanceShiftFrom}
                </span>
                <ArrowRight className="h-4 w-4 text-[#0F4C81]" aria-hidden="true" />
                <span className="rounded-md bg-[#0B1F3A] px-3 py-1.5 text-white">
                  {t.monitoring.maintenanceShiftTo}
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.monitoring.maintenanceItems.map((item, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200/80 bg-[#F6F8FB] p-5">
                  <div className="font-mono-tech text-xs font-semibold text-[#0F4C81]">
                    0{idx + 1}
                  </div>
                  <h4 className="mt-2 text-sm font-semibold text-[#0B1F3A]">{item.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border-l-4 border-[#0891B2] bg-[#F6F8FB] px-4 py-3 text-sm font-medium text-[#0B1F3A]">
              {t.monitoring.maintenanceOutcome}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
