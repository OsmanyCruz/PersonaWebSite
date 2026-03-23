"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.6,
    },
  },
};

const lineReveal = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
    },
  },
};

const imageReveal = {
  hidden: { opacity: 0, scale: 1.05 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.4,
      ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
    },
  },
};

const heroLine =
  "block text-center text-[clamp(2rem,7.5vw,90px)] uppercase leading-[1] tracking-[-0.05em]";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex h-screen snap-start items-center justify-center overflow-hidden"
    >
      {/* Background photo - centered, matching Figma proportions */}
      <motion.div
        variants={imageReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-full w-auto aspect-auto flex items-center justify-center"
        >
          <Image
            src="/assets/os1.png"
            alt="Osmany Cruz"
            width={800}
            height={1000}
            priority
            className="h-full w-auto object-contain"
          />
          {/* Subtle overlay for text readability */}
          <div className="absolute inset-0 bg-background/20" />
        </motion.div>
      </motion.div>

      {/* Hero text - editorial layout matching Figma */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="relative z-10 flex flex-col items-center px-4"
      >
        <motion.span
          variants={lineReveal}
          className={`${heroLine} text-foreground/50`}
        >
          I WANT MAKE
        </motion.span>

        <motion.span
          variants={lineReveal}
          className={`${heroLine} font-bold text-accent/50`}
        >
          BEAUTIFUL
        </motion.span>

        <motion.span
          variants={lineReveal}
          className={`${heroLine} font-bold text-accent/50`}
        >
          THINGS
        </motion.span>

        <motion.span
          variants={lineReveal}
          className={`${heroLine} text-foreground/50`}
        >
          EVEN IF
        </motion.span>

        <motion.span
          variants={lineReveal}
          className={`${heroLine} text-foreground/50`}
        >
          NO ONE
        </motion.span>

        <motion.span
          variants={lineReveal}
          className={`${heroLine} text-foreground/50`}
        >
          CARE
        </motion.span>
      </motion.div>

    </section>
  );
}
