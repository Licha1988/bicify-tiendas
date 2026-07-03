"use client";

import { motion } from "framer-motion";

/**
 * Muestra el chat del CRM con flechas anotadas sobre los íconos del header
 * (crear oportunidad / crear tarea) para explicar el valor vs WhatsApp solo.
 * El overlay SVG usa el mismo viewBox que la imagen (1024x894) para alinear.
 */
export default function CrmValueSection() {
  return (
    <div className="mb-12">
      <div className="text-center mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-500 mb-3">
          Más que WhatsApp
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          WhatsApp solo se queda en el chat.
          <br className="hidden sm:block" />
          <span className="text-blue-600">
            {" "}El CRM convierte cada mensaje en acción.
          </span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Desde la misma conversación creás tareas y oportunidades. La IA resume
          cada chat en 2 líneas y detecta la intención — sin leer todo el historial.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {["Gestioná", "Automatizá", "Seguimiento"].map((label) => (
            <span
              key={label}
              className="px-4 py-2 rounded-full bg-[#0a1628] text-white text-sm font-semibold"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-3xl mx-auto"
      >
        {/*
          Un único SVG para que el chat y el contenedor violeta (debajo) queden
          alineados: la flecha del "Resumen con IA" sale del contenedor violeta
          y entra a la conversación apuntando a la pestaña "Resumen".
        */}
        <svg
          viewBox="0 0 1024 1080"
          className="w-full h-auto block"
          style={{ filter: "drop-shadow(0 14px 30px rgba(0,0,0,0.16))" }}
        >
          <defs>
            <clipPath id="chatClip">
              <rect x="0" y="0" width="1024" height="894" rx="20" />
            </clipPath>
            <marker
              id="arrowBlue"
              markerWidth="9"
              markerHeight="9"
              refX="6"
              refY="4.5"
              orient="auto"
            >
              <path d="M0,0 L9,4.5 L0,9 Z" fill="#2563eb" />
            </marker>
            <marker
              id="arrowGreen"
              markerWidth="9"
              markerHeight="9"
              refX="6"
              refY="4.5"
              orient="auto"
            >
              <path d="M0,0 L9,4.5 L0,9 Z" fill="#059669" />
            </marker>
            <marker
              id="arrowViolet"
              markerWidth="9"
              markerHeight="9"
              refX="6"
              refY="4.5"
              orient="auto"
            >
              <path d="M0,0 L9,4.5 L0,9 Z" fill="#7c3aed" />
            </marker>
          </defs>

          {/* Imagen del chat como tarjeta con esquinas redondeadas */}
          <image
            href="/images/crm-chat.png"
            x="0"
            y="0"
            width="1024"
            height="894"
            clipPath="url(#chatClip)"
            preserveAspectRatio="xMidYMid meet"
          />
          <rect
            x="1"
            y="1"
            width="1022"
            height="892"
            rx="20"
            fill="none"
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="2"
          />

          {/* Crear oportunidad -> ícono $ (~650, 40) */}
          <line
            x1="742"
            y1="132"
            x2="656"
            y2="64"
            stroke="#059669"
            strokeWidth="3"
            markerEnd="url(#arrowGreen)"
          />
          <g>
            <rect x="742" y="110" width="256" height="46" rx="12" fill="#059669" />
            <text
              x="870"
              y="140"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="23"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
            >
              Crear oportunidad
            </text>
          </g>

          {/* Crear tarea -> ícono checkbox (~596, 40) */}
          <line
            x1="742"
            y1="212"
            x2="600"
            y2="64"
            stroke="#2563eb"
            strokeWidth="3"
            markerEnd="url(#arrowBlue)"
          />
          <g>
            <rect x="742" y="190" width="196" height="46" rx="12" fill="#2563eb" />
            <text
              x="840"
              y="220"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="23"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
            >
              Crear tarea
            </text>
          </g>

          {/* Flecha que sale del contenedor violeta y llega a la palabra "Resumen" sin taparla */}
          <line
            x1="290"
            y1="978"
            x2="290"
            y2="818"
            stroke="#7c3aed"
            strokeWidth="3"
            markerEnd="url(#arrowViolet)"
          />

          {/* Contenedor violeta compacto, mismo estilo que los pills del header */}
          <g>
            <rect x="277" y="980" width="470" height="54" rx="14" fill="#7c3aed" />
            <text
              x="512"
              y="1015"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="23"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
            >
              Resumen de la conversación con IA
            </text>
            <text
              x="512"
              y="1064"
              textAnchor="middle"
              fill="#6b7280"
              fontSize="19"
              fontWeight="500"
              fontFamily="system-ui, sans-serif"
            >
              Detecta la intención (compra, venta u otra) en 2 líneas.
            </text>
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
