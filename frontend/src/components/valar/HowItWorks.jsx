import React from "react";
import { motion } from "framer-motion";
import { User, Cpu, CheckCircle2 } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "User Input",
    icon: User,
    body: "Height, weight, body profile and fit preference — captured in seconds, never intrusive.",
  },
  {
    n: "02",
    title: "AI Processing",
    icon: Cpu,
    body: "Adaptive sizing logic cross-references garment specs, brand fit models and millions of data points.",
  },
  {
    n: "03",
    title: "Smart Output",
    icon: CheckCircle2,
    body: "A recommended size, confidence score, and a plain-language explanation your customer can trust.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      data-testid="how-it-works-section"
      className="relative py-28 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 font-semibold mb-5">
            How It Works
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight leading-[1.1] text-white">
            Three steps from hesitation
            <br />
            to <span className="italic text-[#B0E4CC]">precision.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.n}
                data-testid={`how-step-${s.n}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative rounded-3xl p-8 md:p-10 bg-gradient-to-b from-[#285A48]/15 to-[#091413] border border-[#408A71]/20 hover:border-[#B0E4CC]/40 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <div className="font-display text-4xl text-[#B0E4CC]/25 tracking-tight">
                    {s.n}
                  </div>
                  <div className="h-12 w-12 rounded-2xl grid place-items-center bg-[#091413] border border-[#B0E4CC]/15 text-[#B0E4CC] group-hover:shadow-[0_0_30px_rgba(176,228,204,0.25)] transition-shadow">
                    <Icon size={20} />
                  </div>
                </div>

                <h3 className="mt-10 font-display text-2xl text-white tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-white/60 leading-relaxed text-sm md:text-base">
                  {s.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
