import { AsYouType, getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import type { CountryCode } from "libphonenumber-js/min";

export type CountryOption = { code: CountryCode; name: string; dial: string; flag: string };

const flagOf = (code: string) =>
  String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

let cache: CountryOption[] | null = null;

/** Every country libphonenumber knows, with English names, sorted A–Z. */
export function countryOptions(): CountryOption[] {
  if (cache) return cache;
  let names: Intl.DisplayNames | null = null;
  try {
    names = new Intl.DisplayNames(["en"], { type: "region" });
  } catch {
    names = null;
  }
  cache = getCountries()
    .map((code) => ({
      code,
      name: names?.of(code) ?? code,
      dial: `+${getCountryCallingCode(code)}`,
      flag: flagOf(code),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return cache;
}

export const DEFAULT_COUNTRY: CountryCode = "LK";

/** Time zones of the markets we see most, for when the browser language has no region. */
const zoneToCountry: Record<string, CountryCode> = {
  "Asia/Colombo": "LK",
  "Asia/Kolkata": "IN",
  "Asia/Calcutta": "IN",
  "Asia/Dubai": "AE",
  "Asia/Riyadh": "SA",
  "Asia/Qatar": "QA",
  "Asia/Kuwait": "KW",
  "Asia/Bahrain": "BH",
  "Asia/Muscat": "OM",
  "Asia/Singapore": "SG",
  "Asia/Kuala_Lumpur": "MY",
  "Asia/Karachi": "PK",
  "Asia/Dhaka": "BD",
  "Asia/Kathmandu": "NP",
  "Indian/Maldives": "MV",
  "Asia/Tokyo": "JP",
  "Asia/Seoul": "KR",
  "Asia/Shanghai": "CN",
  "Asia/Hong_Kong": "HK",
  "Europe/London": "GB",
  "Europe/Dublin": "IE",
  "Europe/Paris": "FR",
  "Europe/Berlin": "DE",
  "Europe/Amsterdam": "NL",
  "Europe/Rome": "IT",
  "Europe/Madrid": "ES",
  "Europe/Zurich": "CH",
  "Europe/Stockholm": "SE",
  "Europe/Oslo": "NO",
  "Australia/Sydney": "AU",
  "Australia/Melbourne": "AU",
  "Australia/Perth": "AU",
  "Australia/Brisbane": "AU",
  "Pacific/Auckland": "NZ",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
  "America/New_York": "US",
  "America/Chicago": "US",
  "America/Denver": "US",
  "America/Los_Angeles": "US",
  "America/Phoenix": "US",
};

/** Best guess at the visitor's country from their browser, without any network lookup. */
export function detectCountry(): CountryCode {
  if (typeof window === "undefined") return DEFAULT_COUNTRY;
  const known = new Set<string>(getCountries());
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone && zoneToCountry[zone]) return zoneToCountry[zone];
  } catch {
    /* ignore */
  }
  for (const lang of navigator.languages ?? [navigator.language]) {
    const region = lang?.split("-")[1]?.toUpperCase();
    if (region && known.has(region)) return region as CountryCode;
  }
  return DEFAULT_COUNTRY;
}

/** Countries whose numbers keep a leading 0 after the country code. */
const KEEP_ZERO = new Set(["IT", "SM", "VA"]);

/** Format digits as a national number for display, without the country code. */
export function formatNational(country: CountryCode, raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (!KEEP_ZERO.has(country)) digits = digits.replace(/^0+/, "");
  if (!digits) return "";
  const dial = `+${getCountryCallingCode(country)}`;
  const out = new AsYouType(country).input(dial + digits);
  return out.startsWith(dial) ? out.slice(dial.length).trim() : digits;
}
