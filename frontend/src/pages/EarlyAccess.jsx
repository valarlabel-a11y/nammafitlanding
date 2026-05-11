import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Building2,
  Globe,
  FileBadge,
  Receipt,
  Phone,
  Mail,
  MessageSquare,
  Loader2,
} from "lucide-react";
import { useDocumentMeta } from "@/lib/seo";

const BACKEND_URL =
  import.meta.env.REACT_APP_BACKEND_URL || "";

const benefits = [
  "12 months of free access during the launch phase",
  "Priority onboarding and direct integration support",
  "Early access to upcoming analytics and intelligence features",
  "Opportunity to shape product direction through feedback",
  "Founding partner status within the NammaFit ecosystem",
];

const audience = [
  "Shopify fashion brands",
  "WooCommerce apparel stores",
  "D2C fashion startups",
  "Fusion wear and ethnic wear brands",
  "Modern apparel commerce businesses",
  "Brands facing sizing-related returns and exchanges",
];

const initialForm = {
  company_name: "",
  website: "",
  registration_no: "",
  gstin: "",
  phone: "",
  email: "",
  reason: "",
};

export default function EarlyAccess() {
  useDocumentMeta({
    title: "Join NammaFit Early Access — 12 Months Free Sizing API for Fashion Brands",
    description:
      "Apply for NammaFit Early Access. Free for 12 months: AI fit recommendation API, returns analytics, and priority onboarding for Shopify, WooCommerce, and custom apparel brands.",
  });
  const [form, setForm] = React.useState(initialForm);
  const [submitting, setSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState("");
  const [success, setSuccess] = React.useState(null); // {id} once submitted

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    // Lightweight client validation (server validates again)
    if (form.reason.trim().length < 10) {
      setErrorMsg("Please tell us a bit more (10+ characters) about why you want early access.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/early-access`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.detail || `Request failed (${res.status})`);
      }
      const data = await res.json();
      setSuccess(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      data-testid="early-access-page"
      className="relative min-h-screen bg-[#091413] text-white font-body overflow-x-hidden"
    >
      {/* Ambient background — same palette as landing hero */}
      <div aria-hidden className="absolute inset-0 -z-30 bg-[#091413]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(1100px 700px at 18% 18%, rgba(64,138,113,0.22), rgba(9,20,19,0) 60%), radial-gradient(900px 600px at 82% 78%, rgba(40,90,72,0.28), rgba(9,20,19,0) 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.12] mix-blend-screen pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(176,228,204,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(176,228,204,0.08) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 80%)",
        }}
      />

      {/* Slim header */}
      <header className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 pt-8 flex items-center justify-between">
        <Link
          to="/"
          data-testid="early-access-back"
          className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#B0E4CC] transition"
        >
          <ArrowLeft size={16} />
          Back to NammaFit
        </Link>
        <Link
          to="/"
          className="font-display text-[1.1rem] md:text-[1.2rem] font-semibold tracking-[0.25em] text-white"
        >
          NAMMA<span className="text-[#B0E4CC]">FIT</span>
        </Link>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto px-6 md:px-10 pt-14 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B0E4CC]/30 bg-[#091413]/60 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.28em] text-[#B0E4CC]">
            <Sparkles size={12} />
            Founding partner program
          </div>
          <h1 className="mt-6 font-display text-4xl md:text-6xl font-light leading-[1.05] tracking-tight">
            Early Access <span className="italic text-[#B0E4CC]">program</span>
          </h1>
          <p className="mt-5 text-white/75 text-base md:text-lg leading-relaxed max-w-2xl">
            Join the first wave of brands building intelligent fashion commerce
            with NammaFit.
          </p>
          <p className="mt-4 text-white/65 leading-relaxed max-w-2xl">
            We&rsquo;re currently onboarding a limited number of early partner
            brands for invite-only access during our launch phase. Selected
            brands will receive complimentary access for{" "}
            <span className="text-[#B0E4CC]">12 months</span> while helping
            shape the future of fit intelligence infrastructure.
          </p>
        </motion.div>

        {success ? (
          <SuccessCard data={success} />
        ) : (
          <>
            <Section title="What You Get" items={benefits} testId="benefits" />
            <Section title="Who This Is For" items={audience} testId="audience" />

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12"
            >
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 font-semibold mb-3">
                Why we&rsquo;re doing this
              </div>
              <p className="text-white/75 leading-relaxed">
                NammaFit is being built alongside early commerce partners to
                improve fit accuracy, reduce return friction, and create a
                better sizing experience for modern apparel brands and
                customers.
              </p>
              <p className="mt-3 text-white/65 leading-relaxed">
                To maintain onboarding quality and support, access is currently
                limited to selected brands only. Apply below to request founding
                access.
              </p>
            </motion.section>

            <motion.form
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onSubmit={handleSubmit}
              data-testid="early-access-form"
              className="mt-14 rounded-3xl border border-[#B0E4CC]/15 bg-[#091413]/70 backdrop-blur-sm p-6 md:p-10"
            >
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 font-semibold mb-2">
                Founding access application
              </div>
              <h2 className="font-display text-2xl md:text-3xl tracking-tight">
                Tell us about your brand
              </h2>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field
                  icon={Building2}
                  label="Company name"
                  required
                  value={form.company_name}
                  onChange={update("company_name")}
                  placeholder="Acme Apparel Pvt. Ltd."
                  testId="field-company"
                />
                <Field
                  icon={Globe}
                  label="Website"
                  required
                  value={form.website}
                  onChange={update("website")}
                  placeholder="https://acme.shop"
                  testId="field-website"
                />
                <Field
                  icon={FileBadge}
                  label="Registration no."
                  hint="CIN, UDYAM, LLPIN, etc."
                  required
                  value={form.registration_no}
                  onChange={update("registration_no")}
                  placeholder="e.g. U72900TN2024PTC123456"
                  testId="field-regno"
                />
                <Field
                  icon={Receipt}
                  label="GSTIN"
                  hint="Optional"
                  value={form.gstin}
                  onChange={update("gstin")}
                  placeholder="22AAAAA0000A1Z5"
                  testId="field-gstin"
                />
                <Field
                  icon={Phone}
                  label="Phone"
                  required
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="+91 98xxxxxxxx"
                  testId="field-phone"
                />
                <Field
                  icon={Mail}
                  label="Email"
                  required
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="founder@acme.shop"
                  testId="field-email"
                />
              </div>

              <div className="mt-5">
                <FieldLabel
                  icon={MessageSquare}
                  label="Why do you want this early access program?"
                  required
                />
                <textarea
                  required
                  rows={5}
                  value={form.reason}
                  onChange={update("reason")}
                  placeholder="Tell us about your brand, current returns/exchange challenges, and how NammaFit could fit in…"
                  data-testid="field-reason"
                  className="w-full rounded-xl bg-[#091413]/80 border border-[#B0E4CC]/20 focus:border-[#B0E4CC]/60 focus:outline-none focus:ring-2 focus:ring-[#B0E4CC]/20 text-white placeholder:text-white/30 px-4 py-3 text-sm leading-relaxed resize-y transition"
                />
              </div>

              {errorMsg && (
                <div
                  data-testid="early-access-error"
                  className="mt-5 rounded-lg border border-red-400/40 bg-red-400/10 text-red-200 text-sm px-4 py-3"
                >
                  {errorMsg}
                </div>
              )}

              <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  data-testid="early-access-submit"
                  className="glow-ring group inline-flex flex-col items-center justify-center rounded-2xl bg-[#285A48] hover:bg-[#408A71] disabled:opacity-60 disabled:cursor-not-allowed px-8 py-3 transition"
                >
                  <span className="inline-flex items-center gap-2 text-white text-sm font-medium tracking-wide">
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <>Apply for early access</>
                    )}
                  </span>
                  <span className="text-[10.5px] text-[#B0E4CC]/85 tracking-wide mt-0.5">
                    12 months free for selected brands
                  </span>
                </button>
                <p className="text-[11px] text-white/40 max-w-xs">
                  We&rsquo;ll review and reach out within a few business days.
                  Your details stay confidential.
                </p>
              </div>
            </motion.form>
          </>
        )}
      </main>
    </div>
  );
}

/* ----------------------------- subcomponents ----------------------------- */

function Section({ title, items, testId }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      data-testid={`section-${testId}`}
      className="mt-12"
    >
      <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 font-semibold mb-4">
        {title}
      </div>
      <ul className="space-y-2.5">
        {items.map((it) => (
          <li
            key={it}
            className="flex items-start gap-3 text-white/80 leading-relaxed"
          >
            <CheckCircle2
              size={16}
              className="mt-1 flex-shrink-0 text-[#B0E4CC]"
            />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}

function FieldLabel({ icon: Icon, label, required, hint }) {
  return (
    <label className="flex items-center gap-2 text-[12px] uppercase tracking-[0.22em] text-white/65 mb-2">
      {Icon && <Icon size={12} className="text-[#B0E4CC]/80" />}
      <span>
        {label}
        {required && <span className="text-[#B0E4CC] ml-1">*</span>}
      </span>
      {hint && (
        <span className="normal-case tracking-normal text-[11px] text-white/35">
          — {hint}
        </span>
      )}
    </label>
  );
}

function Field({
  icon,
  label,
  hint,
  required,
  type = "text",
  value,
  onChange,
  placeholder,
  testId,
}) {
  return (
    <div>
      <FieldLabel icon={icon} label={label} required={required} hint={hint} />
      <input
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        data-testid={testId}
        className="w-full rounded-xl bg-[#091413]/80 border border-[#B0E4CC]/20 focus:border-[#B0E4CC]/60 focus:outline-none focus:ring-2 focus:ring-[#B0E4CC]/20 text-white placeholder:text-white/30 px-4 py-3 text-sm transition"
      />
    </div>
  );
}

function SuccessCard({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      data-testid="early-access-success"
      className="mt-12 rounded-3xl border border-[#B0E4CC]/25 bg-[#091413]/70 backdrop-blur-sm p-8 md:p-12 text-center"
    >
      <div className="mx-auto h-16 w-16 rounded-2xl grid place-items-center bg-[#285A48] text-white">
        <CheckCircle2 size={28} />
      </div>
      <h2 className="mt-6 font-display text-2xl md:text-3xl tracking-tight">
        Application received
      </h2>
      <p className="mt-3 text-white/70 max-w-md mx-auto leading-relaxed">
        Thanks for applying to the NammaFit founding partner program. Our team
        will review your application and reach out within a few business days.
      </p>
      <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#091413] border border-[#B0E4CC]/20 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-white/60">
        Reference&nbsp;ID
        <span className="text-[#B0E4CC]">{data.id?.slice(0, 8) || "—"}</span>
      </div>
      <div className="mt-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#B0E4CC] transition"
        >
          <ArrowLeft size={14} />
          Back to NammaFit
        </Link>
      </div>
    </motion.div>
  );
}
