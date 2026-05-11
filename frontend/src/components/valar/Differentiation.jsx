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
    image:
      "https://images.unsplash.com/photo-1664854953181-b12e6dda8b7c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwzfHxuZXVyYWwlMjBuZXR3b3JrfGVufDB8fHxibGFja3wxNzc4NDM3NDI4fDA&ixlib=rb-4.1.0&q=85",
  },
  {
    span: "md:col-span-4",
    icon: Target,
    title: "Precision Fit",
    body: "Cross-referenced against garment specs, cohort data, and brand-specific fit models.",
    image:
      "https://images.unsplash.com/photo-1612744192242-35cd7a7d35e6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxmYWJyaWMlMjB0ZXh0dXJlfGVufDB8fHxibGFja3wxNzc4NDc3NzY3fDA&ixlib=rb-4.1.0&q=85",
  },
  {
    span: "md:col-span-4",
    icon: BarChart3,
    title: "Measured ROI",
    body: "Lower returns, higher AOV, and a cleaner P&L. Impact is measurable in weeks, not quarters.",
    image:
      "https://images.unsplash.com/photo-1664854953181-b12e6dda8b7c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHw0fHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHxibGFja3wxNzc4NDc3NzU2fDA&ixlib=rb-4.1.0&q=85",
  },
  {
    span: "md:col-span-8",
    icon: Zap,
    title: "Built to Integrate",
    body: "API-first. Shopify-native. A developer-friendly SDK and a clean admin. Ship in days, not sprints.",
    accent: true,
    image:
      "https://images.unsplash.com/photo-1547190027-9156686aa2f0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MTJ8MHwxfHNlYXJjaHwxfHxjb2RlJTIwbmV0d29ya3xlbnwwfHx8YmxhY2t8MTc3ODQ3Nzc1Nnww&ixlib=rb-4.1.0&q=85",
  },
];

export default function Differentiation() {
  return (
    <section
      id="features"
      data-testid="differentiation-section"
      className="relative py-28 md:py-36 px-6 md:px-12 [content-visibility:auto] [contain-intrinsic-size:1100px]"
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
                data-testid={`differentiation-card-${i}`}
                className={`${c.span} relative rounded-3xl p-8 md:p-10 overflow-hidden group border border-[#B0E4CC]/15 hover:border-[#B0E4CC]/45 transition-all duration-500 min-h-[280px] md:min-h-[320px]`}
              >
                {/* Background image */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${c.image}')` }}
                />
                {/* Dark gradient overlay for legibility */}
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(9,20,19,0.88) 0%, rgba(9,20,19,0.72) 55%, rgba(9,20,19,0.55) 100%)",
                  }}
                />
                {/* Bottom vignette for extra text safety */}
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(9,20,19,0.55), rgba(9,20,19,0) 60%)",
                  }}
                />

                {c.accent && (
                  <div
                    aria-hidden
                    className="absolute -top-24 -right-24 w-[320px] h-[320px] rounded-full opacity-60 group-hover:opacity-90 transition-opacity"
                    style={{
                      background:
                        "radial-gradient(closest-side, rgba(176,228,204,0.22), rgba(9,20,19,0))",
                    }}
                  />
                )}

                <div className="relative z-10">
                  <div className="h-11 w-11 rounded-2xl grid place-items-center bg-[#091413]/70 backdrop-blur-sm border border-white/25 text-white">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-8 font-display text-2xl md:text-3xl text-white tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-white leading-relaxed max-w-md drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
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
                                ? "rgba(255,255,255,0.95)"
                                : "rgba(255,255,255,0.35)",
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
