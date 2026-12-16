// GIANT PANDA TWINS — wiring: input, timer, screenshot presets.
import { DIFFS, PANEL_W, PANEL_H, newGame, clickPanel, tick, useHint, nextLevel } from "./logic.js";
import { W, H, drawCover, drawGame, panelRects } from "./render.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
canvas.width = W;
canvas.height = H;

let state = newGame(0, 0);
state.screen = "cover";
let shakeUntil = 0;
let lastTs = performance.now();

// Screenshot presets drive the real state machine, they do not fake pixels.
function applyPreset(name) {
  if (name === "cover") { state = newGame(0, 0); state.screen = "cover"; }
  if (name === "play") {
    state = newGame(0, 0);
    for (const d of DIFFS.slice(0, 3)) clickPanel(state, d.x, d.y);
    state.timeLeft = 66;
  }
  if (name === "victory") {
    state = newGame(0, 0);
    state.timeLeft = 45;
    for (const d of DIFFS) clickPanel(state, d.x, d.y);
  }
  if (name === "defeat") {
    state = newGame(0, 0);
    clickPanel(state, DIFFS[0].x, DIFFS[0].y);
    clickPanel(state, DIFFS[1].x, DIFFS[1].y);
    clickPanel(state, 250, 540);
    clickPanel(state, 60, 330);
    clickPanel(state, 460, 380);
    state.timeLeft = 43;
  }
}
const preset = new URLSearchParams(location.search).get("shot");
if (preset) applyPreset(preset);
window.__panda = { get state() { return state; }, clickPanel, DIFFS };

function startPlay() {
  const keepScore = state.screen === "victory" ? state.score : 0;
  const level = state.screen === "victory" ? (state.level + 1) % 3 : state.level;
  state = newGame(level, keepScore);
}

canvas.addEventListener("pointerdown", (ev) => {
  const rect = canvas.getBoundingClientRect();
  const px = ((ev.clientX - rect.left) / rect.width) * W;
  const py = ((ev.clientY - rect.top) / rect.height) * H;
  if (state.screen === "cover") { startPlay(); return; }
  if (state.screen !== "play") return;
  for (const r of panelRects("play")) {
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) {
      const lx = ((px - r.x) / r.w) * PANEL_W;
      const ly = ((py - r.y) / r.h) * PANEL_H;
      const before = state.hearts;
      clickPanel(state, lx, ly);
      if (state.hearts < before) shakeUntil = performance.now() + 260;
      return;
    }
  }
});

window.addEventListener("keydown", (ev) => {
  const k = ev.key.toLowerCase();
  if (k === "enter" && state.screen !== "play") startPlay();
  else if (k === "h") useHint(state);
  else if (k === "r" && state.screen !== "cover") state = newGame(state.level, 0);
});

function frame(ts) {
  const dt = Math.min(0.1, (ts - lastTs) / 1000);
  lastTs = ts;
  if (!preset) tick(state, dt);
  ctx.save();
  if (performance.now() < shakeUntil)
    ctx.translate(Math.sin(ts / 18) * 6, 0);
  if (state.screen === "cover") drawCover(ctx, state);
  else drawGame(ctx, state);
  ctx.restore();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
