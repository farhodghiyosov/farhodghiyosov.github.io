import type { Locale } from "../../locales";

const languageByCountry: Readonly<Partial<Record<string, Locale>>> = {
  TJ: "tg",
  RU: "ru",
  BY: "ru",
  AU: "en",
  CA: "en",
  GB: "en",
  IE: "en",
  NZ: "en",
  US: "en",
};

export function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country");
  const locale = country ? (languageByCountry[country] ?? null) : null;

  return Response.json(
    { locale },
    {
      headers: {
        "Access-Control-Allow-Origin": "https://farhodghiyosov.github.io",
        "Cache-Control": "private, no-store",
      },
    },
  );
}
