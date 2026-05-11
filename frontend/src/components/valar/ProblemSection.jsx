import React from "react";
import { motion } from "framer-motion";

export default function ProblemSection() {
  return (
    <section
      id="problem"
      data-testid="problem-section"
      className="relative py-28 md:py-40 px-6 md:px-12 overflow-hidden [content-visibility:auto] [contain-intrinsic-size:1100px]"
    >
      {/* subtle fashion backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1762635696772-0ed637b1a3a7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBmYXNoaW9uJTIwbW9kZWwlMjBkYXJrJTIwYmFja2dyb3VuZHxlbnwwfHx8fDE3NzY3OTEyOTl8MA&ixlib=rb-4.1.0&q=85')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(9,20,19,0.85), rgba(9,20,19,1))",
        }}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 font-semibold mb-6">
            The Problem
          </div>
          <h2
            data-testid="problem-headline"
            className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight"
          >
            <span className="text-white/90">
              70<span className="text-[#B0E4CC]">%</span> of fashion returns
            </span>
            <br />
            <span className="text-white/40">
              are caused by <span className="italic">poor fit.</span>
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            duration: 0.9,
            delay: 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="space-y-10"
        >
          <p className="text-white/65 text-lg leading-relaxed">
            Generic size charts fail the modern shopper. Customers hesitate,
            guess, and then send it back — costing brands margin, trust, and
            the planet.
          </p>

          <div className="space-y-6">
            {[
              {
                k: "Inconsistent standards",
                v: "A Medium in one brand is an XL in another.",
              },
              {
                k: "Customer hesitation",
                v: "Shoppers abandon carts when sizing feels like a gamble.",
              },
              {
                k: "Invisible returns cost",
                v: "Reverse logistics erode profitability silently.",
              },
            ].map((row) => (
              <div
                key={row.k}
                className="flex items-start gap-6 border-t border-[#B0E4CC]/10 pt-5"
              >
                <div className="font-display text-[#B0E4CC] text-sm tracking-[0.18em] uppercase min-w-[180px]">
                  {row.k}
                </div>
                <div className="text-white/70 text-sm md:text-base">
                  {row.v}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
