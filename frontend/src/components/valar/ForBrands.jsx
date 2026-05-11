import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const integrations = [
  "SHOPIFY",
  "REST API",
  "WEBHOOKS",
  "GRAPHQL",
  "WOO",
  "BIGCOMMERCE",
  "SDK",
  "SEGMENT",
];

export default function ForBrands() {
  return (
    <section
      id="brands"
      data-testid="brands-section"
      className="relative py-28 md:py-36 px-6 md:px-12 overflow-hidden [content-visibility:auto] [contain-intrinsic-size:1100px]"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1762279389042-9439bfb6c155?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRhcmslMjB0ZWNoJTIwZGF0YXxlbnwwfHx8fDE3NzY3OTEzMTR8MA&ixlib=rb-4.1.0&q=85')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, #091413 0%, rgba(9,20,19,0.6) 45%, #091413 100%)",
        }}
      />
      <div className="max-w-7xl mx-auto border-t border-[#B0E4CC]/10 pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 font-semibold mb-5">
              For Brands
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight leading-[1.05]">
              Built for modern commerce.
              <br />
              <span className="italic text-[#B0E4CC]">API-first, always.</span>
            </h2>
            <p className="mt-6 text-white/65 leading-relaxed max-w-lg">
              Drop NammaFit into any PDP with a single script tag, or pipe
              recommendations through our SDK and webhooks. Shopify-native out
              of the box — extensible everywhere else.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                data-testid="brands-cta-primary"
                href="#final-cta"
                className="glow-ring inline-flex items-center gap-2 rounded-full bg-[#285A48] hover:bg-[#408A71] px-6 py-3 text-white text-sm tracking-wide"
              >
                Talk to Engineering
                <ArrowUpRight size={15} />
              </a>
              <a
                data-testid="brands-cta-secondary"
                href="#demo"
                className="glow-ring inline-flex items-center gap-2 rounded-full border border-[#B0E4CC]/30 bg-[#091413]/60 px-6 py-3 text-white text-sm tracking-wide hover:bg-[#B0E4CC]/10"
              >
                See the API Docs
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative rounded-3xl overflow-hidden glass"
            data-testid="brands-image-card"
          >
            <div className="relative aspect-[4/3] md:aspect-[5/4]">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R1ZGlvJTIwbW9kZWx8ZW58MHx8fHwxNzc4NDc3NzY3fDA&ixlib=rb-4.1.0&q=85"
                alt="A model trying on a perfectly fitting garment — NammaFit in production."
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Dark gradient overlay for legibility of overlaid copy */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(9,20,19,0.15) 0%, rgba(9,20,19,0.55) 60%, rgba(9,20,19,0.9) 100%)",
                }}
              />
              {/* Overlaid label */}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <div className="text-[11px] uppercase tracking-[0.32em] text-[#B0E4CC]/85 mb-2">
                  In production
                </div>
                <div className="font-display text-xl md:text-2xl text-white/95 leading-tight max-w-sm">
                  One script tag.
                  <br />
                  <span className="italic text-[#B0E4CC]">
                    Fit, decided in milliseconds.
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Integrations marquee */}
        <div className="relative mt-20 border-y border-[#B0E4CC]/10 py-8 overflow-hidden">
          <div className="flex gap-16 animate-marquee whitespace-nowrap">
            {[...integrations, ...integrations].map((name, idx) => (
              <span
                key={idx}
                className="font-display text-[0.95rem] tracking-[0.35em] text-white/40 hover:text-[#B0E4CC] transition"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
