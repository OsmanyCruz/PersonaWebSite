"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultViewport } from "@/lib/animations";
import { projectsData } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

const projectCard = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
    },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="relative min-h-screen snap-start flex items-center py-28 md:py-36">
      {/* Background glow */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-0 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/3 blur-[120px]"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="relative mx-auto max-w-6xl px-6 md:px-8"
      >
        <motion.div variants={fadeUp}>
          <SectionLabel label="Featured Projects" number="04" />
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="mb-16 max-w-3xl text-3xl font-extrabold leading-tight md:text-4xl"
        >
          Selected work that demonstrates real impact.
        </motion.h2>

        <div className="space-y-8">
          {projectsData.map((project, index) => (
            <motion.article
              key={index}
              variants={projectCard}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface/30 transition-all duration-500 hover:border-border/80 hover:bg-surface/50"
            >
              {/* Color accent bar */}
              <div
                className="absolute left-0 top-0 h-full w-1 transition-all duration-500 group-hover:w-1.5"
                style={{ backgroundColor: project.color }}
              />

              <div className="p-6 pl-8 md:p-10 md:pl-12">
                <div className="grid gap-8 md:grid-cols-[1fr,1.2fr]">
                  {/* Left: Project info */}
                  <div>
                    <span
                      className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em]"
                      style={{ color: project.color }}
                    >
                      {project.category}
                    </span>
                    <h3 className="mb-4 text-2xl font-bold md:text-3xl">
                      {project.title}
                    </h3>

                    {/* Stack tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Problem / Solution / Result */}
                  <div className="space-y-5">
                    <div>
                      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                        Problem
                      </h4>
                      <p className="text-sm leading-relaxed text-muted">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                        Solution
                      </h4>
                      <p className="text-sm leading-relaxed text-foreground/80">
                        {project.solution}
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                        Result
                      </h4>
                      <p className="text-sm font-medium" style={{ color: project.color }}>
                        {project.result}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
