import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero({ onTryClick }) {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-[100vh] flex flex-col items-center justify-center px-6 pt-28 pb-24 overflow-hidden"
    >
      {/* Background: pure dark palette with layered ambient effects (no video) */}
      <div aria-hidden className="absolute inset-0 -z-30 bg-[#091413]" />

      {/* Aurora wash — slow, painterly green gradients */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(1200px 700px at 20% 20%, rgba(64,138,113,0.28), rgba(9,20,19,0) 60%), radial-gradient(900px 600px at 85% 75%, rgba(40,90,72,0.32), rgba(9,20,19,0) 60%)",
        }}
      />
      {/* Soft radial highlight behind headline */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(900px 520px at 50% 38%, rgba(176,228,204,0.14) 0%, rgba(9,20,19,0) 65%)",
        }}
      />
      <div className="valar-orb -z-10 top-[-120px] left-1/2 -translate-x-1/2" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.18] mix-blend-screen"
        style={{
          backgroundImage:
            "linear-gradient(rgba(176,228,204,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(176,228,204,0.08) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }}
      />
      {/* Subtle film grain for cinematic depth */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-5xl text-center"
      >
        <div
          data-testid="hero-overline"
          className="inline-flex items-center gap-2 rounded-full border border-[#B0E4CC]/20 bg-[#091413]/60 px-4 py-1.5 mb-8 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#B0E4CC] animate-valar-pulse" />
          <span className="valar-shine text-[11px] tracking-[0.3em] font-semibold uppercase">
            Intelligent Sizing Infrastructure
          </span>
        </div>

        <h1
          data-testid="hero-headline"
          className="font-display text-white text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.02]"
        >
          Fit Intelligence,
          <br />
          <span className="italic font-medium bg-gradient-to-b from-white to-[#B0E4CC] bg-clip-text text-transparent">
            Not Size Guessing.
          </span>
        </h1>

        <p
          data-testid="hero-subtext"
          className="mt-7 text-base md:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed"
        >
          AI-powered sizing infrastructure for modern fashion brands. Recommend
          the right size, explain why, and turn returns into revenue.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            data-testid="hero-cta-join-early-access"
            to="/early-access"
            className="glow-ring group inline-flex flex-col items-center justify-center rounded-2xl bg-[#285A48] hover:bg-[#408A71] px-7 py-3 transition"
          >
            <span className="inline-flex items-center gap-2 text-white text-sm font-medium tracking-wide">
              Join Early Access
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
            <span className="text-[10.5px] text-[#B0E4CC]/90 tracking-wide mt-0.5">
              12 months free for brands.
            </span>
          </Link>
          <button
            type="button"
            data-testid="hero-cta-secondary"
            onClick={onTryClick}
            className="glow-ring inline-flex items-center gap-2 rounded-full border border-[#B0E4CC]/30 bg-[#091413]/60 px-7 py-3.5 text-white text-sm font-medium tracking-wide hover:bg-[#B0E4CC]/10"
          >
            Try NammaFit
          </button>
        </div>
      </motion.div>

      {/* Metrics strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-20 grid grid-cols-3 gap-6 md:gap-12 max-w-3xl w-full"
      >
        {[
          { k: "−38%", v: "Return rate reduction" },
          { k: "+21%", v: "Conversion uplift" },
          { k: "97%", v: "Fit confidence" },
        ].map((m) => (
          <div
            key={m.v}
            className="text-center border-l first:border-l-0 border-[#B0E4CC]/10 px-2"
          >
            <div className="font-display text-2xl md:text-3xl text-[#B0E4CC] tracking-tight">
              {m.k}
            </div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/50">
              {m.v}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
