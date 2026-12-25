import { Bodies, Body, Composite, Engine } from "matter-js";
import { clamp, isToy, type Piece } from "./model";

// Only the visitor who throws the balls simulates them. Send one update at rest.
export function play(
  pieces: Piece[],
  area: HTMLElement,
  gravity: boolean,
  launch: { id: string; vx: number; vy: number } | null,
  draw: (next: Piece[]) => void,
  finish: (next: Piece[]) => void,
) {
  const w = area.clientWidth,
    h = area.clientHeight;
  const engine = Engine.create({ gravity: { x: 0, y: gravity ? 1 : 0 } });
  const wall = { isStatic: true, restitution: 0.85 };
  const radius = area.querySelector<HTMLElement>(".pg-toy-size")!.offsetWidth / 2;
  const balls = pieces.filter(isToy).map((piece) => {
    const body = Bodies.circle(
      radius + piece.x * (w - 2 * radius),
      radius + piece.y * (h - 2 * radius),
      radius,
      { restitution: 0.78, frictionAir: 0.022, angle: (piece.angle * Math.PI) / 180 },
    );
    if (launch?.id === piece.id) Body.setVelocity(body, { x: launch.vx, y: launch.vy });
    return { piece, body, radius };
  });
  Composite.add(engine.world, [
    Bodies.rectangle(-25, h / 2, 50, h, wall),
    Bodies.rectangle(w + 25, h / 2, 50, h, wall),
    Bodies.rectangle(w / 2, -25, w, 50, wall),
    Bodies.rectangle(w / 2, h + 25, w, 50, wall),
    ...balls.map((b) => b.body),
  ]);
  let frame = 0,
    previous = performance.now(),
    elapsed = 0;
  function tick(now: number) {
    const delta = Math.min(32, now - previous);
    previous = now;
    elapsed += delta;
    Engine.update(engine, delta / 2);
    Engine.update(engine, delta / 2);
    const next = balls.map(({ piece, body, radius }) => ({
      ...piece,
      x: clamp((body.position.x - radius) / (w - 2 * radius)),
      y: clamp((body.position.y - radius) / (h - 2 * radius)),
      angle: (body.angle * 180) / Math.PI,
    }));
    if (elapsed > 4200 || (elapsed > 350 && balls.every((b) => b.body.speed < 0.14))) finish(next);
    else {
      draw(next);
      frame = requestAnimationFrame(tick);
    }
  }
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
