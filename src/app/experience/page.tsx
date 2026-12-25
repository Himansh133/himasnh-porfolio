import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ExperienceSection } from "@/components/experience-section";

export const metadata = pageMetadata(
  "/experience",
  "Engineering Experience",
  "Himanshu Kumar’s AI engineering internship at OriServe, work at JV Micronics and open source contributions to Nanocoder, Kokoro-FastAPI and Corsair.",
);

export default function ExperiencePage() {
  return (
    <div className="container-narrow py-12">
      {/* Back to Home Link */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
        >
          <span>←</span>
          <span>Back to Home</span>
        </Link>
      </div>

      <ExperienceSection />
      <nav aria-label="More about my work" className="mt-8 flex gap-5 text-[13px] text-[var(--muted)]">
        <Link href="/resume" className="hover:text-[var(--foreground)]">Résumé →</Link>
        <Link href="/stack" className="hover:text-[var(--foreground)]">Tech stack →</Link>
      </nav>
    </div>
  );
}
