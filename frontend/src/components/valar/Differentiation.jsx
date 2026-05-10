import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Target, BarChart3, Zap } from "lucide-react";

const cards = [
  {
    span: "md:col-span-8",
    icon: BrainCircuit,
    title: "AI Explainability",
    body: "Every size recommendation ships with a plain-language rationale. No black boxes — shoppers know why, not just what.",
    accent: true,
  },
  {
    span: "md:col-span-4",
    icon: Target,
    title: "Precision Fit",
    body: "Cross-referenced against garment specs, cohort data, and brand-specific fit models.",
  },
  {
    span: "md:col-span-4",
    icon: BarChart3,
    title: "Measured ROI",
    body: "Lower returns, higher AOV, and a cleaner P&L. Impact is measurable in weeks, not quarters.",
  },
  {
    span: "md:col-span-8",
    icon: Zap,
    title: "Built to Integrate",
    body: "API-first. Shopify-native. A developer-friendly SDK and a clean admin. Ship in days, not sprints.",
    accent: true,
  },
];

export default function Differentiation() {
  return (
    <section
      id="features"
      data-testid="differentiation-section"
      className="relative py-28 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 font-semibold mb-5">
            Why NammaFit
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight leading-[1.1]">
            Not another size chart.
            <br />
            <span className="italic text-[#B0E4CC]">An intelligence layer.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-5">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${c.span} relative rounded-3xl p-8 md:p-10 glass overflow-hidden group hover:border-[#B0E4CC]/40 transition-all duration-500`}
              >
                {c.accent && (
                  <div
                    aria-hidden
                    className="absolute -top-24 -right-24 w-[320px] h-[320px] rounded-full opacity-60 group-hover:opacity-90 transition-opacity"
                    style={{
                      background:
                        "radial-gradient(closest-side, rgba(176,228,204,0.18), rgba(9,20,19,0))",
                    }}
                  />
                )}
                <div className="relative">
                  <div className="h-11 w-11 rounded-2xl grid place-items-center bg-[#091413] border border-[#B0E4CC]/15 text-[#B0E4CC]">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-8 font-display text-2xl md:text-3xl text-white tracking-tight">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-white/60 leading-relaxed max-w-md">
                    {c.body}
                  </p>

                  {c.accent && (
                    <div className="mt-8 flex items-center gap-3">
                      {Array.from({ length: 24 }).map((_, idx) => (
                        <span
                          key={idx}
                          className="h-8 w-[3px] rounded-full"
                          style={{
                            background:
                              idx % 3 === 0
                                ? "rgba(176,228,204,0.9)"
                                : "rgba(64,138,113,0.35)",
                            transform: `scaleY(${0.4 + Math.sin(idx) * 0.5 + 0.5})`,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
