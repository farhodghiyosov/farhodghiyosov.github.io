"use client";

import Image from "next/image";
import { ArrowLeft, Download } from "lucide-react";
import { profile } from "../profile";
import { useProfileCopy } from "../profile-shell";
import { brands } from "../social-links";

export default function WeChatCard() {
  const { wechat, details } = useProfileCopy();
  return (
    <div className="mx-auto max-w-md">
      <a href="/#contact" className="mb-3 inline-flex items-center gap-2 py-2 hover:underline">
        <ArrowLeft size={18} aria-hidden="true" /> {wechat.back}
      </a>
      <section className="rounded-3xl border border-(--line) bg-(--surface) p-5 text-center sm:p-7">
        <h1 className="flex items-center justify-center gap-2 text-2xl font-bold">
          <Image src={brands.wechat.icon} width={30} height={30} alt="" /> WeChat
        </h1>
        <p className="mt-1 font-medium">{profile.name}</p>
        {/* Show the 660px square around the code while keeping the original card for downloads. */}
        <div className="mx-auto my-4 aspect-square max-w-xs overflow-hidden rounded-2xl bg-white">
          <Image
            src="/wechat.jpg"
            alt={`${details.qr} WeChat — ${profile.name}`}
            width={820}
            height={1214}
            loading="eager"
            className="relative -top-[48.79%] -left-[12.12%] w-[124.24%] max-w-none"
          />
        </div>
        <p className="text-sm leading-relaxed text-(--muted)">{wechat.scan}</p>
        <a href="/wechat.jpg" download="Farhod-Ghiyosov-WeChat.jpg"
          className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-3 font-semibold text-white hover:bg-emerald-800">
          <Download size={18} aria-hidden="true" /> {wechat.save}
        </a>
      </section>
    </div>
  );
}
