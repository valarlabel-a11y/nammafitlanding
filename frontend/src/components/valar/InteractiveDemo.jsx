import React from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Loader2,
  Ruler,
  Weight,
  Shirt,
  Calendar,
  ChevronDown,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const API_BASE = "https://fitintelligence.onrender.com";

const SHAPE_OPTIONS = [
  { v: "full_body", label: "Full body" },
  { v: "slim", label: "Slim" },
  { v: "regular", label: "Regular" },
  { v: "curvy", label: "Curvy" },
  { v: "super_curvy", label: "Super curvy" },
];

const SIZE_OPTIONS = ["2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"];

const FIT_OPTIONS = [
  { v: "slim", label: "Slim" },
  { v: "regular", label: "Regular" },
  { v: "relaxed", label: "Relaxed" },
];

const FIT_ISSUES = [
  { v: "good", label: "All good" },
  { v: "tight_bust", label: "Tight bust" },
  { v: "loose_bust", label: "Loose bust" },
  { v: "tight_waist", label: "Tight waist" },
  { v: "loose_waist", label: "Loose waist" },
  { v: "tight_hip", label: "Tight hip" },
  { v: "loose_hip", label: "Loose hip" },
];

const MEASUREMENT_KEYS = [
  { k: "bust", label: "Bust" },
  { k: "waist", label: "Waist" },
  { k: "hip", label: "Hip" },
  { k: "shoulder", label: "Shoulder" },
  { k: "thigh", label: "Thigh" },
  { k: "inseam", label: "Inseam" },
];

// Hardcoded payload skeleton for /recommend-size — only customer (except id) and measurements are mutated
const RECOMMEND_TEMPLATE = {
  store_id: "10194654986531",
  product: {
    id: 10194654986531,
    gid: 10194654986531,
    title: "Kurti",
    handle: "kurti",
    vendor: "ValarFit",
    type: "",
  },
  dressType: {
    id: "263705067811",
    type: "app--352486424577--valarfit_garment_type",
    handle: "app--352486424577--valarfit-garment-type-hqipjoux",
    name: "Kurti",
    category: "top",
    measurements: [
      { size: "S", bust: 23, waist: 23, hip: 23, shoulder: 23, thigh: 23, inseam: 23 },
      { size: "L", bust: 90, waist: 70, hip: null, shoulder: null, thigh: null, inseam: null },
      { size: "M", bust: 90, waist: 70, hip: null, shoulder: null, thigh: null, inseam: null },
      { size: "XL", bust: 90, waist: 70, hip: null, shoulder: null, thigh: null, inseam: null },
      { size: "XS", bust: 90, waist: 70, hip: null, shoulder: null, thigh: null, inseam: null },
    ],
    fitCategories: [
      { name: "regular", bust: 23, waist: 23, hip: 23, shoulder: 23, thighs: 23, inseam: 23 },
    ],
  },
  customer: {
    id: 11291287716131,
  },
  measurements: null,
  preferred_language: "english",
};

const GENERIC_ERROR =
  "Sorry for the trouble, please try again or after some time.";

export function DemoPanel({ resetSignal }) {
  // Customer inputs
  const [height, setHeight] = React.useState(175);
  const [weight, setWeight] = React.useState(70);
  const [age, setAge] = React.useState(25);
  const [shape, setShape] = React.useState("slim");
  const [usualSize, setUsualSize] = React.useState("M");
  const [fitPref, setFitPref] = React.useState("regular");
  const [fitIssues, setFitIssues] = React.useState([]);

  // Measurements
  const [measureToggle, setMeasureToggle] = React.useState(false);
  const [measurements, setMeasurements] = React.useState(null);
  const [estimateStatus, setEstimateStatus] = React.useState("idle"); // idle | loading | ready | error

  // Recommendation flow
  const [recoStatus, setRecoStatus] = React.useState("idle"); // idle | loading | success | error
  const [result, setResult] = React.useState(null);
  const [error, setError] = React.useState("");

  // Reset on modal open
  React.useEffect(() => {
    setRecoStatus("idle");
    setResult(null);
    setError("");
    setEstimateStatus("idle");
    setMeasureToggle(false);
    setMeasurements(null);
  }, [resetSignal]);

  const toggleFitIssue = (v) => {
    setFitIssues((prev) => {
      // "good" is mutually exclusive in the UI
      if (v === "good") return prev.includes("good") ? [] : ["good"];
      const without = prev.filter((x) => x !== "good");
      return without.includes(v)
        ? without.filter((x) => x !== v)
        : [...without, v];
    });
  };

  const buildCustomerPayload = () => ({
    height: Number(height),
    weight: Number(weight),
    age: Number(age),
    shape,
    usual_size: usualSize,
    fit_issues: fitIssues,
  });

  const fetchEstimate = async () => {
    setEstimateStatus("loading");
    try {
      const { data } = await axios.post(`${API_BASE}/estimate-body`, {
        customer: buildCustomerPayload(),
      });
      const next = {};
      MEASUREMENT_KEYS.forEach(({ k }) => {
        const m = data?.body?.[k]?.mean;
        next[k] = typeof m === "number" ? Math.round(m) : "";
      });
      setMeasurements(next);
      setEstimateStatus("ready");
    } catch (e) {
      console.error(e);
      setMeasurements(null);
      setEstimateStatus("error");
      setError(GENERIC_ERROR);
    }
  };

  const onToggleMeasurements = (next) => {
    setMeasureToggle(next);
    if (next) {
      fetchEstimate();
    } else {
      setMeasurements(null);
      setEstimateStatus("idle");
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setRecoStatus("loading");
    setError("");
    setResult(null);

    const payload = {
      ...RECOMMEND_TEMPLATE,
      customer: {
        ...RECOMMEND_TEMPLATE.customer,
        ...buildCustomerPayload(),
        fit_pref: fitPref,
      },
      measurements:
        measureToggle && measurements
          ? Object.fromEntries(
              MEASUREMENT_KEYS.map(({ k }) => [
                k,
                measurements[k] === "" || measurements[k] == null
                  ? null
                  : Number(measurements[k]),
              ]),
            )
          : null,
    };

    try {
      const { data } = await axios.post(
        `${API_BASE}/recommend-size`,
        payload,
      );
      setResult(data);
      setRecoStatus("success");
    } catch (err) {
      console.error(err);
      setError(GENERIC_ERROR);
      setRecoStatus("error");
    }
  };

  return (
    <div className="conic-border rounded-3xl overflow-hidden shadow-[0_40px_120px_-60px_rgba(176,228,204,0.25)]">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* ============= LEFT: INPUT ============= */}
        <form
          onSubmit={onSubmit}
          data-testid="demo-form"
          className="p-6 md:p-8 bg-[#091413] border-b lg:border-b-0 lg:border-r border-[#B0E4CC]/10"
        >
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#B0E4CC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B0E4CC]" />
            Input
          </div>
          <h3 className="mt-3 font-display text-xl md:text-2xl text-white tracking-tight">
            Tell the engine about you.
          </h3>

          <div className="mt-7 space-y-6">
            <SliderField
              icon={Ruler}
              label="Height"
              unit="cm"
              min={140}
              max={210}
              value={height}
              onChange={setHeight}
              testid="demo-input-height"
            />
            <SliderField
              icon={Weight}
              label="Weight"
              unit="kg"
              min={40}
              max={140}
              value={weight}
              onChange={setWeight}
              testid="demo-input-weight"
            />

            {/* Age + Shape side by side on lg, stacked on mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <FieldLabel icon={Calendar}>Age</FieldLabel>
                <input
                  type="number"
                  data-testid="demo-input-age"
                  min={5}
                  max={100}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-[#091413] border border-[#B0E4CC]/15 text-white/90 focus:border-[#B0E4CC]/50 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <FieldLabel>Shape</FieldLabel>
                <ValarSelect
                  testid="demo-input-shape"
                  value={shape}
                  onValueChange={setShape}
                  options={SHAPE_OPTIONS.map((o) => ({
                    value: o.v,
                    label: o.label,
                  }))}
                  placeholder="Select shape"
                />
              </div>
            </div>

            <div>
              <FieldLabel icon={Shirt}>Usual size</FieldLabel>
              <ValarSelect
                testid="demo-input-usual-size"
                value={usualSize}
                onValueChange={setUsualSize}
                options={SIZE_OPTIONS.map((s) => ({
                  value: s,
                  label: s,
                }))}
                placeholder="Select size"
              />
            </div>

            <div>
              <FieldLabel>Fit preference</FieldLabel>
              <div className="grid grid-cols-3 gap-2">
                {FIT_OPTIONS.map((opt) => (
                  <button
                    key={opt.v}
                    type="button"
                    data-testid={`demo-fit-${opt.v}`}
                    onClick={() => setFitPref(opt.v)}
                    className={`glow-ring py-2.5 rounded-xl text-sm tracking-wide border transition ${
                      fitPref === opt.v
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
              <FieldLabel>Fit issues</FieldLabel>
              <div className="flex flex-wrap gap-2">
                {FIT_ISSUES.map((opt) => {
                  const active = fitIssues.includes(opt.v);
                  return (
                    <button
                      key={opt.v}
                      type="button"
                      data-testid={`demo-fit-issue-${opt.v}`}
                      onClick={() => toggleFitIssue(opt.v)}
                      className={`px-3 py-1.5 rounded-full text-[12px] tracking-wide border transition ${
                        active
                          ? "border-[#B0E4CC]/60 bg-[#B0E4CC]/10 text-white"
                          : "border-[#B0E4CC]/15 bg-[#091413] text-white/55 hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Helper + toggle */}
            <div className="rounded-2xl border border-[#B0E4CC]/12 bg-[#091413]/70 p-4">
              <p className="text-[12.5px] text-white/55 leading-relaxed">
                Values are predicted by your height, weight, age and shape.
                Enter the actual measurements to get an even more accurate
                size.
              </p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <span className="text-[12px] tracking-[0.18em] uppercase text-white/75">
                  Enter actual measurements
                </span>
                <Switch
                  checked={measureToggle}
                  onCheckedChange={onToggleMeasurements}
                  data-testid="demo-measure-toggle"
                  className="data-[state=checked]:bg-[#408A71] data-[state=unchecked]:bg-[#091413] border-[#B0E4CC]/30"
                />
              </div>

              <AnimatePresence initial={false}>
                {measureToggle && (
                  <motion.div
                    key="measurements"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5">
                      {estimateStatus === "loading" && (
                        <div className="flex items-center gap-2 text-[#B0E4CC] text-[12px] tracking-[0.22em] uppercase">
                          <Loader2 size={14} className="animate-spin" />{" "}
                          Estimating body…
                        </div>
                      )}
                      {estimateStatus === "error" && (
                        <div className="text-[12px] text-red-300/80">
                          {GENERIC_ERROR}
                        </div>
                      )}
                      {estimateStatus === "ready" && measurements && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {MEASUREMENT_KEYS.map(({ k, label }) => (
                            <div key={k}>
                              <div className="text-[10px] uppercase tracking-[0.2em] text-white/45 mb-1.5">
                                {label}
                              </div>
                              <div className="flex items-center rounded-xl border border-[#B0E4CC]/15 bg-[#091413] focus-within:border-[#B0E4CC]/45 transition-colors">
                                <input
                                  type="number"
                                  data-testid={`demo-measurement-${k}`}
                                  value={measurements[k] ?? ""}
                                  onChange={(e) =>
                                    setMeasurements((m) => ({
                                      ...m,
                                      [k]: e.target.value,
                                    }))
                                  }
                                  className="w-full h-9 bg-transparent px-3 text-white/90 text-sm focus:outline-none"
                                />
                                <span className="pr-3 text-[10px] uppercase tracking-[0.2em] text-white/40">
                                  cm
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <button
            type="submit"
            data-testid="demo-submit"
            disabled={recoStatus === "loading"}
            className="glow-ring mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#285A48] hover:bg-[#408A71] disabled:opacity-70 px-6 py-3.5 text-white text-sm font-medium tracking-wide"
          >
            {recoStatus === "loading" ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Analyzing fit…
              </>
            ) : (
              <>
                <Sparkles size={16} /> Recommend My Size
              </>
            )}
          </button>
        </form>

        {/* ============= RIGHT: OUTPUT ============= */}
        <div
          className="relative p-6 md:p-8 min-h-[520px] overflow-hidden"
          data-testid="demo-output"
          style={{
            background:
              "radial-gradient(600px 400px at 80% 20%, rgba(64,138,113,0.22), rgba(9,20,19,1) 70%)",
          }}
        >
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#B0E4CC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B0E4CC] animate-valar-pulse" />
            ValarFit Engine
          </div>

          <AnimatePresence mode="wait">
            {recoStatus === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-10 text-white/55 max-w-md"
              >
                <h3 className="font-display text-xl md:text-2xl text-white/85 tracking-tight">
                  Ready when you are.
                </h3>
                <p className="mt-3 text-sm leading-relaxed">
                  Tell us about you on the left. Toggle the measurements
                  switch for a more precise fit.
                </p>
              </motion.div>
            )}

            {recoStatus === "loading" && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-10"
              >
                <div className="flex items-center gap-3 text-[#B0E4CC]">
                  <Loader2 className="animate-spin" size={18} />
                  <span className="text-sm tracking-[0.22em] uppercase">
                    Computing fit signature…
                  </span>
                </div>
                <div className="mt-7 space-y-3">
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

            {recoStatus === "success" && result && (
              <ResultView key="success" result={result} />
            )}

            {recoStatus === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-10 text-red-300/80 text-sm"
                data-testid="demo-error"
              >
                {error || GENERIC_ERROR}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* --------- Result rendering --------- */
function ResultView({ result }) {
  const recommended = result?.recommended_size;
  const sizes = Array.isArray(result?.all_sizes_ranked)
    ? result.all_sizes_ranked
    : [];
  const explanation = result?.explanation || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.12,
      }}
      className="mt-7"
    >
      {/* Recommended size — hero */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-[11px] uppercase tracking-[0.3em] text-white/50"
      >
        Recommended Size
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        data-testid="demo-result-size"
        className="mt-1 font-display text-[5rem] md:text-[6rem] leading-none text-white"
      >
        {recommended || "—"}
      </motion.div>

      {/* size_justification */}
      {explanation.size_justification && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          data-testid="demo-result-justification"
          className="mt-5 text-white/75 text-sm md:text-[15px] leading-relaxed border-l border-[#B0E4CC]/30 pl-4"
        >
          {explanation.size_justification}
        </motion.p>
      )}

      {/* all_sizes_ranked */}
      {sizes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-7"
        >
          <div className="text-[10px] uppercase tracking-[0.28em] text-white/45 mb-3">
            Size fit overview
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {sizes.map((s, i) => {
              const notes = s.fit_notes || {};
              const isRecommended = s.size === recommended;
              return (
                <div
                  key={`${s.size}-${i}`}
                  data-testid={`demo-result-size-row-${s.size}`}
                  className={`rounded-xl border px-3 py-2.5 ${
                    isRecommended
                      ? "border-[#B0E4CC]/55 bg-[#B0E4CC]/8"
                      : "border-[#B0E4CC]/15 bg-[#091413]/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base text-white tracking-tight">
                      {s.size}
                    </span>
                    {isRecommended && (
                      <span className="text-[9px] uppercase tracking-[0.22em] text-[#B0E4CC]">
                        Best
                      </span>
                    )}
                  </div>
                  {Object.keys(notes).length === 0 ? (
                    <div className="mt-2 text-[11.5px] text-white/45">
                      No notable fit issues
                    </div>
                  ) : (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {Object.entries(notes).map(([part, kind]) => (
                        <span
                          key={part}
                          className={`text-[10.5px] tracking-wide px-2 py-0.5 rounded-full border ${
                            kind === "tight"
                              ? "border-amber-300/30 bg-amber-300/8 text-amber-200/85"
                              : kind === "loose"
                                ? "border-sky-300/25 bg-sky-300/8 text-sky-200/85"
                                : "border-[#B0E4CC]/20 bg-[#B0E4CC]/8 text-[#B0E4CC]/85"
                          }`}
                        >
                          {part}: {kind}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* fit_summary bullets */}
      {Array.isArray(explanation.fit_summary) &&
        explanation.fit_summary.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-7"
          >
            <div className="text-[10px] uppercase tracking-[0.28em] text-white/45 mb-3">
              Fit summary
            </div>
            <ul className="space-y-2">
              {explanation.fit_summary.map((line, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-[13.5px] text-white/75 leading-relaxed"
                >
                  <span
                    aria-hidden
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B0E4CC]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

      {/* pickup_line */}
      {explanation.pickup_line && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-7 pt-5 border-t border-[#B0E4CC]/15"
        >
          <p className="font-display italic text-[#B0E4CC] text-[15px] md:text-base leading-relaxed">
            “{explanation.pickup_line}”
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}

/* --------- helpers --------- */
function FieldLabel({ icon: Icon, children }) {
  return (
    <div className="text-[11px] uppercase tracking-[0.22em] text-white/55 mb-2 flex items-center gap-2">
      {Icon ? <Icon size={13} /> : null}
      {children}
    </div>
  );
}

function ValarSelect({ value, onValueChange, options, placeholder, testid }) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger
        data-testid={testid}
        className="w-full h-10 rounded-xl bg-[#091413] border border-[#B0E4CC]/15 text-white/90 hover:border-[#B0E4CC]/35 focus:ring-0 focus:ring-offset-0 data-[placeholder]:text-white/40"
      >
        <SelectValue placeholder={placeholder} />
        <ChevronDown
          size={14}
          className="opacity-60 ml-2"
          aria-hidden
        />
      </SelectTrigger>
      <SelectContent className="bg-[#091413] border border-[#B0E4CC]/20 text-white">
        {options.map((o) => (
          <SelectItem
            key={o.value}
            value={o.value}
            className="focus:bg-[#B0E4CC]/12 focus:text-white data-[state=checked]:text-[#B0E4CC]"
          >
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function SliderField({ icon: Icon, label, unit, min, max, value, onChange, testid }) {
  return (
    <div>
      <FieldLabel icon={Icon}>{label}</FieldLabel>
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

/* Standalone section variant — kept for backwards compatibility (unused) */
export default function InteractiveDemo() {
  return (
    <section
      id="live-engine"
      data-testid="interactive-demo-section"
      className="relative py-28 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <DemoPanel />
      </div>
    </section>
  );
}
