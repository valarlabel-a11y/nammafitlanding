// Single source of truth for blog content.
// Add new entries here — they'll automatically appear on the blog index
// and at /blog/<slug>.

export const blogPosts = [
  {
    slug: "indiasize-the-26000-body-study-rewriting-how-india-fits",
    title:
      "INDIAsize: The 26,000-body study quietly rewriting how India fits.",
    deck:
      "For decades, Indian apparel brands sized garments to imported charts. Then NIFT and the Ministry of Textiles 3D-scanned 26,000 people across six cities — and gave India its own body data.",
    category: "Industry",
    author: "The NammaFit Team",
    publishedAt: "2026-02-11",
    readMinutes: 7,
    cover:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1800&h=1100&fit=crop&crop=entropy&auto=format&q=85",
    coverAlt:
      "A rack of clothes with a measuring tape — symbolising the precision of tailored fit.",
    sourceUrl: "https://www.indiasize.in/",
    sourceLabel: "INDIAsize / Ministry of Textiles, Govt. of India",
    // Article body is structured as an array of blocks so the page can render
    // typography, images, and pull quotes with controlled spacing instead of
    // dumping raw HTML.
    body: [
      {
        type: "p",
        text: "Walk into any apparel store in India and try on three Medium t-shirts from three different brands. You will, almost certainly, fit into one, swim inside another, and find the third refuses to close at the chest. None of those brands are lying — they are each sizing to a different chart, and almost all of those charts were built on someone else's body.",
      },
      {
        type: "p",
        text: "Until very recently, India did not have a national reference for the shape of its own population. The size labels you see — S, M, L, XL — were inherited from Western anthropometric studies done decades ago, on bodies that look nothing like the bodies showing up at the changing room. That single inheritance is responsible for an extraordinary share of the returns, exchanges, and quiet customer churn that fashion ecommerce in India lives with.",
      },
      {
        type: "h2",
        text: "What INDIAsize is, and why it matters",
      },
      {
        type: "p",
        text: "INDIAsize is a national anthropometric survey, sanctioned by the Ministry of Textiles, Govt. of India and executed by NIFT (the National Institute of Fashion Technology). Its goal is deceptively simple: build a standard set of body sizes for the Indian apparel sector, grounded in real Indian data — and replace the imported charts the industry has been quietly relying on.",
      },
      {
        type: "stats",
        items: [
          { value: "26,000+", label: "Individuals scanned" },
          { value: "6", label: "Cities, every region of India" },
          { value: "15+", label: "Age group covered" },
          { value: "2023", label: "Project completed" },
        ],
      },
      {
        type: "p",
        text: "The methodology is what makes INDIAsize different from the size charts that came before it. Every participant was measured using a human-safe 3D whole-body scanner — capturing dozens of body landmarks in seconds, with a level of precision that simply isn't possible with a measuring tape and a clipboard.",
      },
      {
        type: "pull",
        text:
          "For the first time, Indian apparel brands can design to an Indian reference body — not a translation of someone else's.",
      },
      {
        type: "h2",
        text: "Six cities, one Indian body",
      },
      {
        type: "p",
        text: "The scanning wasn't done in one studio in Delhi. It moved deliberately across the country, capturing the regional variation that anyone who has actually sold apparel in India knows is real:",
      },
      {
        type: "list",
        items: [
          "New Delhi (Jul – Sep 2021)",
          "Mumbai (Oct – Nov 2021)",
          "Chennai (Dec 2021 – Feb 2022)",
          "Hyderabad (Mar – mid-Apr 2022)",
          "Kolkata (mid-Apr – mid-Jul 2022)",
          "Shillong (mid-Jul – mid-Sep 2022)",
        ],
      },
      {
        type: "p",
        text: "Scans were collected at NIFT campuses, large malls, function halls and community centres — so the dataset reflects everyday people, not just college students or fashion-school staff. The resulting size charts, published by NIFT, are now the closest thing the Indian apparel industry has to a national fit standard.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1601760113539-784c0c761acd?w=1600&h=1000&fit=crop&crop=entropy&auto=format&q=85",
        alt: "Clothing on shelves — apparel sized correctly fits both the body and the brand's economics.",
        caption:
          "Right-sizing isn't a fashion problem. It's a P&L problem disguised as one.",
      },
      {
        type: "h2",
        text: "Why this is a quiet revolution for ecommerce",
      },
      {
        type: "p",
        text: "Most of the size pain in Indian apparel doesn't show up in a marketing report. It shows up in three places:",
      },
      {
        type: "list",
        items: [
          "The return-courier line in the unit economics sheet.",
          "The exchange queue at the warehouse, where re-stocking is slower than first-shipping.",
          "The shopper who silently never comes back after their second wrong-fit delivery.",
        ],
      },
      {
        type: "p",
        text: "An honest, India-anchored size reference is the missing ingredient for fixing all three. Charts alone, though, won't do it. A size chart on a PDF can't recommend a size in real time on a product page. It can't explain why size L instead of M for a particular customer. It can't update itself when a brand's actual fit drifts season over season.",
      },
      {
        type: "h2",
        text: "Where NammaFit comes in",
      },
      {
        type: "p",
        text: "NammaFit was built on a simple thesis: India finally has the right body data — what it doesn't have is a fit-intelligence layer that turns that data into a decision on every product page, in milliseconds, with an explanation a shopper can trust.",
      },
      {
        type: "p",
        text: "We treat references like INDIAsize as foundational truth, layer brand-specific garment specs and cohort data on top, and expose the whole thing as a drop-in API. The recommendation isn't a guess — it's a confidence score, with a plain-language rationale, that a customer (and a CFO) can both understand.",
      },
      {
        type: "pull",
        text:
          "Size charts tell you what exists. Fit intelligence tells you what fits — for this body, this garment, this brand, right now.",
      },
      {
        type: "p",
        text: "If you run a fashion brand in India and are tired of returns being your second-biggest line item, this is the work. INDIAsize gave the country its body. NammaFit's job is to make sure every product page knows what to do with it.",
      },
    ],
  },
];

export const getPostBySlug = (slug) =>
  blogPosts.find((p) => p.slug === slug) || null;
