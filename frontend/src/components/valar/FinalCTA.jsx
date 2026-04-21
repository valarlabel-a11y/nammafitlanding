import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      data-testid="final-cta-section"
      className="relative py-32 md:py-44 px-6 md:px-12 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(900px 500px at 50% 50%, rgba(176,228,204,0.2), rgba(9,20,19,0) 70%)",
        }}
      />
      <div className="valar-orb -z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-70" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-5xl mx-auto text-center"
      >
        <h2
          data-testid="final-cta-headline"
          className="font-display text-5xl md:text-7xl font-light tracking-tight leading-[1.02] text-white"
        >
          Stop returns.
          <br />
          <span className="italic text-[#B0E4CC]">Start precision.</span>
        </h2>
        <p className="mt-7 text-white/65 max-w-xl mx-auto">
          Join the fashion brands rewriting the post-purchase playbook with
          explainable, AI-native fit intelligence.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            data-testid="final-cta-primary"
            href="mailto:hello@valarfit.ai"
            className="glow-ring animate-valar-pulse group inline-flex items-center gap-2 rounded-full bg-[#285A48] hover:bg-[#408A71] px-8 py-4 text-white text-sm font-medium tracking-wide"
          >
            Request Demo
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            data-testid="final-cta-secondary"
            href="#demo"
            className="glow-ring inline-flex items-center gap-2 rounded-full border border-[#B0E4CC]/30 bg-[#091413]/60 px-8 py-4 text-white text-sm font-medium tracking-wide hover:bg-[#B0E4CC]/10"
          >
            Try the engine
          </a>
        </div>
      </motion.div>
    </section>
  );
}
