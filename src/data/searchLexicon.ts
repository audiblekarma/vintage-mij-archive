export interface SearchPreset {
  label: string;
  query: string;
}

export interface SearchFilter {
  id: string;
  label: string;
  japanese: string;
}

export const SEARCH_PRESETS: SearchPreset[] = [
  { label: "Tokai Love Rock", query: "Tokai Love Rock" },
  { label: "Greco Super Real", query: "Greco Super Real" },
  { label: "Fender Japan JV Stratocaster", query: "Fender Japan JV Stratocaster" },
  { label: "Yamaha SG-800", query: "Yamaha SG-800" },
  { label: "Teisco Spectrum 5", query: "Teisco" },
  { label: "Aria Pro II PE-R80", query: "Aria Pro II PE-R80" },
];

export const SEARCH_FILTERS: SearchFilter[] = [
  { id: "1970s", label: "1970s", japanese: "1970年代" },
  { id: "1980s", label: "1980s", japanese: "1980年代" },
  { id: "used", label: "Used", japanese: "中古" },
];

const PHRASE_MAP: Array<[string, string]> = [
  ["fender japan", "フェンダー ジャパン"],
  ["aria pro ii", "アリアプロII"],
  ["aria pro 2", "アリアプロII"],
  ["aria pro", "アリアプロ"],
  ["love rock", "ラブロック"],
  ["super real", "スーパーリアル"],
  ["stratocaster", "ストラトキャスター"],
  ["telecaster", "テレキャスター"],
  ["les paul", "レスポール"],
  ["spectrum 5", "スペクトラム5"],
  ["spectrum five", "スペクトラム5"],
  ["silver star", "シルバースター"],
  ["silverstar", "シルバースター"],
  ["sharp five", "シャープファイブ"],
  ["sharp 5", "シャープ5"],
  ["made in japan", "日本製"],
  ["electric guitar", "エレキギター"],
  ["electric bass", "エレキベース"],
  ["hard case", "ハードケース"],
  ["soft case", "ソフトケース"],
  ["tokai", "トーカイ"],
  ["greco", "グレコ"],
  ["yamaha", "ヤマハ"],
  ["teisco", "テスコ"],
  ["fernandes", "フェルナンデス"],
  ["burny", "バーニー"],
  ["guyatone", "グヤトーン"],
  ["navigator", "ナビゲーター"],
  ["ibanez", "アイバニーズ"],
  ["edwards", "エドワーズ"],
  ["orville", "オービル"],
  ["fujigen", "フジゲン"],
  ["momose", "モモセ"],
  ["bacchus", "バッカス"],
  ["esp", "イーエスピー"],
  ["fender", "フェンダー"],
  ["japan", "ジャパン"],
  ["vintage", "ヴィンテージ"],
  ["used", "中古"],
  ["guitar", "ギター"],
  ["bass", "ベース"],
];

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function toJapaneseQuery(input: string, filterIds: string[] = []): string {
  const core = toJapaneseCoreQuery(input);
  if (!core) return "";

  const extras = SEARCH_FILTERS.filter((filter) => filterIds.includes(filter.id)).map(
    (filter) => filter.japanese,
  );

  return [core, ...extras].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
}

export function toJapaneseCoreQuery(input: string): string {
  let text = input.trim().replace(/\s+/g, " ");
  if (!text) return "";

  const sorted = [...PHRASE_MAP].sort((a, b) => b[0].length - a[0].length);
  for (const [english, japanese] of sorted) {
    const pattern = new RegExp(`\\b${escapeRegExp(english)}\\b`, "gi");
    text = text.replace(pattern, japanese);
  }

  return text.replace(/\s+/g, " ").trim();
}

function rakutenPath(query: string): string {
  return encodeURIComponent(query).replace(/%20/g, "+");
}

export const SEARCH_DESTINATIONS = [
  {
    id: "digimart",
    label: "Search Digimart",
    hint: "Official Digimart keyword results",
    buildUrl: (query: string, _filterIds: string[] = []) =>
      `https://www.digimart.net/search?keyword=${encodeURIComponent(query)}`,
  },
  {
    id: "ishibashi",
    label: "Search Ishibashi Music on Rakuten",
    hint: "Ishibashi Music 17Shops Rakuten results",
    buildUrl: (query: string, filterIds: string[] = []) =>
      `https://search.rakuten.co.jp/search/mall/${rakutenPath(toJapaneseQuery(query, filterIds))}/?sid=268739`,
  },
  {
    id: "ikebe",
    label: "Search Ikebe Music on Rakuten",
    hint: "Ikebe Music Rakuten shop results",
    buildUrl: (query: string, filterIds: string[] = []) =>
      `https://search.rakuten.co.jp/search/mall/${rakutenPath(toJapaneseQuery(query, filterIds))}/?sid=198039`,
  },
] as const;
