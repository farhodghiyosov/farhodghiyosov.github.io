import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { profile } from "./profile";

export function ProfileHero({ aboutLabel, children, headline = profile.role }: {
  aboutLabel?: string;
  children?: ReactNode;
  headline?: string;
}) {
  return (
    <header className="profile">
      <Image className="avatar" src="/profile.webp" alt="" width={600} height={600} preload />
      <div>
        <h1 lang="en">{profile.name}</h1>
        <p className="role text-pretty" lang="en">{headline}</p>
        {children}
        {aboutLabel && (
          <a href="/about/" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-200">
            {aboutLabel} <ArrowRight size={17} aria-hidden="true" />
          </a>
        )}
      </div>
    </header>
  );
}
