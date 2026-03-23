"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  fadeUp,
  staggerContainer,
  defaultViewport,
} from "@/lib/animations";

const wordReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
    },
  },
};

function HighlightWord({ children, delay }: { children: string; delay: number }) {
  return (
    <motion.strong
      initial={{ color: "rgba(240, 240, 240, 0.5)" }}
      whileInView={{ color: "rgb(0, 212, 255)" }}
      viewport={{ once: false, amount: 1 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
      }}
      className="inline font-bold"
    >
      {children}
    </motion.strong>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative h-screen snap-start flex items-center overflow-hidden">
      {/* Background photo - full viewport height */}
      <motion.div
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute right-[5%] top-0 h-full w-[70%] md:right-[10%] md:w-[60%]">
          <Image
            src="/assets/os2.png"
            alt="Osmany Cruz"
            fill
            className="object-contain object-right opacity-50 grayscale"
            sizes="60vw"
          />
        </div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="relative z-10 mx-auto max-w-5xl px-6 md:px-8 lg:px-16"
      >
        {/* Section label */}
        <motion.div variants={fadeUp} className="mb-12">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            EXPERIENCE
          </span>
          <div className="mt-3 h-px w-12 bg-border" />
        </motion.div>

        {/* Editorial paragraph */}
        <motion.p
          variants={wordReveal}
          className="text-[clamp(1.4rem,4.5vw,60px)] leading-[1.2] tracking-[-0.03em] text-foreground/50"
        >
          Certified{" "}
          <HighlightWord delay={0}>professional</HighlightWord>{" "}
          with more than 8 years of{" "}
          <HighlightWord delay={0.4}>experience</HighlightWord>{" "}
          in systems development and management.
        </motion.p>
      </motion.div>
    </section>
  );
}
