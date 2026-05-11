import React from "react";
import { motion } from "framer-motion";

// Big "show, don't tell" section.
// Single bold statement followed by a wide, cinematic video frame.
// The iframe is lazy-loaded and only mounted once the section enters the viewport,
// so the YouTube player JS never costs anything for users who never scroll here.
const YT_EMBED_URL = "https://www.youtube.com/embed/HGZ_6MwPyFc?start=3763&rel=0&modestbranding=1";

export default function ActionSpeaks() {
  const sectionRef = React.useRef(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="action-speaks"
      data-testid="action-speaks-section"
      className="relative py-28 md:py-40 px-6 md:px-12 overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "1200px" }}
    >
      {/* Ambient backdrop — keeps it visually distinct from neighbour sections */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(900px 500px at 20% 20%, rgba(64,138,113,0.18), transparent 60%), radial-gradient(900px 500px at 80% 90%, rgba(176,228,204,0.07), transparent 70%), #091413",
        }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div
            data-testid="action-speaks-eyebrow"
            className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 font-semibold mb-5"
          >
            See it move
          </div>
          <h2
            data-testid="action-speaks-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.05]"
          >
            Let action speak
            <br />
            <span className="italic text-[#B0E4CC]">instead of text.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 md:mt-20"
        >
          <div
            data-testid="action-speaks-video-frame"
            className="relative rounded-3xl overflow-hidden border border-[#B0E4CC]/15 shadow-[0_30px_120px_-40px_rgba(0,0,0,0.7)]"
            style={{ aspectRatio: "16 / 9" }}
          >
            {/* Skeleton — visible until the iframe loads its content */}
            <div
              aria-hidden
              className="absolute inset-0 flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, #0c1c1a 0%, #0a1716 55%, #0c1c1a 100%)",
              }}
            >
              <div className="flex flex-col items-center gap-3 opacity-70">
                <div className="h-12 w-12 rounded-full border border-[#B0E4CC]/40 flex items-center justify-center">
                  <span
                    aria-hidden
                    className="block w-0 h-0 border-y-[7px] border-y-transparent border-l-[11px] border-l-[#B0E4CC] ml-1"
                  />
                </div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-white/55">
                  Loading reel
                </span>
              </div>
            </div>

            {inView && (
              <iframe
                data-testid="action-speaks-iframe"
                src={YT_EMBED_URL}
                title="NammaFit in action"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
              />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
