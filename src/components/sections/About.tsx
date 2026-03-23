"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultViewport } from "@/lib/animations";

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

export default function About() {
  return (
    <section id="about" className="relative min-h-screen snap-start flex items-center py-28 md:py-36">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="mx-auto max-w-5xl px-6 md:px-8 lg:px-16"
      >
        {/* Section label */}
        <motion.div variants={fadeUp} className="mb-12">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            ABOUT ME
          </span>
          <div className="mt-3 h-px w-12 bg-border" />
        </motion.div>

        {/* Editorial paragraph */}
        <motion.p
          variants={wordReveal}
          className="text-[clamp(1.4rem,4.5vw,60px)] leading-[1.2] tracking-[-0.03em] text-foreground/50"
        >
          I believe in the{" "}
          <HighlightWord delay={0.6}>power</HighlightWord> of{" "}
          <HighlightWord delay={0}>technology</HighlightWord> to
          transform lives, from building{" "}
          <HighlightWord delay={1.2}>applications</HighlightWord> that{" "}
          <HighlightWord delay={0.3}>simplify</HighlightWord>{" "}
          everyday life to developing{" "}
          <HighlightWord delay={1.5}>systems</HighlightWord> that
          transform{" "}
          <HighlightWord delay={0.9}>businesses</HighlightWord>.
        </motion.p>
      </motion.div>
    </section>
  );
}
