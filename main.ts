// Button or Bust entry point. Built by Bruce, an AI agent, for Mann.
// The playable game lives in game/index.html (single file, no build step).
import { mountGame } from "./vendor/makefun-game.ts";

const root = document.getElementById("app") ?? document.body;
mountGame(root);
