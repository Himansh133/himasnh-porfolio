import Image from "next/image";
import { site } from "@/lib/site";

export function ProfileIdentity() {
  return (
    <>
      <span className="relative z-10 block size-10 shrink-0 overflow-hidden rounded-full bg-[var(--tag-bg)]">
        <Image
          src="/himanshu.jpg"
          alt=""
          fill
          priority
          sizes="40px"
          className="object-cover object-[center_20%]"
        />
      </span>
      <span className="relative z-10 leading-tight whitespace-nowrap">
        <span className="block text-[14px] font-medium text-[var(--foreground)]">
          {site.name}
        </span>
        <span className="block text-[13px] text-[var(--muted-light)]">{site.role}</span>
      </span>
    </>
  );
}
