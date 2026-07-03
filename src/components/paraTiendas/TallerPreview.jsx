"use client";

import { Search, Plus, Wrench, TrendingUp, MoreHorizontal } from "lucide-react";

const ordenes = [
  {
    cliente: "Jonatan",
    tel: "+5491128351166",
    bici: "SPECIALIZED Tarmac SL7",
    serie: "1458AB",
    motivo: "Service completo + cambio de cadena",
    estado: "En curso",
    estadoColor: "bg-blue-50 text-blue-700",
    mecanico: "Jonatan Carmona",
    estimado: "$ 185.000",
  },
  {
    cliente: "Mariana",
    tel: "+5491167005484",
    bici: "GIANT Anthem Advanced",
    serie: "8821CD",
    motivo: "Cambio de rueda y centrado",
    estado: "Pendiente",
    estadoColor: "bg-amber-50 text-amber-700",
    mecanico: "Lucas Méndez",
    estimado: "$ 95.000",
  },
  {
    cliente: "Jona",
    tel: "+5492213084863",
    bici: "Trek Domane SL5",
    serie: "1458ABR",
    motivo: "Limpieza general + ajuste frenos",
    estado: "Pendiente",
    estadoColor: "bg-amber-50 text-amber-700",
    mecanico: "Jonatan Carmona",
    estimado: "$ 72.000",
  },
  {
    cliente: "Federico",
    tel: "+5491144556677",
    bici: "SCOTT Addict RC",
    serie: "3312EF",
    motivo: "Service anual premium",
    estado: "En curso",
    estadoColor: "bg-blue-50 text-blue-700",
    mecanico: "Lucas Méndez",
    estimado: "$ 240.000",
  },
  {
    cliente: "Carolina",
    tel: "+5491188776655",
    bici: "CANNONDALE SuperSix",
    serie: "9901GH",
    motivo: "Cambio de transmisión",
    estado: "Listo",
    estadoColor: "bg-green-50 text-green-700",
    mecanico: "Jonatan Carmona",
    estimado: "$ 158.000",
  },
  {
    cliente: "Martín",
    tel: "+5491133224455",
    bici: "MERIDA Scultura",
    serie: "7723IJ",
    motivo: "Reparación suspensión",
    estado: "En curso",
    estadoColor: "bg-blue-50 text-blue-700",
    mecanico: "Lucas Méndez",
    estimado: "$ 210.000",
  },
];

const chartData = [
  { mes: "Feb", val: 20 },
  { mes: "Mar", val: 45 },
  { mes: "Abr", val: 31 },
  { mes: "May", val: 35 },
  { mes: "Jun", val: 41 },
];

const maxChart = Math.max(...chartData.map((d) => d.val));
const CHART_BAR_MAX_H = 100;

function StatusBadge({ label, colorClass }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${colorClass}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {label}
    </span>
  );
}

function OrdenesPanel() {
  return (
    <div className="h-full flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden text-left">
      <div className="px-4 pt-4 pb-3 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-900">Órdenes</h3>
        <p className="text-[11px] text-gray-400">Inicio &gt; Órdenes</p>
        <div className="flex gap-2 mt-3">
          <span className="px-3 py-1 text-xs font-medium bg-blue-600 text-white rounded-md">
            Órdenes
          </span>
          <span className="px-3 py-1 text-xs font-medium text-gray-500 rounded-md">
            Service
          </span>
        </div>
        <div className="flex flex-wrap gap-2 mt-3 items-center">
          <div className="flex-1 min-w-[180px] flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-400">
            <Search size={13} />
            Buscar por cliente, bici o serie...
          </div>
          <button
            type="button"
            className="flex items-center gap-1 bg-blue-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg"
          >
            <Plus size={14} />
            Nueva orden
          </button>
        </div>
        <div className="mt-2">
          <span className="text-[10px] text-gray-500 border border-gray-200 rounded px-2 py-1">
            Estado: Activas ▾
          </span>
        </div>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="text-gray-400 border-b border-gray-100">
              <th className="text-left font-medium px-4 py-2">CLIENTE</th>
              <th className="text-left font-medium px-2 py-2">BICICLETA</th>
              <th className="text-left font-medium px-2 py-2">MOTIVO</th>
              <th className="text-left font-medium px-2 py-2">ESTADO</th>
              <th className="text-left font-medium px-2 py-2 hidden sm:table-cell">MECÁNICO</th>
              <th className="text-left font-medium px-2 py-2">ESTIMADO</th>
              <th className="w-6" />
            </tr>
          </thead>
          <tbody>
            {ordenes.map((o) => (
              <tr key={`${o.cliente}-${o.serie}`} className="border-b border-gray-50 hover:bg-gray-50/50">
                <td className="px-4 py-2.5">
                  <p className="font-semibold text-gray-900">{o.cliente}</p>
                  <p className="text-gray-400 text-[10px]">{o.tel}</p>
                </td>
                <td className="px-2 py-2.5">
                  <p className="font-medium text-gray-800">{o.bici}</p>
                  <p className="text-gray-400 text-[10px]">Serie: {o.serie}</p>
                </td>
                <td className="px-2 py-2.5 text-gray-700 max-w-[120px]">{o.motivo}</td>
                <td className="px-2 py-2.5">
                  <StatusBadge label={o.estado} colorClass={o.estadoColor} />
                </td>
                <td className="px-2 py-2.5 text-gray-700 hidden sm:table-cell">{o.mecanico}</td>
                <td className="px-2 py-2.5 font-semibold text-blue-600 whitespace-nowrap">
                  {o.estimado}
                </td>
                <td className="px-2 text-gray-300">
                  <MoreHorizontal size={14} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="px-4 py-2 text-[10px] text-gray-400 border-t border-gray-100">
        Mostrando {ordenes.length} resultados
      </p>
    </div>
  );
}

function DashboardPanel() {
  return (
    <div className="h-full flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden text-left p-4">
      <h3 className="text-lg font-bold text-gray-900">Dashboard</h3>
      <p className="text-[11px] text-gray-400 mb-4">Inicio &gt; Dashboard</p>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          {
            icon: Wrench,
            iconBg: "bg-blue-100 text-blue-600",
            label: "Órdenes del mes",
            value: "41",
            sub: "172 acumuladas (Feb–Jun)",
          },
          {
            icon: TrendingUp,
            iconBg: "bg-green-100 text-green-600",
            label: "Servicio más solicitado",
            value: "Service Completo",
            sub: "47 veces en el período",
            small: true,
          },
          {
            icon: TrendingUp,
            iconBg: "bg-orange-100 text-orange-600",
            label: "Promedio mensual",
            value: "34",
            sub: "Órdenes por mes (últimos 6 meses)",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="border border-gray-100 rounded-lg p-2.5 bg-gray-50/50"
          >
            <div className={`w-6 h-6 rounded-md flex items-center justify-center mb-1.5 ${card.iconBg}`}>
              <card.icon size={12} />
            </div>
            <p className="text-[9px] text-gray-500 leading-tight mb-1">{card.label}</p>
            <p
              className={`font-bold text-gray-900 leading-tight ${
                card.small ? "text-xs" : "text-xl"
              }`}
            >
              {card.value}
            </p>
            <p className="text-[9px] text-gray-400 mt-0.5">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="border border-gray-100 rounded-lg p-3 flex-1 flex flex-col">
        <p className="text-sm font-semibold text-gray-900">Órdenes por mes</p>
        <p className="text-[10px] text-gray-400 mb-3">Feb – Jun 2026</p>
        <div className="flex items-end gap-2 h-[108px] pt-1">
          {chartData.map((d) => (
            <div key={d.mes} className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full">
              <div
                className="w-full bg-blue-500 rounded-t-sm transition-all"
                style={{
                  height: `${Math.round((d.val / maxChart) * CHART_BAR_MAX_H)}px`,
                }}
                title={`${d.val} órdenes`}
              />
              <span className="text-[9px] text-gray-400 shrink-0">{d.mes}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TallerPreview() {
  return (
    <div className="grid md:grid-cols-2 gap-4 items-stretch">
      <OrdenesPanel />
      <DashboardPanel />
    </div>
  );
}
