export const YOUTUBE_SEARCH_ONLY_IDS: string[] | null = null;

export interface YouTubeSearchGuitar {
  id: string;
  brand: string;
  model: string;
  category: string;
  youtubeSearchQuery?: string;
}

const NOISE_PHRASES = [
  "Made in Japan",
  "Non-Catalog",
  "Shop Order",
  "Custom Order",
  "Reissue",
  "Vintage",
  "Limited",
  "Used",
  "Rare",
  "MIJ",
];

const INSTRUMENT_HINTS = ["guitar", "stratocaster", "telecaster", "les paul", "acoustic", "bass"];

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeSpaces(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function containsTerm(haystack: string, needle: string): boolean {
  return haystack.toLowerCase().includes(needle.toLowerCase());
}

function stripParentheticals(value: string): string {
  return value.replace(/\([^)]*\)/g, " ").replace(/\[[^\]]*\]/g, " ");
}

function stripYearsAndDecades(value: string): string {
  return value
    .replace(/(^|[\s([/-])(?:19|20)\d{2}s?(?=$|[\s)\].,/-])/gi, "$1 ")
    .replace(/(^|[\s([/-])\d{2}s(?=$|[\s)\].,/-])/gi, "$1 ");
}

function stripNoisePhrases(value: string): string {
  let next = value;
  for (const phrase of NOISE_PHRASES) {
    const pattern = new RegExp(`\\b${escapeRegExp(phrase)}\\b`, "gi");
    next = next.replace(pattern, " ");
  }
  return next;
}

function isBassCategory(category: string): boolean {
  return category.toLowerCase().includes("bass");
}

function appendInstrumentSuffix(query: string, category: string): string {
  const normalized = category.trim().toLowerCase();

  if (normalized === "effects pedal") {
    return containsTerm(query, "pedal") ? query : normalizeSpaces(`${query} pedal`);
  }

  if (
    normalized === "tape echo" ||
    normalized === "synth / rhythm" ||
    normalized === "other string" ||
    normalized === "other music gear"
  ) {
    return query;
  }

  if (normalized === "vintage amp") {
    return containsTerm(query, "amp") ? query : normalizeSpaces(`${query} amp`);
  }

  if (isBassCategory(category)) {
    return containsTerm(query, "bass") ? query : normalizeSpaces(`${query} bass`);
  }

  const hasHint = INSTRUMENT_HINTS.some((hint) => containsTerm(query, hint));
  return hasHint ? query : normalizeSpaces(`${query} guitar`);
}

export function shouldShowYouTubeSearch(id: string): boolean {
  return YOUTUBE_SEARCH_ONLY_IDS === null || YOUTUBE_SEARCH_ONLY_IDS.includes(id);
}

export function buildYouTubeSearchQuery(guitar: YouTubeSearchGuitar): string {
  const override = guitar.youtubeSearchQuery?.trim() ?? "";
  if (override) return override;

  const raw = normalizeSpaces(`${guitar.brand} ${guitar.model}`);
  const cleaned = normalizeSpaces(
    stripNoisePhrases(stripYearsAndDecades(stripParentheticals(raw))),
  );
  return appendInstrumentSuffix(cleaned, guitar.category);
}

export function buildYouTubeSearchUrl(guitar: YouTubeSearchGuitar): string {
  const query = buildYouTubeSearchQuery(guitar);
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}
