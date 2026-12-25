import "./about.css";
import { profile } from "../profile";
import { translations } from "../locales";
import About from "./about";

export const metadata = {
  title: `${profile.name} — ${translations.ru.about.label}`,
  description: translations.ru.about.intro,
};

export default function AboutPage() {
  return <About />;
}
