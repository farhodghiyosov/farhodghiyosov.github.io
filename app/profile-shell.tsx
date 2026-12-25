"use client";

import { usePathname } from "next/navigation";
import { profile } from "./profile";
import {
  ArrowLeft,
  ChevronDown,
  Globe2,
  Moon,
  Sun,
} from "lucide-react";
import {
  createContext, useContext, useEffect, useRef, useState, type ReactNode,
} from "react";
import { isLocale, languageNames, translations, type Locale } from "./locales";
import {
  languageStorageKey,
  readPreference,
  savePreference,
  themeStorageKey,
} from "./preferences";

type Theme = "light" | "dark";

const LocaleContext = createContext<Locale>("ru");

export function useLocale() {
  return useContext(LocaleContext);
}

export function useProfileCopy() {
  return translations[useLocale()];
}

const themeOptions = [
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
] as const;

export default function ProfileShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [locale, setLocale] = useState<Locale>("ru");
  const [theme, setTheme] = useState<Theme | null>(null);
  const manualLanguage = useRef(false);
  const manualTheme = useRef(false);
  const copy = translations[locale];

  useEffect(() => {
    const storedLanguage = readPreference(languageStorageKey);
    if (isLocale(storedLanguage)) {
      manualLanguage.current = true;
      setLocale(storedLanguage);
      return;
    }

    const browserLanguage = navigator.languages
      .map((language) => language.toLowerCase().split("-")[0])
      .find(isLocale);
    setLocale(browserLanguage ?? "en");

    const lookup = new AbortController();
    const timeout = window.setTimeout(() => lookup.abort(), 2500);
    async function useCountryLanguage() {
      try {
        const response = await fetch(process.env.NEXT_PUBLIC_LOCALE_ENDPOINT!, {
          signal: lookup.signal,
          credentials: "omit",
        });
        if (response.ok) {
          const result: { locale?: unknown } = await response.json();
          if (!lookup.signal.aborted && !manualLanguage.current && isLocale(result.locale)) {
            setLocale(result.locale);
          }
        }
      } catch {
        // The browser language is already in use.
      } finally {
        window.clearTimeout(timeout);
      }
    }
    void useCountryLanguage();

    return () => {
      window.clearTimeout(timeout);
      lookup.abort();
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    const { pathname } = window.location;
    if (pathname !== "/" && pathname !== "/about" && pathname !== "/about/") return;
    const title = pathname !== "/"
      ? `${profile.name} — ${copy.about.label}`
      : copy.title;

    function updateTitle() {
      if (document.title !== title) {
        document.title = title;
      }
    }

    // Next.js can apply route metadata after the locale has been restored.
    const metadata = new MutationObserver(updateTitle);
    metadata.observe(document.head, { childList: true, subtree: true, characterData: true });
    updateTitle();
    return () => metadata.disconnect();
  }, [copy, locale]);

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const saved = readPreference(themeStorageKey);
    if (saved === "light" || saved === "dark") {
      manualTheme.current = true;
      setTheme(saved);
    }

    function syncSystemTheme() {
      if (!manualTheme.current) {
        setTheme(system.matches ? "dark" : "light");
      }
    }

    syncSystemTheme();
    system.addEventListener("change", syncSystemTheme);
    return () => system.removeEventListener("change", syncSystemTheme);
  }, []);

  useEffect(() => {
    if (theme) {
      document.documentElement.dataset.theme = theme;
      document.querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", theme === "dark" ? "#141619" : "#edf0f3");
    }
  }, [theme]);

  function chooseLanguage(language: string) {
    if (isLocale(language)) {
      manualLanguage.current = true;
      savePreference(languageStorageKey, language);
      setLocale(language);
    }
  }

  function chooseTheme(value: Theme) {
    manualTheme.current = true;
    savePreference(themeStorageKey, value);
    setTheme(value);
  }

  return (
    <LocaleContext.Provider value={locale}>
      <main className="mx-auto w-[calc(100%-2rem)] max-w-5xl pt-4 pb-10 sm:w-[calc(100%-2.5rem)] sm:pt-7 sm:pb-14">
        <div className="mb-3 flex flex-wrap items-center justify-end gap-2 sm:mb-4">
          {(pathname === "/about" || pathname === "/about/") && (
            <a href="/" className="mr-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">
              <ArrowLeft size={18} aria-hidden="true" /> {copy.back}
            </a>
          )}
          <div className="control-shell flex items-center gap-1 p-1" role="group" aria-label={copy.theme}>
            {themeOptions.map(({ value, Icon }) => (
              <button
                key={value}
                type="button"
                aria-label={copy[value]}
                aria-pressed={theme === value}
                title={copy[value]}
                className="theme-button grid size-10 place-items-center rounded-full"
                onClick={() => chooseTheme(value)}
              >
                <Icon size={17} aria-hidden="true" />
              </button>
            ))}
          </div>
          <label className="control-shell relative flex min-h-12 items-center gap-2 pl-3">
            <Globe2 size={17} aria-hidden="true" />
            <span className="sr-only">{copy.language}</span>
            <select
              className="language-select h-11 appearance-none bg-transparent pr-8 text-sm font-semibold"
              value={locale}
              onChange={(event) => chooseLanguage(event.target.value)}
            >
              {Object.entries(languageNames).map(([code, name]) => (
                <option key={code} value={code} lang={code}>{name}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5" size={16} aria-hidden="true" />
          </label>
        </div>
        {children}
      </main>
    </LocaleContext.Provider>
  );
}
