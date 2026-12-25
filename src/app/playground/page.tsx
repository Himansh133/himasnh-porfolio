import Board from "./board";
import "@fontsource/caveat/latin-600.css";
import "./playground.css";

export const metadata = { title: "Playground", robots: { index: false } };

export default function PlaygroundPage() {
  return <Board />;
}
