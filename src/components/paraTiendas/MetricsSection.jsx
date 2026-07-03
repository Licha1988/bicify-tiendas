"use client";

import {
  METRICS_PERIOD,
  monthlyMetrics,
  acquisitionChannels,
  totalAcquisitionUsers,
  disciplines,
  totalDisciplineVistas,
  totalDisciplineUsuarios,
  brands,
  totalBrandVistas,
  totalBrandUsuarios,
  goals2026,
  channelDefinitions,
  formatNumber,
} from "@/data/bicifyStoreMetrics";

const CHART_BG = "#0a1628";
const BAR_BLUE = "#38bdf8";
const BAR_CYAN = "#22d3ee";
const BAR_ORANGE = "#fb923c";
const TEXT_MUTED = "#94a3b8";

function ChartCard({ title, subtitle, children, footnote }) {
  return (
    <div
      className="rounded-2xl p-6 md:p-8"
      style={{ backgroundColor: CHART_BG }}
    >
      <h3 className="text-white text-lg md:text-xl font-semibold mb-1">
        {title}
      </h3>
      {subtitle && (
        <p className="text-sm mb-6" style={{ color: TEXT_MUTED }}>
          {subtitle}
        </p>
      )}
      {children}
      {footnote && (
        <p
          className="text-xs mt-6 pt-4 border-t border-white/10"
          style={{ color: TEXT_MUTED }}
        >
          {footnote}
        </p>
      )}
    </div>
  );
}

function HorizontalBar({ label, sub, value, max, valueLabel, color = BAR_BLUE }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex items-baseline justify-between gap-2 mb-1.5">
        <div>
          <span className="text-white text-sm font-medium">{label}</span>
          {sub && (
            <span className="block text-xs" style={{ color: TEXT_MUTED }}>
              {sub}
            </span>
          )}
        </div>
        <span className="text-sm font-semibold whitespace-nowrap" style={{ color: color }}>
          {valueLabel}
        </span>
      </div>
      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

function DualMetricBar({ label, vistas, usuarios, maxVistas }) {
  const pct = maxVistas > 0 ? (vistas / maxVistas) * 100 : 0;
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-white text-sm font-medium w-20 shrink-0">{label}</span>
        <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden mx-2">
          <div
            className="h-full rounded-full"
            style={{ width: `${pct}%`, backgroundColor: BAR_BLUE }}
          />
        </div>
        <div className="text-xs whitespace-nowrap shrink-0">
          <span style={{ color: BAR_BLUE }}>{formatNumber(vistas)} vistas</span>
          <span className="mx-1" style={{ color: TEXT_MUTED }}>|</span>
          <span style={{ color: BAR_ORANGE }}>{formatNumber(usuarios)} usuarios</span>
        </div>
      </div>
    </div>
  );
}

function MonthlyChart() {
  const chartMax = Math.max(...monthlyMetrics.map((m) => m.vistas));
  const BAR_MAX_H = 140;

  return (
    <ChartCard
      title={`Métricas Mensuales | ${METRICS_PERIOD}`}
      footnote="Recurrencia: porcentaje de usuarios que vuelven a visitar la plataforma en el mes."
    >
      <div className="flex items-end gap-1.5 md:gap-3 mb-6">
        {monthlyMetrics.map((m) => {
          const vistasH = Math.max(6, Math.round((m.vistas / chartMax) * BAR_MAX_H));
          const usuariosH = Math.max(4, Math.round((m.usuarios / chartMax) * BAR_MAX_H));
          return (
            <div key={m.month} className="flex-1 flex flex-col items-center min-w-0">
              <div className="flex items-end justify-center gap-0.5 md:gap-1 w-full h-[140px] mb-2">
                <div
                  className="w-2.5 md:w-4 rounded-t-sm"
                  style={{ height: `${vistasH}px`, backgroundColor: BAR_BLUE }}
                  title={`${formatNumber(m.vistas)} vistas`}
                />
                <div
                  className="w-2.5 md:w-4 rounded-t-sm"
                  style={{ height: `${usuariosH}px`, backgroundColor: BAR_CYAN }}
                  title={`${m.usuarios.toLocaleString("es-AR")} usuarios`}
                />
              </div>
              <span className="text-xs font-medium text-white/90 mb-1">{m.month}</span>
              <span className="text-[10px] md:text-xs font-semibold leading-tight" style={{ color: BAR_BLUE }}>
                {formatNumber(m.vistas)}
              </span>
              <span className="text-[10px] leading-tight" style={{ color: BAR_CYAN }}>
                {formatNumber(m.usuarios)} usr.
              </span>
              <span className="text-[10px] mt-0.5" style={{ color: BAR_ORANGE }}>
                {m.recurrencia}%
              </span>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-4 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: BAR_BLUE }} />
          <span className="text-white/80">Vistas</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: BAR_CYAN }} />
          <span className="text-white/80">Usuarios</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: BAR_ORANGE }} />
          <span className="text-white/80">Recurrencia (%)</span>
        </span>
      </div>
    </ChartCard>
  );
}

function AcquisitionChart() {
  const max = Math.max(...acquisitionChannels.map((c) => c.usuarios));
  return (
    <ChartCard
      title="Adquisición por Canal"
      subtitle={`Total: ${totalAcquisitionUsers.toLocaleString("es-AR")} usuarios | ${METRICS_PERIOD}`}
    >
      {acquisitionChannels.map((c) => (
        <HorizontalBar
          key={c.name}
          label={c.name}
          sub={c.sub}
          value={c.usuarios}
          max={max}
          valueLabel={`${c.usuarios.toLocaleString("es-AR")} usuarios`}
        />
      ))}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs" style={{ color: TEXT_MUTED }}>
        {Object.entries(channelDefinitions).map(([key, def]) => (
          <span key={key}>
            <strong className="text-white/70">{key}:</strong> {def}
          </span>
        ))}
      </div>
    </ChartCard>
  );
}

function DisciplinesChart() {
  const max = Math.max(...disciplines.map((d) => d.vistas));
  return (
    <ChartCard
      title={`Disciplinas | ${METRICS_PERIOD}`}
      subtitle={`Total Vistas: ${totalDisciplineVistas.toLocaleString("es-AR")} | Total Usuarios: ${totalDisciplineUsuarios.toLocaleString("es-AR")}`}
      footnote="Vistas: cantidad de veces que se vieron publicaciones de esa disciplina. Usuarios: personas únicas que interactuaron con esa categoría."
    >
      <div className="flex gap-4 text-xs mb-4">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: BAR_BLUE }} />
          <span className="text-white/80">Vistas</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: BAR_ORANGE }} />
          <span className="text-white/80">Usuarios</span>
        </span>
      </div>
      {disciplines.map((d) => (
        <DualMetricBar
          key={d.name}
          label={d.name}
          vistas={d.vistas}
          usuarios={d.usuarios}
          maxVistas={max}
        />
      ))}
    </ChartCard>
  );
}

function BrandsChart() {
  const max = Math.max(...brands.map((b) => b.vistas));
  return (
    <ChartCard
      title={`Marcas | ${METRICS_PERIOD}`}
      subtitle={`Total: ${totalBrandVistas.toLocaleString("es-AR")} vistas | ${totalBrandUsuarios.toLocaleString("es-AR")} usuarios`}
      footnote="Vistas: veces que se vieron publicaciones de esa marca. Usuarios: personas únicas que buscaron o interactuaron con la marca."
    >
      {brands.map((b) => (
        <DualMetricBar
          key={b.name}
          label={b.name}
          vistas={b.vistas}
          usuarios={b.usuarios}
          maxVistas={max}
        />
      ))}
    </ChartCard>
  );
}

function GoalsChart() {
  return (
    <ChartCard
      title="Objetivos 2026"
      subtitle="Progreso acumulado Enero - Junio 2026"
      footnote="Datos acumulados del primer semestre (6 meses). Las metas son anuales (12 meses)."
    >
      {goals2026.map((g) => (
        <div key={g.label} className="mb-5 last:mb-0">
          <div className="flex items-baseline justify-between mb-1">
            <span className="text-white text-sm font-medium uppercase tracking-wide">
              {g.label}
            </span>
            <span className="text-sm font-bold" style={{ color: "#fcd34d" }}>
              {g.percent}%
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-white/10 overflow-hidden mb-1.5">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${g.percent}%`, backgroundColor: BAR_CYAN }}
            />
          </div>
          <div className="flex justify-between text-xs" style={{ color: TEXT_MUTED }}>
            <span>
              Hoy:{" "}
              <strong className="text-white/90">
                {g.isPercent
                  ? `${g.current}%`
                  : g.current.toLocaleString("es-AR")}
              </strong>
            </span>
            <span>
              Meta:{" "}
              <strong className="text-white/90">
                {g.isPercent
                  ? `${g.target}%`
                  : g.target.toLocaleString("es-AR")}
              </strong>
            </span>
          </div>
        </div>
      ))}
    </ChartCard>
  );
}

export default function MetricsSection() {
  return (
    <section id="alcance" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-500 mb-3">
            Alcance de Bicify
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Miles de ciclistas buscan bicis cada mes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Datos reales del primer semestre 2026. Más de{" "}
            <strong className="text-gray-900">100 bicis vendidas</strong> en el
            último año a través de la plataforma.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
          {[
            { label: "Visitas acumuladas", value: "145K" },
            { label: "Usuarios únicos", value: "21.4K" },
            { label: "Vistas mensuales (prom.)", value: "~24K" },
            { label: "Bicis vendidas (12 meses)", value: "100+" },
            { label: "Recurrencia promedio", value: "17.7%" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-4 text-center"
              style={{ backgroundColor: CHART_BG }}
            >
              <p className="text-2xl md:text-3xl font-bold text-white">{s.value}</p>
              <p className="text-xs mt-1" style={{ color: TEXT_MUTED }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-8 md:p-10 mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-500 mb-3">
            Ah, y no nos olvidemos…
          </p>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Aparte de gestionar mejor tu negocio,{" "}
            <span className="text-blue-600">VENDÉ MÁS.</span>
          </h3>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-2">
            Sumá tus bicis, nuevas o usadas, a nuestro marketplace.
          </p>
          <p className="text-gray-900 font-semibold text-lg">
            Ya van más de 100 bicis vendidas en el último año.
          </p>
        </div>

        <div className="space-y-6">
          <MonthlyChart />
          <div className="grid md:grid-cols-2 gap-6">
            <AcquisitionChart />
            <GoalsChart />
          </div>
          <DisciplinesChart />
          <BrandsChart />
        </div>
      </div>
    </section>
  );
}
