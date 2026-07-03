"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  Bike,
  BarChart3,
  Zap,
  Users,
  Store,
  ArrowRight,
  CheckCircle2,
  Bot,
  Sparkles,
  FileText,
  GitBranch,
  Inbox,
  Clock,
  Wrench,
  Calendar,
  ClipboardList,
} from "lucide-react";
import MetricsSection from "@/components/paraTiendas/MetricsSection";
import CrmInboxPreview from "@/components/paraTiendas/CrmInboxPreview";
import CrmValueSection from "@/components/paraTiendas/CrmValueSection";
import TallerPreview from "@/components/paraTiendas/TallerPreview";

const pillars = [
  {
    icon: MessageSquare,
    title: "CRM para tu tienda",
    description:
      "Gestioná WhatsApp e Instagram desde un solo lugar. Automatizá respuestas y usá IA para atender más consultas sin perder calidad.",
    features: [
      "Inbox unificado de WhatsApp e Instagram",
      "Respuestas rápidas y flujos automáticos",
      "Seguimiento de leads y consultas",
      "Historial de conversaciones por cliente",
    ],
    color: "#3b82f6",
  },
  {
    icon: Bike,
    title: "Tu catálogo completo",
    description:
      "Subí todas tus bicicletas — nuevas o usadas — con fotos, specs y precios. Tu tienda online dentro del ecosistema Bicify.",
    features: [
      "Publicaciones ilimitadas de stock",
      "Bicis nuevas y usadas en un solo panel",
      "Vitrina propia con tu marca y logo",
      "Visible en búsquedas por marca y disciplina",
    ],
    color: "#10b981",
  },
  {
    icon: BarChart3,
    title: "Alcance real",
    description:
      "Accedé al tráfico que ya mueve Bicify: miles de vistas mensuales, usuarios activos y búsquedas por marca y disciplina.",
    features: [
      "~24K vistas mensuales en promedio",
      "21K+ usuarios únicos en 6 meses",
      "Tráfico de redes, Google y recomendaciones",
      "Audiencia segmentada por ciclismo",
    ],
    color: "#8b5cf6",
  },
];

const automationFeatures = [
  {
    icon: GitBranch,
    title: "Flujos automáticos",
    desc: 'Botones como "Quiero comprar" o "Quiero vender" que guían al cliente y responden al instante.',
  },
  {
    icon: FileText,
    title: "Plantillas reutilizables",
    desc: "Armá mensajes para consultas frecuentes de stock, talles, financiación o test ride.",
  },
  {
    icon: Inbox,
    title: "Inbox omnicanal",
    desc: "WhatsApp e Instagram en un solo panel. Asigná chats a Ventas o Taller.",
  },
  {
    icon: Bot,
    title: "IA integrada",
    desc: "Bicify usa herramientas de IA para sugerir respuestas, resumir chats y agilizar la atención.",
  },
  {
    icon: Clock,
    title: "Seguimiento de leads",
    desc: "Cada consulta queda registrada con historial, notas internas y estado de la oportunidad.",
  },
];

export default function ParaTiendasPage() {
  return (
    <main className="bg-white">
      {/* Hero — foco CRM */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#0d2137] to-[#1e3a5f] text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm mb-4">
              <Sparkles size={16} className="text-green-400" />
              <span>CRM con IA · WhatsApp e Instagram</span>
            </div>
            <p className="text-cyan-400 font-semibold text-lg md:text-xl mb-4 tracking-wide">
              Gestioná mejor. Vendé más.
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Tu tienda, tu WhatsApp,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                un solo CRM
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Automatizá respuestas, centralizá WhatsApp e Instagram y dejá que la
              IA te ayude a atender más rápido. Tu stock visible en el marketplace
              con el alcance de Bicify.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CRM — sección principal */}
      <section id="crm" className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <CrmInboxPreview />
            <p className="text-center text-xs text-gray-400 mt-3">
              Vista real del CRM Bicify · Inbox con WhatsApp e Instagram
            </p>
          </motion.div>

          <CrmValueSection />

          {/* Ejemplo de flujo automático */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-gradient-to-br from-[#0a1628] to-[#1e3a5f] p-6 md:p-10 text-white mb-12"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-cyan-400 text-sm font-semibold uppercase tracking-wider mb-2">
                  Ejemplo de automatización
                </p>
                <h3 className="text-2xl font-bold mb-4">
                  Respondé al instante, vendé más
                </h3>
                <p className="text-white/75 leading-relaxed mb-4">
                  Un cliente escribe por WhatsApp preguntando por una bici. El
                  flujo automático lo recibe, le ofrece opciones y lo deriva al
                  catálogo — sin que pierdas el lead por demora.
                </p>
                <ul className="space-y-2 text-sm text-white/85">
                  {[
                    "Saludo automático con botones de acción",
                    "Respuesta con link a tu stock en Bicify",
                    "Seguimiento: ¿pudiste ver alguna de tu interés?",
                    "Derivación al vendedor con contexto completo",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <div className="bg-white/10 backdrop-blur rounded-2xl rounded-tl-sm p-4 max-w-[85%]">
                  <p className="text-sm">Hola, ¿cómo podemos ayudarte?</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="bg-[#25D366] text-white text-xs font-medium px-3 py-1.5 rounded-full">
                      Quiero comprar
                    </span>
                    <span className="bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/30">
                      Quiero vender
                    </span>
                  </div>
                </div>
                <div className="bg-[#dcf8c6] text-gray-800 rounded-2xl rounded-tr-sm p-4 max-w-[85%] ml-auto text-sm">
                  Quiero comprar
                </div>
                <div className="bg-white/10 backdrop-blur rounded-2xl rounded-tl-sm p-4 max-w-[90%] text-sm text-white/90">
                  ¡Muy bien! Para comprar, accedé al catálogo y encontrá más de
                  250 bicis publicadas en tu zona.
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {automationFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-gray-100 bg-gray-50 p-5 hover:border-blue-100 hover:bg-blue-50/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-3">
                  <f.icon size={20} className="text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1.5">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Taller */}
      <section id="taller" className="py-14 md:py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 mb-3">
              Módulo Taller
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Órdenes de trabajo con seguimiento
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Creá órdenes desde el CRM, asigná mecánico y seguí el estado de
              cada reparación. Se vincula al calendario para que nada se pierda.
            </p>
            <ul className="inline-flex flex-col items-start gap-2.5 text-left mx-auto">
              {[
                { icon: Wrench, text: "Ingreso de bici, motivo y presupuesto estimado" },
                { icon: ClipboardList, text: "Panel con estado: pendiente, en curso, listo" },
                { icon: Calendar, text: "Vinculado al calendario del CRM" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5 text-sm text-gray-700">
                  <Icon size={16} className="text-orange-500 shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <TallerPreview />

          <p className="text-center text-xs text-gray-400 mt-6">
            Vista del módulo Taller en el CRM Bicify
          </p>
        </div>
      </section>

      {/* Three pillars */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-500 mb-3">
              Tres ejes principales
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Todo lo que tu tienda necesita
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-white rounded-2xl p-6 md:p-8 shadow-sm border hover:shadow-md transition-shadow ${
                  i === 0 ? "border-blue-200 ring-2 ring-blue-100" : "border-gray-100"
                }`}
              >
                {i === 0 && (
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded mb-3">
                    Destacado
                  </span>
                )}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${p.color}15` }}
                >
                  <p.icon size={24} style={{ color: p.color }} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {p.title}
                </h3>
                <p className="text-gray-600 mb-5 leading-relaxed">
                  {p.description}
                </p>
                <ul className="space-y-2">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <CheckCircle2
                        size={16}
                        className="shrink-0 mt-0.5"
                        style={{ color: p.color }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <MetricsSection />

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
            ¿Por qué sumarse ahora?
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Audiencia lista",
                desc: "21K+ usuarios ya buscan bicis en Bicify. Tu stock aparece donde están mirando.",
              },
              {
                icon: Zap,
                title: "Primeros en entrar",
                desc: "Las tiendas que se suman ahora ocupan posición en un mercado en crecimiento acelerado.",
              },
              {
                icon: Store,
                title: "Marca propia",
                desc: "Tu vitrina con logo, horarios y contacto. Bicify te da infraestructura, vos ponés la identidad.",
              },
            ].map((item) => (
              <div key={item.title}>
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                  <item.icon size={28} className="text-blue-500" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-br from-[#0a1628] to-[#1e3a5f] text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Coordinamos una reunión?
          </h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Te mostramos el CRM en vivo — WhatsApp, respuestas automáticas y
            cómo subir tu catálogo para empezar a recibir consultas.
          </p>
          <a
            href="mailto:info@bicify.ar?subject=Quiero%20ser%20parte%20del%20ecosistema%20Bicify"
            className="inline-flex items-center gap-2 bg-white text-[#0a1628] font-semibold px-10 py-4 rounded-xl hover:bg-gray-100 transition-colors text-lg"
          >
            Escribinos a info@bicify.ar
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </main>
  );
}
