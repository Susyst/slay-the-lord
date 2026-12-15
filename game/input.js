// The game is played with eight buttons. Nothing below the surface of this file knows what a key is:
// the rest of the game only ever asks whether UP or A is down, and a keyboard, a gamepad and the
// on-screen pad are three ways of saying the same thing. A console wired to its own buttons is a
// fourth, and needs no code — only a binding.

const BUTTONS = ["up", "down", "left", "right", "a", "b", "start", "select"];
const BUTTON_NAME = { up: "UP", down: "DOWN", left: "LEFT", right: "RIGHT", a: "A", b: "B", start: "START", select: "SELECT" };

// what a fresh install answers to: a keyboard, and any pad reporting the standard layout
const DEFAULT_KEYS = {
  up: ["ArrowUp", "w", "W"], down: ["ArrowDown", "s", "S"], left: ["ArrowLeft", "a", "A"], right: ["ArrowRight", "d", "D"],
  a: ["z", "Z", " "], b: ["x", "X", "Backspace", "Escape", "Shift"], start: ["Enter"], select: ["Tab", "c", "C"],
};
const DEFAULT_PADS = {
  up: [12], down: [13], left: [14], right: [15],
  a: [0, 2], b: [1, 3], start: [9], select: [8],
};

const Input = {
  keys: {}, pads: {},                       // button -> [key names] / [pad button indices]
  down: new Set(),                          // buttons held this instant
  edge: new Set(),                          // buttons that went down since the last step
  padWas: new Set(),                        // for working out a pad's own edges, which it does not report
  capture: null,                            // set while the controls screen waits for a button
  padName: "",

  load() {
    this.keys = JSON.parse(JSON.stringify(DEFAULT_KEYS));
    this.pads = JSON.parse(JSON.stringify(DEFAULT_PADS));
    try {
      const s = JSON.parse(localStorage.getItem("ellyendor-binds") || "null");
      if (s && s.keys && s.pads) for (const b of BUTTONS) {
        if (Array.isArray(s.keys[b])) this.keys[b] = s.keys[b];
        if (Array.isArray(s.pads[b])) this.pads[b] = s.pads[b];
      }
    } catch (e) {}
  },
  save() { try { localStorage.setItem("ellyendor-binds", JSON.stringify({ keys: this.keys, pads: this.pads })); } catch (e) {} },
  reset() {
    this.keys = JSON.parse(JSON.stringify(DEFAULT_KEYS));
    this.pads = JSON.parse(JSON.stringify(DEFAULT_PADS));
    this.save();
  },

  forKey(name) { for (const b of BUTTONS) if (this.keys[b].includes(name)) return b; return null; },
  forPad(i) { for (const b of BUTTONS) if (this.pads[b].includes(i)) return b; return null; },

  // bind a button to one physical input, taking it off whatever else held it
  bind(button, src) {
    const table = src.kind === "pad" ? this.pads : this.keys, val = src.kind === "pad" ? src.index : src.key;
    for (const b of BUTTONS) table[b] = table[b].filter(v => v !== val);
    table[button] = [val];
    this.save();
  },

  press(b) { if (!b) return; this.edge.add(b); this.down.add(b); Sound.init(); },
  release(b) { if (b) this.down.delete(b); },

  // what the controls screen shows for a row
  label(b) {
    const k = this.keys[b][0], p = this.pads[b][0];
    const kn = k === undefined ? "--" : k === " " ? "SPACE" : k.length === 1 ? k.toUpperCase() : k.replace("Arrow", "").toUpperCase();
    return p === undefined ? kn : kn + " / PAD " + p;
  },

  // ------------------------------------------------------------ gamepads
  pad() {
    const list = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const g of list) if (g && g.connected) return g;
    return null;
  },

  // A pad reports levels, not events, so its edges are worked out here, once a step.
  poll() {
    const g = this.pad();
    this.padName = g ? g.id : "";
    const now = new Set();
    if (g) {
      g.buttons.forEach((btn, i) => { if (btn && (btn.pressed || btn.value > 0.5)) now.add(i); });
      // a stick or a dpad wired to an axis counts as the matching direction
      const ax = g.axes || [];
      if (ax[0] < -0.5) now.add(14); if (ax[0] > 0.5) now.add(15);
      if (ax[1] < -0.5) now.add(12); if (ax[1] > 0.5) now.add(13);
      if (ax[9] !== undefined && ax[9] > -2) {                 // the hat some cheap pads report as one axis
        const h = Math.round((ax[9] + 1) * 3.5);
        if (h === 0 || h === 1 || h === 7) now.add(12);
        if (h === 3 || h === 4 || h === 5) now.add(13);
        if (h === 5 || h === 6 || h === 7) now.add(14);
        if (h === 1 || h === 2 || h === 3) now.add(15);
      }
    }
    for (const i of now) if (!this.padWas.has(i)) {
      if (this.capture) { this.capture({ kind: "pad", index: i }); this.capture = null; }
      else this.press(this.forPad(i));
    }
    for (const b of BUTTONS) {
      const held = this.pads[b].some(i => now.has(i));
      const wasHeld = this.pads[b].some(i => this.padWas.has(i));
      if (!held && wasHeld) this.release(b);
    }
    this.padWas = now;
  },

  // ------------------------------------------------------------ the step boundary
  // hands the step its edges and clears them for the next one
  take() { const e = this.edge; this.edge = new Set(); return e; },
};

Input.load();

// ---------------------------------------------------------------- keyboard
addEventListener("keydown", e => {
  if (Input.capture && !e.repeat) { e.preventDefault(); Input.capture({ kind: "key", key: e.key }); Input.capture = null; return; }
  const b = Input.forKey(e.key);
  if (!b) return;
  e.preventDefault();
  if (!e.repeat) Input.press(b); else Input.down.add(b);
});
addEventListener("keyup", e => Input.release(Input.forKey(e.key)));
addEventListener("blur", () => { Input.down.clear(); Input.padWas.clear(); });

// ---------------------------------------------------------------- the on-screen pad
if (matchMedia("(pointer: coarse)").matches) document.getElementById("touch").hidden = false;
document.querySelectorAll("[data-key]").forEach(el => {
  el.addEventListener("pointerdown", e => { e.preventDefault(); Input.press(el.dataset.key); el.setPointerCapture?.(e.pointerId); });
  const up = () => Input.release(el.dataset.key);
  el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
});

// ---------------------------------------------------------------- tapping the screen counts as A
let tapNext = null;
cv.addEventListener("pointerdown", e => {
  const r = cv.getBoundingClientRect();
  tapNext = { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
  Input.press("a");
});
for (const ev of ["pointerup", "pointercancel", "pointerleave"]) cv.addEventListener(ev, () => Input.release("a"));
