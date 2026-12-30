export type RiskLevel = "Low" | "Check Carefully" | "High Risk";

export type TermCategory =
  | "Store Grade"
  | "Neck"
  | "Truss Rod"
  | "Frets"
  | "Body & Finish"
  | "Electronics & Playability"
  | "Mods & Case";

export interface ConditionTerm {
  id: string;
  japanese: string;
  romaji: string;
  english: string;
  explanation: string;
  risk: RiskLevel;
  checkTip: string;
  category: TermCategory;
}

export const CONDITION_CATEGORIES: TermCategory[] = [
  "Store Grade",
  "Neck",
  "Truss Rod",
  "Frets",
  "Body & Finish",
  "Electronics & Playability",
  "Mods & Case",
];

export const CONDITION_TERMS: ConditionTerm[] = [
  {
    id: "grade-s",
    japanese: "S",
    romaji: "esu",
    english: "S rank — unused or essentially new",
    explanation:
      "Japanese shops often use S for unused, display-only, or collector-new instruments. Treat it as a shop label, not a universal standard. Confirm whether the guitar was actually played, stored for years, or previously set up.",
    risk: "Check Carefully",
    checkTip: "Ask whether it is unused, and inspect the nut, frets, and electronics even if the finish looks perfect.",
    category: "Store Grade",
  },
  {
    id: "grade-a-plus",
    japanese: "A+",
    romaji: "ē purasu",
    english: "A+ rank — near-mint used",
    explanation:
      "Usually a very clean used guitar with light handling marks. On vintage MIJ instruments, A+ can still hide a replaced part, a dry fretboard, or a neck that needs seasonal adjustment.",
    risk: "Low",
    checkTip: "Look under bright light for hairlines, check tuner function, and play every fret for buzz.",
    category: "Store Grade",
  },
  {
    id: "grade-a",
    japanese: "A",
    romaji: "ē",
    english: "A rank — excellent used condition",
    explanation:
      "A common grade for well-kept used guitars with minor wear. It does not guarantee original parts, original finish, or a recently completed setup.",
    risk: "Low",
    checkTip: "Compare the listed grade with the actual neck relief, fret wear, and any repair notes on the tag.",
    category: "Store Grade",
  },
  {
    id: "grade-b-plus",
    japanese: "B+",
    romaji: "bī purasu",
    english: "B+ rank — good used condition",
    explanation:
      "Expect visible play wear, small dings, or finish checking. Many player-grade vintage MIJ guitars sit here and can still be excellent instruments if the neck and frets are healthy.",
    risk: "Check Carefully",
    checkTip: "Prioritize neck straightness, fret remaining life, and electronics over cosmetic shine.",
    category: "Store Grade",
  },
  {
    id: "grade-b",
    japanese: "B",
    romaji: "bī",
    english: "B rank — average used condition",
    explanation:
      "Noticeable wear is expected. The guitar may need fret work, a setup, or electronic cleaning. Price should reflect that extra work.",
    risk: "Check Carefully",
    checkTip: "Budget for a setup and ask the shop which issues are cosmetic versus structural.",
    category: "Store Grade",
  },
  {
    id: "grade-c",
    japanese: "C",
    romaji: "shī",
    english: "C rank — heavy wear or player grade",
    explanation:
      "Heavy wear, repairs, or missing accessories are common. Some C-rank guitars play well; others need costly restoration. Read the condition notes line by line.",
    risk: "High Risk",
    checkTip: "Inspect the neck joint, headstock, and fretboard edges before judging it as a bargain.",
    category: "Store Grade",
  },
  {
    id: "grade-j",
    japanese: "J / ジャンク",
    romaji: "jei / janku",
    english: "J rank / junk — sold as-is, may be unplayable",
    explanation:
      "Junk or J-rank listings are sold as-is. The guitar may have a broken truss rod, severe neck issues, missing parts, or electronic failure. Treat it as a parts or restoration project unless the shop demonstrates otherwise.",
    risk: "High Risk",
    checkTip: "Do not assume it can be made playable cheaply. Ask what is broken, and avoid overseas shipping unless you accept the risk.",
    category: "Store Grade",
  },
  {
    id: "junzori",
    japanese: "順反り",
    romaji: "junzori",
    english: "Forward / concave neck bow",
    explanation:
      "The neck bends forward so the middle sits lower than the ends, raising string action. A mild amount is normal and often adjustable. A strong bow can mean the truss rod is maxed out or the neck is unstable.",
    risk: "Check Carefully",
    checkTip: "Hold the guitar in playing position, sight down the neck, and ask whether the bow changes after a truss-rod tweak.",
    category: "Neck",
  },
  {
    id: "gyakuzori",
    japanese: "逆反り",
    romaji: "gyakuzori",
    english: "Back-bow",
    explanation:
      "The neck bends backward, which often causes fret buzz in the middle of the neck. Mild back-bow can be a setup issue. Persistent back-bow can indicate a problem neck.",
    risk: "Check Carefully",
    checkTip: "Play open chords and first-position notes. If buzz remains after loosening the truss rod slightly, treat it as a warning sign.",
    category: "Neck",
  },
  {
    id: "motooki",
    japanese: "元起き",
    romaji: "motooki",
    english: "Neck rise or kick-up near the body joint",
    explanation:
      "The neck angle rises where it meets the body. This can make upper-fret action high even if the rest of the neck looks straight. On bolt-on MIJ guitars it is sometimes improved with a shim; on set necks it is harder to correct.",
    risk: "High Risk",
    checkTip: "Check action at the 12th fret and above. Ask whether the neck was reset, shimmed, or left as-is.",
    category: "Neck",
  },
  {
    id: "haioki",
    japanese: "ハイ起き",
    romaji: "haioki",
    english: "Upper-fret neck rise",
    explanation:
      "A rise or ski-jump toward the higher frets. Notes above the 12th fret may choke or feel stiff. This is more serious than ordinary relief because a simple truss-rod turn may not fix it.",
    risk: "High Risk",
    checkTip: "Play chromatic notes from the 12th fret to the end of the board and listen for choking.",
    category: "Neck",
  },
  {
    id: "neck-twist",
    japanese: "ネックのねじれ",
    romaji: "nekku no nejire",
    english: "Twisted neck",
    explanation:
      "One side of the neck is higher than the other. Twist can make one string buzz while another frets cleanly. Mild twist is sometimes manageable; strong twist is expensive to correct.",
    risk: "High Risk",
    checkTip: "Sight down both the bass and treble edges of the neck, then compare action on the low E and high E.",
    category: "Neck",
  },
  {
    id: "truss-yoyu",
    japanese: "トラスロッド余裕あり",
    romaji: "torasu roddo yoyū ari",
    english: "Truss rod still has adjustment room",
    explanation:
      "The shop is saying the truss rod can still be tightened or loosened. This is generally reassuring, but it does not prove the neck is currently ideal.",
    risk: "Low",
    checkTip: "Ask which direction still has room, and confirm the current relief with a capo and feeler or a visual sighting.",
    category: "Truss Rod",
  },
  {
    id: "truss-nokori-wazuka",
    japanese: "締め方向残りわずか",
    romaji: "shime hōkō nokori wazuka",
    english: "Little tightening room left on the truss rod",
    explanation:
      "The rod is already close to its tightening limit. If the neck later develops more forward bow, there may be no adjustment left. This is common on older guitars and should affect price and long-term plans.",
    risk: "High Risk",
    checkTip: "Ask a tech, not only the sales tag, whether the nut still turns. Do not force the rod yourself in the shop.",
    category: "Truss Rod",
  },
  {
    id: "truss-genkai",
    japanese: "トラスロッド限界",
    romaji: "torasu roddo genkai",
    english: "Truss rod at its limit",
    explanation:
      "The truss rod cannot be adjusted further in the needed direction. If the neck is still bowed, the usual cheap fix is gone. Repair may require heat pressing, fret work, or a neck replacement.",
    risk: "High Risk",
    checkTip: "Treat this as a structural warning. Walk away unless the price reflects a specialist repair.",
    category: "Truss Rod",
  },
  {
    id: "truss-matsu",
    japanese: "トラスロッド効かず",
    romaji: "torasu roddo kikazu",
    english: "Truss rod not responding",
    explanation:
      "Turning the rod does not change neck relief. The nut may be stripped, the rod broken, or the neck locked in place. This is a major repair item.",
    risk: "High Risk",
    checkTip: "Ask the shop to demonstrate a small adjustment. If they will not, assume the worst and price it as a project.",
    category: "Truss Rod",
  },
  {
    id: "fret-70-80",
    japanese: "フレット残り7〜8割",
    romaji: "furetto nokori nana-hachi wari",
    english: "About 70–80% fret life remaining",
    explanation:
      "The frets still have most of their height. Light leveling may already have been done. This is usually acceptable on a used guitar if the crowns are even and the ends are dressed.",
    risk: "Low",
    checkTip: "Run a fingertip along the fret ends and play each position for flat spots or buzzing.",
    category: "Frets",
  },
  {
    id: "fret-half",
    japanese: "フレット残り5割",
    romaji: "furetto nokori go wari",
    english: "About half the fret life remaining",
    explanation:
      "The frets are worn enough that another leveling may leave them thin. Bends and intonation can suffer. Budget for a refret sooner rather than later.",
    risk: "Check Carefully",
    checkTip: "Look at the first five frets under light. Deep grooves or very flat crowns mean the remaining percentage is optimistic.",
    category: "Frets",
  },
  {
    id: "suriawase",
    japanese: "擦り合わせ済み",
    romaji: "suriawase-zumi",
    english: "Frets already leveled / dressed",
    explanation:
      "The shop or a previous tech has leveled the frets. This can improve playability, but each leveling removes metal. Ask how many times it has been done.",
    risk: "Check Carefully",
    checkTip: "Check remaining fret height, especially on the first five frets and around the dusty end of the board.",
    category: "Frets",
  },
  {
    id: "refret",
    japanese: "リフレット",
    romaji: "rifuretto",
    english: "Refretted",
    explanation:
      "The original frets were replaced. A good refret can make a worn guitar play like new. A poor refret can leave high frets, gaps, or a damaged fretboard. Originality also matters to some collectors.",
    risk: "Check Carefully",
    checkTip: "Inspect fret ends, board edges, and whether the new wire matches the original style if originality matters to you.",
    category: "Frets",
  },
  {
    id: "fret-lift",
    japanese: "フレット浮き",
    romaji: "furetto uki",
    english: "Lifted or popped frets",
    explanation:
      "One or more frets are not fully seated. This causes buzz, dead notes, and further lifting if ignored. It can come from dry wood, a previous refret, or impact.",
    risk: "High Risk",
    checkTip: "Tap along the frets and look for gaps at the fretboard edge. Ask whether the board is shrinking.",
    category: "Frets",
  },
  {
    id: "dakon",
    japanese: "打痕",
    romaji: "dakon",
    english: "Ding / impact mark",
    explanation:
      "A dent from a hit or drop. Small finish dings are cosmetic. Deep dings on the neck, headstock, or body edge can hide cracks.",
    risk: "Check Carefully",
    checkTip: "Feel the ding with a fingernail and check the opposite side of the wood for a matching bruise or crack.",
    category: "Body & Finish",
  },
  {
    id: "surikizu",
    japanese: "擦り傷",
    romaji: "surikizu",
    english: "Scratch / scuff",
    explanation:
      "Surface wear from playing, straps, or cases. Light scratches are normal on vintage instruments. Deep scratches through the finish can expose wood and invite further wear.",
    risk: "Low",
    checkTip: "Separate player wear from damage that cuts into the wood, especially on the neck back and forearm contour.",
    category: "Body & Finish",
  },
  {
    id: "weather-check",
    japanese: "ウェザーチェック",
    romaji: "wezā chekku",
    english: "Finish checking / weather checking",
    explanation:
      "Fine cracks in the lacquer from age and temperature change. On vintage guitars this is often cosmetic and even desirable. Deep checking that lifts or flakes is different from stable hairlines.",
    risk: "Low",
    checkTip: "Look for lifting edges or finish that catches a fingernail. Stable checking is usually fine.",
    category: "Body & Finish",
  },
  {
    id: "hakudaku",
    japanese: "白濁",
    romaji: "hakudaku",
    english: "Cloudy or milky finish",
    explanation:
      "The finish looks hazy or whitish, often from moisture, polish residue, or lacquer breakdown. It can be cosmetic, but it may also signal finish failure.",
    risk: "Check Carefully",
    checkTip: "Ask whether the cloudiness wipes off. If it is in the lacquer itself, decide whether you accept the look.",
    category: "Body & Finish",
  },
  {
    id: "finish-crack",
    japanese: "クラック",
    romaji: "kurakku",
    english: "Crack",
    explanation:
      "A crack may be only in the finish or in the wood. Headstock, neck-joint, and heel cracks are serious. Finish-only cracks are usually cosmetic.",
    risk: "High Risk",
    checkTip: "Ask the shop to point to every crack, then inspect the headstock back, neck joint, and control cavity edges.",
    category: "Body & Finish",
  },
  {
    id: "refinish",
    japanese: "リフィニッシュ",
    romaji: "rifinisshu",
    english: "Refinished",
    explanation:
      "The guitar was refinished. Playability may be excellent, but collector value is usually lower than an original-finish example. Overspray in cavities or a too-perfect neck pocket are common clues.",
    risk: "Check Carefully",
    checkTip: "Look in the neck pocket, control cavities, and under the pickguard for original color or overspray.",
    category: "Body & Finish",
  },
  {
    id: "gare",
    japanese: "ガリあり",
    romaji: "gari ari",
    english: "Scratchy / crackling potentiometer",
    explanation:
      "A pot or switch crackles when turned. Dust, oxidation, or a worn pot is common on older guitars. Cleaning sometimes fixes it; replacement is also common and usually inexpensive.",
    risk: "Check Carefully",
    checkTip: "Plug in, turn every pot slowly, and flip the switch. Note whether the crackle is constant or only at certain points.",
    category: "Electronics & Playability",
  },
  {
    id: "otozumari",
    japanese: "音詰まり",
    romaji: "otozumari",
    english: "Weak, choked, or intermittent sound",
    explanation:
      "The guitar cuts out, loses volume, or sounds dull. Causes range from a dirty jack to a failing pickup, loose wire, or a cracked solder joint.",
    risk: "High Risk",
    checkTip: "Wiggle the cable in the jack, tap the pickups lightly, and test every pickup position through an amp.",
    category: "Electronics & Playability",
  },
  {
    id: "bibiri",
    japanese: "ビビり",
    romaji: "bibiri",
    english: "Fret buzz / rattling",
    explanation:
      "Unwanted buzzing from frets, a loose part, or low action. Some buzz is a setup issue. Persistent buzz on many frets can point to neck, fret, or nut problems.",
    risk: "Check Carefully",
    checkTip: "Play softly and firmly, open and fretted, and ask whether the buzz remains after a normal setup.",
    category: "Electronics & Playability",
  },
  {
    id: "pickup-weak",
    japanese: "ピックアップ出力低下",
    romaji: "pikkuappu shutsuryoku teika",
    english: "Weak pickup output",
    explanation:
      "One pickup is quieter or thinner than expected. Magnets age, coils fail, or a height adjustment is off. Original weak pickups can sometimes be rewound, which affects collector originality.",
    risk: "Check Carefully",
    checkTip: "Compare neck and bridge pickups at the same amp setting and listen for hum, dropouts, or a sudden volume change.",
    category: "Electronics & Playability",
  },
  {
    id: "kaizo",
    japanese: "改造あり",
    romaji: "kaizō ari",
    english: "Modified",
    explanation:
      "Something is not as originally built: pickups, tuners, nut, wiring, bridge, or finish. Mods can improve playability and reduce collector value. Ask for a parts list.",
    risk: "Check Carefully",
    checkTip: "Request photos or a written list of replaced parts, and look for extra screw holes or non-original hardware.",
    category: "Mods & Case",
  },
  {
    id: "parts-changed",
    japanese: "パーツ交換",
    romaji: "pātsu kōkan",
    english: "Parts replaced",
    explanation:
      "One or more parts were changed. Tuners, nuts, and pots are common replacements. Original parts in the case can help, but they do not restore factory-original status.",
    risk: "Check Carefully",
    checkTip: "Ask which parts were changed and whether the originals are included.",
    category: "Mods & Case",
  },
  {
    id: "genuine-hc",
    japanese: "純正ハードケース",
    romaji: "junsei hādo kēsu",
    english: "Original hard case",
    explanation:
      "The listing includes the maker’s original hard case. This is a plus for protection and completeness, especially if you will travel with the guitar. Confirm the case actually fits that model.",
    risk: "Low",
    checkTip: "Open the case, check latches and handle, and make sure the guitar sits securely without pressure on the headstock.",
    category: "Mods & Case",
  },
  {
    id: "aftermarket-sc",
    japanese: "社外ソフトケース",
    romaji: "shagai sofuto kēsu",
    english: "Aftermarket soft case",
    explanation:
      "A non-original gig bag is included. Fine for local carrying, weaker for flights or long storage. It does not add collector completeness.",
    risk: "Low",
    checkTip: "If you plan to fly, ask whether a hard case can be purchased separately and whether the headstock is supported.",
    category: "Mods & Case",
  },
  {
    id: "genjo-watashi",
    japanese: "現状渡し",
    romaji: "genjō watashi",
    english: "Sold as-is, current condition",
    explanation:
      "The shop is selling the guitar in its present state, often with limited or no warranty. Hidden issues become your responsibility after purchase. This phrase matters more than a cosmetic grade.",
    risk: "High Risk",
    checkTip: "Play the guitar thoroughly before paying, and assume returns will be difficult, especially for overseas buyers.",
    category: "Mods & Case",
  },
  {
    id: "no-case",
    japanese: "ケースなし",
    romaji: "kēsu nashi",
    english: "No case included",
    explanation:
      "The price is for the guitar only. Budget for a case if you will travel or ship the instrument.",
    risk: "Low",
    checkTip: "Confirm whether a display stand or wall hanger caused extra wear, and price a proper case before you buy.",
    category: "Mods & Case",
  },
];

export const DECODER_FAQS = [
  {
    question: "Are Japanese used-guitar grades the same in every shop?",
    answer:
      "No. S, A, B, C, and J are common labels, but each shop applies them differently. Always read the condition notes and inspect the guitar in person when you can.",
  },
  {
    question: "Can I search this decoder in Japanese, romaji, or English?",
    answer:
      "Yes. Type a shop phrase such as 順反り, junzori, or neck bow. You can also filter by category, including Store Grade, Neck, Frets, and Mods & Case.",
  },
  {
    question: "Does a Low risk label mean the guitar is safe to buy?",
    answer:
      "No. Risk labels are practical reading aids for travelers and online buyers. They are not inspections, appraisals, or authenticity opinions.",
  },
] as const;
