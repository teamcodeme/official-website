import { useEffect, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { AsYouType, getCountryCallingCode } from "libphonenumber-js/min";
import type { CountryCode } from "libphonenumber-js/min";
import { countryOptions, detectCountry, DEFAULT_COUNTRY, formatNational } from "./countries";

type Props = {
  country: CountryCode;
  number: string;
  onCountryChange: (c: CountryCode) => void;
  onNumberChange: (n: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  id?: string;
};

/**
 * Phone field with a country-code picker. Starts on the visitor's country
 * (from their browser), formats as they type, and switches country if they
 * type a full international number such as +44 20 ...
 */
export function PhoneInput({
  country,
  number,
  onCountryChange,
  onNumberChange,
  onBlur,
  invalid,
  id,
}: Props) {
  // Country names come from the browser's Intl data, which can differ from the
  // server's, so the full list is only built after the page has loaded.
  const [mounted, setMounted] = useState(false);
  const all = useMemo(() => (mounted ? countryOptions() : []), [mounted]);
  const current = useMemo(() => {
    const found = all.find((o) => o.code === country);
    if (found) return found;
    const code = country || DEFAULT_COUNTRY;
    return {
      code,
      name: code,
      dial: `+${getCountryCallingCode(code)}`,
      flag: String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)),
    };
  }, [all, country]);
  const options = mounted ? all : [current];

  useEffect(() => {
    setMounted(true);
    if (!number) onCountryChange(detectCountry());
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNumber = (raw: string) => {
    if (raw.trim().startsWith("+")) {
      const typer = new AsYouType();
      const formatted = typer.input(raw);
      const found = typer.getCountry();
      if (found) {
        onCountryChange(found);
        const national = typer.getNumber()?.nationalNumber;
        onNumberChange(national ? formatNational(found, national) : formatted);
        return;
      }
      onNumberChange(formatted);
      return;
    }
    // Don't reformat while deleting, so backspace behaves normally.
    const isDeleting = raw.length < number.length;
    onNumberChange(isDeleting ? raw : formatNational(country, raw));
  };

  return (
    <div
      className={`flex items-stretch overflow-hidden rounded-xl border bg-[oklch(0.20_0.03_245/0.6)] transition-all focus-within:border-brand-cyan focus-within:shadow-[0_0_0_3px_oklch(0.72_0.18_220/0.2)] ${
        invalid ? "border-destructive/70" : "border-border"
      }`}
    >
      <div className="relative flex shrink-0 items-center gap-1.5 border-r border-border px-3 text-sm">
        <span aria-hidden className="text-base leading-none">
          {current.flag}
        </span>
        <span aria-hidden className="font-medium tabular-nums">
          {current.dial}
        </span>
        <ChevronDown aria-hidden className="h-3.5 w-3.5 text-muted-foreground" />
        <select
          aria-label="Country code"
          value={current.code}
          onChange={(e) => {
            const next = e.target.value as CountryCode;
            onCountryChange(next);
            if (number) onNumberChange(formatNational(next, number));
          }}
          className="absolute inset-0 cursor-pointer opacity-0"
        >
          {options.map((o) => (
            <option key={o.code} value={o.code} className="bg-[#0f1a2a] text-foreground">
              {o.flag} {o.name} ({o.dial})
            </option>
          ))}
        </select>
      </div>
      <input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        value={number}
        onChange={(e) => handleNumber(e.target.value)}
        onBlur={onBlur}
        placeholder={country === "LK" ? "77 123 4567" : "Phone number"}
        className="min-w-0 flex-1 bg-transparent px-3.5 py-[0.7rem] text-sm text-foreground outline-none placeholder:text-muted-foreground"
        aria-invalid={invalid || undefined}
      />
    </div>
  );
}
