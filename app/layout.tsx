import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import ProfileShell from "./profile-shell";
import { profile } from "./profile";
import { translations } from "./locales";
import { themeStorageKey } from "./preferences";
import "./globals.css";

export const metadata: Metadata = {
  title: translations.ru.title,
  description: `${profile.name} — ${profile.role}. Соцсети, каналы и контакты.`,
};

export const viewport: Viewport = {
  themeColor: "#edf0f3",
};

const applyInitialTheme = `
  let savedTheme;
  try { savedTheme = localStorage.getItem(${JSON.stringify(themeStorageKey)}); } catch {}
  document.documentElement.dataset.theme =
    savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyInitialTheme }} />
      </head>
      <body>
        <ProfileShell>{children}</ProfileShell>
      </body>
    </html>
  );
}
