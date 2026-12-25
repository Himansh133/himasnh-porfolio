"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./terminal.css";
import { oriServe } from "@/lib/site";

interface CommandLog {
  id: number;
  command: string;
  output: React.ReactNode;
}

export default function TerminalPage() {
  const router = useRouter();
  const [minimized, setMinimized] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: 1,
      command: "welcome",
      output: (
        <div className="space-y-1 text-[#91caff]">
          <p className="font-bold">Welcome to Himanshu’s portfolio.</p>
          <p className="text-[#c2c9d6]">
            Type &apos;<span className="text-[#91caff] font-bold">help</span>&apos; to view all available commands.
          </p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const stream = streamRef.current;
    if (stream) stream.scrollTop = stream.scrollHeight;
  }, [logs, expanded, minimized]);

  useEffect(() => {
    (minimized ? restoreRef.current : inputRef.current)?.focus();
  }, [minimized]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let response: React.ReactNode;

    switch (cmd) {
      case "help":
        response = (
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="text-[#91caff] font-semibold">Available commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-[#c2c9d6]">
              <div><span className="text-[#91caff] font-mono">about</span> : Brief biography</div>
              <div><span className="text-[#91caff] font-mono">skills</span> : Technical capabilities</div>
              <div><span className="text-[#91caff] font-mono">projects</span> : Shipped applications</div>
              <div><span className="text-[#91caff] font-mono">experience</span> : Work &amp; Open Source</div>
              <div><span className="text-[#91caff] font-mono">socials</span> : Profiles &amp; handles</div>
              <div><span className="text-[#91caff] font-mono">contact</span> : Email &amp; phone</div>
              <div><span className="text-[#91caff] font-mono">resume</span> : Download resume PDF</div>
              <div><span className="text-[#91caff] font-mono">clear</span> : Clear screen</div>
              <div><span className="text-[#91caff] font-mono">exit</span> : Back to portfolio</div>
            </div>
          </div>
        );
        break;

      case "about":
        response = (
          <div className="space-y-1.5 text-xs sm:text-sm text-neutral-200">
            <p className="font-semibold text-white">Himanshu Kumar</p>
            <p>{oriServe.role} at {oriServe.company} (B.Tech ECE-CS, 2027 at JIIT Noida).</p>
            <p>
              Specializing in C++17 test automation, autonomous LLM agent pipelines, and high-performance backend APIs.
            </p>
            <p className="text-[#c2c9d6]">
              Automated antenna tests at JV Micronics. Open Source Contributor to Nanocoder, Kokoro-FastAPI and Corsair (YC W25).
            </p>
          </div>
        );
        break;

      case "skills":
        response = (
          <div className="space-y-1.5 text-xs sm:text-sm text-neutral-200">
            <p className="text-[#91caff] font-semibold">Core Competencies:</p>
            <p>• Languages: C++, C, Python, TypeScript, SQL, Bash</p>
            <p>• Frameworks: FastAPI, React.js, Qt6, Next.js, LangChain</p>
            <p>• AI / ML: Gemini API, LLM Agents, Tool-Calling, RAG</p>
            <p>• Cloud &amp; DevOps: Docker, GitHub Actions, AWS, OCI Certified, Linux</p>
            <p>• Hardware: SCPI / GPIB Protocols, Keysight VNA VISA</p>
          </div>
        );
        break;

      case "projects":
        response = (
          <div className="space-y-2 text-xs sm:text-sm text-neutral-200">
            <div>
              <p className="text-[#91caff] font-semibold">1. Revenue Rescue Agent (Sep 2026)</p>
              <p className="text-[#c2c9d6]">
                Autonomous AI agent (Gemini, 5 tools) that recovers invoices with deterministic discount floors and Razorpay payment links.
              </p>
            </div>
            <div>
              <p className="text-[#91caff] font-semibold">2. GitHub Commit Explorer (Aug 2026 : hyperSprint 2026 Winner)</p>
              <p className="text-[#c2c9d6]">
                Natural-language Git explorer with parallel API fetching and calendar failover.
              </p>
            </div>
            <div>
              <p className="text-[#91caff] font-semibold">3. FieldFox RF Measurement Suite (May 2026)</p>
              <p className="text-[#c2c9d6]">
                C++17/Qt6 automation tool driving Keysight FieldFox VNA, automating full antenna sweeps.
              </p>
            </div>
          </div>
        );
        break;

      case "experience":
        response = (
          <div className="space-y-2 text-xs sm:text-sm text-neutral-200">
            <div>
              <p className="text-[#91caff] font-semibold">
                {oriServe.role} @ {oriServe.company} ({oriServe.period})
              </p>
              <p className="text-[#c2c9d6]">{oriServe.summary}</p>
            </div>
            <div>
              <p className="text-[#91caff] font-semibold">
                Software Engineering Intern @ JV Micronics (May 2026 - July 2026)
              </p>
              <p className="text-[#c2c9d6]">
                C++17, Qt6, SCPI, GPIB • Automated RF test runs end to end.
              </p>
            </div>
            <div>
              <p className="text-[#91caff] font-semibold">
                Open Source Contributor (Oct – Dec 2026)
              </p>
              <p className="text-[#c2c9d6]">
                Merged: Nanocoder #2616, #2424 and Corsair #1828, #1893, #1892. Open: Kokoro-FastAPI #577.
              </p>
            </div>
          </div>
        );
        break;

      case "socials":
        response = (
          <div className="space-y-1 text-xs sm:text-sm text-neutral-200">
            <p>• GitHub: https://github.com/Himansh133</p>
            <p>• LinkedIn: https://linkedin.com/in/himanshu-kumar-8686aa2a1</p>
            <p>• LeetCode: https://leetcode.com/u/UM00P4fvdz (1700+ Rating, 500+ solved)</p>
            <p>• Codeforces: https://codeforces.com/profile/himanshuCodes (Pupil)</p>
          </div>
        );
        break;

      case "contact":
        response = (
          <div className="space-y-1 text-xs sm:text-sm text-neutral-200">
            <p>• Email: himanshu3836@gmail.com</p>
            <p>• Phone: +91 9110058109</p>
            <p>• Location: Noida / Faridabad, India</p>
          </div>
        );
        break;

      case "resume": {
        const link = document.createElement("a");
        link.href = "/himanshu_resume.pdf";
        link.download = "himanshu_resume.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
        response = <p className="text-[#91caff]">Starting resume download...</p>;
        break;
      }

      case "exit":
        router.push("/");
        response = <p className="text-neutral-400">Redirecting to home...</p>;
        break;

      case "clear":
        setLogs([]);
        setInput("");
        return;

      default:
        response = (
          <p className="text-[#91caff]">
            Command not recognized: &apos;{cmd}&apos;. Type &apos;help&apos; for list of valid commands.
          </p>
        );
        break;
    }

    setLogs((prev) => [
      ...prev,
      {
        id: Date.now(),
        command: input,
        output: response,
      },
    ]);
    setInput("");
  };

  const zoomLabel = expanded ? "Restore window" : "Maximize terminal";
  const prompt = (
    <span className="shrink-0 text-[#83e7c0]">
      himanshu<span className="hidden sm:inline">@portfolio</span> <span className="text-[#91caff]">~</span> %
    </span>
  );

  return (
    <div
      className="container-narrow terminal-area"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          if (minimized) setMinimized(false);
          else setExpanded(false);
        }
      }}
    >
      <section
        aria-label="Portfolio terminal"
        className="terminal-window"
        data-expanded={expanded}
        hidden={minimized}
      >
        <div className="terminal-bar" onDoubleClick={() => setExpanded(!expanded)}>
          <div className="terminal-controls" onDoubleClick={(event) => event.stopPropagation()}>
            <Link href="/" aria-label="Close terminal" title="Close terminal">
              <span className="bg-[#ff5f57]">×</span>
            </Link>
            <button aria-label="Minimize terminal" title="Minimize terminal" onClick={() => setMinimized(true)}>
              <span className="bg-[#febc2e]">−</span>
            </button>
            <button aria-label={zoomLabel} title={zoomLabel} onClick={() => setExpanded(!expanded)}>
              <span className="bg-[#28c840]">
                <svg viewBox="0 0 10 10" width="8" height="8" fill="currentColor" aria-hidden="true">
                  <path d={expanded ? "M4 0v4H0z M6 10V6h4z" : "M1 6V1h5z M9 4v5H4z"} />
                </svg>
              </span>
            </button>
          </div>
          <span className="flex items-center gap-1.5">
            <svg width="16" height="14" viewBox="0 0 16 14" aria-hidden="true">
              <path fill="#62ade5" d="M0 2Q0 1 1 1H6L8 3H15Q16 3 16 4V12Q16 13 15 13H1Q0 13 0 12Z" />
              <rect y="4" width="16" height="9" rx="1" fill="#93d5ff" />
            </svg>
            himanshu — zsh
          </span>
        </div>
        <div
          ref={streamRef}
          className="terminal-stream"
          onClick={(e) => {
            if (!window.getSelection()?.toString() && !(e.target as Element).closest("a, input")) {
              inputRef.current?.focus();
            }
          }}
        >
          <div role="log" aria-label="Command history" className="space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="space-y-1">
                <div>{prompt} {log.command}</div>
                {log.output}
              </div>
            ))}
          </div>
          <form onSubmit={handleCommand} className="mt-3 flex items-baseline gap-2">
            {prompt}
            <input
              ref={inputRef}
              aria-label="Terminal command"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-base caret-[#83e7c0] outline-none sm:text-sm"
            />
          </form>
        </div>
      </section>
      {minimized && (
        <button
          ref={restoreRef}
          onClick={() => setMinimized(false)}
          aria-label="Restore terminal"
          className="terminal-restore inline-flex min-h-11 items-center gap-2 text-[13px] text-[var(--muted)] hover:text-[var(--foreground)]"
        >
          <span aria-hidden="true" className="rounded-md bg-[#14171f] px-1.5 py-1 font-mono text-[#83e7c0]">&gt;_</span>
          CLI
        </button>
      )}
    </div>
  );
}
