"use client";

import { ArrowLeft, Cable, Database, Users } from "lucide-react";
import { LinkSection } from "../link-section";
import { ProfileHero } from "../profile-hero";
import { useProfileCopy } from "../profile-shell";
import { contactSection } from "../social-links";

const services = [
  { id: "api", Icon: Cable },
  { id: "data", Icon: Database },
  { id: "access", Icon: Users },
] as const;

export default function About() {
  const { about, back } = useProfileCopy();

  return (
    <>
      <a href="/" className="mb-3 inline-flex items-center gap-2 py-2 hover:underline">
        <ArrowLeft size={18} aria-hidden="true" /> {back}
      </a>
      <ProfileHero />
      <p className="mt-6 max-w-3xl text-lg leading-relaxed">{about.intro}</p>
      <section className="collection" aria-labelledby="services">
        <h2 id="services">{about.heading}</h2>
        <ul className="grid gap-3 md:grid-cols-3">
          {services.map(({ id, Icon }) => (
            <li key={id} className="rounded-2xl border border-(--line) bg-(--surface) p-5">
              <Icon className="section-icon mb-4" size={24} aria-hidden="true" />
              <h3 className="text-lg leading-tight font-bold">{about.services[id].title}</h3>
              <p className="mt-2 leading-relaxed text-(--muted)">{about.services[id].description}</p>
            </li>
          ))}
        </ul>
      </section>
      <LinkSection section={contactSection} />
      <p className="mt-4 max-w-2xl leading-relaxed text-(--muted)">{about.prompt}</p>
    </>
  );
}
