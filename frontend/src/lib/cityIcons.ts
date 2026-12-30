import { UAE_CITIES, type UaeCity } from "./api";

export interface CityMeta {
  name: UaeCity | "All";
  label: string;
  landmark: string;
  iconSrc: string;
  bgTint: string;
  keywords: string[];
}

export const ALL_UAE_CITY_META: CityMeta = {
  name: "All",
  label: "All UAE",
  landmark: "All emirates & cities",
  iconSrc: "/icons/cities/all-uae.webp",
  bgTint: "#FFF4EC",
  keywords: ["all", "uae", "emirates", "everywhere", "country"],
};

export const UAE_CITY_META: Record<UaeCity, CityMeta> = {
  Dubai: {
    name: "Dubai",
    label: "Dubai",
    landmark: "Burj Khalifa & Burj Al Arab",
    iconSrc: "/icons/cities/dubai.webp",
    bgTint: "#EAF4FF",
    keywords: ["burj", "khalifa", "marina", "deira", "jumeirah", "dxb"],
  },
  "Abu Dhabi": {
    name: "Abu Dhabi",
    label: "Abu Dhabi",
    landmark: "Sheikh Zayed Grand Mosque",
    iconSrc: "/icons/cities/abu-dhabi.webp",
    bgTint: "#EDF7F3",
    keywords: ["mosque", "sheikh zayed", "yas", "saadiyat", "capital", "auh"],
  },
  Sharjah: {
    name: "Sharjah",
    label: "Sharjah",
    landmark: "Heart of Sharjah & Heritage",
    iconSrc: "/icons/cities/sharjah.webp",
    bgTint: "#FFF3E8",
    keywords: ["heritage", "al noor", "majaz", "culture", "shj"],
  },
  Ajman: {
    name: "Ajman",
    label: "Ajman",
    landmark: "Ajman Fort & Dhow Coast",
    iconSrc: "/icons/cities/ajman.webp",
    bgTint: "#EAF7F7",
    keywords: ["fort", "dhow", "corniche", "beach"],
  },
  "Ras Al Khaimah": {
    name: "Ras Al Khaimah",
    label: "Ras Al Khaimah",
    landmark: "Jebel Jais & Dhayah Fort",
    iconSrc: "/icons/cities/ras-al-khaimah.webp",
    bgTint: "#F2F5EC",
    keywords: ["rak", "jebel jais", "hajar", "mountain", "dhayah"],
  },
  Fujairah: {
    name: "Fujairah",
    label: "Fujairah",
    landmark: "Fujairah Fort & East Coast",
    iconSrc: "/icons/cities/fujairah.webp",
    bgTint: "#EAF3FA",
    keywords: ["fort", "east coast", "dibba", "sea", "mountain"],
  },
  "Umm Al Quwain": {
    name: "Umm Al Quwain",
    label: "Umm Al Quwain",
    landmark: "Mangroves & Old Dhow Lagoon",
    iconSrc: "/icons/cities/umm-al-quwain.webp",
    bgTint: "#EDF7F4",
    keywords: ["uaq", "mangrove", "dhow", "lagoon"],
  },
  "Al Ain": {
    name: "Al Ain",
    label: "Al Ain",
    landmark: "Oasis Palms & Jebel Hafeet",
    iconSrc: "/icons/cities/al-ain.webp",
    bgTint: "#F2F7EC",
    keywords: ["oasis", "palm", "jebel hafeet", "jahili", "garden city"],
  },
};

export const UAE_CITY_LIST: CityMeta[] = UAE_CITIES.map(
  (city) => UAE_CITY_META[city]
);

export function getCityMeta(city?: string | null): CityMeta | null {
  if (!city) return null;
  if (city === "All" || city === "All UAE") return ALL_UAE_CITY_META;
  if (city in UAE_CITY_META) return UAE_CITY_META[city as UaeCity];
  return null;
}
