// Honest local stub for the make.fun game host interface.
// Button or Bust is a self-contained HTML5 game and does not depend on any
// host API at runtime; this file only declares the minimal shape a host
// could use to mount it. No network calls, no credentials.
export interface MakefunGameHost {
  mount(target: HTMLElement): void;
}
export function mountGame(target: HTMLElement): void {
  const frame = document.createElement("iframe");
  frame.src = "game/index.html";
  frame.title = "Button or Bust - Curling";
  frame.style.width = "100%";
  frame.style.height = "100%";
  frame.style.border = "0";
  target.appendChild(frame);
}
