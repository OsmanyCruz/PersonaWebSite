"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer, defaultViewport } from "@/lib/animations";
import Image from "next/image";

const skills = [
  { label: "APP", description: "Development App On Flutter" },
  { label: "WEB", description: "Frontend & Backend Development" },
  { label: "API", description: "RESTful & GraphQL Services" },
  { label: "DESIGN", description: "UI/UX & Visual Design" },
  { label: "UX", description: "User Experience & Research" },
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

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section id="skills" className="relative h-screen snap-start flex flex-col overflow-hidden">
      {/* Mouse image - right side, hidden on mobile */}
      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-0 bottom-0 hidden lg:block w-[40%] h-[60%] z-0"
      >
        <Image
          src="/assets/mouse1.png"
          alt="Mouse"
          fill
          className="object-contain object-right-bottom opacity-50"
          sizes="40vw"
        />
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="relative z-10 flex h-full flex-col"
      >
        {/* Section label - with top padding to clear nav */}
        <motion.div variants={fadeUp} className="pl-20 pt-16 md:pl-28 md:pt-20 lg:pl-32 mb-1 md:mb-2">
          <span className="text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-muted">
            WHAT I DO
          </span>
          <div className="mt-2 h-px w-10 bg-border" />
        </motion.div>

        {/* Skills list - fills remaining space, packed together */}
        <div className="flex flex-1 flex-col justify-center">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.label}
              variants={rowReveal}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className="relative cursor-pointer"
            >
              {/* Active highlight bar */}
              {active === i && (
                <motion.div
                  layoutId="skillHighlight"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                    mass: 0.8,
                  }}
                  className="absolute inset-0 bg-accent/40"
                />
              )}

              <div className="relative flex items-center justify-between pl-20 pr-6 md:pl-28 md:pr-16 lg:pl-32 lg:pr-20">
                <span
                  className={`text-[clamp(3rem,17vh,200px)] font-bold uppercase leading-[0.85] tracking-[-0.04em] transition-colors duration-300 ${
                    active === i ? "text-background" : "text-foreground/30"
                  }`}
                >
                  {skill.label}
                </span>

                {/* Description - visible on active */}
                <AnimatePresence>
                  {active === i && (
                    <motion.span
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className="hidden sm:block text-xs md:text-sm lg:text-base text-background/80 tracking-wide max-w-[180px] md:max-w-[250px] text-right"
                    >
                      {skill.description}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
