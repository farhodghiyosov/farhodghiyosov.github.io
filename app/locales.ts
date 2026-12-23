export const languageNames = {
  ru: "Русский",
  tg: "Тоҷикӣ",
  en: "English",
} as const;

export type Locale = keyof typeof languageNames;
export type SectionId = "contact" | "profiles" | "channels" | "work-and-learning";
export type LinkDetail = "chat" | "profile" | "channel" | "videos" | "streams" | "invite";

type Translation = {
  language: string;
  theme: string;
  light: string;
  dark: string;
  title: string;
  sections: Record<SectionId, string>;
  details: Record<LinkDetail, string>;
};

export const translations: Record<Locale, Translation> = {
  ru: {
    language: "Язык",
    theme: "Цветовая тема",
    light: "Светлая тема",
    dark: "Тёмная тема",
    title: "Farhod Ghiyosov — соцсети и контакты",
    sections: {
      contact: "Написать мне",
      profiles: "Соцсети",
      channels: "Каналы и сообщества",
      "work-and-learning": "Работа и обучение",
    },
    details: {
      chat: "Личный чат",
      profile: "Профиль",
      channel: "Канал",
      videos: "Видео",
      streams: "Трансляции",
      invite: "Приглашение",
    },
  },
  tg: {
    language: "Забон",
    theme: "Мавзӯи ранг",
    light: "Мавзӯи равшан",
    dark: "Мавзӯи торик",
    title: "Farhod Ghiyosov — шабакаҳои иҷтимоӣ ва тамос",
    sections: {
      contact: "Ба ман нависед",
      profiles: "Шабакаҳои иҷтимоӣ",
      channels: "Каналҳо ва ҷомеаҳо",
      "work-and-learning": "Кор ва омӯзиш",
    },
    details: {
      chat: "Паёми шахсӣ",
      profile: "Профил",
      channel: "Канал",
      videos: "Видеоҳо",
      streams: "Пахшҳои мустақим",
      invite: "Даъватнома",
    },
  },
  en: {
    language: "Language",
    theme: "Color theme",
    light: "Light theme",
    dark: "Dark theme",
    title: "Farhod Ghiyosov — social links and contacts",
    sections: {
      contact: "Contact me",
      profiles: "Social media",
      channels: "Channels and communities",
      "work-and-learning": "Work and learning",
    },
    details: {
      chat: "Direct message",
      profile: "Profile",
      channel: "Channel",
      videos: "Videos",
      streams: "Live streams",
      invite: "Invite",
    },
  },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && Object.hasOwn(languageNames, value);
}
