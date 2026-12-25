import { about, type About } from "./about/content";

export const languageNames = {
  ru: "Русский",
  tg: "Тоҷикӣ",
  en: "English",
} as const;

export type Locale = keyof typeof languageNames;
export type SectionId = "contact" | "profiles" | "channels" | "work-and-learning";
export type LinkDetail = "chat" | "profile" | "channel" | "videos" | "streams" | "invite" | "qr";

type Translation = {
  language: string;
  theme: string;
  light: string;
  dark: string;
  title: string;
  about: About;
  back: string;
  wechat: { scan: string; save: string };
  sections: Record<SectionId, string>;
  details: Record<LinkDetail, string>;
};

export const translations: Record<Locale, Translation> = {
  ru: {
    about: about.ru,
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
    back: "К контактам",
    wechat: {
      scan: "Отсканируйте код в WeChat, чтобы добавить меня в друзья. На телефоне сохраните картинку и выберите её из галереи в сканере WeChat.",
      save: "Скачать QR-код",
    },
    details: {
      qr: "QR-код",
      chat: "Личный чат",
      profile: "Профиль",
      channel: "Канал",
      videos: "Видео",
      streams: "Трансляции",
      invite: "Приглашение",
    },
  },
  tg: {
    about: about.tg,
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
    back: "Ба мухотибон",
    wechat: {
      scan: "Барои маро ба дӯстӣ илова кардан, рамзро дар WeChat скан кунед. Дар телефон аксро захира кунед ва онро аз галерея дар сканери WeChat интихоб кунед.",
      save: "Боргирии QR-рамз",
    },
    details: {
      qr: "QR-рамз",
      chat: "Паёми шахсӣ",
      profile: "Профил",
      channel: "Канал",
      videos: "Видеоҳо",
      streams: "Пахшҳои мустақим",
      invite: "Даъватнома",
    },
  },
  en: {
    about: about.en,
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
    back: "Back to contacts",
    wechat: {
      scan: "Scan the code in WeChat to add me as a friend. On your phone, save the image and select it from your gallery in the WeChat scanner.",
      save: "Download QR code",
    },
    details: {
      qr: "QR code",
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
