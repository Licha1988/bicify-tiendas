export const METRICS_PERIOD = "Enero – Junio 2026";

export const monthlyMetrics = [
  { month: "Ene", vistas: 20800, usuarios: 3003, recurrencia: 16.3 },
  { month: "Feb", vistas: 19400, usuarios: 3445, recurrencia: 15.4 },
  { month: "Mar", vistas: 24100, usuarios: 5191, recurrencia: 17.1 },
  { month: "Abr", vistas: 25300, usuarios: 3760, recurrencia: 20.0 },
  { month: "May", vistas: 30700, usuarios: 5150, recurrencia: 13.3 },
  { month: "Jun", vistas: 24300, usuarios: 860, recurrencia: 23.8 },
];

export const acquisitionChannels = [
  { name: "Paid Social", sub: "Interés por ciclismo", usuarios: 7950 },
  { name: "Social Organic", sub: "Comunidad ciclista", usuarios: 5950 },
  { name: "Organic Search", sub: "Búsqueda activa", usuarios: 3300 },
  { name: "Direct", sub: "Usuario recurrente", usuarios: 2920 },
  { name: "Referral", sub: "Recomendación p2p", usuarios: 1289 },
  { name: "Google Ads", sub: "Intención de compra", usuarios: 0 },
];

export const totalAcquisitionUsers = 21409;

export const disciplines = [
  { name: "Ruta", vistas: 21500, usuarios: 3200 },
  { name: "MTB", vistas: 15000, usuarios: 3000 },
  { name: "Triatlón", vistas: 5100, usuarios: 1100 },
  { name: "Gravel", vistas: 2700, usuarios: 1400 },
  { name: "Urbana", vistas: 1200, usuarios: 480 },
  { name: "E-Bike", vistas: 400, usuarios: 350 },
  { name: "Fixie", vistas: 130, usuarios: 200 },
  { name: "BMX", vistas: 100, usuarios: 150 },
  { name: "Niños", vistas: 46, usuarios: 59 },
];

export const totalDisciplineVistas = 46401;
export const totalDisciplineUsuarios = 10003;

export const brands = [
  { name: "Specialized", vistas: 7300, usuarios: 3000 },
  { name: "Giant", vistas: 2500, usuarios: 1300 },
  { name: "Trek", vistas: 2400, usuarios: 1200 },
  { name: "Merida", vistas: 1500, usuarios: 780 },
  { name: "Scott", vistas: 1200, usuarios: 650 },
  { name: "Cannondale", vistas: 980, usuarios: 520 },
  { name: "Orbea", vistas: 620, usuarios: 380 },
  { name: "Venzo", vistas: 510, usuarios: 300 },
  { name: "Felt", vistas: 220, usuarios: 145 },
  { name: "Vairo", vistas: 212, usuarios: 120 },
];

export const totalBrandVistas = 17612;
export const totalBrandUsuarios = 8932;

export const goals2026 = [
  {
    label: "Visitas anuales",
    current: 144995,
    target: 400000,
    percent: 36,
  },
  {
    label: "Usuarios",
    current: 21409,
    target: 60000,
    percent: 35,
  },
  {
    label: "Operaciones de compra-venta",
    current: 67,
    target: 250,
    percent: 26,
  },
  {
    label: "Recurrencia de usuarios",
    current: 12.7,
    target: 25,
    percent: 50,
    isPercent: true,
  },
];

export const channelDefinitions = {
  "Paid Social": "Publicidad en redes",
  "Social Organic": "Contenido orgánico en redes",
  "Organic Search": "Búsquedas en Google",
  Direct: "Acceso directo a Bicify",
  Referral: "Recomendaciones de otros sitios",
  "Google Ads": "Anuncios de búsqueda pagos",
};

export function formatNumber(n) {
  if (n >= 1000) {
    const val = n / 1000;
    return val % 1 === 0 ? `${val}K` : `${val.toFixed(1)}K`;
  }
  return n.toLocaleString("es-AR");
}
