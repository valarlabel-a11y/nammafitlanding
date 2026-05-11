import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import Navbar from "@/components/valar/Navbar";
import Footer from "@/components/valar/Footer";
import { blogPosts } from "@/data/blogPosts";
import { useDocumentMeta } from "@/lib/seo";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export default function Blog() {
  useDocumentMeta({
    title: "NammaFit Journal — Notes on Fit, Sizing & Fashion Intelligence",
    description:
      "Long reads on apparel sizing, fit intelligence, return reduction, and the data quietly reshaping Indian fashion ecommerce.",
  });

  const [featured, ...rest] = blogPosts;

  return (
    <div className="relative min-h-screen bg-[#091413] text-white font-body overflow-x-hidden">
      <Navbar />

      {/* Editorial header */}
      <header
        data-testid="blog-header"
        className="relative pt-32 md:pt-40 pb-16 md:pb-24 px-6 md:px-12"
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(900px 500px at 18% 12%, rgba(64,138,113,0.18), transparent 60%), radial-gradient(900px 500px at 82% 90%, rgba(176,228,204,0.06), transparent 70%)",
          }}
        />
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-[11px] uppercase tracking-[0.32em] text-[#B0E4CC]/80 font-semibold mb-5">
              The NammaFit Journal
            </div>
            <h1
              data-testid="blog-page-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.05] max-w-3xl"
            >
              Notes on fit, sizing
              <br />
              <span className="italic text-[#B0E4CC]">
                & fashion intelligence.
              </span>
            </h1>
            <p className="mt-6 text-white/65 max-w-2xl leading-relaxed">
              Field reports, research summaries, and the occasional uncomfortable
              opinion — written for fashion operators who treat returns as a
              numbers problem.
            </p>
          </motion.div>
        </div>
      </header>

      <main className="px-6 md:px-12 pb-24">
        <div className="max-w-6xl mx-auto">
          {/* Featured post */}
          {featured && (
            <motion.article
              data-testid="blog-featured-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-3xl border border-[#B0E4CC]/15 hover:border-[#B0E4CC]/35 transition-colors"
            >
              <Link
                to={`/blog/${featured.slug}`}
                data-testid={`blog-card-link-${featured.slug}`}
                className="grid grid-cols-1 lg:grid-cols-5 gap-0"
              >
                <div className="lg:col-span-3 relative aspect-[16/10] lg:aspect-auto overflow-hidden">
                  <img
                    src={featured.cover}
                    alt={featured.coverAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(9,20,19,0.0) 0%, rgba(9,20,19,0.35) 60%, rgba(9,20,19,0.7) 100%)",
                    }}
                  />
                </div>
                <div className="lg:col-span-2 p-8 md:p-10 lg:p-12 flex flex-col justify-between bg-[#0c1c1a]/60">
                  <div>
                    <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.32em] text-[#B0E4CC]/85 font-semibold mb-5">
                      <span className="h-1 w-6 bg-[#B0E4CC]/60 rounded-full" />
                      Featured · {featured.category}
                    </div>
                    <h2 className="font-display text-2xl md:text-3xl lg:text-[2rem] font-light leading-[1.15] tracking-tight">
                      {featured.title}
                    </h2>
                    <p className="mt-5 text-white/65 leading-relaxed">
                      {featured.deck}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-white/45">
                    <span className="inline-flex items-center gap-2">
                      <Calendar size={13} />
                      {formatDate(featured.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Clock size={13} />
                      {featured.readMinutes} min read
                    </span>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-[13px] text-[#B0E4CC] group-hover:text-white transition">
                    Read the story
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </Link>
            </motion.article>
          )}

          {/* Rest of the posts */}
          {rest.length > 0 && (
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  data-testid={`blog-card-link-${post.slug}`}
                  className="group relative rounded-3xl overflow-hidden border border-[#B0E4CC]/15 hover:border-[#B0E4CC]/35 transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={post.cover}
                      alt={post.coverAlt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-8">
                    <div className="text-[10px] uppercase tracking-[0.32em] text-[#B0E4CC]/85 font-semibold mb-4">
                      {post.category}
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-light leading-[1.2] tracking-tight">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-white/60 text-sm leading-relaxed line-clamp-3">
                      {post.deck}
                    </p>
                    <div className="mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-white/45">
                      <span>{formatDate(post.publishedAt)}</span>
                      <span>{post.readMinutes} min</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Empty-state if (someday) we delete every post */}
          {blogPosts.length === 0 && (
            <p className="mt-12 text-white/55">No posts yet — check back soon.</p>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
