import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { OpenSourceSummary } from "@/components/experience-section";
import { openSource } from "@/lib/site";
import { ExternalArrow } from "@/components/external-arrow";

export const metadata = pageMetadata(
  "/opensource",
  openSource.title,
  "Himanshu Kumar’s open source contributions to Nanocoder, Kokoro-FastAPI and Corsair.",
);

const repos = {
  Nanocoder: "https://github.com/Nano-Collective/nanocoder",
  "Kokoro-FastAPI": "https://github.com/remsky/Kokoro-FastAPI",
  Corsair: "https://github.com/corsairdev/corsair",
};

interface Contribution {
  project: keyof typeof repos;
  issue?: number;
  number: number;
  title: string;
  date: string;
  status: "Merged" | "Open";
  summary: string;
}

const contributions: Contribution[] = [
  {
    project: "Nanocoder",
    number: 2616,
    title: "Restore edits from subfolder checkpoints",
    date: "Dec 2026",
    status: "Merged",
    summary: "Restored uncommitted edits and staged files, even before the first commit.",
  },
  {
    project: "Nanocoder",
    number: 2424,
    title: "Work across multiple directories",
    date: "Nov 2026",
    status: "Merged",
    summary: "Added trusted folders with optional read-only access for tools and search.",
  },
  {
    project: "Corsair",
    number: 1893,
    title: "Sync GitLab deletions",
    date: "Nov 2026",
    status: "Merged",
    summary: "Removed stale records when users deleted GitLab issues, merge requests or projects.",
  },
  {
    project: "Corsair",
    number: 1892,
    title: "Remove deleted Trello cards and boards",
    date: "Nov 2026",
    status: "Merged",
    summary: "Fixed a sync bug that treated deleted Trello cards and boards as archived.",
  },
  {
    project: "Corsair",
    number: 1828,
    issue: 1827,
    title: "Turbot Pipes plugin",
    date: "Nov 2026",
    status: "Merged",
    summary: "Implemented 170 API operations across 16 resource groups.",
  },
  {
    project: "Kokoro-FastAPI",
    number: 577,
    title: "Adjust speech speed while preserving pitch",
    date: "Oct 2026",
    status: "Open",
    summary: "Proposed FFmpeg speed controls that preserve pitch and timing, with optional volume normalization.",
  },
];

export default function OpenSourcePage() {
  return (
    <div className="container-narrow rise pt-12">
      <Link
        href="/"
        className="text-[13px] text-[var(--muted-light)] transition-colors hover:text-[var(--foreground)]"
      >
        ← home
      </Link>
      <div className="mt-8">
        <OpenSourceSummary detail />
      </div>

      <div className="mt-10 flex flex-col gap-8">
        {contributions.map((pr) => (
          <article key={pr.project + pr.number}>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[var(--foreground)]">
                <a
                  href={`${repos[pr.project]}/pull/${pr.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]"
                >
                  {pr.title}
                  <ExternalArrow />
                </a>
              </h2>
              <span className="shrink-0 text-[var(--muted-light)] tabular-nums">{pr.date}</span>
            </div>
            <p className="text-[var(--muted-light)]">
              <a href={repos[pr.project]} className="hover:text-[var(--accent)]">{pr.project}</a>
              {" "}#{pr.number} · {pr.status}
              {pr.issue && (
                <a href={`${repos[pr.project]}/issues/${pr.issue}`} className="hover:text-[var(--accent)]">
                  {" "}· Proposal #{pr.issue}
                </a>
              )}
            </p>
            <p className="mt-2.5 text-[var(--muted)]">{pr.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
