import React from "react";

export default function Footer() {
  return (
    <footer
      data-testid="footer"
      className="relative border-t border-[#B0E4CC]/10 px-6 md:px-12 pt-20 pb-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2">
          <div className="font-display text-xl tracking-[0.25em]">
            VALAR<span className="text-[#B0E4CC]">FIT</span>
          </div>
          <p className="mt-4 text-white/55 max-w-xs leading-relaxed">
            Fit intelligence infrastructure for modern fashion brands.
          </p>
        </div>
        <FooterCol
          title="Product"
          items={["Features", "Demo", "API", "Pricing"]}
        />
        <FooterCol
          title="Company"
          items={["About", "Careers", "Contact", "Press"]}
        />
      </div>

      <div className="max-w-7xl mx-auto mt-16 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-[#B0E4CC]/10 pt-8 text-xs text-white/45 tracking-widest uppercase">
        <div>© {new Date().getFullYear()} NammaFit Labs</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-[#B0E4CC]">Privacy</a>
          <a href="#" className="hover:text-[#B0E4CC]">Terms</a>
          <a href="#" className="hover:text-[#B0E4CC]">Security</a>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none select-none mt-14 text-center font-display font-black leading-none tracking-tighter"
        style={{
          fontSize: "clamp(80px, 18vw, 260px)",
          color: "rgba(176,228,204,0.045)",
        }}
      >
        NAMMAFIT
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.28em] text-[#B0E4CC]/70 mb-5">
        {title}
      </div>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i}>
            <a
              href="#"
              className="text-sm text-white/60 hover:text-white transition"
            >
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
