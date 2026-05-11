import React from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";

const links = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Demo", href: "#demo" },
  { label: "B2B", href: "#brands" },
  { label: "Blog", href: "/blog", route: true },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <motion.nav
      data-testid="navbar"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-[#091413]/70 border-b border-[#B0E4CC]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a
          href="#top"
          data-testid="nav-brand"
          className="font-display text-[1.25rem] md:text-[1.35rem] font-semibold tracking-[0.25em] text-white"
        >
          NAMMA<span className="text-[#B0E4CC]">FIT</span>
        </a>

        <ul className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.href}>
              {l.route ? (
                <Link
                  data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                  to={l.href}
                  className="text-[13px] tracking-[0.18em] uppercase text-white/60 hover:text-[#B0E4CC] transition-colors"
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                  href={l.href}
                  className="text-[13px] tracking-[0.18em] uppercase text-white/60 hover:text-[#B0E4CC] transition-colors"
                >
                  {l.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link
            data-testid="nav-cta-join-early-access"
            to="/early-access"
            className="glow-ring group inline-flex flex-col items-center rounded-2xl border border-[#B0E4CC]/30 bg-[#285A48] hover:bg-[#408A71] px-5 py-2 text-white transition"
          >
            <span className="text-[13px] font-medium tracking-wide leading-tight">
              Join Early Access
            </span>
            <span className="text-[9.5px] text-[#B0E4CC]/90 tracking-wide leading-tight mt-0.5">
              12 months free for brands.
            </span>
          </Link>
        </div>

        <button
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 text-white/80 hover:text-[#B0E4CC]"
          aria-label="Toggle navigation"
        >
          <Menu size={20} />
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#B0E4CC]/10 bg-[#091413]/95 backdrop-blur-xl">
          <ul className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                {l.route ? (
                  <Link
                    to={l.href}
                    onClick={() => setOpen(false)}
                    className="block text-sm tracking-[0.18em] uppercase text-white/70 hover:text-[#B0E4CC]"
                  >
                    {l.label}
                  </Link>
                ) : (
                  <a
                    onClick={() => setOpen(false)}
                    href={l.href}
                    className="block text-sm tracking-[0.18em] uppercase text-white/70 hover:text-[#B0E4CC]"
                  >
                    {l.label}
                  </a>
                )}
              </li>
            ))}
            <li>
              <Link
                to="/early-access"
                onClick={() => setOpen(false)}
                className="block mt-2 rounded-2xl bg-[#285A48] hover:bg-[#408A71] px-5 py-2.5 text-center transition"
              >
                <span className="block text-[14px] font-medium tracking-wide text-white">
                  Join Early Access
                </span>
                <span className="block text-[10.5px] text-[#B0E4CC]/90 tracking-wide mt-0.5">
                  12 months free for brands.
                </span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </motion.nav>
  );
}
