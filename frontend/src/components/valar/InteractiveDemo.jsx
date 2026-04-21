import React from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2, Ruler, Weight, Shirt } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const fitOptions = [
  { v: "slim", label: "Slim" },
  { v: "regular", label: "Regular" },
  { v: "relaxed", label: "Relaxed" },
];

const garmentOptions = [
  { v: "t-shirt", label: "T-Shirt" },
  { v: "shirt", label: "Shirt" },
  { v: "jacket", label: "Jacket" },
  { v: "dress", label: "Dress" },
];

export default function InteractiveDemo() {
  const [height, setHeight] = React.useState(175);
  const [weight, setWeight] = React.useState(70);
  const [fit, setFit] = React.useState("regular");
  const [garment, setGarment] = React.useState("t-shirt");
  const [status, setStatus] = React.useState("idle"); // idle | loading | success | error
  const [result, setResult] = React.useState(null);
  const [error, setError] = React.useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    setResult(null);
    try {
      const { data } = await axios.post(`${API}/size-recommendation`, {
        height_cm: Number(height),
        weight_kg: Number(weight),
        fit_preference: fit,
        garment_type: garment,
        gender: "unisex",
      });
      setResult(data);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.detail ||
          "Unable to reach ValarFit engine. Please try again.",
      );
      setStatus("error");
    }
  };

  return (
    <section
      id="demo"
      data-testid="interactive-demo-section"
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
            Live Engine
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight leading-[1.1] text-white">
            Experience the{" "}
            <span className="italic text-[#B0E4CC]">
              fit engine
            </span>{" "}
            in real time.
          </h2>
          <p className="mt-5 text-white/60 leading-relaxed">
            Powered by Claude Sonnet 4.5. Every recommendation is explainable,
            not a blind guess.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 conic-border rounded-3xl overflow-hidden shadow-[0_40px_120px_-60px_rgba(176,228,204,0.25)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left: Input */}
            <form
              onSubmit={onSubmit}
              data-testid="demo-form"
              className="p-8 md:p-12 bg-[#091413] border-r border-[#B0E4CC]/10"
            >
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#B0E4CC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B0E4CC]" />
                Input
              </div>
              <h3 className="mt-3 font-display text-2xl md:text-3xl text-white tracking-tight">
                Tell the engine about you.
              </h3>

              <div className="mt-10 space-y-7">
                <Field
                  icon={Ruler}
                  label="Height"
                  unit="cm"
                  min={140}
                  max={210}
                  value={height}
                  onChange={setHeight}
                  testid="demo-input-height"
                />
                <Field
                  icon={Weight}
                  label="Weight"
                  unit="kg"
                  min={40}
                  max={140}
                  value={weight}
                  onChange={setWeight}
                  testid="demo-input-weight"
                />

                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/55 mb-3 flex items-center gap-2">
                    <Shirt size={13} /> Fit Preference
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {fitOptions.map((opt) => (
                      <button
                        key={opt.v}
                        type="button"
                        data-testid={`demo-fit-${opt.v}`}
                        onClick={() => setFit(opt.v)}
                        className={`glow-ring py-3 rounded-xl text-sm tracking-wide border transition ${
                          fit === opt.v
                            ? "border-[#B0E4CC]/60 bg-[#B0E4CC]/10 text-white"
                            : "border-[#B0E4CC]/15 bg-[#091413] text-white/60 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/55 mb-3">
                    Garment
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {garmentOptions.map((opt) => (
                      <button
                        key={opt.v}
                        type="button"
                        data-testid={`demo-garment-${opt.v}`}
                        onClick={() => setGarment(opt.v)}
                        className={`glow-ring py-2.5 rounded-xl text-xs tracking-wide border transition ${
                          garment === opt.v
                            ? "border-[#B0E4CC]/60 bg-[#B0E4CC]/10 text-white"
                            : "border-[#B0E4CC]/15 bg-[#091413] text-white/60 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                data-testid="demo-submit"
                disabled={status === "loading"}
                className="glow-ring mt-10 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#285A48] hover:bg-[#408A71] disabled:opacity-70 px-6 py-3.5 text-white text-sm font-medium tracking-wide"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Analyzing
                    fit…
                  </>
                ) : (
                  <>
                    <Sparkles size={16} /> Recommend My Size
                  </>
                )}
              </button>
            </form>

            {/* Right: Output */}
            <div
              className="relative p-8 md:p-12 min-h-[520px] overflow-hidden"
              data-testid="demo-output"
              style={{
                background:
                  "radial-gradient(600px 400px at 80% 20%, rgba(64,138,113,0.25), rgba(9,20,19,1) 70%)",
              }}
            >
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#B0E4CC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B0E4CC] animate-valar-pulse" />
                ValarFit Engine · Claude Sonnet 4.5
              </div>

              <AnimatePresence mode="wait">
                {status === "idle" && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-12 text-white/55 max-w-md"
                  >
                    <h3 className="font-display text-2xl md:text-3xl text-white/85 tracking-tight">
                      Ready when you are.
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed">
                      Enter your details on the left and let the engine
                      compute your precision fit — with a confidence score and
                      a human-readable rationale.
                    </p>
                  </motion.div>
                )}

                {status === "loading" && (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-12"
                  >
                    <div className="flex items-center gap-3 text-[#B0E4CC]">
                      <Loader2 className="animate-spin" size={18} />
                      <span className="text-sm tracking-[0.22em] uppercase">
                        Computing fit signature…
                      </span>
                    </div>
                    <div className="mt-8 space-y-3">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="h-3 rounded-full bg-gradient-to-r from-[#B0E4CC]/20 via-[#B0E4CC]/5 to-transparent animate-pulse"
                          style={{ width: `${90 - i * 18}%` }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {status === "success" && result && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1],
                      staggerChildren: 0.15,
                    }}
                    className="mt-10"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="text-[11px] uppercase tracking-[0.3em] text-white/50"
                    >
                      Recommended Size
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      data-testid="demo-result-size"
                      className="mt-2 font-display text-[6.5rem] leading-none text-white"
                    >
                      {result.recommended_size}
                    </motion.div>

                    <div className="mt-8">
                      <div className="flex items-center justify-between text-xs text-white/55 uppercase tracking-[0.22em]">
                        <span>Confidence</span>
                        <span
                          data-testid="demo-result-confidence"
                          className="text-[#B0E4CC]"
                        >
                          {result.confidence}%
                        </span>
                      </div>
                      <div className="mt-3 h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${Math.min(100, result.confidence)}%`,
                          }}
                          transition={{
                            duration: 1.1,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="h-full bg-gradient-to-r from-[#408A71] to-[#B0E4CC]"
                        />
                      </div>
                    </div>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.7 }}
                      data-testid="demo-result-explanation"
                      className="mt-8 text-white/75 text-sm md:text-base leading-relaxed border-l border-[#B0E4CC]/25 pl-5"
                    >
                      {result.explanation}
                    </motion.p>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-12 text-red-300/80 text-sm"
                    data-testid="demo-error"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ icon: Icon, label, unit, min, max, value, onChange, testid }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.22em] text-white/55 mb-3 flex items-center gap-2">
        <Icon size={13} /> {label}
      </div>
      <div className="flex items-center gap-4">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          data-testid={testid}
          className="flex-1 accent-[#B0E4CC] bg-transparent"
        />
        <div className="min-w-[88px] text-right">
          <span className="font-display text-xl text-white tracking-tight">
            {value}
          </span>
          <span className="ml-1 text-xs text-white/45 uppercase tracking-[0.2em]">
            {unit}
          </span>
        </div>
      </div>
    </div>
  );
}
