export type SerialBrand =
  | "fender"
  | "greco"
  | "ibanez"
  | "tokai"
  | "aria"
  | "yamaha";

export type FenderMarking = "mij" | "cij" | "unknown";
export type YamahaKind = "electric" | "acoustic" | "unknown";

export interface SerialReading {
  pattern: string;
  era: string;
  factory: string;
  notes: string[];
}

export interface SerialDecodeResult {
  brand: SerialBrand;
  normalized: string;
  readings: SerialReading[];
  unmatched: boolean;
}

export const SERIAL_BRANDS: { id: SerialBrand; label: string }[] = [
  { id: "fender", label: "Fender Japan / Squier Japan" },
  { id: "greco", label: "Greco" },
  { id: "ibanez", label: "Ibanez" },
  { id: "tokai", label: "Tokai" },
  { id: "aria", label: "Aria Pro II (Matsumoku)" },
  { id: "yamaha", label: "Yamaha" },
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MONTH_LETTER: Record<string, number> = {
  A: 1,
  B: 2,
  C: 3,
  D: 4,
  E: 5,
  F: 6,
  G: 7,
  H: 8,
  I: 9,
  J: 10,
  K: 11,
  L: 12,
};

const YAMAHA_DIGIT: Record<string, number> = {
  H: 1,
  I: 2,
  J: 3,
  K: 4,
  L: 5,
  M: 6,
  N: 7,
  O: 8,
  P: 9,
  Q: 0,
};

const YAMAHA_MONTH: Record<string, number> = {
  ...YAMAHA_DIGIT,
  X: 10,
  Y: 11,
  Z: 12,
};

interface FenderRow {
  prefix: string;
  digits: number | "prefix";
  marking: FenderMarking | "either";
  era: string;
  factory: string;
  note?: string;
}

const FENDER_ROWS: FenderRow[] = [
  {
    prefix: "JV",
    digits: "prefix",
    marking: "mij",
    era: "1982–1984",
    factory: "Often FujiGen Gakki in collector references",
    note: "Fender’s published chart lists JV + 5 digits. The JV prefix itself is the useful dating clue.",
  },
  {
    prefix: "SQ",
    digits: "prefix",
    marking: "mij",
    era: "1983–1984",
    factory: "Often FujiGen Gakki in collector references",
    note: "Fender’s published chart lists SQ + 5 digits, commonly seen on Squier Japan instruments.",
  },
  {
    prefix: "JD",
    digits: "prefix",
    marking: "mij",
    era: "2012 onward",
    factory: "Factory is not identified by the serial alone",
    note: "On JD + 8 digits, the first two digits after JD are the year. Some U-prefix instruments were also built in the 2012 transition.",
  },
  { prefix: "E", digits: 6, marking: "mij", era: "1984–1987", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "A", digits: 6, marking: "mij", era: "1985–1986", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "B", digits: 6, marking: "mij", era: "1985–1986", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "C", digits: 6, marking: "mij", era: "1985–1986", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "F", digits: 6, marking: "mij", era: "1986–1987", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "G", digits: 6, marking: "mij", era: "1987–1988", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "H", digits: 6, marking: "mij", era: "1988–1989", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "I", digits: 6, marking: "mij", era: "1989–1990", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "J", digits: 6, marking: "mij", era: "1989–1990", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "K", digits: 6, marking: "mij", era: "1990–1991", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "L", digits: 6, marking: "mij", era: "1991–1992", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "M", digits: 6, marking: "mij", era: "1992–1993", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "N", digits: 6, marking: "mij", era: "1993–1994", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "O", digits: 6, marking: "mij", era: "1993–1994", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "P", digits: 6, marking: "mij", era: "1993–1994", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "Q", digits: 6, marking: "mij", era: "1993–1994", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "S", digits: 6, marking: "mij", era: "1994–1995", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "T", digits: 6, marking: "mij", era: "1994–1995", factory: "Often FujiGen Gakki in collector references" },
  { prefix: "U", digits: 6, marking: "mij", era: "1995–1996", factory: "Often FujiGen Gakki in collector references" },
  {
    prefix: "N",
    digits: 5,
    marking: "mij",
    era: "1995–1996",
    factory: "Often FujiGen Gakki in collector references",
    note: "Fender lists N + 5 digits separately from N + 6 digits.",
  },
  { prefix: "V", digits: 6, marking: "mij", era: "1996–1997", factory: "Often FujiGen Gakki in collector references" },
  {
    prefix: "A",
    digits: 6,
    marking: "cij",
    era: "1997–1998",
    factory: "Serial alone does not name the factory; collector references often mention Tokai and Dyna for parts of the CIJ era",
  },
  {
    prefix: "O",
    digits: 6,
    marking: "cij",
    era: "1997–2000",
    factory: "Serial alone does not name the factory; collector references often mention Tokai and Dyna for parts of the CIJ era",
  },
  {
    prefix: "P",
    digits: 6,
    marking: "cij",
    era: "1999–2002",
    factory: "Serial alone does not name the factory; collector references often mention Tokai and Dyna for parts of the CIJ era",
  },
  {
    prefix: "Q",
    digits: 6,
    marking: "cij",
    era: "2002–2004",
    factory: "Serial alone does not name the factory; collector references often mention Tokai and Dyna for parts of the CIJ era",
  },
  {
    prefix: "R",
    digits: 6,
    marking: "cij",
    era: "2004–2005",
    factory: "Serial alone does not name the factory; collector references often mention Tokai and Dyna for parts of the CIJ era",
  },
  {
    prefix: "S",
    digits: 6,
    marking: "cij",
    era: "2006–2008",
    factory: "Serial alone does not name the factory; collector references often mention Tokai and Dyna for parts of the CIJ era",
  },
  {
    prefix: "T",
    digits: 6,
    marking: "cij",
    era: "2007–2008",
    factory: "Serial alone does not name the factory; collector references often mention Tokai and Dyna for parts of the CIJ era",
  },
  {
    prefix: "T",
    digits: 6,
    marking: "mij",
    era: "2007–2010",
    factory: "Factory is not identified by the serial alone",
    note: "Made in Japan returned as a running change from 2007. Some models kept MIJ T serials through 2011.",
  },
  {
    prefix: "U",
    digits: 6,
    marking: "mij",
    era: "2010–2011",
    factory: "Factory is not identified by the serial alone",
    note: "Fender notes that some U + 6 digit instruments were also built in 2012.",
  },
];

export const SERIAL_REFERENCE_ROWS = [
  { brand: "Fender Japan / Squier Japan", pattern: "JV + 5 digits", era: "1982–1984", factory: "Often FujiGen", marking: "Made in Japan" },
  { brand: "Fender Japan / Squier Japan", pattern: "SQ + 5 digits", era: "1983–1984", factory: "Often FujiGen", marking: "Made in Japan" },
  { brand: "Fender Japan / Squier Japan", pattern: "E + 6 digits", era: "1984–1987", factory: "Often FujiGen", marking: "Made in Japan" },
  { brand: "Fender Japan / Squier Japan", pattern: "A–C + 6 digits", era: "1985–1986", factory: "Often FujiGen", marking: "Made in Japan" },
  { brand: "Fender Japan / Squier Japan", pattern: "F–V letter series", era: "1986–1997, with overlaps", factory: "Often FujiGen", marking: "Made in Japan" },
  { brand: "Fender Japan / Squier Japan", pattern: "A / O / P / Q / R / S / T + 6 digits", era: "1997–2008, letter-dependent", factory: "Not named by the serial", marking: "Crafted in Japan" },
  { brand: "Fender Japan / Squier Japan", pattern: "T or U + 6 digits", era: "2007–2011", factory: "Not named by the serial", marking: "Made in Japan" },
  { brand: "Fender Japan / Squier Japan", pattern: "JD + 8 digits", era: "2012 onward; first two digits = year", factory: "Not named by the serial", marking: "Made in Japan" },
  { brand: "Greco", pattern: "MYYNNNN month letter + year", era: "Mid-1975 onward, with later overlaps", factory: "Often FujiGen; some early work involved Matsumoku", marking: "—" },
  { brand: "Greco", pattern: "5 digits, first digit = year", era: "1980–1994, decade can repeat", factory: "Not named by the serial alone", marking: "—" },
  { brand: "Ibanez", pattern: "MYYNNNN month letter + year", era: "About 1975–1986/88", factory: "Mostly FujiGen; some models used Dyna or Chushin", marking: "Made in Japan" },
  { brand: "Ibanez", pattern: "F / H / I + 1 year digit + 5 digits", era: "About 1986–1996", factory: "F FujiGen, H Terada, I Iida", marking: "Made in Japan" },
  { brand: "Ibanez", pattern: "F + 2 year digits + 5 digits", era: "1997 onward", factory: "FujiGen", marking: "Made in Japan" },
  { brand: "Tokai", pattern: "7 digits, leading digit = year", era: "About 1977–1986", factory: "Tokai Gakki, Hamamatsu", marking: "Made in Japan" },
  { brand: "Tokai", pattern: "7 digits, first two digits = year", era: "About 1988 onward", factory: "Tokai Gakki, Hamamatsu", marking: "Made in Japan" },
  { brand: "Aria Pro II", pattern: "6-digit headstock MMY or YMM", era: "Late 1975–1981", factory: "Matsumoku", marking: "—" },
  { brand: "Aria Pro II", pattern: "7 digits YMMXXXX", era: "October 1981–February 1987", factory: "Matsumoku", marking: "Made in Japan" },
  { brand: "Yamaha", pattern: "Letter year + letter month", era: "Many Japan electrics from 1984", factory: "Yamaha, Hamamatsu area", marking: "Made in Japan" },
  { brand: "Yamaha", pattern: "YYMM + unit, some acoustics", era: "Official chart lists 1969–1984 for one Japan acoustic system", factory: "Yamaha Tenryu / Wada, Hamamatsu", marking: "Made in Japan" },
];

export const SERIAL_FAQS = [
  {
    question: "Does this serial lookup authenticate a guitar?",
    answer:
      "No. It estimates an era and a likely factory from well-known MIJ serial patterns. Serial systems have exceptions, transitional overlaps, and neck-plate swaps. This is not an authenticity appraisal.",
  },
  {
    question: "Should I enter the full serial number?",
    answer:
      "No. Enter only the prefix or pattern, such as JV, H80, or JD18. The lookup runs in your browser and nothing is sent to a server.",
  },
  {
    question: "Why can the same Fender Japan letter mean two different years?",
    answer:
      "Several letters were reused. An A-prefix serial can point to 1985–1986 on a Made in Japan decal, or 1997–1998 on a Crafted in Japan decal. Read the country-of-origin line with the prefix.",
  },
  {
    question: "Why is a Tokai 00 or 80 prefix ambiguous?",
    answer:
      "Tokai’s 7-digit system changed over time. A serial starting 00 can mean 1980 or 2000, and some 80 or 90 prefixes can fit more than one decade. Hardware, catalogs, and pot codes are needed to narrow the year.",
  },
];

export function normalizeSerialInput(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function yearFromTwoDigits(value: string): number | null {
  if (!/^\d{2}$/.test(value)) return null;
  const numeric = Number(value);
  if (numeric >= 40) return 1900 + numeric;
  return 2000 + numeric;
}

function monthName(month: number): string | null {
  return MONTHS[month - 1] ?? null;
}

function reading(pattern: string, era: string, factory: string, notes: string[] = []): SerialReading {
  return { pattern, era, factory, notes };
}

function decodeFender(serial: string, marking: FenderMarking): SerialReading[] {
  const readings: SerialReading[] = [];

  if (serial.startsWith("JD")) {
    const yearDigits = serial.slice(2, 4);
    const year = yearDigits.length === 2 ? yearFromTwoDigits(yearDigits) : null;
    readings.push(
      reading(
        "JD prefix",
        year ? `${year}` : "2012 onward",
        "Factory is not identified by the serial alone",
        [
          year
            ? `The first two digits after JD read as ${year}. Confirm the Made in Japan decal and the rest of the instrument.`
            : "Enter the two digits after JD to estimate the year, for example JD18 for 2018.",
          "Fender notes exceptions in the 2012 transition, including some U-prefix instruments.",
        ],
      ),
    );
    return readings;
  }

  const prefix = serial.startsWith("JV") || serial.startsWith("SQ") ? serial.slice(0, 2) : serial.slice(0, 1);
  const digitCount = serial.slice(prefix.length).replace(/\D/g, "").length;
  const candidates = FENDER_ROWS.filter((row) => {
    if (row.prefix !== prefix) return false;
    if (row.digits !== "prefix" && digitCount > 0 && digitCount !== row.digits && digitCount < row.digits) {
      return true;
    }
    if (row.digits !== "prefix" && digitCount > 0 && digitCount !== row.digits) return false;
    if (marking === "unknown") return true;
    return row.marking === marking || row.marking === "either";
  });

  for (const row of candidates) {
    const notes = [
      "Fender says Japanese serial records are incomplete and should be used with age-related features.",
    ];
    if (row.note) notes.push(row.note);
    if (marking === "unknown" && ["A", "O", "P", "Q", "S", "T", "U"].includes(row.prefix)) {
      notes.push("This letter was reused. Choose Made in Japan or Crafted in Japan if the decal is readable.");
    }
    if (digitCount > 0 && row.digits !== "prefix" && digitCount !== row.digits) {
      notes.push(`Fender’s chart lists this prefix with ${row.digits} digits. A short prefix can still be read, but the full pattern is more useful.`);
    }
    readings.push(
      reading(
        `${row.prefix}${row.digits === "prefix" ? "" : ` + ${row.digits} digits`} · ${row.marking === "cij" ? "Crafted in Japan" : "Made in Japan"}`,
        row.era,
        row.factory,
        notes,
      ),
    );
  }

  return readings;
}

function decodeMonthLetterYear(serial: string, brandLabel: string, factory: string, extraNotes: string[]): SerialReading[] {
  const match = serial.match(/^([A-L])(\d{2})(\d{0,4})$/);
  if (!match) return [];
  const month = MONTH_LETTER[match[1]];
  const year = yearFromTwoDigits(match[2]);
  if (!month || !year) return [];
  return [
    reading(
      `${brandLabel} MYYNNNN`,
      `${monthName(month)} ${year}`,
      factory,
      [
        "The first letter is the month, A = January through L = December. The next two digits are the year.",
        ...extraNotes,
      ],
    ),
  ];
}

function decodeGreco(serial: string): SerialReading[] {
  const readings = decodeMonthLetterYear(serial, "Greco", "Often FujiGen Gakki; some early Grecos also appear with Matsumoku parts or plates", [
    "This letter-and-six-digit format is widely cited from mid-1975. It continued alongside other Greco formats in later decades.",
  ]);
  if (readings.length) return readings;

  const midEighties = serial.match(/^([A-L])(\d)(\d{0,4})$/);
  if (midEighties && serial.length <= 6) {
    const month = MONTH_LETTER[midEighties[1]];
    const yearDigit = Number(midEighties[2]);
    if (month) {
      return [
        reading(
          "Greco letter + 5 digits",
          `${monthName(month)} 198${yearDigit} or 199${yearDigit}`,
          "Not named by the serial alone",
          ["A letter plus five digits is cited for some mid-1980s Grecos. The single year digit can repeat by decade."],
        ),
      ];
    }
  }

  if (/^\d{5}$/.test(serial) || /^\d{1,5}$/.test(serial)) {
    const yearDigit = serial[0];
    return [
      reading(
        "Greco 5-digit year serial",
        `198${yearDigit} or 199${yearDigit}`,
        "Not named by the serial alone",
        ["On this Gibson-style Greco format, the first digit is the year. 0 can mean 1980 or 1990. Confirm with catalogs and hardware."],
      ),
    ];
  }

  return [];
}

function decodeIbanez(serial: string): SerialReading[] {
  const monthLetter = decodeMonthLetterYear(serial, "Ibanez", "Mostly FujiGen Gakki", [
    "Most of these guitars came from FujiGen. Documented exceptions include some Blazer models from Dyna Gakki and some Axstar models from Chushin Gakki.",
    "The monthly count covered instruments FujiGen numbered that month, not one model’s production total.",
    "This month-letter format is mainly cited for about 1975–1988. A later Ibanez serial often uses a factory letter instead.",
  ]);
  if (monthLetter.length) {
    const yearDigits = serial.slice(1, 3);
    const year = yearFromTwoDigits(yearDigits);
    if (year && (year < 1975 || year > 1988)) {
      monthLetter[0].notes.push(
        "The year digits fall outside the usual 1975–1988 window for this pattern, so treat the reading as especially tentative.",
      );
    }
    return monthLetter;
  }

  const modernFuji = serial.match(/^F(\d{2})(\d{0,5})$/);
  if (modernFuji) {
    const year = yearFromTwoDigits(modernFuji[1]);
    return [
      reading(
        "Ibanez F + two year digits",
        year ? `${year} calendar or model year` : "1997 onward",
        "FujiGen Gakki",
        [
          "From 1997, FujiGen Ibanez serials use F plus two year digits. Through 2004 the digits usually follow the calendar year. From late 2004 they often follow the model year.",
        ],
      ),
    ];
  }

  const factoryLetter = serial.match(/^([FHI])(\d)(\d{0,5})$/);
  if (factoryLetter) {
    const factory =
      factoryLetter[1] === "F" ? "FujiGen Gakki" : factoryLetter[1] === "H" ? "Terada" : "Iida Gakki";
    const yearDigit = factoryLetter[2];
    return [
      reading(
        `Ibanez ${factoryLetter[1]} + year digit`,
        `198${yearDigit} or 199${yearDigit}`,
        factory,
        [
          "From late 1986, many Japanese Ibanez serials use a factory letter, one year digit, and a yearly sequence.",
          "Hoshino has not published a complete official public chart. Treat the factory letter as a widely cited convention, not proof.",
        ],
      ),
    ];
  }

  return [];
}

function decodeTokai(serial: string): SerialReading[] {
  if (!/^\d{1,7}$/.test(serial)) return [];
  const factory = "Tokai Gakki, Hamamatsu";
  const readings: SerialReading[] = [];
  const lead = serial[0];
  const two = serial.slice(0, 2);

  if (serial.length >= 1 && /^[0-9]$/.test(lead)) {
    const leadingYear =
      lead >= "7" && lead <= "9" ? `197${lead}` : lead >= "0" && lead <= "6" ? `198${lead}` : null;
    if (leadingYear) {
      readings.push(
        reading(
          "Tokai 7-digit leading-digit year",
          leadingYear,
          factory,
          [
            "On many 1977–1986 Japanese Tokai electrics, the first digit marks the year: 7 = 1977 through 9 = 1979, then 0 = 1980 through 6 = 1986.",
            "From 1982, some Fender-style Tokai copies used numbers that imitate Fender serials. Those plates do not follow this year rule.",
          ],
        ),
      );
    }
  }

  if (serial.length >= 2 && /^\d{2}$/.test(two)) {
    const pair = Number(two);
    const twoDigitYear = pair >= 88 && pair <= 99 ? 1900 + pair : pair <= 30 ? 2000 + pair : null;
    if (twoDigitYear) {
      readings.push(
        reading(
          "Tokai 7-digit two-digit year",
          `${twoDigitYear}`,
          factory,
          [
            "From about 1988 or 1989, many Japanese Tokai 7-digit serials use the first two digits as the year.",
            two === "00" ? "00 can mean 1980 or 2000. Use hardware and catalogs to separate those decades." : "A leading pair can still overlap an earlier leading-digit reading.",
          ],
        ),
      );
    }
    if (two === "80") {
      readings.push(
        reading(
          "Tokai 80 prefix",
          "1978 or possibly 1988",
          factory,
          ["Some Tokai charts list 1988 as 80xxxxx, while 1978 serials also begin with 8. Confirm the decade with hardware and catalogs."],
        ),
      );
    }
  }

  if (two === "00") {
    readings.push(
      reading("Tokai 00 prefix", "1980 or 2000", factory, [
        "Serials starting 00 are a known Tokai overlap. Features, catalogs, and aging clues are needed to choose the decade.",
      ]),
    );
  }

  return readings;
}

function decodeAria(serial: string): SerialReading[] {
  const readings: SerialReading[] = [];
  const factory = "Matsumoku, for the classic Aria Pro II Japan period";

  const letter = decodeMonthLetterYear(serial, "Aria / Matsumoku", factory, [
    "Some Matsumoku-era instruments use a month letter plus six digits, with the first two digits as decade and year.",
  ]);
  readings.push(...letter);

  if (/^\d{6}$/.test(serial) || (/^\d{3,6}$/.test(serial) && serial.length < 7)) {
    const mmyMonth = Number(serial.slice(0, 2));
    const mmyYear = serial[2];
    if (mmyMonth >= 1 && mmyMonth <= 12 && mmyYear) {
      readings.push(
        reading(
          "Matsumoku 6-digit MMY",
          `${monthName(mmyMonth)} 197${mmyYear}`,
          factory,
          ["One late-1970s headstock format reads month, month, year. This is commonly cited for about December 1975 to November 1979."],
        ),
      );
    }

    const ymmYear = serial[0];
    const ymmMonth = Number(serial.slice(1, 3));
    if (ymmMonth >= 1 && ymmMonth <= 12) {
      readings.push(
        reading(
          "Matsumoku 6-digit YMM",
          `${monthName(ymmMonth)} 198${ymmYear} or 197${ymmYear}`,
          factory,
          [
            "A later 6-digit format reads year, then month. Prefixes 106–109 can collide with the earlier month-month-year system, so headstock shape and catalogs matter.",
          ],
        ),
      );
    }

    if (serial.startsWith("76")) {
      readings.push(reading("Matsumoku 76 prefix", "1976", factory, ["Some 6-digit neck-plate serials starting 76 are cited for 1976."]));
    }
    if (serial.startsWith("70") || serial.startsWith("71")) {
      readings.push(reading("Matsumoku 70/71 prefix", "1977", factory, ["Some 6-digit neck-plate serials starting 70 or 71 are cited for 1977."]));
    }
  }

  if (/^\d{5}$/.test(serial) && (serial.startsWith("7") || serial.startsWith("8"))) {
    readings.push(
      reading(
        "Matsumoku 5-digit leading year",
        serial.startsWith("7") ? "1977" : "1978",
        factory,
        ["Some 5-digit Aria Pro II serials use 7 for 1977 and 8 for 1978. This is not true of every 5-digit number."],
      ),
    );
  }

  if (/^\d{7}$/.test(serial) || (/^\d{3,7}$/.test(serial) && serial.length === 7)) {
    const yearDigit = serial[0];
    const month = Number(serial.slice(1, 3));
    if (month >= 1 && month <= 12) {
      readings.push(
        reading(
          "Matsumoku 7-digit YMM",
          `${monthName(month)} 198${yearDigit}`,
          factory,
          [
            "From about October 1981 to February 1987, many Aria Pro II Matsumoku serials use 7 digits: year, then month.",
            "Korean production began to appear around February 1986, so a late 1980s serial also needs the country marking.",
          ],
        ),
      );
    }
  }

  return readings;
}

function yamahaYearFromLetters(letters: string): number | null {
  if (letters.length === 1) {
    const digit = YAMAHA_DIGIT[letters];
    if (digit === undefined) return null;
    return digit;
  }
  if (letters.length === 2) {
    const tens = YAMAHA_DIGIT[letters[0]];
    const ones = YAMAHA_DIGIT[letters[1]];
    if (tens === undefined || ones === undefined) return null;
    const value = tens * 10 + ones;
    return value <= 30 ? 2000 + value : 1900 + value;
  }
  return null;
}

function decodeYamaha(serial: string, kind: YamahaKind): SerialReading[] {
  const readings: SerialReading[] = [];
  const factory = "Yamaha, Hamamatsu area";

  if ((kind === "acoustic" || kind === "unknown") && /^\d{6}$/.test(serial)) {
    const year = yearFromTwoDigits(serial.slice(0, 2));
    const month = Number(serial.slice(2, 4));
    if (year && month >= 1 && month <= 12) {
      readings.push(
        reading(
          "Yamaha Japan acoustic YYMM",
          `${monthName(month)} ${year}`,
          factory,
          [
            "Yamaha’s official acoustic chart lists one Japan system as year, year, month, month, then a unit number.",
            "Many vintage FG acoustics used sequential serials that are not dates. Those guitars are usually dated from the interior stamp, not this pattern.",
          ],
        ),
      );
    }
    if (year) {
      readings.push(
        reading(
          "Yamaha Japan acoustic YY + unit",
          `${year}`,
          factory,
          ["Yamaha’s official chart also lists a 1985–1986 Japan acoustic system in which the first two digits are the year."],
        ),
      );
    }
  }

  const letterMonth = serial.match(/^([HIJKLMNOPQ])([HIJKLMNOPQXYZ])(\d*)$/);
  if ((kind === "electric" || kind === "unknown") && letterMonth) {
    const yearDigit = YAMAHA_DIGIT[letterMonth[1]];
    const month = YAMAHA_MONTH[letterMonth[2]];
    if (yearDigit !== undefined && month) {
      readings.push(
        reading(
          "Yamaha letter year + letter month",
          `${monthName(month)} 198${yearDigit} or 199${yearDigit}`,
          factory,
          [
            "Yamaha’s official letter code is H=1, I=2, J=3, K=4, L=5, M=6, N=7, O=8, P=9, Q=0. X, Y, and Z can mark October, November, and December.",
            "A single year letter repeats by decade. Use the model, Made in Japan marking, and Yamaha’s chart for the instrument type.",
          ],
        ),
      );
    }
  }

  const twoLetterYear = serial.match(/^([HIJKLMNOPQ]{2})([HIJKLMNOPQXYZ])(\d*)$/);
  if (twoLetterYear) {
    const year = yamahaYearFromLetters(twoLetterYear[1]);
    const month = YAMAHA_MONTH[twoLetterYear[2]];
    if (year && month) {
      readings.push(
        reading(
          "Yamaha two letter-year digits + month letter",
          `${monthName(month)} ${year}`,
          factory,
          ["Later Yamaha Japan charts use two letters for the year and one letter for the month. Q stands for 0 in the year code."],
        ),
      );
    }
  }

  const digitMonthLetter = serial.match(/^(\d)([HIJKLMNOPQXYZ])(\d*)$/);
  if ((kind === "electric" || kind === "unknown") && digitMonthLetter) {
    const month = YAMAHA_MONTH[digitMonthLetter[2]];
    if (month) {
      readings.push(
        reading(
          "Yamaha year digit + month letter",
          `${monthName(month)} 198${digitMonthLetter[1]} or 199${digitMonthLetter[1]}`,
          factory,
          ["Some Yamaha Japan electric charts use a year digit and a month letter. The decade still needs the model and chart."],
        ),
      );
    }
  }

  return readings;
}

export function decodeSerial(
  brand: SerialBrand,
  rawInput: string,
  options: { fenderMarking?: FenderMarking; yamahaKind?: YamahaKind } = {},
): SerialDecodeResult {
  const normalized = normalizeSerialInput(rawInput);
  if (!normalized) {
    return { brand, normalized, readings: [], unmatched: false };
  }

  let readings: SerialReading[] = [];
  if (brand === "fender") readings = decodeFender(normalized, options.fenderMarking ?? "unknown");
  if (brand === "greco") readings = decodeGreco(normalized);
  if (brand === "ibanez") readings = decodeIbanez(normalized);
  if (brand === "tokai") readings = decodeTokai(normalized);
  if (brand === "aria") readings = decodeAria(normalized);
  if (brand === "yamaha") readings = decodeYamaha(normalized, options.yamahaKind ?? "unknown");

  return {
    brand,
    normalized,
    readings,
    unmatched: readings.length === 0,
  };
}
