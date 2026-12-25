import Link from "next/link";
import { ExternalArrow } from "@/components/external-arrow";

export const metadata = {
  title: "Open source",
  description: "Himanshu Kumar’s open source contributions to Nanocoder, Kokoro-FastAPI and Corsair.",
};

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
  stack: string[];
}

const contributions: Contribution[] = [
  {
    project: "Nanocoder",
    number: 2616,
    title: "Restore edits from subfolder checkpoints",
    date: "Dec 2026",
    status: "Merged",
    summary: "Fixed checkpoints that missed uncommitted edits when Nanocoder started in a subfolder. The fix also covers staged files before the first Git commit.",
    stack: ["TypeScript", "Git"],
  },
  {
    project: "Nanocoder",
    number: 2424,
    title: "Work across multiple directories",
    date: "Nov 2026",
    status: "Merged",
    summary: "Added trusted working directories with optional read-only access. Tools, search and file completion can now use those folders without changing the project root.",
    stack: ["TypeScript", "CLI"],
  },
  {
    project: "Corsair",
    number: 1893,
    title: "Sync GitLab deletions",
    date: "Nov 2026",
    status: "Merged",
    summary: "Fixed a bug that left stale records in Corsair after users deleted issues, merge requests or projects in GitLab.",
    stack: ["TypeScript", "GitLab API", "Jest"],
  },
  {
    project: "Corsair",
    number: 1892,
    title: "Remove deleted Trello cards and boards",
    date: "Nov 2026",
    status: "Merged",
    summary: "Updated Corsair to remove local records when users delete Trello cards or boards. Previously, it marked them as archived.",
    stack: ["TypeScript", "Trello API", "Jest"],
  },
  {
    project: "Corsair",
    number: 1828,
    issue: 1827,
    title: "Turbot Pipes plugin",
    date: "Nov 2026",
    status: "Merged",
    summary: "Proposed and built a plugin covering 170 Turbot Pipes API operations across 16 resource groups, with local database schemas, error handling and tests.",
    stack: ["TypeScript", "Jest", "REST"],
  },
  {
    project: "Kokoro-FastAPI",
    number: 577,
    title: "Adjust speech speed while preserving pitch",
    date: "Oct 2026",
    status: "Open",
    summary: "Proposed a continuous FFmpeg filter that adjusts speech tempo across audio chunks while keeping pauses and word timestamps in sync. Added optional volume normalization for quieter voices.",
    stack: ["Python", "FastAPI", "FFmpeg"],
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
      <h1 className="mt-8 text-[19px] font-medium tracking-[-0.01em] text-[var(--foreground)]">Open source</h1>
      <p className="mt-2 mb-10 text-[var(--muted)]">
        I’m an open source contributor to Nanocoder, Kokoro-FastAPI and Corsair (YC W25).
      </p>

      <div className="flex flex-col gap-10">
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
            <p className="mt-3 text-[13px] text-[var(--muted-light)]">{pr.stack.join(" · ")}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
