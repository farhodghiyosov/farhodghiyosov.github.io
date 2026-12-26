"use client";

import {
  BriefcaseBusiness, CalendarDays, ChevronDown, CodeXml, Download,
  FileText, FileType, GraduationCap, Landmark, Link2, MessagesSquare, UserRound,
} from "lucide-react";
import Image from "next/image";
import { LinkSection } from "../link-section";
import { profile } from "../profile";
import { ProfileHero } from "../profile-hero";
import { useLocale, useProfileCopy } from "../profile-shell";
import { brands, contactSection, github, linkedin, telegram } from "../social-links";
import styles from "./about.module.css";

const projectIcons = {
  portal: UserRound,
  gateway: MessagesSquare,
  products: Landmark,
};

const formats = [
  { format: "pdf", Icon: FileType },
  { format: "docx", Icon: FileText },
];

export default function About() {
  const locale = useLocale();
  const { about } = useProfileCopy();

  return (
    <>
      <ProfileHero headline={`${profile.role} | ${profile.languages}`}>
        <p className="max-w-2xl pt-3 leading-relaxed text-zinc-200">{about.intro}</p>
        <div className={styles.socials}>
          {[telegram, linkedin, github].map(({ brand, href }) => (
            <a key={brand} className={styles.social} href={href}>
              <Image src={brands[brand].icon} width={20} height={20} alt="" />
              {brands[brand].name}
            </a>
          ))}
          <a className={styles.social} href="/">
            <Link2 size={20} className="shrink-0" aria-hidden="true" />
            {about.allLinks}
          </a>
        </div>
      </ProfileHero>

      <section className={styles.resume} aria-labelledby="download">
        <h2 id="download" className="flex items-center gap-2.5">
          <Download className="section-icon shrink-0" size={20} aria-hidden="true" />
          {about.download}
        </h2>
        <div className="flex gap-2.5">
          {formats.map(({ format, Icon }) => (
            <a
              key={format}
              className={styles.file}
              data-format={format}
              href={`/cv/Farhod-Ghiyosov-${locale}.${format}`}
              aria-label={`${about.download} (${format.toUpperCase()})`}
              download
            >
              <Icon size={20} aria-hidden="true" />
              {format.toUpperCase()}
            </a>
          ))}
        </div>
      </section>

      <section className="collection" aria-labelledby="experience">
        <div className={styles.experience}>
          <h2 id="experience" className="flex items-center gap-2.5">
            <BriefcaseBusiness className="section-icon shrink-0" size={20} aria-hidden="true" />
            {about.work}
          </h2>
          <p className="flex items-center gap-2 text-sm text-(--muted)">
            <CalendarDays size={16} aria-hidden="true" /> {about.date}
          </p>
        </div>
        <div className="grid gap-2.5 min-[56rem]:grid-cols-3">
          {about.projects.map(({ id, title, description, stack }) => {
            const Icon = projectIcons[id];
            return (
              <article key={id} className={styles.project}>
                <div className="flex items-center gap-3">
                  <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
                  <h3 className="text-lg leading-tight font-bold tracking-tight">{title}</h3>
                </div>
                <p className="grow py-4 leading-relaxed text-(--muted)">{description}</p>
                <ul className="flex flex-wrap gap-1.5" lang="en" role="list">
                  {stack.split(" · ").map(tool => (
                    <li className="rounded-lg bg-(--selected) px-2 py-1 text-xs font-semibold" key={tool}>{tool}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <div className="mt-5 grid gap-2.5">
        <details className={styles.panel}>
          <summary>
            <CodeXml className="section-icon shrink-0" size={21} aria-hidden="true" />
            {about.skills}
            <ChevronDown className="ml-auto shrink-0" size={20} aria-hidden="true" />
          </summary>
          <p>{about.tools}</p>
          <p>{about.approach}</p>
        </details>
        <details className={styles.panel}>
          <summary>
            <GraduationCap className="section-icon shrink-0" size={21} aria-hidden="true" />
            {about.education}
            <ChevronDown className="ml-auto shrink-0" size={20} aria-hidden="true" />
          </summary>
          <p>{about.study}</p>
          <p>{about.languages}</p>
        </details>
      </div>
      <LinkSection section={contactSection} title={about.contact} />
    </>
  );
}
