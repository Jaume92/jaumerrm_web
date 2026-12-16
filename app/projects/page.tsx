"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, Variants } from "framer-motion";

const powerbiImages = [
  "/projects/powerbi_1.png",
  "/projects/powerbi_2.png",
  "/projects/powerbi_3.png",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function Projects() {
  const [current, setCurrent] = useState(0);

  return (
    <main id="main-content" className="min-h-screen bg-gradient-to-br from-white via-orange-50 to-white text-gray-900 px-6 py-16">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-orange-600 transition hover:text-orange-700 hover:translate-x-2"
          >
            ← Volver al inicio
          </Link>
        </div>

        <motion.div className="mb-12" initial="hidden" animate="show" variants={fadeUp}>
          <h1 className="text-3xl md:text-4xl font-bold">Proyectos reales</h1>
          <p className="mt-4 text-gray-600 max-w-2xl">
            Proyectos construidos buscando solucionar necesidades
          </p>
        </motion.div>

        <motion.div
          className="space-y-8"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18 } } }}
        >

          {/* 0️⃣ JRRM AI OFFICE */}
          <span id="oficina-ia" className="section-anchor" />
          <motion.div variants={fadeUp} className="rounded-xl border bg-white/70 backdrop-blur p-6 shadow-sm transition hover:shadow-md">
            <h2 className="text-xl font-semibold">
              JRRM AI Office — oficina visual de agentes de IA
            </h2>
            <p className="mt-3 text-sm text-gray-600">
              Panel en vivo donde Codex y Claude Code trabajan como agentes dentro de una oficina
              isométrica en 3D. Cada agente muestra su estado y su actividad, y se les escribe
              desde un chat común. Los CLI se autentican con mis suscripciones de ChatGPT y Claude.
            </p>
            <ul className="mt-4 text-sm space-y-2">
              <li>→ Oficina 3D isométrica con Three.js, React Three Fiber y Drei, actualizada en directo por WebSocket</li>
              <li>→ Backend FastAPI que orquesta a Codex CLI y Claude Code desde un chat común, con modo Automático o Equipo</li>
              <li>→ Tareas, historial y estado de cada agente, con seguimiento de su límite de uso de 5 horas</li>
              <li>→ Persistencia con SQLite y SQLAlchemy; pruebas con Pytest y Vitest</li>
              <li>→ Despliegue con Docker Compose y Nginx en un servidor propio, con acceso privado por Tailscale</li>
            </ul>
            <div className="mt-5 w-full overflow-hidden rounded-lg border">
              <Image src="/projects/oficina-ia.jpg" width={1877} height={872} alt="Panel de JRRM AI Office con ChatGPT y Claude trabajando en una oficina isométrica" className="w-full h-auto" />
            </div>
            <p className="mt-4 text-sm">
              <b>Acceso:</b> privado. La aplicación corre en mi propia red y no está abierta al público.
            </p>
            <p className="mt-2 text-sm">
              <b>Stack:</b> React, TypeScript, Vite, Tailwind CSS, Zustand, Three.js, Python,
              FastAPI, SQLite, WebSocket, Docker Compose, Nginx
            </p>
          </motion.div>

          {/* 0️⃣ MESAVARO */}
          <span id="mesavaro" className="section-anchor" />
          <motion.div variants={fadeUp} className="rounded-xl border bg-white/70 backdrop-blur p-6 shadow-sm transition hover:shadow-md">
            <h2 className="text-xl font-semibold">
              Mesavaro — carta digital para hostelería
            </h2>
            <p className="mt-3 text-sm text-gray-600">
              Producto SaaS que sustituye la carta impresa por una carta digital accesible
              con un código QR. El local actualiza platos, precios y alérgenos desde un
              panel y el mismo QR muestra siempre la versión vigente.
            </p>
            <ul className="mt-4 text-sm space-y-2">
              <li>→ Carta móvil sin instalar ninguna app, con fotos, ingredientes y alérgenos</li>
              <li>→ Panel de gestión para categorías, formatos, precios y disponibilidad</li>
              <li>→ Varios idiomas desde la misma página y estadísticas básicas de uso</li>
              <li>→ Modelo de negocio: alta inicial más plan mensual o anual</li>
            </ul>
            <div className="mt-5 flex flex-wrap justify-center gap-6">
              <Image src="/projects/mesavaro-carta.jpg" width={469} height={1015} alt="Carta digital de Mesavaro en el móvil" className="w-full max-w-[260px] h-auto rounded-2xl border" />
              <Image src="/projects/mesavaro-plato.jpg" width={469} height={1015} alt="Detalle de un plato con ingredientes y alérgenos" className="w-full max-w-[260px] h-auto rounded-2xl border" />
            </div>
            <p className="mt-4 text-sm">
              <b>Impacto:</b> el local deja de reimprimir cartas cada vez que cambia un precio
              o se agota un plato, y el cliente consulta alérgenos desde su móvil.
            </p>
            <p className="mt-2 text-sm">
              <b>Stack:</b> Next.js, generación de códigos QR, panel de administración,
              carta multidioma, despliegue propio
            </p>
            <div className="mt-5 flex gap-3 flex-wrap">
              <a
                href="https://mesavaro.es/carta/ejemplo"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-lg border transition hover:bg-gray-100"
              >
                Ver carta de ejemplo
              </a>
              <a
                href="https://mesavaro.es"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-lg bg-orange-500 text-white transition hover:bg-orange-600"
              >
                Visitar mesavaro.es
              </a>
            </div>
          </motion.div>

          {/* 1️⃣ LEAN AI */}
          <motion.div variants={fadeUp} className="rounded-xl border bg-white/70 backdrop-blur p-6 shadow-sm transition hover:shadow-md">
            <h2 className="text-xl font-semibold">
              Lean AI Assistant — RAG aplicado a conocimiento operativo
            </h2>
            <p className="mt-3 text-sm text-gray-600">
              Asistente inteligente basado en arquitectura RAG diseñado para transformar
              conocimiento operativo en respuestas accionables en tiempo real.
              El sistema permite a organizaciones consultar procesos, métricas y
              documentación técnica mediante lenguaje natural, reduciendo la dependencia
              de información dispersa y acelerando la toma de decisiones.
            </p>
            <ul className="mt-4 text-sm space-y-2">
              <li>→ Implementación de arquitectura RAG con recuperación semántica</li>
              <li>→ API backend desarrollada con FastAPI</li>
              <li>→ Integración con modelos LLM para generación contextual</li>
              <li>→ Interfaz interactiva orientada a uso empresarial</li>
            </ul>
            <div className="mt-5 w-full aspect-video rounded-lg overflow-hidden border">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/Ki_d4YFjgL4"
                title="Lean AI Assistant Demo"
                allowFullScreen
              />
            </div>
            <p className="mt-4 text-sm">
              <b>Impacto:</b> reducción del tiempo de acceso a conocimiento crítico,
              mejora en la consistencia de decisiones operativas y base tecnológica
              reutilizable para asistentes empresariales basados en IA.
            </p>
            <p className="mt-2 text-sm">
              <b>Stack:</b> Python, FastAPI, RAG, LLM API, recuperación semántica,
              arquitectura backend orientada a producción
            </p>
            <div className="mt-5 flex gap-3 flex-wrap">
              <a
                href="https://github.com/Jaume92/Lean_RAG"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-lg border transition hover:bg-gray-100"
               >
                Ver repositorio
              </a>
              <a
             href="https://leanrag-fpayub2h46ogjcnn3kquub.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-lg bg-orange-500 text-white transition hover:bg-orange-600"
              >
                Ver demo en vivo
              </a>
            </div>
          </motion.div>

          <span id="vision" className="section-anchor" />
          <motion.div variants={fadeUp} className="rounded-xl border bg-white/70 backdrop-blur p-6 shadow-sm transition hover:shadow-md">
            <h2 className="text-xl font-semibold">
              Detector de humo y fuego — Computer Vision
            </h2>
            <p className="mt-3 text-sm text-gray-600">
              Sistema de detección temprana de incendios basado en análisis de vídeo
              en tiempo real.
            </p>
            <ul className="mt-4 text-sm space-y-2">
              <li>→ Entrenamiento personalizado de modelo YOLOv8</li>
              <li>→ Procesamiento de vídeo en tiempo real con OpenCV</li>
              <li>→ Arquitectura preparada para despliegue local o edge</li>
            </ul>
            <div className="mt-5 w-full h-[640px] overflow-hidden rounded-lg border">
              <img
                src="/projects/Humo1.jpg"
                className="w-full h-full object-cover"
                alt="Detección de humo y fuego"
              />
            </div>
            <p className="mt-4 text-sm">
              <b>Impacto:</b> reducción del tiempo de reacción ante incendios.
            </p>
            <p className="mt-2 text-sm">
              <b>Stack:</b> Python, YOLOv8, OpenCV
            </p>
            <div className="mt-5">
              <a
                href="https://github.com/Jaume92/Proyecto_detector_humo_YoloV8"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-lg border transition hover:bg-gray-100"
              >
                Ver repositorio
              </a>
            </div>
          </motion.div>

          {/* 3️⃣ SMART FACTORY */}
          <motion.div variants={fadeUp} className="rounded-xl border bg-white/70 backdrop-blur p-6 shadow-sm transition hover:shadow-md">
            <h2 id="factory" className="text-xl font-semibold section-anchor">
              Smart Factory Control Tower — Lean Analytics
            </h2>
            <p className="mt-3 text-sm text-gray-600">
              Simulador de planta industrial con monitorización de métricas operativas
              en tiempo real. Backend con FastAPI y dashboard ejecutivo en Power BI
              orientado a la toma de decisiones en planta.
            </p>
            <ul className="mt-4 text-sm space-y-2">
              <li>→ Generación de datos industriales en tiempo real con Python</li>
              <li>→ Backend con FastAPI y API REST para transmisión de métricas</li>
              <li>→ Dashboard de KPIs operativos en Power BI</li>
              <li>→ Métricas de producción, eficiencia y detección de anomalías</li>
            </ul>
            <div className="mt-5 w-full aspect-video rounded-lg overflow-hidden border">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/V969vFWjLTs"
                title="Smart Factory Control Tower Demo"
                allowFullScreen
              />
            </div>
            <p className="mt-4 text-sm">
              <b>Impacto:</b> visibilidad en tiempo real de operaciones de planta,
              detección temprana de anomalías y base reutilizable para sistemas
              de monitorización industrial reales.
            </p>
            <p className="mt-2 text-sm">
              <b>Stack:</b> Python, FastAPI, Power BI, REST API, WebSockets
            </p>
          </motion.div>

          <span id="polleria" className="section-anchor" />
          <motion.div variants={fadeUp} className="rounded-xl border bg-white/70 backdrop-blur p-6 shadow-sm transition hover:shadow-md">
            <h2 className="text-xl font-semibold">
              Pollería App — Sistema de pedidos automatizado
            </h2>
            <p className="mt-3 text-sm text-gray-600">
              Sistema desarrollado para digitalizar el flujo completo de pedidos en un
              negocio físico de comida para llevar. El objetivo principal es eliminar
              papel, reducir errores manuales y sustituir soluciones propietarias por
              una arquitectura propia, estable y optimizada para entorno local.
            </p>
            <ul className="mt-4 text-sm space-y-2">
              <li>→ API backend REST desarrollada con FastAPI</li>
              <li>→ Interfaz diferenciada para mostrador y cocina</li>
              <li>→ Integración directa con impresora térmica</li>
              <li>→ Arquitectura local optimizada para bajo consumo</li>
            </ul>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              <figure className="min-w-0">
                <img
                  src="/projects/brasa-pedidos-tablet.png"
                  className="w-full aspect-video object-cover rounded-lg border"
                  alt="Pantalla de Pedidos de la tablet"
                />
                <figcaption className="mt-2 text-sm font-medium text-gray-700 text-center">Pedidos</figcaption>
              </figure>
              <figure className="min-w-0">
                <img
                  src="/projects/brasa-cocina-tablet.png"
                  className="w-full aspect-video object-cover rounded-lg border"
                  alt="Pantalla de Cocina de la tablet"
                />
                <figcaption className="mt-2 text-sm font-medium text-gray-700 text-center">Cocina</figcaption>
              </figure>
            </div>
            <p className="mt-4 text-sm">
              <b>Impacto:</b> mejora del flujo operativo, reducción de tiempos de pedido,
              disminución de errores humanos y mayor control del proceso en entornos de alta rotación.
            </p>
            <p className="mt-2 text-sm">
              <b>Stack:</b> Python, FastAPI, JavaScript, Arquitectura local
            </p>
            <div className="mt-5">
              <a
                href="https://github.com/Jaume92/Polleria_app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-lg border transition hover:bg-gray-100"
              >
                Ver repositorio
              </a>
            </div>
          </motion.div>

          {/* 5️⃣ EXPENSE TRACKER */}
          <motion.div variants={fadeUp} className="rounded-xl border bg-white/70 backdrop-blur p-6 shadow-sm transition hover:shadow-md">
            <h2 id="expense" className="text-xl font-semibold section-anchor">
              AI Expense Tracker OCR — Automatización financiera
            </h2>
            <p className="mt-3 text-sm text-gray-600">
              Sistema automático de procesamiento de facturas mediante OCR orientado a
              eliminar tareas manuales de introducción de datos. El backend gestiona la
              extracción, validación y estructuración de información financiera para su
              posterior análisis o integración con sistemas empresariales.
            </p>
            <ul className="mt-4 text-sm space-y-2">
              <li>→ Lectura automática de documentos con OCR</li>
              <li>→ API backend para gestión financiera</li>
              <li>→ Pipeline de procesamiento y validación de facturas</li>
              <li>→ Preparado para integración con aplicaciones móviles o sistemas contables</li>
            </ul>
            <p className="mt-4 text-sm">
              <b>Impacto:</b> reducción significativa del tiempo administrativo,
              disminución de errores manuales en la introducción de datos y
              automatización de procesos financieros repetitivos.
            </p>
            <p className="mt-2 text-sm">
              <b>Stack:</b> Python, OCR, FastAPI, Procesamiento de documentos
            </p>
            <div className="mt-5">
              <a
                href="https://github.com/Jaume92/ai-expense-tracker-ocr"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-lg border transition hover:bg-gray-100"
              >
                Ver repositorio
              </a>
            </div>
          </motion.div>

          {/* 6️⃣ POWER BI */}
          <motion.div variants={fadeUp} className="rounded-xl border bg-white/70 backdrop-blur p-6 shadow-sm transition hover:shadow-md">
            <h2 id="powerbi" className="text-xl font-semibold section-anchor">
              Power BI Portfolio — Lean & Business Analytics
            </h2>
            <p className="mt-3 text-sm text-gray-600">
              Tres dashboards orientados a operaciones industriales y rendimiento de negocio.
              Cada uno parte de un problema real: pérdidas productivas, paradas de máquina
              y seguimiento comercial ejecutivo.
            </p>
            <div className="mt-6">
              <h3 className="font-semibold text-sm">Machine Downtime — Análisis de paradas </h3>
              <p className="mt-1 text-sm text-gray-600">
                 Disponibilidad de equipos, causas raíz de paradas e impacto operativo.
                Orientado a soporte de mantenimiento preventivo y reducción de pérdidas productivas.
              </p>
              <img
                src="/projects/powerbi_1.png"
                className="mt-3 w-full rounded-lg border object-cover"
                alt="Manufacturing Performance Dashboard"
              />
            </div>
            <div className="mt-6">
              <h3 className="font-semibold text-sm">Manufacturing Performance — Lean Operations</h3>
              <p className="mt-1 text-sm text-gray-600">
                Análisis de eficiencia operativa por línea productiva y periodo. KPIs Lean:
                productividad, output, rendimiento e identificación de cuellos de botella.
                
              </p>
              <img
                src="/projects/powerbi_2.png"
                className="mt-3 w-full rounded-lg border object-cover"
                alt="Machine Downtime Dashboard"
              />
            </div>
            <div className="mt-6">
              <h3 className="font-semibold text-sm">Business Performance — Reporting ejecutivo</h3>
              <p className="mt-1 text-sm text-gray-600">
                Dashboard financiero para dirección: ingresos, márgenes, ventas por región
                y KPIs comerciales clave. Diseñado para toma de decisiones estratégicas.
              </p>
              <img
                src="/projects/powerbi_3.png"
                className="mt-3 w-full rounded-lg border object-cover"
                alt="Business Performance Dashboard"
              />
            </div>
            <p className="mt-5 text-sm">
              <b>Stack:</b> Power BI, DAX, Power Query, Modelado de datos
            </p>
            <div className="mt-4">
              <a
                href="https://github.com/Jaume92/portfolio_Powerbi"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-lg border transition hover:bg-gray-100"
              >
                Ver repositorio !
              </a>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </main>
  );
}
