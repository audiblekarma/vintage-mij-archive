export const SITE = {
  name: "Vintage MIJ Archive",
  tagline: "Sold-archive photos and shop-language tools for Made-in-Japan vintage guitars",
  description:
    "An English reference archive of previously sold Made-in-Japan vintage guitars, plus a Japanese condition decoder for travelers and overseas collectors.",
  url: "https://example.com",
  locale: "en",
  defaultOgImage: "/og-default.png",
  affiliationNote: "Reference Only / Not affiliated with any guitar brand or shop",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/archive", label: "Sold Archive" },
  { href: "/tools/condition-decoder", label: "Condition Decoder" },
  { href: "/faq", label: "FAQ" },
] as const;

export const FOOTER_LINKS = [
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/privacy", label: "Privacy" },
  { href: "/faq", label: "FAQ" },
] as const;
