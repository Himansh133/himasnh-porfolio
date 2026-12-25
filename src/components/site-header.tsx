import { Suspense } from "react";
import Link from "next/link";
import { ProfileIdentity } from "./profile-identity";
import { AvatarLink } from "./avatar-link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="container-narrow flex items-center justify-between pt-20 sm:pt-32">
      {/* The pathname isn't known while prerendering dynamic routes; fall back to a plain home link */}
      <Suspense
        fallback={
          <Link href="/" className="group flex items-center gap-3">
            <ProfileIdentity />
          </Link>
        }
      >
        <AvatarLink>
          <ProfileIdentity />
        </AvatarLink>
      </Suspense>
      <ThemeToggle />
    </header>
  );
}
