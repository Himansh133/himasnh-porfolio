import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ExperienceSection } from "@/components/experience-section";
import { CodingActivitySection } from "@/components/coding-activity-section";
import { PrismCanvas } from "@/components/prism-canvas";
import { ProjectList } from "@/components/projects-section";
import { projects, site } from "@/lib/site";

export const metadata = {
  ...pageMetadata(
    "/",
    `${site.name}, ${site.role}`,
    "Himanshu Kumar’s software engineering portfolio at himansh.tech. AI Engineer Intern at OriServe building LLM agents, backend systems and C++ tools.",
  ),
  verification: { google: "-5Af_f-VenzMtxKWg5aeeE244lqtKk6HB3V1mHSPCZ8" },
};

const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  image: `${site.url}/himanshu.jpg`,
  sameAs: [site.social.github, site.social.linkedin, site.social.x],
};

const website = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      alternateName: "himansh.tech",
      url: site.url,
      author: { "@id": person["@id"] },
    },
    {
      "@type": "ProfilePage",
      url: site.url,
      name: site.name,
      mainEntity: { "@id": person["@id"] },
      isPartOf: { "@id": `${site.url}/#website` },
    },
  ],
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
          <p className="max-w-[560px] text-[16px] leading-[1.5] tracking-[-0.01em] text-[var(--foreground)]">
            I build autonomous LLM agents and scalable backend systems. I&apos;m an AI
            Engineer Intern at OriServe, working at the intersection of natural language
            processing, real-time audio streaming and intelligent workflow automation.
            Last summer, I built C++ software to automate antenna testing at JV Micronics.
            I&apos;m also an open source contributor and a final-year engineering student
            at JIIT Noida.
          </p>
          <p className="max-w-[520px] text-[15px] text-[var(--muted)]">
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
        <Label><Link href="/experience" className="hover:underline">work</Link></Label>
        <ExperienceSection />
      </div>

      <div className="mt-16 sm:mt-20">
        <Label><Link href="/activity" className="hover:underline">activity</Link></Label>
        <CodingActivitySection />
      </div>
    </div>
  );
}
