import Link from "next/link";
import { ExperienceSection } from "@/components/experience-section";
import { CodingActivitySection } from "@/components/coding-activity-section";
import { PrismCanvas } from "@/components/prism-canvas";
import { ProjectList } from "@/components/projects-section";
import { projects, site } from "@/lib/site";

export const metadata = {
  alternates: { canonical: site.url },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.siteName,
  alternateName: "himansh.tech",
  url: site.url,
  author: {
    "@type": "Person",
    name: site.name,
    sameAs: [site.social.github, site.social.linkedin],
  },
};

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-6 text-[11px] text-[var(--muted-light)]">{children}</p>;
}

export default function Home() {
  const featured = projects.filter((project) => project.featured);

  return (
    <div className="container-narrow">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, '\\u003c') }}
      />
      <section className="pt-16 sm:pt-24">
        <div className="flex flex-col gap-5">
          <p className="max-w-[560px] text-[17px] leading-[1.4] tracking-[-0.01em] text-[var(--foreground)] sm:text-[19px]">
            I build autonomous LLM agents, scalable backends and C++ tools that drive real
            hardware. This summer I wrote the software JV Micronics now uses to run its
            antenna tests. I’m an{" "}
            <Link href="/opensource" className="underline underline-offset-4 hover:text-[var(--accent)]">
              open source contributor
            </Link>{" "}
            to Nanocoder, Kokoro-FastAPI and Corsair (YC W25). I’m in my final year at JIIT Noida.
          </p>
          <p className="max-w-[520px] text-[var(--muted)]">
            I like systems that are fast and can&apos;t lie to you.{" "}
            <em className="text-[var(--foreground)]">
              Deterministic where it matters, intelligent where it helps.
            </em>
          </p>
        </div>
      </section>

      <div className="mt-10 sm:mt-14">
        <PrismCanvas />
      </div>

      <div className="mt-10 sm:mt-14">
        <Label>things i&apos;ve built</Label>
        <ProjectList projects={featured} />
        <Link
          href="/projects"
          className="mt-8 inline-block text-[13px] text-[var(--muted-light)] transition-colors hover:text-[var(--foreground)]"
        >
          All projects →
        </Link>
      </div>

      <div className="mt-16 sm:mt-20">
        <Label>work</Label>
        <ExperienceSection />
      </div>

      <div className="mt-16 sm:mt-20">
        <Label>activity</Label>
        <CodingActivitySection />
      </div>
    </div>
  );
}
