import { formatPrice } from "./currency";
import { Currency, Language } from "./types";

// 為替レート（固定）
export const EXCHANGE_RATE = 100; // 1 AUD = 100 JPY

// 送料無料の閾値
export const FREE_SHIPPING_THRESHOLD = {
  JPY: {
    domestic: 10000, // 日本国内: 10,000円以上
    international: 30000, // 海外: 30,000円以上
  },
  AUD: {
    domestic: 100, // 日本国内: 100 AUD以上（通常使われない）
    international: 300, // 海外: 300 AUD以上
  },
};

// 配送地域の定義
export type ShippingRegion =
  | "japan"
  | "china-korea-taiwan"
  | "asia"
  | "oceania"
  | "americas"
  | "europe"
  | "latin-america";

// 国別の送料（JPY建て）
export const SHIPPING_FEES_JPY: Record<ShippingRegion, number> = {
  japan: 350,
  "china-korea-taiwan": 1450,
  asia: 1900,
  oceania: 3150,
  americas: 3900,
  europe: 3150,
  "latin-america": 3600,
};

// 国のリスト
export interface Country {
  code: string;
  name: {
    ja: string;
    en: string;
  };
  region: ShippingRegion;
}

export const COUNTRIES: Country[] = [
  // 日本
  { code: "JP", name: { ja: "日本", en: "Japan" }, region: "japan" },

  // 中国・韓国・台湾
  {
    code: "CN",
    name: { ja: "中国", en: "China" },
    region: "china-korea-taiwan",
  },
  {
    code: "KR",
    name: { ja: "韓国", en: "South Korea" },
    region: "china-korea-taiwan",
  },
  {
    code: "TW",
    name: { ja: "台湾", en: "Taiwan" },
    region: "china-korea-taiwan",
  },

  // アジア
  { code: "SG", name: { ja: "シンガポール", en: "Singapore" }, region: "asia" },
  { code: "TH", name: { ja: "タイ", en: "Thailand" }, region: "asia" },
  { code: "VN", name: { ja: "ベトナム", en: "Vietnam" }, region: "asia" },
  { code: "MY", name: { ja: "マレーシア", en: "Malaysia" }, region: "asia" },
  { code: "PH", name: { ja: "フィリピン", en: "Philippines" }, region: "asia" },
  { code: "ID", name: { ja: "インドネシア", en: "Indonesia" }, region: "asia" },
  { code: "IN", name: { ja: "インド", en: "India" }, region: "asia" },

  // オセアニア
  {
    code: "AU",
    name: { ja: "オーストラリア", en: "Australia" },
    region: "oceania",
  },
  {
    code: "NZ",
    name: { ja: "ニュージーランド", en: "New Zealand" },
    region: "oceania",
  },

  // アメリカ
  {
    code: "US",
    name: { ja: "アメリカ合衆国", en: "United States" },
    region: "americas",
  },
  { code: "CA", name: { ja: "カナダ", en: "Canada" }, region: "oceania" },
  { code: "MX", name: { ja: "メキシコ", en: "Mexico" }, region: "oceania" },

  // ヨーロッパ
  {
    code: "GB",
    name: { ja: "イギリス", en: "United Kingdom" },
    region: "europe",
  },
  { code: "FR", name: { ja: "フランス", en: "France" }, region: "europe" },
  { code: "DE", name: { ja: "ドイツ", en: "Germany" }, region: "europe" },
  { code: "IT", name: { ja: "イタリア", en: "Italy" }, region: "europe" },
  { code: "ES", name: { ja: "スペイン", en: "Spain" }, region: "europe" },
  { code: "NL", name: { ja: "オランダ", en: "Netherlands" }, region: "europe" },

  // 中南米
  {
    code: "BR",
    name: { ja: "ブラジル", en: "Brazil" },
    region: "latin-america",
  },
  {
    code: "AR",
    name: { ja: "アルゼンチン", en: "Argentina" },
    region: "latin-america",
  },
  { code: "CL", name: { ja: "チリ", en: "Chile" }, region: "latin-america" },
];

/**
 * 国コードから地域を取得
 */
export const getRegionByCountryCode = (countryCode: string): ShippingRegion => {
  const country = COUNTRIES.find((c) => c.code === countryCode);
  return country?.region || "asia"; // デフォルトはアジア
};

/**
 * 送料を計算（通貨に応じた金額を返す）
 */
interface CalculateShippingFeeParams {
  countryCode: string;
  subtotal: number;
  currency: Currency;
  deliveryMethod: "delivery" | "pickup";
}

export const calculateShippingFee = ({
  countryCode,
  subtotal,
  currency,
  deliveryMethod,
}: CalculateShippingFeeParams): number => {
  // 対面受け取りの場合は送料無料
  if (deliveryMethod === "pickup") {
    return 0;
  }

  const region = getRegionByCountryCode(countryCode);
  const baseFeeJPY = SHIPPING_FEES_JPY[region];

  // 送料無料の判定
  if (region === "japan") {
    // 日本国内: 10,000円以上で送料無料
    if (
      currency === "JPY" &&
      subtotal >= FREE_SHIPPING_THRESHOLD.JPY.domestic
    ) {
      return 0;
    }
    if (
      currency === "AUD" &&
      subtotal >= FREE_SHIPPING_THRESHOLD.AUD.domestic
    ) {
      return 0;
    }
  } else {
    // 海外: 30,000円（300 AUD）以上で送料無料
    if (
      currency === "JPY" &&
      subtotal >= FREE_SHIPPING_THRESHOLD.JPY.international
    ) {
      return 0;
    }
    if (
      currency === "AUD" &&
      subtotal >= FREE_SHIPPING_THRESHOLD.AUD.international
    ) {
      return 0;
    }
  }

  // 通貨に応じて送料を返す
  if (currency === "JPY") {
    return baseFeeJPY;
  } else {
    // AUDの場合は為替レートで変換
    return Math.round((baseFeeJPY / EXCHANGE_RATE) * 100) / 100; // 小数点2桁
  }
};

/** どの配送先でも送料がかからない金額か（配送先が決まる前の、カートの画面で使う） */
export const isShippingFreeEverywhere = (
  subtotal: number,
  currency: Currency
): boolean =>
  COUNTRIES.every(
    ({ code }) =>
      calculateShippingFee({
        countryCode: code,
        subtotal,
        currency,
        deliveryMethod: "delivery",
      }) === 0
  );

/** 送料無料になる小計の説明。配送先の国が決まっている、決済の画面で使う */
export const describeFreeShipping = (
  countryCode: string,
  currency: Currency,
  language: Language
): string => {
  const threshold = freeShippingThreshold(
    getRegionByCountryCode(countryCode),
    currency
  );
  return language === "ja"
    ? `小計${threshold}以上で送料無料`
    : `Free shipping for subtotals of ${threshold} or more`;
};

const freeShippingThreshold = (
  region: ShippingRegion,
  currency: Currency
): string => {
  const threshold = FREE_SHIPPING_THRESHOLD[currency];
  return formatPrice(
    region === "japan" ? threshold.domestic : threshold.international,
    currency
  );
};

/** 送料の説明（国内・海外の順）。配送先が決まる前の、カートの画面で使う */
export const describeShippingRates = (
  subtotal: number,
  currency: Currency,
  language: Language
): string[] => {
  const describe = (
    place: { ja: string; en: string },
    countries: Country[]
  ): string => {
    const feesFor = (amount: number) =>
      countries.map(({ code }) =>
        calculateShippingFee({
          countryCode: code,
          subtotal: amount,
          currency,
          deliveryMethod: "delivery",
        })
      );
    if (feesFor(subtotal).every((fee) => fee === 0)) {
      return language === "ja" ? `${place.ja} 無料` : `${place.en} Free`;
    }

    // 小計 0 で計算すると、送料無料になる前の金額が出る
    const fees = feesFor(0);
    const min = formatPrice(Math.min(...fees), currency);
    const max = formatPrice(Math.max(...fees), currency);
    const threshold = freeShippingThreshold(countries[0].region, currency);
    return language === "ja"
      ? `${place.ja} ${min === max ? min : `${min}〜${max}`}（小計${threshold}以上で無料）`
      : `${place.en} ${min === max ? min : `${min}–${max}`} (free for subtotals of ${threshold} or more)`;
  };

  return [
    describe(
      { ja: "日本国内", en: "Within Japan" },
      COUNTRIES.filter((c) => c.region === "japan")
    ),
    describe(
      { ja: "海外", en: "Overseas" },
      COUNTRIES.filter((c) => c.region !== "japan")
    ),
  ];
};
