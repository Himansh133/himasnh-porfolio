import { useSyncExternalStore } from "react";
import { paper, type Piece } from "./model";

function subscribe(tick: () => void) {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
}

function Clock() {
  const minutes = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 60000),
    () => 0,
  );
  const date = new Date(minutes * 60000);
  const hour = minutes ? date.getHours() : 10;
  const minute = minutes ? date.getMinutes() : 10;
  return (
    <svg viewBox="0 0 100 100" className="pg-clockface" aria-hidden="true">
      <circle cx="50" cy="50" r="47" fill="#fffbef" stroke="#30383b" strokeWidth="6" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M50 11v6" transform={`rotate(${i * 30} 50 50)`} stroke="#30383b" strokeWidth="2.6" />
      ))}
      <g stroke="#30383b" strokeLinecap="round">
        <path d="M50 50V28" strokeWidth="5" transform={`rotate(${hour * 30 + minute / 2} 50 50)`} />
        <path d="M50 50V20" strokeWidth="3" transform={`rotate(${minute * 6} 50 50)`} />
      </g>
      <circle cx="50" cy="50" r="4" fill="#e44b32" />
    </svg>
  );
}

export function Art({ piece }: { piece: Pick<Piece, "kind"> & Partial<Pick<Piece, "color" | "text">> }) {
  const { kind, color = 0, text = "" } = piece;
  if (kind === "clock") return <Clock />;
  if (kind === "note")
    return (
      <span
        className={text.length > 45 ? "pg-paper pg-small" : "pg-paper"}
        style={{ background: paper[color] }}
      >
        {text}
      </span>
    );
  if (kind === "stamp")
    return (
      <span className="pg-stamp">
        <svg viewBox="0 0 100 124" aria-hidden="true">
          <rect width="100" height="124" fill="#f6d8b1" />
          <circle cx="62" cy="40" r="22" fill="#e65036" />
          <path d="M0 59L17 35 38 56 64 24 100 63V112H0" fill="#496d94" />
          <path d="M36 58L64 24 82 44 65 38 59 44 57 38Z" fill="#fffae4" />
          <path d="M0 56Q36 80 100 59V110H0" fill="#213f61" />
          <path d="M0 74H100V112H0" fill="#80b6cb" />
          <path d="M42 76H88M54 80H76M49 84H69M57 88H80M56 92H68" stroke="#fff1ca" strokeWidth="2" />
          <path d="M0 80Q26 85 47 104L0 106M100 81L74 104H100" fill="#163a43" />
          <path
            d="M7 19q4 -2 8 2 2 -6 7 -6m0 11q4 -2 7 1 2 -5 7 -5"
            stroke="#163a43"
            strokeWidth="1.8"
            fill="none"
          />
          <rect y="102" width="100" height="22" fill="#203a56" />
          <text
            x="50"
            y="117"
            textAnchor="middle"
            fill="#fff4ce"
            fontSize="11"
            letterSpacing="2"
            fontFamily="monospace"
          >
            HIMALAYA
          </text>
        </svg>
      </span>
    );
  if (kind === "basketball" || kind === "tennis" || kind === "eight")
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className={"pg-ball " + kind}>
        {kind === "basketball" && (
          <path
            d="M0 50H100M50 0V100M15 12C47 38 47 62 15 88M85 12C53 38 53 62 85 88"
            fill="none"
            stroke="#492817"
            strokeWidth="3"
          />
        )}
        {kind === "tennis" && (
          <path
            d="M10 7C49 28 49 72 10 93M90 7C51 28 51 72 90 93"
            fill="none"
            stroke="white"
            strokeWidth="5"
          />
        )}
        {kind === "eight" && (
          <>
            <circle cx="48" cy="44" r="26" fill="white" />
            <text x="48" y="57" fontSize="38" textAnchor="middle" fontWeight="bold" fill="black">
              8
            </text>
          </>
        )}
      </svg>
    );
  return (
    <svg
      viewBox="0 0 110 110"
      aria-hidden="true"
      className="pg-sticker"
      stroke="#212126"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      {kind === "smile" && (
        <>
          <circle cx="55" cy="55" r="50" fill="#ffcf3c" stroke="#fff" strokeWidth="9" />
          <circle cx="55" cy="55" r="46" fill="#ffcf3c" />
          <g fill="#212126">
            <ellipse cx="41" cy="42" rx="3.5" ry="10" />
            <ellipse cx="68" cy="42" rx="3.5" ry="10" />
          </g>
          <path
            d="M25 63C36 95 79 95 86 63M21 65l8 -5m53 0 8 5"
            fill="none"
            strokeLinecap="round"
            strokeWidth="4"
          />
        </>
      )}
      {kind === "star" && (
        <path
          d="M54 3L69 36 105 39 78 62 86 99 54 80 22 99 30 62 4 39 41 36Z"
          fill="#fc624e"
          stroke="white"
          strokeWidth="6"
        />
      )}
      {kind === "flower" && (
        <>
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse
              key={i}
              cx="55"
              cy="29"
              rx="14"
              ry="23"
              fill="#b59bff"
              stroke="white"
              strokeWidth="4"
              transform={"rotate(" + i * 45 + " 55 55)"}
            />
          ))}
          <circle cx="55" cy="55" r="18" fill="#ffcd52" stroke="#fff" />
        </>
      )}
      {kind === "heart" && (
        <path
          d="M55 100C-48 35 36 -16 55 26C82 -16 153 35 55 100"
          fill="#ef5280"
          stroke="white"
          strokeWidth="6"
        />
      )}
      {kind === "planet" && (
        <g transform="rotate(-30 55 55)" stroke="#fff" strokeWidth="5">
          <circle cx="55" cy="55" r="36" fill="#72adf5" />
          <ellipse cx="55" cy="55" rx="51" ry="9" fill="#ffb669" />
        </g>
      )}
    </svg>
  );
}
