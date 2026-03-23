"use client";

import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  defaultViewport,
} from "@/lib/animations";
import { siteConfig, contactData } from "@/lib/data";
import GradientText from "@/components/ui/GradientText";

export default function Contact() {
  return (
    <section id="contact" className="relative min-h-screen snap-start flex flex-col items-center justify-center py-20 md:py-36">
      {/* Background glow */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/5 blur-[120px]"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="relative mx-auto max-w-4xl px-6 text-center md:px-8"
      >
        <motion.span
          variants={fadeUp}
          className="mb-6 inline-block font-mono text-sm text-accent"
        >
          05 — Contact
        </motion.span>

        <motion.h2
          variants={fadeUp}
          className="mb-6 text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl"
        >
          <GradientText>{contactData.headline}</GradientText>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mb-12 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          {contactData.description}
        </motion.p>

        <motion.div variants={fadeUp} className="mb-16">
          <a
            href={`mailto:${siteConfig.email}`}
            className="group relative inline-flex items-center gap-3 rounded-lg bg-accent px-8 py-4 text-base font-semibold text-background transition-all duration-300 hover:bg-accent/90 hover:shadow-xl hover:shadow-accent/20"
          >
            {contactData.cta}
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-center gap-6"
        >
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors duration-300 hover:text-accent"
          >
            GitHub
          </a>
          <span className="h-px w-4 bg-border" />
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors duration-300 hover:text-accent"
          >
            LinkedIn
          </a>
          <span className="h-px w-4 bg-border" />
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-sm text-muted transition-colors duration-300 hover:text-accent"
          >
            {siteConfig.email}
          </a>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        className="mt-24 border-t border-border pt-8 text-center"
      >
        <p className="text-xs text-muted/60">
          &copy; {new Date().getFullYear()} {siteConfig.name}. Built with precision.
        </p>
      </motion.div>
    </section>
  );
}
