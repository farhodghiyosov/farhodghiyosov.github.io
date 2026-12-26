"use client";

import Image from "next/image";
import { BookOpen, MessageCircle, Radio, Send } from "lucide-react";
import type { CSSProperties } from "react";
import { useProfileCopy } from "./profile-shell";
import { brands, type SocialSection } from "./social-links";

const sectionIcons = {
  contact: Send,
  profiles: MessageCircle,
  channels: Radio,
  "work-and-learning": BookOpen,
};

export function LinkSection({ section, title }: { section: SocialSection; title?: string }) {
  const copy = useProfileCopy();
  const { id, links } = section;
  const SectionIcon = sectionIcons[id];

  return (
    <section className="collection" aria-labelledby={id}>
      <h2 id={id} className="flex items-center gap-2.5">
        <SectionIcon className="section-icon shrink-0" size={20} aria-hidden="true" />
        {title ?? copy.sections[id]}
      </h2>
      <ul role="list" className={`grid grid-cols-2 gap-2.5 ${id === "contact" ? "min-[56rem]:grid-cols-4" : "min-[48rem]:grid-cols-3"}`}>
        {links.map(({ brand, href, detail }) => {
          const { name, icon, color } = brands[brand];
          return (
            <li key={href}>
              <a className="social-link" href={href}>
                <span
                  className="brand-icon"
                  style={{ "--brand": color } as CSSProperties}
                  aria-hidden="true"
                >
                  <Image src={icon} alt="" width={22} height={22} />
                </span>
                <span className="min-w-0">
                  <span className="network">{name}</span>
                  {detail && <span className="detail">{copy.details[detail]}</span>}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
