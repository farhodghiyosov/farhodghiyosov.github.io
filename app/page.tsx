"use client";

import { LinkSection } from "./link-section";
import { profile } from "./profile";
import { ProfileHero } from "./profile-hero";
import { useProfileCopy } from "./profile-shell";
import { socialSections } from "./social-links";

export default function HomePage() {
  const copy = useProfileCopy();

  return (
    <>
      <ProfileHero headline={profile.headline} aboutLabel={copy.about.label} />
      {socialSections.map(section => <LinkSection key={section.id} section={section} />)}
    </>
  );
}
