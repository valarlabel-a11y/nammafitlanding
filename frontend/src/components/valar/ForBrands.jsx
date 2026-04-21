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
      className="relative py-28 md:py-36 px-6 md:px-12 overflow-hidden"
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
              Drop ValarFit into any PDP with a single script tag, or pipe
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
            className="rounded-3xl overflow-hidden glass p-6 md:p-8"
          >
            <div className="text-[11px] uppercase tracking-[0.28em] text-[#B0E4CC]/80 mb-5">
              POST /v1/fit/recommend
            </div>
            <pre className="font-mono text-[12.5px] md:text-sm leading-relaxed text-white/80 overflow-x-auto">
{`{
  "customer": {
    "height_cm": 178,
    "weight_kg": 74,
    "fit_preference": "regular"
  },
  "garment": {
    "sku": "VLR-TEE-BLK",
    "type": "t-shirt"
  }
}

→ {
  "size": "L",
  "confidence": 92,
  "explanation": "Shoulder and chest
    metrics align with L; regular
    fit preserves drape."
}`}
            </pre>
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
