// GIANT PANDA TWINS — pure game logic (no DOM, unit-testable in Node).
// Two giant twin panels, seven huge differences, nothing small to squint at.

export const PANEL_W = 488;
export const PANEL_H = 548;

// Difference centres in panel-local coordinates. Every difference is a
// giant object (>= 90px across) so it reads at thumbnail size.
export const DIFFS = [
  { id: "sky",     x: 408, y: 92,  r: 66, label: "sun / moon" },
  { id: "fruit",   x: 92,  y: 212, r: 74, label: "apples / plums" },
  { id: "hat",     x: 250, y: 150, r: 64, label: "red cap / blue cap" },
  { id: "balloon", x: 416, y: 268, r: 68, label: "three balloons / one" },
  { id: "cat",     x: 102, y: 472, r: 64, label: "orange cat / black cat" },
  { id: "treat",   x: 388, y: 478, r: 66, label: "cake / watermelon" },
  { id: "flyer",   x: 176, y: 96,  r: 60, label: "butterfly / bird" },
];

export const LEVELS = [
  { name: "Sunny Picnic",  skyTop: "#7ed6ff", skyBot: "#fff3c9", hill: "#58c96b", hillDark: "#3da854" },
  { name: "Peach Sunset",  skyTop: "#ffb37e", skyBot: "#ffe9c9", hill: "#6fbf5a", hillDark: "#4c9a44" },
  { name: "Mint Morning",  skyTop: "#8ff0d2", skyBot: "#f4ffd9", hill: "#4fc98a", hillDark: "#35a56b" },
];

export function newGame(levelIndex = 0, score = 0) {
  return {
    screen: "play",
    level: levelIndex,
    score,
    hearts: 3,
    timeLeft: 90,
    found: [],
    misses: [],
    hintId: null,
    hintsUsed: 0,
    wrongClicks: 0,
    message: "",
  };
}

// Which visual variant a side shows. Flips every level so replays differ.
export function variantFor(side, levelIndex) {
  return (side + levelIndex) % 2;
}

export function hitDiff(state, localX, localY) {
  for (const d of DIFFS) {
    const dx = localX - d.x;
    const dy = localY - d.y;
    if (dx * dx + dy * dy <= d.r * d.r) return d;
  }
  return null;
}

// Apply a click in panel-local coordinates. Returns an event string.
export function clickPanel(state, localX, localY) {
  if (state.screen !== "play") return "ignored";
  const d = hitDiff(state, localX, localY);
  if (d && !state.found.includes(d.id)) {
    state.found.push(d.id);
    state.score += 100;
    state.hintId = null;
    state.message = "Found: " + d.label;
    if (state.found.length === DIFFS.length) {
      state.screen = "victory";
      state.score += Math.max(0, Math.floor(state.timeLeft)) * 2;
      state.message = "All 7 spotted!";
      return "victory";
    }
    return "found";
  }
  if (d && state.found.includes(d.id)) {
    state.message = "Already found that one";
    return "repeat";
  }
  state.hearts -= 1;
  state.wrongClicks += 1;
  state.misses.push({ x: localX, y: localY });
  state.message = "Not a difference";
  if (state.hearts <= 0) {
    state.screen = "defeat";
    state.message = "No hearts left";
    return "defeat";
  }
  return "miss";
}

export function tick(state, seconds) {
  if (state.screen !== "play") return "idle";
  state.timeLeft -= seconds;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.screen = "defeat";
    state.message = "Time ran out";
    return "defeat";
  }
  return "tick";
}

export function useHint(state) {
  if (state.screen !== "play") return null;
  const left = DIFFS.filter((d) => !state.found.includes(d.id));
  if (!left.length) return null;
  state.hintId = left[0].id;
  state.hintsUsed += 1;
  state.timeLeft = Math.max(1, state.timeLeft - 5);
  state.message = "Hint: look for the pulsing ring (-5s)";
  return state.hintId;
}

export function nextLevel(state) {
  const next = (state.level + 1) % LEVELS.length;
  return newGame(next, state.score);
}
