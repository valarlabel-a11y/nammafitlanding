import React from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, ExternalLink } from "lucide-react";
import Navbar from "@/components/valar/Navbar";
import Footer from "@/components/valar/Footer";
import { getPostBySlug } from "@/data/blogPosts";
import { useDocumentMeta } from "@/lib/seo";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

// Renders a single content block. Kept here (not extracted into its own file)
// because it's only used by this page and is purely presentational.
function Block({ block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="font-display text-2xl md:text-3xl font-light tracking-tight mt-14 md:mt-16 mb-5 leading-[1.2]">
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p className="text-white/75 leading-[1.85] text-[1.02rem] md:text-[1.05rem] mb-5">
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul className="my-6 space-y-2.5 list-none">
          {block.items.map((it, i) => (
            <li
              key={i}
              className="text-white/75 leading-[1.7] flex gap-3 items-start"
            >
              <span
                aria-hidden
                className="mt-[0.7em] h-[5px] w-[5px] rounded-full bg-[#B0E4CC] flex-shrink-0"
              />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    case "stats":
      return (
        <div className="my-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {block.items.map((it, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#B0E4CC]/15 bg-[#0c1c1a]/50 p-5"
            >
              <div className="font-display text-2xl md:text-3xl text-white font-light tracking-tight">
                {it.value}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-white/50">
                {it.label}
              </div>
            </div>
          ))}
        </div>
      );
    case "pull":
      return (
        <blockquote className="my-12 border-l-2 border-[#B0E4CC]/70 pl-6 md:pl-8">
          <p className="font-display text-xl md:text-[1.6rem] italic text-white/90 leading-[1.35]">
            “{block.text}”
          </p>
        </blockquote>
      );
    case "image":
      return (
        <figure className="my-10">
          <div className="relative overflow-hidden rounded-2xl border border-[#B0E4CC]/15">
            <img
              src={block.src}
              alt={block.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-auto"
            />
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-[12px] text-white/45 italic leading-relaxed">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    default:
      return null;
  }
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  // Hooks must be called unconditionally, so derive safe values first.
  const seoTitle = post
    ? `${post.title} — NammaFit Journal`
    : "Post not found — NammaFit Journal";
  const seoDesc = post
    ? post.deck
    : "The story you were looking for couldn't be found.";
  useDocumentMeta({ title: seoTitle, description: seoDesc });

  if (!post) {
    return (
      <div className="relative min-h-screen bg-[#091413] text-white font-body">
        <Navbar />
        <div className="max-w-2xl mx-auto px-6 pt-40 pb-32 text-center">
          <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 mb-4">
            404
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-light tracking-tight">
            That story doesn't exist.
          </h1>
          <p className="mt-4 text-white/60">
            It may have been moved, or the link might be wrong.
          </p>
          <Link
            to="/blog"
            data-testid="blogpost-404-back"
            className="inline-flex items-center gap-2 mt-10 text-[#B0E4CC] hover:text-white transition"
          >
            <ArrowLeft size={16} /> Back to all posts
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#091413] text-white font-body overflow-x-hidden">
      <Navbar />

      <article
        data-testid="blog-post-article"
        className="relative pt-28 md:pt-32 pb-24 px-6 md:px-12"
      >
        <div className="max-w-3xl mx-auto">
          <Link
            to="/blog"
            data-testid="blogpost-back-link"
            className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.3em] text-white/50 hover:text-[#B0E4CC] transition mb-10"
          >
            <ArrowLeft size={14} /> The Journal
          </Link>

          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-[11px] uppercase tracking-[0.32em] text-[#B0E4CC]/85 font-semibold mb-5">
              {post.category}
            </div>
            <h1
              data-testid="blog-post-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.08] tracking-tight"
            >
              {post.title}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/70 leading-[1.55] font-light">
              {post.deck}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.28em] text-white/45">
              <span>{post.author}</span>
              <span className="hidden sm:inline text-white/20">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={12} /> {formatDate(post.publishedAt)}
              </span>
              <span className="hidden sm:inline text-white/20">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={12} /> {post.readMinutes} min read
              </span>
            </div>
          </motion.header>
        </div>

        {/* Cover */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto mt-14 md:mt-16"
        >
          <div className="relative overflow-hidden rounded-3xl border border-[#B0E4CC]/15 aspect-[16/10]">
            <img
              src={post.cover}
              alt={post.coverAlt}
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Body */}
        <div
          data-testid="blog-post-body"
          className="max-w-3xl mx-auto mt-16 md:mt-20"
        >
          {post.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}

          {/* Source citation */}
          {post.sourceUrl && (
            <div
              data-testid="blog-post-source"
              className="mt-16 pt-8 border-t border-[#B0E4CC]/10"
            >
              <div className="text-[10px] uppercase tracking-[0.32em] text-white/40 font-semibold mb-2">
                Source
              </div>
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#B0E4CC] hover:text-white transition text-sm"
              >
                {post.sourceLabel || post.sourceUrl}
                <ExternalLink size={13} />
              </a>
            </div>
          )}

          {/* CTA back into product */}
          <div className="mt-14 rounded-3xl border border-[#B0E4CC]/15 bg-[#0c1c1a]/50 p-8 md:p-10">
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/85 font-semibold mb-3">
              Build on this
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-light leading-tight tracking-tight">
              Want fit intelligence wired into your storefront?
            </h3>
            <p className="mt-3 text-white/60 leading-relaxed max-w-xl">
              NammaFit turns India-anchored body data into a single API call on
              every product page. Early Access brands get 12 months free.
            </p>
            <Link
              data-testid="blog-post-cta-early-access"
              to="/early-access"
              className="inline-flex items-center gap-2 mt-7 rounded-full bg-[#285A48] hover:bg-[#408A71] px-6 py-3 text-white text-sm tracking-wide transition"
            >
              Join Early Access
              <span className="text-[10px] text-[#B0E4CC]/90">·</span>
              <span className="text-[10px] text-[#B0E4CC]/90 tracking-wide">
                12 months free for brands
              </span>
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
