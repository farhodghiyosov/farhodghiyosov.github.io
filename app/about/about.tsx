"use client";

import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import { profile } from "../profile";
import { useLocale, useProfileCopy } from "../profile-shell";
import { brands, contactSection, github, linkedin, telegram } from "../social-links";

export default function About() {
  const locale = useLocale();
  const { about } = useProfileCopy();

  return (
    <>
      <header className="flex flex-col-reverse items-start gap-5 border-t border-(--line) py-8 md:flex-row md:items-center md:justify-between md:gap-10 md:py-12">
        <div>
          <p className="font-bold text-(--accent)" lang="en">{profile.role} · Go &amp; Python</p>
          <h1 className="tracking-[-.055em]" lang="en">{profile.name}</h1>
          <p className="max-w-xl text-lg leading-relaxed text-(--muted)">{about.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {[telegram, linkedin, github].map(({ brand, href }) => (
              <a key={brand} className="profile-action" href={href}>
                {brands[brand].name} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 text-sm font-semibold">
            <span className="flex items-center gap-2">
              <Download size={16} aria-hidden="true" /> {about.download}
            </span>
            {["pdf", "docx"].map(format => (
              <a key={format} className="profile-link" href={`/cv/Farhod-Ghiyosov-${locale}.${format}`} download>
                {format.toUpperCase()}
              </a>
            ))}
          </div>
        </div>
        <Image className="w-26 shrink-0 rounded-2xl md:w-[28%] md:rounded-3xl" src="/profile.webp" alt="" width={600} height={600} preload />
      </header>
      <section aria-labelledby="experience">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-(--selected) p-4 sm:px-6 sm:py-5">
          <h2 id="experience" className="text-2xl sm:text-3xl">{about.work}</h2>
          <p className="text-sm text-(--muted) sm:text-base">{about.date}</p>
        </div>
        {about.projects.map(project => (
          <article key={project.title} className="grid gap-3 border-b border-(--line) py-6 md:grid-cols-[30%_1fr] md:gap-12">
            <div>
              <h3 className="mb-2 text-xl leading-tight font-bold tracking-tight">{project.title}</h3>
              <p className="font-mono text-sm font-semibold text-(--accent)" lang="en">{project.stack}</p>
            </div>
            <p className="leading-relaxed text-(--muted)">{project.description}</p>
          </article>
        ))}
      </section>
      <details>
        <summary>{about.skills}</summary>
        <p>{about.tools}</p>
        <p>{about.approach}</p>
      </details>
      <details>
        <summary>{about.education}</summary>
        <p>{about.study}</p>
        <p>{about.languages}</p>
      </details>
      <footer className="mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <h2 className="text-lg">{about.contact}</h2>
        <div className="flex flex-wrap gap-x-5">
          {contactSection.links.map(({ brand, href }) => (
            <a key={brand} className="profile-link" href={href}>
              {brands[brand].name} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
      </footer>
    </>
  );
}
