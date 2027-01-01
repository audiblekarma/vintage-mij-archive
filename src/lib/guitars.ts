import fs from "node:fs";
import path from "node:path";
import Papa from "papaparse";

export interface GuitarImage {
  src: string;
  thumbSrc: string;
  index: number;
}

export interface Guitar {
  id: string;
  brand: string;
  model: string;
  yearEst: string;
  factoryEst: string;
  category: string;
  finish: string;
  bodyWood: string;
  neckWood: string;
  pickups: string;
  weightKg: string;
  specs: Record<string, string>;
  soldYear: string;
  priceJpyEst: string;
  priceUsdEst: string;
  conditionNotesEn: string;
  conditionGrade: string;
  tags: string[];
  imageFolder: string;
  images: GuitarImage[];
  thumbSrc: string | null;
  status: string;
  youtubeSearchQuery: string;
  featuredRank: number | null;
}

const CSV_PATH = path.join(process.cwd(), "data", "guitars.csv");
const ARCHIVE_IMAGE_ROOT = path.join(process.cwd(), "public", "images", "archive");
const GALLERY_FILE = /^(\d{2})\.webp$/i;
const THUMB_FILE = /^(\d{2})-thumb\.webp$/i;

function cell(row: Record<string, string>, ...keys: string[]): string {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }
  return "";
}

function parseSpecs(raw: string): Record<string, string> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return Object.fromEntries(
      Object.entries(parsed as Record<string, unknown>)
        .filter(([, value]) => value !== null && value !== undefined && String(value).trim())
        .map(([key, value]) => [key, String(value)]),
    );
  } catch {
    return {};
  }
}

function parseFeaturedRank(raw: string): number | null {
  if (!raw.trim()) return null;
  const numeric = Number(raw);
  return Number.isFinite(numeric) ? numeric : null;
}

function parseTags(raw: string): string[] {
  if (!raw) return [];
  const trimmed = raw.trim();
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      // Fall through to delimiter parsing.
    }
  }
  return trimmed
    .split(/[|;,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function detectImages(imageFolder: string): GuitarImage[] {
  if (!imageFolder) return [];
  const folderPath = path.join(ARCHIVE_IMAGE_ROOT, imageFolder);
  if (!fs.existsSync(folderPath) || !fs.statSync(folderPath).isDirectory()) {
    return [];
  }

  const files = fs.readdirSync(folderPath);
  const thumbs = new Set(
    files
      .map((file) => file.match(THUMB_FILE)?.[1])
      .filter((value): value is string => Boolean(value)),
  );

  return files
    .map((file) => {
      const match = file.match(GALLERY_FILE);
      if (!match) return null;
      const index = Number(match[1]);
      const padded = match[1];
      const src = `/images/archive/${imageFolder}/${padded}.webp`;
      const thumbSrc = thumbs.has(padded)
        ? `/images/archive/${imageFolder}/${padded}-thumb.webp`
        : src;
      return { src, thumbSrc, index };
    })
    .filter((image): image is GuitarImage => image !== null)
    .sort((a, b) => a.index - b.index);
}

function isPublished(row: Record<string, string>): boolean {
  const status = cell(row, "status").toLowerCase();
  const brand = cell(row, "brand");
  const model = cell(row, "model");

  if (status === "example_delete_before_publish") return false;
  if (!brand && !model) return false;
  return status === "published";
}

function toGuitar(row: Record<string, string>): Guitar | null {
  if (!isPublished(row)) return null;

  const id = cell(row, "id");
  if (!id) return null;

  const imageFolder = cell(row, "image_folder", "imageFolder") || id;
  const images = detectImages(imageFolder);
  const first = images[0];

  return {
    id,
    brand: cell(row, "brand"),
    model: cell(row, "model"),
    yearEst: cell(row, "year_est", "yearEst"),
    factoryEst: cell(row, "factory_est", "factoryEst"),
    category: cell(row, "category"),
    finish: cell(row, "finish"),
    bodyWood: cell(row, "body_wood", "bodyWood"),
    neckWood: cell(row, "neck_wood", "neckWood"),
    pickups: cell(row, "pickups"),
    weightKg: cell(row, "weight_kg", "weightKg"),
    specs: parseSpecs(cell(row, "specs_json", "specsJson")),
    soldYear: cell(row, "sold_year", "soldYear"),
    priceJpyEst: cell(row, "price_jpy_est", "priceJpyEst"),
    priceUsdEst: cell(row, "price_usd_est", "priceUsdEst"),
    conditionNotesEn: cell(row, "condition_notes_en", "conditionNotesEn"),
    conditionGrade: cell(row, "condition_grade", "conditionGrade", "grade"),
    tags: parseTags(cell(row, "tags")),
    imageFolder,
    images,
    thumbSrc: first?.thumbSrc ?? null,
    status: cell(row, "status"),
    youtubeSearchQuery: cell(row, "youtube_search_query", "youtubeSearchQuery"),
    featuredRank: parseFeaturedRank(cell(row, "featured_rank", "featuredRank")),
  };
}

export function loadPublishedGuitars(): Guitar[] {
  if (!fs.existsSync(CSV_PATH)) return [];

  const raw = fs.readFileSync(CSV_PATH, "utf8").replace(/^\uFEFF/, "");
  if (!raw.trim()) return [];

  const parsed = Papa.parse<Record<string, string>>(raw, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (header) => header.trim(),
  });

  return parsed.data
    .map((row) => toGuitar(row ?? {}))
    .filter((guitar): guitar is Guitar => guitar !== null)
    .sort((a, b) => a.id.localeCompare(b.id, "en"));
}

export function getGuitarById(id: string): Guitar | undefined {
  return loadPublishedGuitars().find((guitar) => guitar.id === id);
}

export const RELATED_ARCHIVE_LIMIT = 4;

function relatedRank(current: Guitar, candidate: Guitar): number {
  const sameBrand = Boolean(current.brand) && candidate.brand === current.brand;
  const sameCategory = Boolean(current.category) && candidate.category === current.category;
  if (sameBrand && sameCategory) return 0;
  if (sameBrand) return 1;
  if (sameCategory) return 2;
  return 3;
}

export function getRelatedArchiveItems(current: Guitar, limit = RELATED_ARCHIVE_LIMIT): Guitar[] {
  return loadPublishedGuitars()
    .filter((candidate) => candidate.id !== current.id)
    .map((candidate) => ({ candidate, rank: relatedRank(current, candidate) }))
    .filter((entry) => entry.rank < 3)
    .sort((a, b) => a.rank - b.rank || a.candidate.id.localeCompare(b.candidate.id, "en"))
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function uniqueSorted(values: string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "en"),
  );
}

export function formatJpy(value: string): string {
  if (!value) return "Not listed";
  const numeric = Number(value.replace(/[^\d.-]/g, ""));
  if (!Number.isFinite(numeric)) return value;
  return `¥${Math.round(numeric).toLocaleString("en-US")}`;
}

export function formatUsd(value: string): string {
  if (!value) return "Not listed";
  const numeric = Number(value.replace(/[^\d.-]/g, ""));
  if (!Number.isFinite(numeric)) return value;
  return `$${Math.round(numeric).toLocaleString("en-US")}`;
}

export function formatWeightKg(value: string): string {
  if (!value) return "Unlisted";
  const numeric = Number(value.replace(/[^\d.-]/g, ""));
  if (!Number.isFinite(numeric)) return value;
  return `${numeric.toLocaleString("en-US", { maximumFractionDigits: 2 })} kg`;
}

export function guitarTitle(guitar: Guitar): string {
  return [guitar.brand, guitar.model].filter(Boolean).join(" ");
}

const CATEGORY_LABELS: Record<string, string> = {
  electric_guitar: "Electric Guitar",
  electric_bass: "Electric Bass",
  acoustic_guitar: "Acoustic Guitar",
  "Effects Pedal": "Effects Pedal",
  "Tape Echo": "Tape Echo",
  "Vintage Amp": "Vintage Amp",
  "Synth / Rhythm": "Synth / Rhythm",
  "Other String": "Other String",
  "Other Music Gear": "Other Music Gear",
};

export function archiveCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category] || category;
}

export function guitarCardMeta(guitar: Guitar): string {
  const parts: string[] = [];
  if (guitar.yearEst) parts.push(guitar.yearEst);
  if (guitar.factoryEst) {
    parts.push(guitar.factoryEst);
  } else if (guitar.tags.some((tag) => tag.toLowerCase() === "mij")) {
    parts.push("MIJ");
  }
  if (guitar.weightKg) {
    const weight = formatWeightKg(guitar.weightKg);
    if (weight !== "Unlisted") parts.push(weight);
  }
  const categoryLabel = archiveCategoryLabel(guitar.category);
  if (categoryLabel && parts.length < 3) parts.push(categoryLabel);
  return parts.slice(0, 3).join(" · ");
}

const GUITAR_CATEGORIES = new Set(["electric_guitar", "acoustic_guitar", "electric_bass"]);

export function isGuitarArchiveCategory(category: string): boolean {
  return GUITAR_CATEGORIES.has(category.trim());
}

export function archiveItemNoun(guitar: Guitar): string {
  if (isGuitarArchiveCategory(guitar.category)) return "MIJ vintage guitar";
  if (guitar.category === "Effects Pedal") return "MIJ vintage effects pedal";
  if (guitar.category === "Tape Echo") return "MIJ vintage tape echo";
  if (guitar.category === "Vintage Amp") return "MIJ vintage amp";
  if (guitar.category === "Synth / Rhythm") return "MIJ vintage synth or rhythm machine";
  if (guitar.category === "Other String") return "MIJ vintage string instrument";
  if (guitar.category === "Other Music Gear") return "MIJ vintage music gear";
  return "MIJ vintage instrument";
}

export function guitarAlt(guitar: Guitar, photoNumber: number): string {
  const name = guitarTitle(guitar) || archiveItemNoun(guitar);
  const finish = guitar.finish ? ` ${guitar.finish}` : "";
  const noun = archiveItemNoun(guitar);
  if (isGuitarArchiveCategory(guitar.category)) {
    const year = guitar.yearEst || "Unknown year";
    return `${year} ${name} ${noun}${finish} photo ${photoNumber}`;
  }
  const year = guitar.yearEst ? `${guitar.yearEst} ` : "";
  return `${year}${name} ${noun}${finish} photo ${photoNumber}`;
}

export function guitarSearchBlob(guitar: Guitar): string {
  return [
    guitar.id,
    guitar.brand,
    guitar.model,
    guitar.yearEst,
    guitar.factoryEst,
    guitar.category,
    guitar.finish,
    guitar.bodyWood,
    guitar.neckWood,
    guitar.pickups,
    guitar.weightKg,
    guitar.conditionGrade,
    guitar.conditionNotesEn,
    ...guitar.tags,
    ...Object.values(guitar.specs),
  ]
    .join(" ")
    .toLowerCase();
}
