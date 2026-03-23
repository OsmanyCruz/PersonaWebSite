"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultViewport } from "@/lib/animations";

const history = [
  {
    year: "NOW",
    title: "Destacados agency",
    subtitle: "Destacados agency",
    description:
      "Lider De Proyectos De Desarrollo De Apps E Integraciones Con Distintos CRMs Del Mercado. Gestionar Peticiones E Implementar Requerimientos Tecnicos De Los Distintos Clientes Asociados",
  },
  {
    year: "2019",
    title: "Posicionamiento.cl",
    subtitle: "Fantasy Interracticve",
    description:
      "Desarrollo de plataforma web de posicionamiento SEO y marketing digital. Implementacion de dashboards analiticos y automatizacion de reportes para clientes.",
  },
  {
    year: "2018",
    title: "Autos Usados",
    subtitle: "Fantasy Interracticve",
    description:
      "Desarrollo de marketplace automotriz con sistema de gestion de inventario, integracion de pasarelas de pago y modulo de valoracion de vehiculos.",
  },
  {
    year: "2017",
    title: "Pixofia",
    subtitle: "Fantasy Interracticve",
    description:
      "Creacion de plataforma de edicion de imagenes online con herramientas de retoque, filtros avanzados y exportacion en multiples formatos.",
  },
  {
    year: "2016",
    title: "Universidad Central de Las Villas",
    subtitle: "Unfinished doctorate in computer science.",
    description:
      "Investigacion en inteligencia artificial y aprendizaje automatico aplicado a sistemas de recomendacion. Desarrollo de prototipos experimentales.",
  },
];

const rowReveal = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
    },
  },
};

const smooth = [0.4, 0, 0.2, 1] as [number, number, number, number];

export default function History() {
  const [active, setActive] = useState(0);

  return (
    <section id="history" className="relative h-screen snap-start flex flex-col overflow-hidden">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="relative z-10 flex h-full flex-col"
      >
        {/* Section label */}
        <motion.div variants={fadeUp} className="pl-20 pt-16 md:pl-28 md:pt-20 lg:pl-32 mb-1 md:mb-2">
          <span className="text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-muted">
            HISTORY
          </span>
          <div className="mt-2 h-px w-10 bg-border" />
        </motion.div>

        {/* History entries */}
        <div className="flex flex-1 flex-col justify-center">
          {history.map((item, i) => {
            const isActive = active === i;

            return (
              <motion.div
                key={item.year}
                variants={rowReveal}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="relative cursor-pointer"
              >
                {/* Active highlight bar */}
                {isActive && (
                  <motion.div
                    layoutId="historyHighlight"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                      mass: 0.8,
                    }}
                    className="absolute inset-0 bg-accent/40"
                  />
                )}

                <div className="relative grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] gap-4 md:gap-8 pl-20 pr-6 py-3 md:pl-28 md:pr-16 md:py-4 lg:pl-32 lg:pr-20">
                  {/* Left: Year + subtitle slides here when active */}
                  <div className="flex flex-col justify-center overflow-hidden">
                    <span
                      className={`text-2xl md:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.02em] transition-colors duration-500 ${
                        isActive ? "text-background" : "text-foreground/30"
                      }`}
                    >
                      {item.year}
                    </span>
                    <motion.span
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.5, ease: smooth }}
                      className="text-[10px] md:text-xs text-background/70 mt-0.5"
                    >
                      {item.subtitle}
                    </motion.span>
                  </div>

                  {/* Right: Title + description/subtitle */}
                  <div className="flex flex-col justify-center overflow-hidden">
                    <span
                      className={`text-2xl md:text-4xl lg:text-5xl font-bold tracking-[-0.02em] transition-colors duration-500 ${
                        isActive ? "text-background" : "text-foreground/50"
                      }`}
                    >
                      {item.title}
                    </span>

                    {/* Description (active) / Subtitle (inactive) - stacked, only opacity changes */}
                    <div className="relative mt-1 min-h-[2.5em]">
                      <motion.p
                        animate={{ opacity: isActive ? 1 : 0 }}
                        transition={{ duration: 0.5, ease: smooth }}
                        className="text-xs md:text-sm text-background/70 max-w-xl leading-relaxed"
                      >
                        {item.description}
                      </motion.p>
                      <motion.span
                        animate={{ opacity: isActive ? 0 : 1 }}
                        transition={{ duration: 0.5, ease: smooth }}
                        className="absolute top-0 left-0 text-xs md:text-sm text-muted/50"
                      >
                        {item.subtitle}
                      </motion.span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
