import React from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  ShoppingCart,
  Store,
  Wallet,
  Globe2,
  Code2,
  GitBranch,
  Network,
  Sparkles,
  Brain,
  Tag,
  CheckCircle2,
  TrendingDown,
  BarChart3,
  Activity,
} from "lucide-react";

const platforms = [
  { label: "Shopify", icon: ShoppingBag },
  { label: "WooCommerce", icon: ShoppingCart },
  { label: "Dukaan", icon: Store },
  { label: "Instamojo", icon: Wallet },
  { label: "Custom Stores", icon: Globe2 },
  { label: "APIs", icon: Code2 },
];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Infrastructure() {
  return (
    <section
      id="demo"
      data-testid="infrastructure-section"
      className="relative py-28 md:py-36 px-6 md:px-12 overflow-hidden"
    >
      {/* ambient backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(900px 600px at 50% 30%, rgba(64,138,113,0.18), rgba(9,20,19,0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.18] mix-blend-screen pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(176,228,204,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(176,228,204,0.08) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 font-semibold mb-5">
            Infrastructure
          </div>
          <h2
            data-testid="infrastructure-title"
            className="font-display text-3xl md:text-5xl font-light tracking-tight leading-[1.05] text-white"
          >
            Commerce-native{" "}
            <span className="italic text-[#B0E4CC]">fit intelligence</span>{" "}
            infrastructure.
          </h2>
          <p className="mt-5 text-white/60 leading-relaxed max-w-2xl">
            ValarFit integrates across commerce platforms and APIs to deliver
            intelligent fit recommendations for customers and actionable
            analytics for merchants.
          </p>
        </motion.div>

        {/* Architecture diagram */}
        <div className="mt-16 relative">
          {/* Tier 1: Platform cards */}
          <TierLabel>Commerce Platforms &amp; APIs</TierLabel>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ staggerChildren: 0.06 }}
            className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
          >
            {platforms.map((p) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.label}
                  variants={reveal}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  data-testid={`infra-platform-${p.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group relative rounded-2xl p-4 glass hover:border-[#B0E4CC]/40 transition-all duration-500 hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl grid place-items-center bg-[#091413] border border-[#B0E4CC]/15 text-[#B0E4CC] group-hover:shadow-[0_0_20px_rgba(176,228,204,0.25)] transition-shadow">
                      <Icon size={16} />
                    </div>
                    <span className="text-sm text-white/85 tracking-tight font-medium">
                      {p.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Connector down to Integration Layer */}
          <Connector count={6} variant="fan-down" />

          {/* Tier 2: Integration Layer */}
          <ArchitectureCard
            testid="infra-integration-layer"
            icon={GitBranch}
            label="Integration Layer"
            title="ValarFit Integration Layer"
            subtitle="Webhooks · Connectors · Store Sync"
            tone="soft"
          >
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {["webhooks", "connectors", "store-sync", "events"].map((t) => (
                <span
                  key={t}
                  className="text-[10px] tracking-[0.18em] uppercase text-white/55 px-2.5 py-1 rounded-full border border-[#B0E4CC]/15 bg-[#091413]/60"
                >
                  {t}
                </span>
              ))}
            </div>
          </ArchitectureCard>

          <Connector variant="straight-down" pulseDelay={0.3} />

          {/* Tier 3: API Gateway */}
          <ArchitectureCard
            testid="infra-api-gateway"
            icon={Network}
            label="Gateway"
            title="ValarFit API Gateway"
            subtitle="Request Routing &amp; Processing"
            tone="soft"
          >
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#B0E4CC]/10 bg-[#091413]/70 p-3 font-mono text-[11.5px] text-white/70">
                <span className="text-[#B0E4CC]">POST</span>{" "}
                <span className="text-white/55">/v1/fit/recommend</span>
              </div>
              <div className="rounded-xl border border-[#B0E4CC]/10 bg-[#091413]/70 p-3 font-mono text-[11.5px] text-white/70">
                <span className="text-[#B0E4CC]">GET</span>{" "}
                <span className="text-white/55">/v1/fit/analytics</span>
              </div>
            </div>
          </ArchitectureCard>

          <Connector variant="straight-down" pulseDelay={0.6} />

          {/* Tier 4: Intelligence Engine — centerpiece */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            data-testid="infra-intelligence-engine"
            className="relative mt-6 rounded-[28px] overflow-hidden conic-border"
          >
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(700px 360px at 50% 50%, rgba(64,138,113,0.45), rgba(9,20,19,1) 70%)",
              }}
            />
            <div className="valar-orb absolute -top-40 left-1/2 -translate-x-1/2 opacity-50" />
            <div className="relative px-6 md:px-14 py-14 md:py-20 text-center">
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC] font-semibold flex items-center justify-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B0E4CC] animate-valar-pulse" />
                Core
              </div>
              <h3 className="mt-4 font-display text-3xl md:text-5xl text-white tracking-tight font-light">
                ValarFit{" "}
                <span className="italic text-[#B0E4CC]">Intelligence Engine</span>
              </h3>
              <p className="mt-3 text-white/65 max-w-xl mx-auto">
                Designed for real-world fit realities — every recommendation
                explainable, every signal actionable.
              </p>

              <div className="mt-9 mx-auto inline-flex items-center justify-center gap-3 rounded-full border border-[#B0E4CC]/25 bg-[#091413]/60 px-5 py-2.5 backdrop-blur-md">
                <Brain size={16} className="text-[#B0E4CC]" />
                <span className="text-xs tracking-[0.22em] uppercase text-white/75">
                  Fit Signature · Confidence · Explanation
                </span>
                <Sparkles size={14} className="text-[#B0E4CC]" />
              </div>

              {/* equalizer bars */}
              <div className="mt-10 flex items-end justify-center gap-1.5 h-14">
                {Array.from({ length: 22 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-[3px] rounded-full bg-gradient-to-t from-[#285A48] to-[#B0E4CC] opacity-70"
                    style={{
                      height: `${20 + Math.abs(Math.sin(i * 0.7)) * 75}%`,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          <SplitConnector />

          {/* Tier 5: Dual value split */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ staggerChildren: 0.12 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-5"
          >
            {/* Left: Customer recommendation widget */}
            <motion.div
              variants={reveal}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              data-testid="infra-recommendation-card"
              className="relative rounded-3xl glass p-7 md:p-9 hover:border-[#B0E4CC]/40 transition-all duration-500"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-[#B0E4CC]/80 font-semibold">
                    Customer Experience
                  </div>
                  <h3 className="mt-2 font-display text-2xl md:text-3xl text-white tracking-tight">
                    Smart Fit Recommendations
                  </h3>
                </div>
                <Tag size={18} className="text-[#B0E4CC]/70" />
              </div>

              {/* Storefront-style recommendation widget mock */}
              <div className="mt-7 rounded-2xl border border-[#B0E4CC]/15 bg-[#091413]/85 backdrop-blur-md p-5 shadow-[0_30px_80px_-40px_rgba(176,228,204,0.25)]">
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden
                    className="h-14 w-14 rounded-xl"
                    style={{
                      background:
                        "linear-gradient(135deg, #285A48 0%, #408A71 60%, #B0E4CC 100%)",
                    }}
                  />
                  <div className="flex-1">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                      Linen Crew Tee · Ink
                    </div>
                    <div className="text-white/90 font-medium">
                      Recommended Size{" "}
                      <span className="text-[#B0E4CC] font-display tracking-tight">
                        M
                      </span>
                    </div>
                  </div>
                  <CheckCircle2 size={18} className="text-[#B0E4CC]" />
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/45">
                    <span>Confidence</span>
                    <span className="text-[#B0E4CC]">94%</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "94%" }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="h-full bg-gradient-to-r from-[#408A71] to-[#B0E4CC]"
                    />
                  </div>
                </div>

                <p className="mt-5 text-[13px] leading-relaxed text-white/70 border-l border-[#B0E4CC]/25 pl-4">
                  Shoulder &amp; chest metrics align with M; your regular fit
                  preference preserves drape without bulk.
                </p>

                <div className="mt-5 flex items-center gap-2">
                  {["XS", "S", "M", "L", "XL"].map((s) => (
                    <span
                      key={s}
                      className={`text-[12px] px-3 py-1.5 rounded-full border ${
                        s === "M"
                          ? "border-[#B0E4CC]/60 bg-[#B0E4CC]/10 text-white"
                          : "border-[#B0E4CC]/15 text-white/55"
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Merchant analytics dashboard */}
            <motion.div
              variants={reveal}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              data-testid="infra-analytics-card"
              className="relative rounded-3xl glass p-7 md:p-9 hover:border-[#B0E4CC]/40 transition-all duration-500"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-[#B0E4CC]/80 font-semibold">
                    Merchant Intelligence
                  </div>
                  <h3 className="mt-2 font-display text-2xl md:text-3xl text-white tracking-tight">
                    Analytics &amp; Feedback Dashboard
                  </h3>
                </div>
                <BarChart3 size={18} className="text-[#B0E4CC]/70" />
              </div>

              <div className="mt-7 rounded-2xl border border-[#B0E4CC]/15 bg-[#091413]/85 backdrop-blur-md p-5">
                {/* Top KPIs */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { k: "−38%", v: "Return rate", icon: TrendingDown },
                    { k: "+21%", v: "AOV", icon: Activity },
                    { k: "94%", v: "Fit confidence", icon: CheckCircle2 },
                  ].map((m) => (
                    <div
                      key={m.v}
                      className="rounded-xl border border-[#B0E4CC]/10 p-3"
                    >
                      <m.icon size={14} className="text-[#B0E4CC]" />
                      <div className="mt-2 font-display text-lg text-white tracking-tight">
                        {m.k}
                      </div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-white/45 mt-0.5">
                        {m.v}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Return trends sparkline */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/45">
                    <span>Return Trends · L12W</span>
                    <span className="text-[#B0E4CC]">Trending down</span>
                  </div>
                  <svg
                    viewBox="0 0 200 50"
                    className="mt-2 w-full h-12"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient
                        id="vf-trend"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#B0E4CC" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#091413" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,30 L20,28 L40,32 L60,24 L80,22 L100,18 L120,20 L140,14 L160,12 L180,10 L200,8 L200,50 L0,50 Z"
                      fill="url(#vf-trend)"
                    />
                    <path
                      d="M0,30 L20,28 L40,32 L60,24 L80,22 L100,18 L120,20 L140,14 L160,12 L180,10 L200,8"
                      fill="none"
                      stroke="#B0E4CC"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                {/* Size distribution bars */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/45">
                    <span>Size Distribution</span>
                    <span>SS25</span>
                  </div>
                  <div className="mt-3 grid grid-cols-6 gap-2 items-end h-20">
                    {[20, 45, 80, 65, 35, 18].map((h, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: `${h}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1,
                            delay: i * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="w-full rounded-t-md"
                          style={{
                            background:
                              i === 2
                                ? "linear-gradient(180deg, #B0E4CC, #408A71)"
                                : "linear-gradient(180deg, rgba(64,138,113,0.6), rgba(40,90,72,0.3))",
                          }}
                        />
                        <span className="text-[10px] text-white/40">
                          {["XS", "S", "M", "L", "XL", "2XL"][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TierLabel({ children }) {
  return (
    <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/40">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B0E4CC]/20 to-transparent" />
      <span>{children}</span>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B0E4CC]/20 to-transparent" />
    </div>
  );
}

function ArchitectureCard({
  testid,
  icon: Icon,
  label,
  title,
  subtitle,
  children,
}) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      data-testid={testid}
      className="relative rounded-3xl glass p-6 md:p-8 hover:border-[#B0E4CC]/40 transition-all duration-500"
    >
      <div
        aria-hidden
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[220px] rounded-full opacity-50 pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(176,228,204,0.16), rgba(9,20,19,0))",
        }}
      />
      <div className="relative flex items-start gap-4">
        <div className="h-11 w-11 rounded-2xl grid place-items-center bg-[#091413] border border-[#B0E4CC]/15 text-[#B0E4CC]">
          <Icon size={18} />
        </div>
        <div className="flex-1">
          <div className="text-[11px] uppercase tracking-[0.28em] text-[#B0E4CC]/80 font-semibold">
            {label}
          </div>
          <h3 className="mt-1 font-display text-xl md:text-2xl text-white tracking-tight">
            {title}
          </h3>
          <p
            className="mt-1 text-sm text-white/55"
            dangerouslySetInnerHTML={{ __html: subtitle }}
          />
          {children}
        </div>
      </div>
    </motion.div>
  );
}

function Connector({ variant = "straight-down", count = 1, pulseDelay = 0 }) {
  return (
    <div
      aria-hidden
      className="relative w-full h-12 md:h-16 my-1 hidden md:block pointer-events-none"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id={`vf-line-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B0E4CC" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#B0E4CC" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#B0E4CC" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        {variant === "fan-down" &&
          Array.from({ length: count }).map((_, i) => {
            const x = ((i + 0.5) / count) * 100;
            return (
              <path
                key={i}
                d={`M ${x} 0 C ${x} 50, 50 50, 50 100`}
                stroke={`url(#vf-line-${variant})`}
                strokeWidth="0.4"
                fill="none"
                strokeDasharray="2 3"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="-20"
                  dur="6s"
                  repeatCount="indefinite"
                />
              </path>
            );
          })}
        {variant === "straight-down" && (
          <line
            x1="50"
            y1="0"
            x2="50"
            y2="100"
            stroke={`url(#vf-line-${variant})`}
            strokeWidth="0.5"
            strokeDasharray="2 3"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-20"
              dur="6s"
              begin={`${pulseDelay}s`}
              repeatCount="indefinite"
            />
          </line>
        )}
      </svg>
    </div>
  );
}

function SplitConnector() {
  return (
    <div
      aria-hidden
      className="relative w-full h-16 md:h-24 my-1 hidden md:block pointer-events-none"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="vf-line-split" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B0E4CC" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#B0E4CC" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path
          d="M 50 0 C 50 40, 25 40, 25 100"
          stroke="url(#vf-line-split)"
          strokeWidth="0.5"
          fill="none"
          strokeDasharray="2 3"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-20"
            dur="6s"
            repeatCount="indefinite"
          />
        </path>
        <path
          d="M 50 0 C 50 40, 75 40, 75 100"
          stroke="url(#vf-line-split)"
          strokeWidth="0.5"
          fill="none"
          strokeDasharray="2 3"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-20"
            dur="6s"
            begin="0.4s"
            repeatCount="indefinite"
          />
        </path>
      </svg>
    </div>
  );
}
