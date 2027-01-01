export const ARCHIVE_PAGE_SIZE = 24;

export const ARCHIVE_TABS = [
  { id: "all", label: "All", query: "" },
  { id: "electric", label: "Electric", query: "Electric Guitar" },
  { id: "effects", label: "Effects & Echo", query: "Effects & Echo" },
  { id: "bass", label: "Bass", query: "Bass" },
  { id: "acoustic", label: "Acoustic", query: "Acoustic" },
  { id: "other", label: "Other Gear", query: "Other Gear" },
] as const;

export type ArchiveTabId = (typeof ARCHIVE_TABS)[number]["id"];

const QUERY_ALIASES: Record<string, ArchiveTabId> = {
  "": "all",
  all: "all",
  electric: "electric",
  "electric guitar": "electric",
  electric_guitar: "electric",
  effects: "effects",
  "effects & echo": "effects",
  "effects and echo": "effects",
  "effects pedal": "effects",
  "tape echo": "effects",
  bass: "bass",
  "electric bass": "bass",
  electric_bass: "bass",
  acoustic: "acoustic",
  "acoustic guitar": "acoustic",
  acoustic_guitar: "acoustic",
  other: "other",
  "other gear": "other",
  mixed: "all",
  "basses, acoustics & gear": "all",
};

export function archiveGroupForCategory(category: string): Exclude<ArchiveTabId, "all"> {
  if (category === "electric_guitar") return "electric";
  if (category === "Effects Pedal" || category === "Tape Echo") return "effects";
  if (category === "electric_bass") return "bass";
  if (category === "acoustic_guitar") return "acoustic";
  return "other";
}

export function archiveTabFromQuery(raw: string | null | undefined): ArchiveTabId {
  const key = (raw ?? "").trim().toLowerCase().replace(/\+/g, " ");
  return QUERY_ALIASES[key] ?? "all";
}

export function archiveQueryForTab(tab: ArchiveTabId): string {
  return ARCHIVE_TABS.find((item) => item.id === tab)?.query ?? "";
}
