import { loadPublishedGuitars, type Guitar } from "./guitars";

export const BRAND_PAGE_MIN_ITEMS = 3;

export interface BrandArchivePage {
  brand: string;
  slug: string;
  items: Guitar[];
}

export function brandSlug(brand: string): string {
  return brand
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

export function loadBrandArchivePages(): BrandArchivePage[] {
  const grouped = new Map<string, Guitar[]>();

  for (const guitar of loadPublishedGuitars()) {
    const brand = guitar.brand.trim();
    if (!brand) continue;
    const items = grouped.get(brand) ?? [];
    items.push(guitar);
    grouped.set(brand, items);
  }

  const pages = [...grouped.entries()]
    .filter(([, items]) => items.length >= BRAND_PAGE_MIN_ITEMS)
    .map(([brand, items]) => ({
      brand,
      slug: brandSlug(brand),
      items,
    }))
    .sort((a, b) => a.brand.localeCompare(b.brand, "en"));

  const slugs = new Set<string>();
  for (const page of pages) {
    if (!page.slug) {
      throw new Error(`Brand slug is empty for ${page.brand}`);
    }
    if (slugs.has(page.slug)) {
      throw new Error(`Duplicate brand slug: ${page.slug}`);
    }
    slugs.add(page.slug);
  }

  return pages;
}

export function getBrandArchivePage(slug: string): BrandArchivePage | undefined {
  return loadBrandArchivePages().find((page) => page.slug === slug);
}
