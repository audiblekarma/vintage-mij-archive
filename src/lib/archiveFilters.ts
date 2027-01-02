import type { Guitar } from "./guitars";

export const ARCHIVE_PAGE_SIZE = 24;

export const ARCHIVE_TABS = [
  { id: "all", label: "All", query: "" },
  { id: "electric", label: "Electric Guitar", query: "Electric Guitar" },
  { id: "bass", label: "Electric Bass", query: "Electric Bass" },
  { id: "acoustic", label: "Acoustic Guitar", query: "Acoustic Guitar" },
  { id: "electro_acoustic", label: "Electro-Acoustic Guitar", query: "Electro-Acoustic Guitar" },
  { id: "classical", label: "Classical Guitar", query: "Classical Guitar" },
  { id: "amps", label: "Amps & Effectors", query: "Amps & Effectors" },
  { id: "strings", label: "Stringed Instruments", query: "Stringed Instruments" },
  { id: "other", label: "Other", query: "Other" },
] as const;

export type ArchiveTabId = (typeof ARCHIVE_TABS)[number]["id"];
export type ArchiveGroupId = Exclude<ArchiveTabId, "all">;

const QUERY_ALIASES: Record<string, ArchiveTabId> = {
  "": "all",
  all: "all",
  electric: "electric",
  "electric guitar": "electric",
  electric_guitar: "electric",
  bass: "bass",
  "electric bass": "bass",
  electric_bass: "bass",
  acoustic: "acoustic",
  "acoustic guitar": "acoustic",
  acoustic_guitar: "acoustic",
  "electro-acoustic": "electro_acoustic",
  "electro-acoustic guitar": "electro_acoustic",
  "electro acoustic guitar": "electro_acoustic",
  electro_acoustic: "electro_acoustic",
  classical: "classical",
  "classical guitar": "classical",
  classic: "classical",
  amps: "amps",
  "amps & effectors": "amps",
  "amps and effectors": "amps",
  amp_effector: "amps",
  effects: "amps",
  "effects & echo": "amps",
  "effects and echo": "amps",
  "effects pedal": "amps",
  "tape echo": "amps",
  "vintage amp": "amps",
  strings: "strings",
  "stringed instruments": "strings",
  "other string": "strings",
  other: "other",
  "other gear": "other",
  mixed: "all",
  "basses, acoustics & gear": "all",
};

function tagSet(guitar: Pick<Guitar, "tags">): Set<string> {
  return new Set(guitar.tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean));
}

export function archiveGroupForGuitar(
  guitar: Pick<Guitar, "id" | "category" | "brand" | "model" | "tags">,
): ArchiveGroupId {
  const category = guitar.category.trim();
  const tags = tagSet(guitar);
  const model = guitar.model.trim().toLowerCase();

  if (category === "electric_guitar") return "electric";
  if (category === "electric_bass") return "bass";

  if (category === "acoustic_guitar") {
    if (guitar.id === "mij-070" || tags.has("electro-acoustic") || tags.has("electro_acoustic")) {
      return "electro_acoustic";
    }
    if (tags.has("classical") || tags.has("flamenco")) return "classical";
    return "acoustic";
  }

  if (
    category === "Effects Pedal" ||
    category === "Tape Echo" ||
    category === "Vintage Amp" ||
    model === "spx900"
  ) {
    return "amps";
  }

  if (category === "Other String" && (tags.has("violin") || tags.has("double-bass"))) {
    return "strings";
  }

  return "other";
}

export function archiveGroupForCategory(category: string): ArchiveGroupId {
  return archiveGroupForGuitar({
    id: "",
    category,
    brand: "",
    model: "",
    tags: [],
  });
}

export function archiveTabFromQuery(raw: string | null | undefined): ArchiveTabId {
  const key = (raw ?? "").trim().toLowerCase().replace(/\+/g, " ");
  return QUERY_ALIASES[key] ?? "all";
}

export function archiveQueryForTab(tab: ArchiveTabId): string {
  return ARCHIVE_TABS.find((item) => item.id === tab)?.query ?? "";
}
