"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { Art } from "./art";
import { play } from "./physics";
import {
  clamp,
  initial,
  isToy,
  limit,
  paper,
  stickers,
  toys,
  validate,
  visible,
  type Kind,
  type Piece,
  type Board,
} from "./model";

type Menu = "note" | "stickers" | "toys" | "help";
const shared = process.env.NODE_ENV === "development";
const key = "playground-v1";
const api = "/api/playground";
const paths = {
  note: "M4 4h16v11l-5 5H4z M15 20v-5h5 M8 9h8 M8 13h3",
  stickers: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M8 14q4 5 8 0 M9 9v1 M15 9v1",
  toys: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M3 12h18 M12 3v18 M6 5q8 7 0 14 M18 5q-8 7 0 14",
  gravity: "M12 3v13 M6 10l6 6 6-6 M4 21h16",
  undo: "M3 10l6-6 M3 10l6 6 M3 10h12a6 6 0 0 1 0 12",
  rotate: "M20 4v6h-6 M20 10a8 8 0 1 0 0 5",
  remove: "M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15 M10 10v7m4-7v7",
};
function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
type Change = { put: Piece[]; remove: string[] };

function newPiece(kind: Kind, text: string, color: number) {
  return validate({
    id: crypto.randomUUID(),
    kind,
    x: 0.33 + Math.random() * 0.34,
    y: 0.04 + Math.random() * 0.1,
    angle: kind === "clock" ? 0 : Math.random() * 18 - 9,
    text: kind === "note" ? text.trim() : "",
    color,
    expires: 0,
  });
}

export default function Playground() {
  const [board, setBoard] = useState<Board>(initial);
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState<Menu | null>(null);
  const [selected, select] = useState("");
  const [text, setText] = useState("");
  const [color, setColor] = useState(0);
  const [gravity, setGravity] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [undo, setUndo] = useState<(Change & { version: number }) | null>(null);
  const [motion, setMotion] = useState<Piece[]>([]);
  const area = useRef<HTMLDivElement>(null);
  const simulation = useRef<ReturnType<typeof play> | null>(null);
  const drag = useRef<{
    piece: Piece;
    startX: number;
    startY: number;
    x: number;
    y: number;
    time: number;
    vx: number;
    vy: number;
    current: Piece;
  } | null>(null);
  const saving = useRef(false);
  const choice = board.pieces.find((p) => p.id === selected);
  const stop = useCallback(() => {
    simulation.current?.();
    simulation.current = null;
    setMotion([]);
  }, []);

  useEffect(() => {
    let disposed = false,
      fetching = false;
    async function refresh() {
      if (fetching || saving.current || document.hidden) return;
      fetching = true;
      try {
        const next: Board = shared
          ? await (await fetch(api, { cache: "no-store" })).json()
          : (JSON.parse(localStorage.getItem(key) || "null") ?? initial());
        if (disposed || saving.current || drag.current || simulation.current) return;
        const pieces = visible(next, Date.now());
        setBoard((old) =>
          old.version > next.version || (old.version === next.version && pieces.length === old.pieces.length)
            ? old
            : { ...next, pieces },
        );
        setReady(true);
      } catch {
        if (!disposed) setReady(false);
      } finally {
        fetching = false;
      }
    }
    refresh();
    const timer = setInterval(refresh, 2200);
    window.addEventListener("storage", refresh);
    return () => {
      disposed = true;
      clearInterval(timer);
      simulation.current?.();
      window.removeEventListener("storage", refresh);
    };
  }, []);

  async function save(put: Piece[], remove: string[] = [], back = false) {
    stop();
    if (!ready || saving.current) return;
    const changed = new Set([...remove, ...put.map((p) => p.id)]);
    const keep = board.pieces.filter((p) => !changed.has(p.id));
    if (keep.length + put.length > limit) {
      setMessage("Board full. Remove a piece first.");
      return;
    }
    const prior = board.pieces.filter((p) => changed.has(p.id));
    saving.current = true;
    setPending(true);
    setMessage("");
    const next = { version: board.version + 1, pieces: [...keep, ...put] };
    setBoard(next);
    try {
      if (shared) {
        const response = await fetch(api, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ put, remove, version: board.version }),
        });
        if (response.status === 409) {
          setBoard(await response.json());
          setMessage("The board changed. Try again.");
          setUndo(null);
          return;
        }
        if (!response.ok) throw new Error();
        setBoard(await response.json());
      } else localStorage.setItem(key, JSON.stringify(next));
      setUndo(
        back
          ? null
          : {
              version: next.version,
              put: prior,
              remove: put.filter((p) => !prior.some((o) => o.id === p.id)).map((p) => p.id),
            },
      );
    } catch {
      setBoard(board);
      setMessage("Couldn’t save. Try again.");
    } finally {
      saving.current = false;
      setPending(false);
    }
  }

  function panel(next: Menu | null) {
    setMenu(next);
    select("");
    setMessage("");
    setText("");
    setColor(0);
  }
  function add(kind: Kind) {
    const piece = newPiece(kind, text, color);
    panel(null);
    select(piece.id);
    if (isToy(piece) && gravity) run([...board.pieces, piece], true, null);
    else save([piece]);
  }
  function run(pieces: Piece[], fall: boolean, launch: Parameters<typeof play>[3]) {
    stop();
    if (!pieces.some(isToy)) return;
    simulation.current = play(pieces, area.current!, fall, launch, setMotion, (final) => save(final));
  }
  function begin(event: PointerEvent<HTMLButtonElement>, p: Piece) {
    if (!event.isPrimary || event.button !== 0 || !ready || saving.current || drag.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    stop();
    panel(null);
    select(p.id);
    drag.current = {
      piece: p,
      startX: event.clientX,
      startY: event.clientY,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
      vx: 0,
      vy: 0,
      current: p,
    };
  }
  function move(event: PointerEvent<HTMLButtonElement>) {
    const d = drag.current,
      el = event.currentTarget;
    if (!d || !el.hasPointerCapture(event.pointerId)) return;
    const dt = Math.max(8, event.timeStamp - d.time);
    d.vx = ((event.clientX - d.x) * 16) / dt;
    d.vy = ((event.clientY - d.y) * 16) / dt;
    d.x = event.clientX;
    d.y = event.clientY;
    d.time = event.timeStamp;
    d.current = {
      ...d.piece,
      x: clamp(d.piece.x + (d.x - d.startX) / (area.current!.clientWidth - el.offsetWidth)),
      y: clamp(d.piece.y + (d.y - d.startY) / (area.current!.clientHeight - el.offsetHeight)),
    };
    setMotion([d.current]);
  }
  function end(event: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || !event.isPrimary) return;
    drag.current = null;
    const piece = d.current;
    if (piece === d.piece) return;
    const speed = Math.hypot(d.vx, d.vy);
    const toss = event.timeStamp - d.time < 90 && speed > 1.2;
    if (isToy(piece) && (gravity || toss)) {
      const scale = toss ? Math.min(1, 24 / speed) : 0;
      run(
        board.pieces.map((p) => (p.id === piece.id ? piece : p)),
        gravity,
        { id: piece.id, vx: d.vx * scale, vy: d.vy * scale },
      );
    } else save([piece]);
  }
  const items = [
    ...board.pieces.map((p) => motion.find((m) => m.id === p.id) ?? p),
    ...motion.filter((m) => !board.pieces.some((p) => p.id === m.id)),
  ];
  return (
    <div
      className="pg"
      onKeyDown={(e) => {
        if (e.key === "Escape") panel(null);
      }}
    >
      <div className="pg-top">
        <Link href="/">← home</Link>
        <span role="status">
          {message ||
            (!ready
              ? "connecting…"
              : pending
                ? "saving…"
                : shared
                  ? "shared board"
                  : "saved in this browser")}
        </span>
        <button aria-label="How to play" onClick={() => panel(menu === "help" ? null : "help")}>
          ?
        </button>
      </div>
      <div
        ref={area}
        className="pg-field"
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) panel(null);
        }}
      >
        <span aria-hidden="true" className="pg-toy pg-toy-size" />
        <div className="pg-heading">
          <h1>playground</h1>
          <svg viewBox="0 0 240 18" aria-hidden="true">
            <path
              d="M4 14Q91 -1 235 9Q103 6 49 16"
              stroke="currentColor"
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <p>leave a little something behind.</p>
        </div>
        {items.map((p) => (
          <button
            key={p.id}
            id={"pg-" + p.id}
            className={"pg-piece pg-" + p.kind + (isToy(p) ? " pg-toy" : "")}
            aria-label={p.kind === "note" ? "Note: " + p.text : p.kind}
            aria-pressed={selected === p.id}
            style={{
              left: p.x * 100 + "%",
              top: p.y * 100 + "%",
              transform: "translate(" + -p.x * 100 + "%," + -p.y * 100 + "%) rotate(" + p.angle + "deg)",
            }}
            onPointerDown={(event) => begin(event, p)}
            onPointerMove={move}
            onPointerUp={end}
            onPointerCancel={() => {
              drag.current = null;
              stop();
            }}
            onClick={(e) => {
              if (!e.detail) {
                panel(null);
                select(p.id);
              }
            }}
            onKeyDown={(e) => {
              if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
              e.preventDefault();
              select(p.id);
              save([
                {
                  ...p,
                  x: clamp(p.x + (e.key === "ArrowLeft" ? -0.04 : e.key === "ArrowRight" ? 0.04 : 0)),
                  y: clamp(p.y + (e.key === "ArrowUp" ? -0.04 : e.key === "ArrowDown" ? 0.04 : 0)),
                },
              ]);
            }}
          >
            <Art piece={p} />
          </button>
        ))}
      </div>
      <div className="pg-base">
        {menu && (
          <div className="pg-panel">
            <button className="pg-close" aria-label="Close panel" onClick={() => panel(null)}>
              ×
            </button>
            {menu === "help" ? (
              <>
                <strong>make yourself at home</strong>
                <p>
                  Drag anything, or select a piece and use the arrow keys. Flick a ball to throw it. Gravity
                  pulls toys down.
                </p>
                <p>
                  New notes last a week, stickers and clocks three days and toys twelve hours. The starter
                  pieces stay until removed.
                </p>
                <p>
                  {shared
                    ? "Everyone on this preview can move or remove pieces. Keep notes public-friendly."
                    : "Changes stay in this browser."}
                </p>
              </>
            ) : menu === "note" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (text.trim()) add("note");
                }}
              >
                <strong>leave a note</strong>
                <textarea
                  autoFocus
                  aria-label="Note text"
                  maxLength={80}
                  placeholder="write something…"
                  value={text}
                  onChange={(e) => setText(e.target.value.replace(/\n/g, " "))}
                />
                <div className="pg-row">
                  {paper.map((shade, i) => (
                    <button
                      key={shade}
                      aria-pressed={color === i}
                      type="button"
                      aria-label={["yellow", "pink", "blue", "green"][i]}
                      style={{ background: shade }}
                      onClick={() => setColor(i)}
                    />
                  ))}
                  <button type="submit" disabled={!ready || pending || !text.trim()}>
                    pin note
                  </button>
                </div>
              </form>
            ) : (
              <>
                <strong>{menu === "toys" ? "toys & widgets" : "pick a sticker"}</strong>
                <div className="pg-options">
                  {(menu === "toys" ? ([...toys, "clock"] as const) : stickers).map((kind) => (
                    <button
                      key={kind}
                      aria-label={"Add " + kind}
                      disabled={!ready || pending}
                      onClick={() => add(kind)}
                    >
                      <Art piece={{ kind }} />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
        {choice && !menu && (
          <div className="pg-edit">
            {choice.kind !== "clock" && (
              <button disabled={pending} onClick={() => save([{ ...choice, angle: choice.angle + 30 }])}>
                <Icon name="rotate" />
                rotate
              </button>
            )}
            <button
              disabled={pending}
              onClick={() => {
                select("");
                save([], [choice.id]);
              }}
            >
              <Icon name="remove" />
              remove
            </button>
            <button onClick={() => select("")}>done</button>
          </div>
        )}
        <div className="pg-tools" role="group" aria-label="Board tools">
          {(["note", "stickers", "toys"] as const).map((name) => (
            <button
              key={name}
              aria-pressed={menu === name}
              onClick={() => panel(menu === name ? null : name)}
            >
              <Icon name={name} />
              {name}
            </button>
          ))}
          <i />
          <button
            disabled={pending || !ready}
            aria-pressed={gravity}
            onClick={() => {
              panel(null);
              setGravity(!gravity);
              if (!gravity) run(board.pieces, true, null);
              else stop();
            }}
          >
            <Icon name="gravity" />
            gravity
          </button>
          <button
            disabled={undo?.version !== board.version || pending}
            onClick={() => {
              if (undo) {
                panel(null);
                save(undo.put, undo.remove, true);
              }
            }}
          >
            <Icon name="undo" />
            undo
          </button>
        </div>
      </div>
    </div>
  );
}
