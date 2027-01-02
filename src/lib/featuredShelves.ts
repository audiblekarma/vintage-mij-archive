import { ARCHIVE_TABS, archiveGroupForGuitar, archiveQueryForTab, type ArchiveGroupId } from "./archiveFilters";
import { loadPublishedGuitars, type Guitar } from "./guitars";

export const FEATURED_SHELF_LIMIT = 8;
const BRAND_CAP = 2;

export interface FeaturedShelf {
  id: ArchiveGroupId;
  title: string;
  viewAllHref: string;
  items: Guitar[];
}

const SHAPE_RULES: Array<[RegExp, string]> = [
  [/stratocaster-style|stratocaster|stage caster|super sounds|sparkle sounds|silverstar|\bst-?\d{2}/i, "strat"],
  [/les[- ]paul|les-paul-style|love rock|super grade|les paul type|\beg-?\d|\bflg-|n-lp-|mg-105/i, "lp"],
  [/telecaster-style|telecaster|thinline|spacey sounds|\btl-?\d|\btej\b/i, "tele"],
  [/jazzmaster|\bjm-/i, "jazzmaster"],
  [/jaguar|\bjg\d/i, "jaguar"],
  [/semi-acoustic|\bsa-?\d/i, "semi"],
  [/explorer/i, "explorer"],
  [/\bsg-\d/i, "sg"],
  [/jazz-bass|\bjb\d|jj-4/i, "jazz-bass"],
  [/classical|flamenco/i, "classical"],
];

export function inferBodyShape(guitar: Guitar): string {
  const blob = [guitar.brand, guitar.model, guitar.category, ...guitar.tags].join(" ");
  for (const [pattern, shape] of SHAPE_RULES) {
    if (pattern.test(blob)) return shape;
  }
  if (guitar.category === "Tape Echo") return "tape-echo";
  if (guitar.category === "Effects Pedal") return "pedal";
  return guitar.category || "other";
}

function rankValue(guitar: Guitar): number {
  return guitar.featuredRank ?? Number.POSITIVE_INFINITY;
}

function compareCandidates(a: Guitar, b: Guitar): number {
  const rank = rankValue(a) - rankValue(b);
  if (rank !== 0) return rank;
  const photos = b.images.length - a.images.length;
  if (photos !== 0) return photos;
  return a.id.localeCompare(b.id, "en");
}

function reorderToSeparateShapes(items: Guitar[]): Guitar[] {
  if (items.length < 3) return items;
  const remaining = [...items];
  const ordered: Guitar[] = [];

  while (remaining.length > 0) {
    const lastShape = ordered.length > 0 ? inferBodyShape(ordered[ordered.length - 1]) : "";
    const nextIndex = remaining.findIndex((item) => inferBodyShape(item) !== lastShape);
    const pickAt = nextIndex >= 0 ? nextIndex : 0;
    const [picked] = remaining.splice(pickAt, 1);
    if (picked) ordered.push(picked);
  }

  return ordered;
}

export function pickFeaturedShelfItems(candidates: Guitar[], limit = FEATURED_SHELF_LIMIT): Guitar[] {
  const ranked = [...candidates].sort(compareCandidates);
  const selected: Guitar[] = [];
  const brandCount = new Map<string, number>();

  const tryAdd = (guitar: Guitar, brandCap: number, avoidSameShape: boolean): boolean => {
    if (selected.length >= limit) return false;
    if (selected.some((item) => item.id === guitar.id)) return false;
    const brand = guitar.brand || guitar.id;
    if ((brandCount.get(brand) ?? 0) >= brandCap) return false;
    if (avoidSameShape && selected.length > 0) {
      const lastShape = inferBodyShape(selected[selected.length - 1]);
      if (lastShape === inferBodyShape(guitar)) return false;
    }
    selected.push(guitar);
    brandCount.set(brand, (brandCount.get(brand) ?? 0) + 1);
    return true;
  };

  const featured = ranked.filter((guitar) => guitar.featuredRank !== null);
  for (const guitar of featured) tryAdd(guitar, BRAND_CAP, true);
  for (const guitar of featured) tryAdd(guitar, BRAND_CAP, false);

  for (const brandCap of [1, BRAND_CAP]) {
    for (const guitar of ranked) tryAdd(guitar, brandCap, true);
    for (const guitar of ranked) tryAdd(guitar, brandCap, false);
  }

  for (const guitar of ranked) tryAdd(guitar, Number.POSITIVE_INFINITY, false);

  return reorderToSeparateShapes(selected.slice(0, limit));
}

export function loadFeaturedShelves(): FeaturedShelf[] {
  const published = loadPublishedGuitars();
  const shelves: FeaturedShelf[] = ARCHIVE_TABS.filter((tab) => tab.id !== "all").map((tab) => {
    const items = published.filter((guitar) => archiveGroupForGuitar(guitar) === tab.id);
    const query = archiveQueryForTab(tab.id);
    return {
      id: tab.id,
      title: tab.label,
      viewAllHref: `/archive/?category=${encodeURIComponent(query).replace(/%20/g, "+")}`,
      items: pickFeaturedShelfItems(items),
    };
  });
  return shelves.filter((shelf) => shelf.items.length > 0);
}
