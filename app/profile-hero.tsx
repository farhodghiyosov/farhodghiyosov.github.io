import Image from "next/image";
import { profile } from "./profile";

export function ProfileHero() {
  return (
    <header className="profile">
      <Image className="avatar" src="/profile.webp" alt="" width={600} height={600} preload />
      <div lang="en">
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
      </div>
    </header>
  );
}
