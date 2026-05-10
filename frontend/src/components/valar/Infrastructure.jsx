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
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const slideRight = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0 },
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
        className="absolute inset-0 -z-10 opacity-[0.16] mix-blend-screen pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(176,228,204,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(176,228,204,0.08) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="max-w-[1400px] mx-auto">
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

        {/* ===== HORIZONTAL FLOW (desktop ≥ lg) ===== */}
        <div className="mt-16 hidden lg:block">
          <div className="flex items-stretch gap-2">
            {/* Tier 1: Platforms column */}
            <Column
              label="Platforms & APIs"
              width="w-[200px]"
              align="start"
              testid="infra-tier-platforms"
            >
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                transition={{ staggerChildren: 0.06 }}
                className="flex flex-col gap-2.5 w-full"
              >
                {platforms.map((p) => {
                  const Icon = p.icon;
                  return (
                    <motion.div
                      key={p.label}
                      variants={slideRight}
                      transition={{
                        duration: 0.7,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      data-testid={`infra-platform-${p.label
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                      className="group rounded-xl px-3 py-2.5 glass hover:border-[#B0E4CC]/40 hover:-translate-y-0.5 transition-all duration-500"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="h-7 w-7 rounded-lg grid place-items-center bg-[#091413] border border-[#B0E4CC]/15 text-[#B0E4CC] group-hover:shadow-[0_0_18px_rgba(176,228,204,0.25)] transition-shadow shrink-0">
                          <Icon size={13} />
                        </div>
                        <span className="text-[12.5px] text-white/85 tracking-tight font-medium truncate">
                          {p.label}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </Column>

            <HConnector variant="fan-right" />

            {/* Tier 2: Integration Layer */}
            <Column
              label="Integration"
              width="w-[210px]"
              testid="infra-tier-integration"
            >
              <ColumnCard
                icon={GitBranch}
                title="Integration Layer"
                subtitle="Webhooks · Connectors · Sync"
                testid="infra-integration-layer"
              >
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {["webhooks", "connectors", "sync"].map((t) => (
                    <span
                      key={t}
                      className="text-[9.5px] tracking-[0.18em] uppercase text-white/55 px-2 py-0.5 rounded-full border border-[#B0E4CC]/15 bg-[#091413]/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </ColumnCard>
            </Column>

            <HConnector variant="straight" delay={0.4} />

            {/* Tier 3: API Gateway */}
            <Column
              label="Gateway"
              width="w-[210px]"
              testid="infra-tier-gateway"
            >
              <ColumnCard
                icon={Network}
                title="API Gateway"
                subtitle="Routing & Processing"
                testid="infra-api-gateway"
              >
                <div className="mt-4 space-y-1.5">
                  <div className="rounded-md border border-[#B0E4CC]/10 bg-[#091413]/70 px-2 py-1 font-mono text-[10.5px] text-white/70">
                    <span className="text-[#B0E4CC]">POST</span>{" "}
                    <span className="text-white/55">/v1/fit/recommend</span>
                  </div>
                  <div className="rounded-md border border-[#B0E4CC]/10 bg-[#091413]/70 px-2 py-1 font-mono text-[10.5px] text-white/70">
                    <span className="text-[#B0E4CC]">GET</span>{" "}
                    <span className="text-white/55">/v1/fit/analytics</span>
                  </div>
                </div>
              </ColumnCard>
            </Column>

            <HConnector variant="straight" delay={0.8} />

            {/* Tier 4: Intelligence Engine — centerpiece */}
            <Column
              label="Core"
              width="w-[300px]"
              testid="infra-tier-engine"
              emphasized
            >
              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                data-testid="infra-intelligence-engine"
                className="relative w-full rounded-3xl overflow-hidden conic-border"
              >
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(360px 320px at 50% 50%, rgba(64,138,113,0.5), rgba(9,20,19,1) 70%)",
                  }}
                />
                <div className="valar-orb absolute -top-32 left-1/2 -translate-x-1/2 opacity-50" />
                <div className="relative px-5 py-8 text-center">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#B0E4CC] font-semibold flex items-center justify-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B0E4CC] animate-valar-pulse" />
                    Core
                  </div>
                  <h3 className="mt-3 font-display text-[1.5rem] leading-tight text-white tracking-tight font-light">
                    ValarFit{" "}
                    <span className="italic text-[#B0E4CC] block">
                      Intelligence Engine
                    </span>
                  </h3>
                  <p className="mt-3 text-[12.5px] text-white/65 leading-relaxed">
                    Designed for real-world fit realities — explainable,
                    actionable, scalable.
                  </p>

                  <div className="mt-5 mx-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#B0E4CC]/25 bg-[#091413]/60 px-3 py-1.5 backdrop-blur-md">
                    <Brain size={12} className="text-[#B0E4CC]" />
                    <span className="text-[9px] tracking-[0.22em] uppercase text-white/75">
                      Signature · Confidence · Explanation
                    </span>
                    <Sparkles size={11} className="text-[#B0E4CC]" />
                  </div>

                  <div className="mt-5 flex items-end justify-center gap-1 h-9">
                    {Array.from({ length: 18 }).map((_, i) => (
                      <span
                        key={i}
                        className="w-[2.5px] rounded-full bg-gradient-to-t from-[#285A48] to-[#B0E4CC] opacity-70"
                        style={{
                          height: `${20 + Math.abs(Math.sin(i * 0.7)) * 75}%`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </Column>

            <HConnector variant="split-right" delay={1.2} />

            {/* Tier 5: Dual split column */}
            <Column
              label="Outputs"
              width="flex-1 min-w-[260px]"
              testid="infra-tier-outputs"
            >
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                transition={{ staggerChildren: 0.12 }}
                className="flex flex-col gap-3 w-full"
              >
                {/* Customer recommendation */}
                <motion.div
                  variants={slideRight}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  data-testid="infra-recommendation-card"
                  className="rounded-2xl glass p-4 hover:border-[#B0E4CC]/40 transition-all duration-500"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[9.5px] uppercase tracking-[0.24em] text-[#B0E4CC]/80 font-semibold">
                        Customer Experience
                      </div>
                      <h4 className="mt-1 font-display text-[1.05rem] text-white tracking-tight">
                        Smart Fit Recommendations
                      </h4>
                    </div>
                    <Tag size={14} className="text-[#B0E4CC]/70 shrink-0" />
                  </div>

                  <div className="mt-3 rounded-xl border border-[#B0E4CC]/15 bg-[#091413]/85 backdrop-blur-md p-3">
                    <div className="flex items-center gap-3">
                      <div
                        aria-hidden
                        className="h-10 w-10 rounded-lg shrink-0"
                        style={{
                          background:
                            "linear-gradient(135deg, #285A48 0%, #408A71 60%, #B0E4CC 100%)",
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[9.5px] uppercase tracking-[0.2em] text-white/45 truncate">
                          Linen Crew Tee · Ink
                        </div>
                        <div className="text-white/90 font-medium text-[13px]">
                          Recommended Size{" "}
                          <span className="text-[#B0E4CC] font-display tracking-tight">
                            M
                          </span>
                        </div>
                      </div>
                      <CheckCircle2 size={14} className="text-[#B0E4CC]" />
                    </div>
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-white/45">
                        <span>Confidence</span>
                        <span className="text-[#B0E4CC]">94%</span>
                      </div>
                      <div className="mt-1.5 h-1 rounded-full bg-white/5 overflow-hidden">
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
                  </div>
                </motion.div>

                {/* Merchant analytics */}
                <motion.div
                  variants={slideRight}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  data-testid="infra-analytics-card"
                  className="rounded-2xl glass p-4 hover:border-[#B0E4CC]/40 transition-all duration-500"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[9.5px] uppercase tracking-[0.24em] text-[#B0E4CC]/80 font-semibold">
                        Merchant Intelligence
                      </div>
                      <h4 className="mt-1 font-display text-[1.05rem] text-white tracking-tight">
                        Analytics Dashboard
                      </h4>
                    </div>
                    <BarChart3 size={14} className="text-[#B0E4CC]/70 shrink-0" />
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      { k: "−38%", v: "Returns", icon: TrendingDown },
                      { k: "+21%", v: "AOV", icon: Activity },
                      { k: "94%", v: "Fit", icon: CheckCircle2 },
                    ].map((m) => (
                      <div
                        key={m.v}
                        className="rounded-lg border border-[#B0E4CC]/10 p-2"
                      >
                        <m.icon size={11} className="text-[#B0E4CC]" />
                        <div className="mt-1 font-display text-[14px] text-white tracking-tight">
                          {m.k}
                        </div>
                        <div className="text-[8.5px] uppercase tracking-[0.18em] text-white/45">
                          {m.v}
                        </div>
                      </div>
                    ))}
                  </div>

                  <svg
                    viewBox="0 0 200 50"
                    className="mt-3 w-full h-9"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient
                        id="vf-trend-h"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#B0E4CC"
                          stopOpacity="0.5"
                        />
                        <stop
                          offset="100%"
                          stopColor="#091413"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,30 L20,28 L40,32 L60,24 L80,22 L100,18 L120,20 L140,14 L160,12 L180,10 L200,8 L200,50 L0,50 Z"
                      fill="url(#vf-trend-h)"
                    />
                    <path
                      d="M0,30 L20,28 L40,32 L60,24 L80,22 L100,18 L120,20 L140,14 L160,12 L180,10 L200,8"
                      fill="none"
                      stroke="#B0E4CC"
                      strokeWidth="1.5"
                    />
                  </svg>
                </motion.div>
              </motion.div>
            </Column>
          </div>
        </div>

        {/* ===== VERTICAL FLOW (mobile + tablet) ===== */}
        <div className="mt-12 lg:hidden">
          <VerticalFlow />
        </div>
      </div>
    </section>
  );
}

/* ---------- Helpers ---------- */

function Column({
  label,
  width = "w-56",
  align = "center",
  emphasized = false,
  testid,
  children,
}) {
  return (
    <div
      data-testid={testid}
      className={`${width} flex flex-col items-${align === "center" ? "center" : "stretch"} justify-center shrink-0`}
    >
      <div
        className={`text-[9.5px] uppercase tracking-[0.3em] mb-3 ${
          emphasized ? "text-[#B0E4CC]" : "text-white/40"
        }`}
      >
        {label}
      </div>
      <div className="w-full flex items-center justify-center">{children}</div>
    </div>
  );
}

function ColumnCard({ icon: Icon, title, subtitle, testid, children }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      data-testid={testid}
      className="relative w-full rounded-2xl glass p-4 hover:border-[#B0E4CC]/40 transition-all duration-500"
    >
      <div
        aria-hidden
        className="absolute -top-16 left-1/2 -translate-x-1/2 w-[260px] h-[140px] rounded-full opacity-50 pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(176,228,204,0.16), rgba(9,20,19,0))",
        }}
      />
      <div className="relative">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl grid place-items-center bg-[#091413] border border-[#B0E4CC]/15 text-[#B0E4CC] shrink-0">
            <Icon size={15} />
          </div>
          <div className="min-w-0">
            <div className="font-display text-[15px] text-white tracking-tight leading-tight truncate">
              {title}
            </div>
            <div className="text-[10.5px] text-white/55 truncate">
              {subtitle}
            </div>
          </div>
        </div>
        {children}
      </div>
    </motion.div>
  );
}

/* Horizontal connectors (left → right flow) */
function HConnector({ variant = "straight", delay = 0 }) {
  const id = `vf-h-${variant}-${Math.round(delay * 10)}`;
  return (
    <div
      aria-hidden
      className="relative w-10 self-stretch shrink-0 pointer-events-none"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B0E4CC" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#B0E4CC" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#B0E4CC" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {variant === "straight" && (
          <line
            x1="0"
            y1="50"
            x2="100"
            y2="50"
            stroke={`url(#${id})`}
            strokeWidth="0.6"
            strokeDasharray="3 3"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="20"
              to="0"
              dur="2.6s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </line>
        )}

        {variant === "fan-right" &&
          Array.from({ length: 6 }).map((_, i) => {
            const y = ((i + 0.5) / 6) * 100;
            return (
              <path
                key={i}
                d={`M 0 ${y} C 50 ${y}, 50 50, 100 50`}
                stroke={`url(#${id})`}
                strokeWidth="0.5"
                fill="none"
                strokeDasharray="3 3"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="20"
                  to="0"
                  dur="2.6s"
                  begin={`${i * 0.08}s`}
                  repeatCount="indefinite"
                />
              </path>
            );
          })}

        {variant === "split-right" && (
          <>
            <path
              d="M 0 50 C 50 50, 50 22, 100 22"
              stroke={`url(#${id})`}
              strokeWidth="0.6"
              fill="none"
              strokeDasharray="3 3"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="20"
                to="0"
                dur="2.6s"
                repeatCount="indefinite"
              />
            </path>
            <path
              d="M 0 50 C 50 50, 50 78, 100 78"
              stroke={`url(#${id})`}
              strokeWidth="0.6"
              fill="none"
              strokeDasharray="3 3"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="20"
                to="0"
                dur="2.6s"
                begin="0.4s"
                repeatCount="indefinite"
              />
            </path>
          </>
        )}
      </svg>
    </div>
  );
}

/* ---------- Vertical fallback for mobile ---------- */
function VerticalFlow() {
  return (
    <div className="space-y-3">
      <TierLabel>Commerce Platforms &amp; APIs</TierLabel>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {platforms.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.label}
              className="rounded-xl glass px-3 py-2.5 flex items-center gap-2.5"
            >
              <div className="h-8 w-8 rounded-lg grid place-items-center bg-[#091413] border border-[#B0E4CC]/15 text-[#B0E4CC]">
                <Icon size={13} />
              </div>
              <span className="text-[12.5px] text-white/85 font-medium truncate">
                {p.label}
              </span>
            </div>
          );
        })}
      </div>
      <VConnector />

      <ColumnCard
        icon={GitBranch}
        title="ValarFit Integration Layer"
        subtitle="Webhooks · Connectors · Sync"
      />
      <VConnector />

      <ColumnCard
        icon={Network}
        title="ValarFit API Gateway"
        subtitle="Routing & Processing"
      />
      <VConnector />

      <div className="relative rounded-3xl overflow-hidden conic-border">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(500px 320px at 50% 50%, rgba(64,138,113,0.45), rgba(9,20,19,1) 70%)",
          }}
        />
        <div className="relative px-5 py-10 text-center">
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#B0E4CC] font-semibold flex items-center justify-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B0E4CC] animate-valar-pulse" />
            Core
          </div>
          <h3 className="mt-3 font-display text-2xl text-white tracking-tight font-light">
            ValarFit{" "}
            <span className="italic text-[#B0E4CC]">Intelligence Engine</span>
          </h3>
          <p className="mt-3 text-sm text-white/65">
            Every recommendation explainable, every signal actionable.
          </p>
        </div>
      </div>
      <VConnector />

      <div className="grid grid-cols-1 gap-3">
        <div className="rounded-2xl glass p-5">
          <div className="text-[10px] uppercase tracking-[0.24em] text-[#B0E4CC]/80 font-semibold">
            Customer Experience
          </div>
          <h4 className="mt-1 font-display text-lg text-white">
            Smart Fit Recommendations
          </h4>
          <div className="mt-3 text-white/70 text-sm">
            Recommended Size{" "}
            <span className="text-[#B0E4CC] font-display">M</span> · 94%
            confidence
          </div>
        </div>
        <div className="rounded-2xl glass p-5">
          <div className="text-[10px] uppercase tracking-[0.24em] text-[#B0E4CC]/80 font-semibold">
            Merchant Intelligence
          </div>
          <h4 className="mt-1 font-display text-lg text-white">
            Analytics Dashboard
          </h4>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { k: "−38%", v: "Returns" },
              { k: "+21%", v: "AOV" },
              { k: "94%", v: "Fit" },
            ].map((m) => (
              <div key={m.v} className="rounded-lg border border-[#B0E4CC]/10 p-2">
                <div className="font-display text-base text-white">{m.k}</div>
                <div className="text-[9px] uppercase tracking-[0.18em] text-white/45">
                  {m.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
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

function VConnector() {
  return (
    <div aria-hidden className="relative h-8 pointer-events-none">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <line
          x1="50"
          y1="0"
          x2="50"
          y2="100"
          stroke="#B0E4CC"
          strokeOpacity="0.3"
          strokeWidth="0.5"
          strokeDasharray="3 3"
        />
      </svg>
    </div>
  );
}
