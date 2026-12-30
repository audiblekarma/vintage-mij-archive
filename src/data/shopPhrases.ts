export interface ShopPhrase {
  id: string;
  english: string;
  japanese: string;
  romaji: string;
  note: string;
}

export const SHOP_PHRASES: ShopPhrase[] = [
  {
    id: "try-guitar",
    english: "May I try this guitar?",
    japanese: "このギターを試奏させていただけますか。",
    romaji: "Kono gitā o shisō sasete itadakemasu ka.",
    note: "Ask before you pick the instrument up. Many Tokyo shops keep vintage guitars on stands or in cases.",
  },
  {
    id: "plug-in",
    english: "May I plug this into an amplifier?",
    japanese: "アンプにつないで試奏してもよろしいですか。",
    romaji: "Anpu ni tsunaide shisō shite mo yoroshii desu ka.",
    note: "Useful after you have permission to hold the guitar. Some shops ask you to use a specific amp or cable.",
  },
  {
    id: "tax-free",
    english: "Is this eligible for tax-free shopping?",
    japanese: "こちらは免税の対象になりますか。",
    romaji: "Kochira wa menzei no taishō ni narimasu ka.",
    note: "Tax-free rules and shop participation change. Confirm the current procedure with the shop before you pay.",
  },
  {
    id: "hard-case",
    english: "Is a hard case included?",
    japanese: "ハードケースは付属していますか。",
    romaji: "Hādo kēsu wa fuzoku shite imasu ka.",
    note: "A vintage guitar may come with a hard case, a soft case, or no case. Ask before you assume one is included.",
  },
  {
    id: "truss-frets",
    english: "May I check the truss rod and fret condition?",
    japanese: "トラスロッドとフレットの状態を確認させていただけますか。",
    romaji: "Torasu roddo to furetto no jōtai o kakunin sasete itadakemasu ka.",
    note: "Ask before you inspect the neck closely. Pair this with the condition decoder if the shop tag is only in Japanese.",
  },
  {
    id: "overseas-shipping",
    english: "Can you ship this overseas?",
    japanese: "海外への発送は可能ですか。",
    romaji: "Kaigai e no hassō wa kanō desu ka.",
    note: "Many shops sell only inside Japan. If they cannot ship, ask about packing for a flight or a separate proxy service.",
  },
  {
    id: "photos",
    english: "May I take photos?",
    japanese: "写真を撮ってもよろしいですか。",
    romaji: "Shashin o totte mo yoroshii desu ka.",
    note: "Always ask first. Some shops allow photos of the guitar you are considering and restrict photos of the shop floor.",
  },
  {
    id: "made-in-japan",
    english: "Is this guitar made in Japan?",
    japanese: "このギターは日本製ですか。",
    romaji: "Kono gitā wa Nihon-sei desu ka.",
    note: "A Japanese brand name does not always mean the instrument was built in Japan. Ask, then check the headstock and neck stamps yourself.",
  },
];
