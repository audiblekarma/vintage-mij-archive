export const BRAND_INTROS: Record<string, string> = {
  "Aria Pro II":
    "Aria Pro II is the electric-guitar brand launched by Aria in 1975 to distinguish professional electric instruments from the company's Aria acoustics. Aria's own history traces the firm to Nagoya in 1956 and records later production with Matsumoku in Matsumoto. This page lists previously sold Aria Pro II instruments from this archive.",
  Boss:
    "BOSS is Roland's effects brand. Roland's company history records MEG Electronics, later BOSS, as founded in Osaka in 1973, with the CE-1 Chorus Ensemble introduced in 1976 as the first BOSS effect. This page lists previously sold BOSS pedals from this archive.",
  Burny:
    "Burny is a Japanese guitar brand associated with Fernandes. Fernandes was founded in 1969; Burny became the name used for its Gibson-style electrics, while Fernandes-branded models more often followed Fender-style designs. This page lists previously sold Burny instruments from this archive.",
  "Fender Japan":
    "Fender Japan was established in March 1982 as a Japanese joint venture to build Fender-branded instruments in Japan. Early production is associated with FujiGen. This page lists previously sold Fender Japan instruments from this archive.",
  Fernandes:
    "Fernandes is a Japanese guitar company founded in 1969. The Fernandes name has been used for the company's own electrics and basses, alongside the related Burny brand. This page lists previously sold Fernandes instruments from this archive.",
  Greco:
    "Greco is the in-house guitar brand of Kanda Shokai. The brand's own history dates Greco to 1960, and Kanda Shokai's company record notes Greco electric-guitar sales from the late 1960s. This page lists previously sold Greco guitars and basses from this archive.",
  Guyatone:
    "Guyatone is a Japanese guitar brand. The current Guyatone history says production began in 1933 and that the Guyatone name appeared on instruments from 1951. This page lists previously sold Guyatone instruments from this archive.",
  Ibanez:
    "Ibanez is a guitar brand of Hoshino Gakki. Hoshino's official history begins in Nagoya in 1908, records Spanish Ibanez guitar imports from 1929, and notes in-house stringed-instrument manufacture from 1935. This page lists previously sold Ibanez guitars from this archive.",
  Morris:
    "Morris is a Japanese guitar brand. Morris company records date acoustic-guitar manufacture in Matsumoto, Nagano, to 1967 and the Morris brand name to 1972. This page lists previously sold Morris instruments from this archive.",
  Roland:
    "Roland Corporation was established in Osaka on 18 April 1972. Roland's official history lists early rhythm machines, the 1974 RE-201 Space Echo, and the 1975 JC-series guitar amplifiers among its products. This page lists previously sold Roland instruments from this archive.",
  Suzuki:
    "Suzuki here refers to the Japanese violin maker, not the motorcycle company. Suzuki Violin's official history begins with Masakichi Suzuki in Nagoya, who started violin making in 1887; the firm was incorporated as Suzuki Violin Co. in 1930. This page lists previously sold Suzuki violins from this archive.",
  Teisco:
    "Teisco is a Japanese musical-instrument brand. The current Teisco site dates the brand to Japan in 1948. Period Teisco production included electric guitars that were widely exported. This page lists previously sold Teisco instruments from this archive.",
  Tokai:
    "Tokai Gakki was founded in Hamamatsu in 1947. The company's official history records classical-guitar production from 1965, electric-guitar production later in the 1960s, and the LS-series electrics from 1978. This page lists previously sold Tokai guitars from this archive.",
  Yamaha:
    "Yamaha's official history begins in 1887, when Torakusu Yamaha built a reed organ in Hamamatsu. Nippon Gakki was established in 1897 and renamed Yamaha Corporation in 1987. Yamaha is known for a wide range of musical instruments, including pianos, guitars, and audio equipment. This page lists previously sold Yamaha instruments from this archive.",
};

export function brandIntro(brand: string): string {
  return (
    BRAND_INTROS[brand] ??
    `This page lists previously sold ${brand} instruments from the Vintage MIJ Archive. Each entry is a historical record with original photos, not a current listing.`
  );
}
