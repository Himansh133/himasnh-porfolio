import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { initial, limit, validate, visible, type Board, type Piece } from "../../playground/model";

// This draft shares one local development server. Public previews never accept writes.
const folder = join(process.cwd(), ".playground");
const file = join(folder, "board.json");
function read(): Board {
  const board: Board = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : initial();
  return { version: board.version, pieces: visible(board, Date.now()) };
}

export async function GET() {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  return Response.json(read(), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (
    process.env.NODE_ENV !== "development" ||
    request.headers.get("origin") !== "http://" + request.headers.get("host") ||
    request.headers.get("content-type") !== "application/json"
  )
    return new Response(null, { status: 403 });
  if (Number(request.headers.get("content-length")) > 32000) return new Response(null, { status: 413 });
  const change = await request.json().catch(() => null);
  if (
    !change ||
    !Array.isArray(change.put) ||
    change.put.length > limit ||
    !Array.isArray(change.remove) ||
    change.remove.length > limit
  )
    return new Response(null, { status: 400 });
  const board = read();
  if (change.version !== board.version) return Response.json(board, { status: 409 });
  const items = new Map(board.pieces.map((p) => [p.id, p]));
  try {
    for (const id of change.remove) items.delete(id);
    for (const piece of change.put as Piece[]) {
      const value = validate(piece, items.get(piece.id));
      items.delete(value.id);
      items.set(value.id, value);
    }
  } catch {
    return new Response(null, { status: 400 });
  }
  if (items.size > limit) return Response.json(board, { status: 409 });
  const next = { version: board.version + 1, pieces: [...items.values()] };
  mkdirSync(folder, { recursive: true });
  writeFileSync(file + ".tmp", JSON.stringify(next));
  renameSync(file + ".tmp", file);
  return Response.json(next);
}
