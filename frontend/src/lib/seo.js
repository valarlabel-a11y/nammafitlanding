import React from "react";

// Minimal client-side meta manager for route-specific titles/descriptions.
// Server-side / social crawlers will see the values baked into index.html;
// this hook is purely for in-app UX (browser tab title, share button on supported browsers).
const setMeta = (selector, attr, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    const [, name] = selector.match(/\[(.+?)=/) || [];
    const [, key] = selector.match(/=["'](.+?)["']\]/) || [];
    if (name && key) el.setAttribute(name, key);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

export function useDocumentMeta({ title, description }) {
  React.useEffect(() => {
    const prevTitle = document.title;
    const prevDesc =
      document.head
        .querySelector('meta[name="description"]')
        ?.getAttribute("content") || "";
    const prevOgTitle =
      document.head
        .querySelector('meta[property="og:title"]')
        ?.getAttribute("content") || "";
    const prevOgDesc =
      document.head
        .querySelector('meta[property="og:description"]')
        ?.getAttribute("content") || "";

    if (title) {
      document.title = title;
      setMeta('meta[property="og:title"]', "content", title);
      setMeta('meta[name="twitter:title"]', "content", title);
    }
    if (description) {
      setMeta('meta[name="description"]', "content", description);
      setMeta('meta[property="og:description"]', "content", description);
      setMeta('meta[name="twitter:description"]', "content", description);
    }

    return () => {
      document.title = prevTitle;
      if (prevDesc) setMeta('meta[name="description"]', "content", prevDesc);
      if (prevOgTitle)
        setMeta('meta[property="og:title"]', "content", prevOgTitle);
      if (prevOgDesc)
        setMeta('meta[property="og:description"]', "content", prevOgDesc);
    };
  }, [title, description]);
}
