import Link from "next/link";
import { siGithub, siX } from "simple-icons";
import { site } from "@/lib/site";

const socials = [
  { label: "GitHub", href: site.social.github, path: siGithub.path, brand: "group-hover:bg-[#181717] group-focus-visible:bg-[#181717]" },
  { label: "X", href: site.social.x, path: siX.path, brand: "group-hover:bg-black group-focus-visible:bg-black" },
  {
    label: "LinkedIn",
    href: site.social.linkedin,
    brand: "group-hover:bg-[#0a66c2] group-focus-visible:bg-[#0a66c2]",
    path: "M3 8h4v13H3z M5 2a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 0 1 5 2 M10 8h4v1.8C15 8.4 16.3 7.7 18 7.7c3 0 4.5 1.9 4.5 5.6V21h-4.2v-7c0-1.8-.6-2.7-2-2.7-1.5 0-2.2 1.1-2.2 3V21H10z",
  },
];

export function Footer() {
  return (
    <footer className="container-narrow mt-12 pb-8 sm:mt-16">
      <div className="border-t border-[var(--border)] pt-5">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="footer-email">
            <p className="text-[10px] leading-none text-[var(--muted-light)]">if you like writing emails:</p>
            <a
              href={site.social.email}
              className="mt-2.5 inline-flex min-h-11 items-center border-b border-[var(--border)] pb-0.5 text-[12px] text-[var(--muted)] transition-colors hover:border-[var(--muted-light)] hover:text-[var(--foreground)]"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label="Social profiles" className="footer-socials flex flex-wrap items-center">
            <span className="mr-1 whitespace-nowrap text-[13px] leading-none text-[var(--muted)]">
              Follow me on
            </span>
            <div className="flex">
              {socials.map(({ label, href, path, brand }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="group inline-flex size-11 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-1"
                >
                  <span className={`inline-flex size-4 items-center justify-center rounded-[2px] bg-[var(--foreground)] text-[var(--background)] transition-colors group-hover:text-white group-focus-visible:text-white ${brand}`}>
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-3">
                      <path d={path} />
                    </svg>
                  </span>
                </a>
              ))}
            </div>
          </nav>
        </div>

        <Link
          href="/terminal"
          className="ml-auto mt-3 flex min-h-11 w-fit items-center text-[13px] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
        >
          CLI
        </Link>
      </div>
    </footer>
  );
}
