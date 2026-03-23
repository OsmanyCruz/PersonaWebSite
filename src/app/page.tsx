"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import History from "@/components/sections/History";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import ScrollIndicator from "@/components/ScrollIndicator";

export default function Home() {
  return (
    <>
      <Navigation />
      <ScrollIndicator />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <History />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
