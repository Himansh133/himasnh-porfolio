export const stickers = ["smile", "star", "flower", "heart", "stamp", "planet"] as const;
export const toys = ["basketball", "tennis", "eight"] as const;
export const kinds = ["note", "clock", ...stickers, ...toys] as const;
export type Kind = (typeof kinds)[number];
export type Piece = {
  id: string;
  kind: Kind;
  x: number;
  y: number;
  angle: number;
  text: string;
  color: number;
  expires: number;
};
export type Board = { version: number; pieces: Piece[] };
export const paper = ["#ffea94", "#ffbabc", "#bfdefe", "#c6eaca"];
export const isToy = (piece: Piece) => toys.some((kind) => kind === piece.kind);
export const limit = 48;
export const clamp = (x: number) => Math.max(0, Math.min(1, x));

export function initial(): Board {
  const item = (kind: Kind, x: number, y: number, angle: number, text = ""): Piece => ({
    id: kind,
    kind,
    x,
    y,
    angle,
    text,
    color: 0,
    expires: 0,
  });
  return {
    version: 0,
    pieces: [
      item("note", 0.17, 0.23, -8, "hey, you!\nleave a note\nor toss a ball :)"),
      item("star", 0.34, 0.08, 13),
      item("stamp", 0.82, 0.23, 11),
      item("smile", 0.25, 0.78, -15),
      item("basketball", 0.73, 0.76, 14),
      item("flower", 0.9, 0.59, 12),
    ],
  };
}

export function visible(board: Board, now: number) {
  return board.pieces.filter((p) => !p.expires || p.expires > now);
}

// Only accept known piece properties. The server owns the creation time and lifetime.
export function validate(p: Piece, existing?: Piece): Piece {
  if (
    !p ||
    !kinds.includes(p.kind) ||
    typeof p.id !== "string" ||
    !/^[a-z0-9-]{1,48}$/.test(p.id) ||
    ![p.x, p.y, p.angle].every(Number.isFinite) ||
    !Number.isInteger(p.color) ||
    !paper[p.color] ||
    typeof p.text !== "string" ||
    p.text.length > 80 ||
    (p.kind === "note" && !p.text.trim()) ||
    (existing && existing.kind !== p.kind)
  )
    throw new Error("Invalid piece");
  const hours = p.kind === "note" ? 168 : isToy(p) ? 12 : 72;
  return {
    id: p.id,
    kind: p.kind,
    x: clamp(p.x),
    y: clamp(p.y),
    angle: p.angle % 360,
    text: p.text,
    color: p.color,
    expires: existing?.expires ?? Date.now() + hours * 3600000,
  };
}
