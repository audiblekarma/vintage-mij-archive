export const SITE = {
  name: "Vintage MIJ Archive",
  tagline: "Sold-archive photos and shop-language tools for Vintage MIJ guitars, basses, effects pedals & music gear",
  description:
    "An English reference archive of previously sold Vintage MIJ guitars, basses, effects pedals & music gear, plus shop-language tools, traveler guides, a serial lookup, a landed-cost estimator, and an EN→JA search launcher for travelers and overseas collectors.",
  url: "https://vintage-mij-archive.audiblekarma.workers.dev",
  locale: "en",
  defaultOgImage: "/og-default.png",
  affiliationNote: "Reference Only / Not affiliated with any guitar brand or shop",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/archive", label: "Sold Archive" },
  { href: "/tools", label: "Tools" },
  { href: "/guides", label: "Guides" },
  { href: "/faq", label: "FAQ" },
] as const;

export const FOOTER_LINKS = [
  { href: "/tools", label: "Tools" },
  { href: "/guides", label: "Guides" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
  { href: "/faq", label: "FAQ" },
] as const;
