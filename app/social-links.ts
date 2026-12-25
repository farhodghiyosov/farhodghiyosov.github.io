import type { LinkDetail, SectionId } from "./locales";

export const brands = {
  "telegram": { name: "Telegram", icon: "/brands/telegram.svg", color: "#1685b9" },
  "whatsapp": { name: "WhatsApp", icon: "/brands/whatsapp.svg", color: "#137a3a" },
  "max": { name: "MAX", icon: "/brands/max.png", color: "#6e1aff" },
  "wechat": { name: "WeChat", icon: "/brands/wechat.svg", color: "#00a66d" },
  "instagram": { name: "Instagram", icon: "/brands/instagram.svg", color: "#b92570" },
  "threads": { name: "Threads", icon: "/brands/threads.svg", color: "#191622" },
  "x": { name: "X", icon: "/brands/x.svg", color: "#191622" },
  "facebook": { name: "Facebook", icon: "/brands/facebook.svg", color: "#0866ff" },
  "vk": { name: "VK", icon: "/brands/vk.svg", color: "#0077ff" },
  "tiktok": { name: "TikTok", icon: "/brands/tiktok.svg", color: "#000000" },
  "youtube": { name: "YouTube", icon: "/brands/youtube.svg", color: "#d90000" },
  "twitch": { name: "Twitch", icon: "/brands/twitch.svg", color: "#783ad2" },
  "discord": { name: "Discord", icon: "/brands/discord.svg", color: "#5865f2" },
  "linkedin": { name: "LinkedIn", icon: "/brands/linkedin.svg", color: "#0a66c2" },
  "github": { name: "GitHub", icon: "/brands/github.svg", color: "#211b27" },
  "stack-overflow": { name: "Stack Overflow", icon: "/brands/stack-overflow.svg", color: "#a84a00" },
  "duolingo": { name: "Duolingo", icon: "/brands/duolingo.svg", color: "#3a8300" },
  "tandem": { name: "Tandem", icon: "/brands/tandem.jpg", color: "#e64c4f" },
} as const;

type SocialLink = {
  brand: keyof typeof brands;
  href: `https://${string}` | "/wechat/";
  detail?: LinkDetail;
};

export type SocialSection = {
  id: SectionId;
  links: SocialLink[];
};

export const telegram = { brand: "telegram", href: "https://t.me/farhodghiyosov", detail: "chat" } as const;

export const linkedin = { brand: "linkedin", href: "https://www.linkedin.com/in/farhodghiyosov" } as const;

export const github = { brand: "github", href: "https://github.com/farhodghiyosov" } as const;

export const contactSection: SocialSection = {
  id: "contact",
  links: [
    telegram,
    { brand: "whatsapp", href: "https://wa.me/992979524884", detail: "chat" },
    { brand: "max", href: "https://max.ru/u/f9LHodD0cOJ_2BGKrPiW7b1AXCiKPaaF3U4Z5EetJlrox0q4EXkLG4DIxqs", detail: "profile" },
    { brand: "wechat", href: "/wechat/", detail: "qr" },
  ],
};

export const socialSections: SocialSection[] = [
  contactSection,
  {
    id: "profiles",
    links: [
      { brand: "instagram", href: "https://www.instagram.com/farhodghiyosov/" },
      { brand: "threads", href: "https://www.threads.com/@farhodghiyosov" },
      { brand: "x", href: "https://x.com/farhodghiyosov_" },
      { brand: "facebook", href: "https://www.facebook.com/farhodghiyosov" },
      { brand: "vk", href: "https://vk.ru/farhodghiyosov" },
      { brand: "tiktok", href: "https://www.tiktok.com/@farhodghiyosov" },
    ],
  },
  {
    id: "channels",
    links: [
      { brand: "telegram", href: "https://t.me/farhodghiyosov_c", detail: "channel" },
      { brand: "whatsapp", href: "https://whatsapp.com/channel/0029VbEsYXF002TFlum4Tr0t", detail: "channel" },
      { brand: "youtube", href: "https://youtube.com/@farhodghiyosov", detail: "videos" },
      { brand: "twitch", href: "https://www.twitch.tv/farhodghiyosov2", detail: "streams" },
      { brand: "discord", href: "https://discord.gg/SbPddnRHw", detail: "invite" },
    ],
  },
  {
    id: "work-and-learning",
    links: [
      linkedin,
      github,
      { brand: "stack-overflow", href: "https://stackoverflow.com/users/20864153/farhod-ghiyosov" },
      { brand: "duolingo", href: "https://www.duolingo.com/profile/farhodghiyosov" },
      { brand: "tandem", href: "https://app.tandem.net/members/farhodghiyosov" },
    ],
  },
];
