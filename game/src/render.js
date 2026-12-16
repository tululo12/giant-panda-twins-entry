// GIANT PANDA TWINS — renderer. Bright clean background, two huge panels,
// only giant objects. Every difference is readable in a tiny thumbnail.
import { DIFFS, LEVELS, PANEL_W, PANEL_H, variantFor } from "./logic.js";

export const W = 1024;
export const H = 640;

function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
}
function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
}
function rrect(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  c.fillStyle = fill; c.fill();
}
function outline(c, width, color) {
  c.lineWidth = width; c.strokeStyle = color; c.stroke();
}

// ---- giant difference objects -------------------------------------------

function drawSkyBody(c, variant) {
  if (variant === 0) {
    // smiling sun with fat rays
    c.strokeStyle = "#ffb300"; c.lineWidth = 13; c.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      c.beginPath();
      c.moveTo(408 + Math.cos(a) * 56, 92 + Math.sin(a) * 56);
      c.lineTo(408 + Math.cos(a) * 78, 92 + Math.sin(a) * 78);
      c.stroke();
    }
    circle(c, 408, 92, 52, "#ffd93b");
    circle(c, 392, 84, 6, "#7a4b00"); circle(c, 424, 84, 6, "#7a4b00");
    c.beginPath(); c.arc(408, 96, 18, 0.15 * Math.PI, 0.85 * Math.PI);
    c.lineWidth = 6; c.strokeStyle = "#7a4b00"; c.stroke();
  } else {
    // crescent moon + star (even-odd cut, no background patch)
    c.beginPath();
    c.arc(408, 92, 54, 0, Math.PI * 2);
    c.arc(440, 72, 46, 0, Math.PI * 2);
    c.fillStyle = "#ffe98a";
    c.fill("evenodd");
    c.fillStyle = "#ffcf3f";
    c.beginPath();
    const sx = 352, sy = 140;
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 11 : 26;
      const px = sx + Math.cos(a) * r, py = sy + Math.sin(a) * r;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
  }
}

function drawFlyer(c, variant) {
  if (variant === 0) {
    // giant butterfly
    ellipse(c, 138, 82, 42, 30, "#b388ff", -0.5);
    ellipse(c, 214, 82, 42, 30, "#b388ff", 0.5);
    ellipse(c, 146, 120, 34, 24, "#ff8ac2", 0.5);
    ellipse(c, 206, 120, 34, 24, "#ff8ac2", -0.5);
    ellipse(c, 176, 100, 13, 42, "#3b2d5c");
    circle(c, 176, 58, 15, "#3b2d5c");
    circle(c, 138, 82, 10, "#ffffff"); circle(c, 214, 82, 10, "#ffffff");
  } else {
    // giant red bird
    ellipse(c, 176, 104, 52, 40, "#ff5252");
    circle(c, 222, 76, 30, "#ff5252");
    ellipse(c, 162, 108, 34, 22, "#ff8a65", -0.4);
    c.beginPath(); c.moveTo(248, 76); c.lineTo(284, 88); c.lineTo(248, 98);
    c.closePath(); c.fillStyle = "#ffb300"; c.fill();
    circle(c, 230, 70, 7, "#263238");
    c.beginPath(); c.moveTo(128, 96); c.lineTo(84, 70); c.lineTo(92, 118);
    c.closePath(); c.fillStyle = "#d32f2f"; c.fill();
  }
}

function drawTree(c, variant, pal) {
  rrect(c, 76, 268, 34, 150, 14, "#8d5a33");
  circle(c, 92, 212, 96, pal.hillDark);
  circle(c, 40, 252, 58, pal.hillDark);
  circle(c, 150, 252, 60, pal.hillDark);
  circle(c, 92, 196, 78, pal.hill);
  const fruit = variant === 0 ? "#ff3b30" : "#8e44ec";
  const spots = [[48, 176], [96, 140], [140, 188], [66, 238], [122, 246], [92, 200]];
  for (const [x, y] of spots) {
    circle(c, x, y, 19, fruit);
    circle(c, x - 6, y - 6, 6, "rgba(255,255,255,0.75)");
  }
}

function drawPanda(c, variant) {
  // feet + body
  ellipse(c, 178, 512, 44, 26, "#263238");
  ellipse(c, 322, 512, 44, 26, "#263238");
  ellipse(c, 250, 408, 112, 112, "#ffffff");
  ellipse(c, 250, 432, 72, 76, "#f3ede2");
  // arms waving
  ellipse(c, 140, 360, 30, 66, "#263238", 0.7);
  ellipse(c, 362, 336, 30, 66, "#263238", -0.9);
  circle(c, 112, 306, 27, "#263238");
  circle(c, 392, 282, 27, "#263238");
  // head
  circle(c, 178, 168, 38, "#263238");
  circle(c, 322, 168, 38, "#263238");
  circle(c, 178, 168, 18, "#546e7a");
  circle(c, 322, 168, 18, "#546e7a");
  circle(c, 250, 240, 94, "#ffffff");
  ellipse(c, 212, 232, 27, 36, "#263238", -0.35);
  ellipse(c, 288, 232, 27, 36, "#263238", 0.35);
  circle(c, 214, 230, 11, "#ffffff");
  circle(c, 286, 230, 11, "#ffffff");
  circle(c, 216, 232, 6, "#263238");
  circle(c, 284, 232, 6, "#263238");
  ellipse(c, 250, 268, 15, 10, "#263238");
  c.beginPath(); c.arc(250, 272, 30, 0.15 * Math.PI, 0.85 * Math.PI);
  c.lineWidth = 7; c.strokeStyle = "#263238"; c.lineCap = "round"; c.stroke();
  circle(c, 184, 272, 17, "rgba(255,138,194,0.65)");
  circle(c, 316, 272, 17, "rgba(255,138,194,0.65)");
  // cap difference, huge
  const cap = variant === 0 ? "#ff3b30" : "#2470ff";
  c.beginPath(); c.arc(250, 176, 72, Math.PI, 0); c.closePath();
  c.fillStyle = cap; c.fill();
  rrect(c, 246, 158, 118, 24, 12, cap);
  circle(c, 250, 104, 17, "#ffd93b");
}

function drawBalloons(c, variant) {
  c.strokeStyle = "#546e7a"; c.lineWidth = 4;
  const one = (x, y, col) => {
    c.beginPath(); c.moveTo(x, y + 46);
    c.quadraticCurveTo(x - 8, y + 96, 392, 372); c.stroke();
    ellipse(c, x, y, 40, 48, col);
    ellipse(c, x - 14, y - 16, 11, 17, "rgba(255,255,255,0.7)", -0.4);
  };
  if (variant === 0) {
    one(384, 238, "#ff3b30");
    one(446, 268, "#ffd93b");
    one(408, 316, "#00b8c9");
  } else {
    one(416, 268, "#ff5fa2");
  }
}

function drawCat(c, variant) {
  const fur = variant === 0 ? "#ff9500" : "#263238";
  const belly = variant === 0 ? "#ffe0b2" : "#546e7a";
  ellipse(c, 102, 492, 52, 46, fur);
  ellipse(c, 102, 502, 30, 30, belly);
  circle(c, 102, 430, 44, fur);
  c.beginPath(); c.moveTo(70, 402); c.lineTo(78, 362); c.lineTo(104, 392);
  c.closePath(); c.fillStyle = fur; c.fill();
  c.beginPath(); c.moveTo(134, 402); c.lineTo(126, 362); c.lineTo(100, 392);
  c.closePath(); c.fillStyle = fur; c.fill();
  circle(c, 86, 428, 7, "#ffffff"); circle(c, 118, 428, 7, "#ffffff");
  circle(c, 86, 430, 4, "#263238"); circle(c, 118, 430, 4, "#263238");
  ellipse(c, 102, 446, 8, 6, "#ff5fa2");
  c.beginPath(); c.arc(150, 500, 34, -0.4, 1.5);
  c.lineWidth = 15; c.strokeStyle = fur; c.lineCap = "round"; c.stroke();
}

function drawTreat(c, variant) {
  if (variant === 0) {
    // three-layer pink cake
    rrect(c, 322, 492, 132, 40, 10, "#ff8ac2");
    rrect(c, 336, 456, 104, 38, 10, "#ffffff");
    rrect(c, 350, 422, 76, 36, 10, "#ff5fa2");
    for (const x of [356, 388, 420]) circle(c, x, 414, 13, "#ff3b30");
    rrect(c, 314, 530, 148, 12, 6, "#90caf9");
  } else {
    // watermelon half
    c.beginPath(); c.arc(388, 462, 74, 0, Math.PI); c.closePath();
    c.fillStyle = "#2e9e4f"; c.fill();
    c.beginPath(); c.arc(388, 462, 62, 0, Math.PI); c.closePath();
    c.fillStyle = "#ffffff"; c.fill();
    c.beginPath(); c.arc(388, 462, 52, 0, Math.PI); c.closePath();
    c.fillStyle = "#ff4d6d"; c.fill();
    for (const [x, y] of [[356, 486], [388, 500], [420, 486], [372, 470], [404, 470]])
      ellipse(c, x, y, 5, 8, "#263238");
    rrect(c, 314, 530, 148, 12, 6, "#90caf9");
  }
}

// ---- one twin panel ------------------------------------------------------

export function drawPanel(c, x, y, w, h, side, state, opts = {}) {
  const pal = LEVELS[state.level];
  const variant = variantFor(side, state.level);
  c.save();
  c.beginPath(); c.roundRect(x, y, w, h, 22); c.clip();
  c.translate(x, y);
  c.scale(w / PANEL_W, h / PANEL_H);

  const sky = c.createLinearGradient(0, 0, 0, PANEL_H);
  sky.addColorStop(0, pal.skyTop); sky.addColorStop(1, pal.skyBot);
  c.fillStyle = sky; c.fillRect(0, 0, PANEL_W, PANEL_H);

  // two fat clouds, nothing else in the sky
  for (const [cx, cy] of [[86, 62], [268, 44]]) {
    ellipse(c, cx, cy, 56, 27, "#ffffff");
    ellipse(c, cx + 38, cy + 8, 42, 22, "#ffffff");
  }

  drawSkyBody(c, variant);
  drawFlyer(c, variant);

  // rolling hill + picnic blanket
  ellipse(c, 244, 640, 420, 210, pal.hill);
  ellipse(c, 60, 620, 260, 170, pal.hillDark);
  c.save();
  c.translate(250, 516); c.rotate(-0.03);
  rrect(c, -168, -30, 336, 62, 14, "#ffffff");
  c.fillStyle = "#ff5fa2";
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++)
    if ((i + j) % 2 === 0) c.fillRect(-168 + i * 56, -30 + j * 31, 56, 31);
  c.restore();

  drawTree(c, variant, pal);
  drawBalloons(c, variant);
  drawPanda(c, variant);
  drawCat(c, variant);
  drawTreat(c, variant);

  // a few giant flowers
  for (const [fx, fy, col] of [[36, 540, "#ff5fa2"], [452, 548, "#ffd93b"], [196, 552, "#b388ff"]]) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      circle(c, fx + Math.cos(a) * 13, fy + Math.sin(a) * 13, 11, col);
    }
    circle(c, fx, fy, 9, "#ffffff");
  }

  // rings: found = green, missed on defeat = coral, hint = pulsing gold
  for (const d of DIFFS) {
    const found = state.found.includes(d.id);
    const missed = state.screen === "defeat" && !found;
    if (found || missed || opts.ringAll) {
      c.beginPath(); c.arc(d.x, d.y, d.r - 6, 0, Math.PI * 2);
      c.lineWidth = 11;
      c.strokeStyle = missed ? "#ff6b57" : "#00c853";
      c.stroke();
      c.beginPath(); c.arc(d.x, d.y, d.r - 6, 0, Math.PI * 2);
      c.lineWidth = 4; c.strokeStyle = "#ffffff"; c.stroke();
    } else if (state.hintId === d.id) {
      const pulse = 1 + 0.08 * Math.sin(Date.now() / 160);
      c.beginPath(); c.arc(d.x, d.y, (d.r - 4) * pulse, 0, Math.PI * 2);
      c.lineWidth = 9; c.strokeStyle = "#ffb300"; c.stroke();
    }
  }
  c.restore();

  c.beginPath(); c.roundRect(x, y, w, h, 22);
  c.lineWidth = 6; c.strokeStyle = "#263238"; c.stroke();
}

// ---- full screens --------------------------------------------------------

const FONT = "'Arial Rounded MT Bold','Helvetica Rounded',Arial,sans-serif";

export function panelRects(screen) {
  if (screen === "cover")
    return [{ x: 16, y: 158, w: 488, h: 404 }, { x: 520, y: 158, w: 488, h: 404 }];
  return [{ x: 16, y: 76, w: 488, h: 548 }, { x: 520, y: 76, w: 488, h: 548 }];
}

function bg(c) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#fff8e7"); g.addColorStop(1, "#ffe9f3");
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}

export function drawCover(c, state) {
  bg(c);
  c.textAlign = "center";
  c.fillStyle = "#263238";
  c.font = `900 68px ${FONT}`;
  c.fillText("GIANT PANDA TWINS", W / 2, 76);
  c.font = `700 30px ${FONT}`;
  c.fillStyle = "#e91e63";
  c.fillText("Two giant pictures. Seven giant differences.", W / 2, 122);
  const [a, b] = panelRects("cover");
  drawPanel(c, a.x, a.y, a.w, a.h, 0, state);
  drawPanel(c, b.x, b.y, b.w, b.h, 1, state);
  rrect(c, W / 2 - 252, 578, 504, 48, 24, "#ff3b30");
  c.fillStyle = "#ffffff";
  c.font = `900 30px ${FONT}`;
  c.fillText("SPOT 7 BIG DIFFERENCES", W / 2, 612);
}

export function drawGame(c, state) {
  bg(c);
  // HUD strip
  c.textAlign = "left";
  c.fillStyle = "#263238";
  c.font = `900 30px ${FONT}`;
  c.fillText("GIANT PANDA TWINS", 18, 42);
  c.font = `800 26px ${FONT}`;
  c.fillStyle = "#e91e63";
  c.fillText(`FOUND ${state.found.length}/7`, 430, 42);
  c.fillStyle = "#263238";
  c.fillText(`TIME ${Math.ceil(state.timeLeft)}`, 640, 42);
  c.fillText(`SCORE ${state.score}`, 806, 42);
  c.font = `800 24px ${FONT}`;
  c.fillStyle = "#90a4ae";
  c.fillText(LEVELS[state.level].name + "  ·  click a difference  ·  H hint  ·  R restart", 18, 68);
  // hearts
  for (let i = 0; i < 3; i++) {
    c.fillStyle = i < state.hearts ? "#ff3b30" : "#cfd8dc";
    c.font = `30px ${FONT}`;
    c.fillText("♥", 560 + i * 30, 42);
  }

  const [a, b] = panelRects("play");
  drawPanel(c, a.x, a.y, a.w, a.h, 0, state);
  drawPanel(c, b.x, b.y, b.w, b.h, 1, state);

  if (state.screen === "victory" || state.screen === "defeat") {
    const win = state.screen === "victory";
    rrect(c, W / 2 - 300, 218, 600, 208, 28, win ? "#00c853" : "#263238");
    c.textAlign = "center";
    c.fillStyle = "#ffffff";
    c.font = `900 58px ${FONT}`;
    c.fillText(win ? "ALL 7 SPOTTED!" : "NO HEARTS LEFT", W / 2, 292);
    c.font = `700 27px ${FONT}`;
    c.fillText(
      win
        ? `Score ${state.score} · ${state.wrongClicks} wrong clicks · ${state.hintsUsed} hints`
        : `You found ${state.found.length} of 7 · coral rings show the rest`,
      W / 2, 340);
    rrect(c, W / 2 - 190, 358, 380, 46, 23, "#ffd93b");
    c.fillStyle = "#263238";
    c.font = `900 25px ${FONT}`;
    c.fillText(win ? "PRESS ENTER — NEXT PICNIC" : "PRESS ENTER — TRY AGAIN", W / 2, 389);
  }
}
