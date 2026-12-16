// Once a day, at an hour the player sets, AARNAVMON crosses the screen. It does not walk: it floats,
// a hand's width off the ground, from one edge to the other, and it is gone in about nine seconds.
// Stand still and it passes. Press A while it is there and it stops, and looks at you.

const Aarnav = {
  on: true, hh: 8, mm: 43,                       // the hour it keeps, which the player can move
  run: null,                                     // the crossing in progress
  lastKey: "",                                   // the day+minute it last appeared, so it comes once

  load() {
    const o = Game.opts;
    if (typeof o.aarnavOn === "boolean") this.on = o.aarnavOn;
    if (Number.isInteger(o.aarnavH)) this.hh = Math.max(0, Math.min(23, o.aarnavH));
    if (Number.isInteger(o.aarnavM)) this.mm = Math.max(0, Math.min(59, o.aarnavM));
  },
  save() {
    Game.opts.aarnavOn = this.on; Game.opts.aarnavH = this.hh; Game.opts.aarnavM = this.mm;
    Game.saveOpts();
  },
  label() { return String(this.hh).padStart(2, "0") + ":" + String(this.mm).padStart(2, "0"); },

  // It has never once been on time. The appointment is the appointment; this is when it turns up.
  LATE: 13,
  arrival() { return (this.hh * 60 + this.mm + this.LATE) % 1440; },
  arrivalLabel() {
    const a = this.arrival();
    return String(Math.floor(a / 60)).padStart(2, "0") + ":" + String(a % 60).padStart(2, "0");
  },

  // the real clock on whatever this is running on, which on a console is its own
  due() {
    const d = new Date(), a = this.arrival();
    if (d.getHours() * 60 + d.getMinutes() !== a) return false;
    const key = d.toDateString() + " " + a;
    if (this.lastKey === key) return false;
    this.lastKey = key;
    return true;
  },

  start() {
    const fromLeft = Math.random() < 0.5;
    this.run = { t: 0, max: 540, dir: fromLeft ? 1 : -1, x: fromLeft ? -30 : W + 30, caught: false, stop: 0 };
    Sound.fx("level");
    Game.flash("AARNAVMON");
  },

  // one step of the crossing; returns false when it is over
  step() {
    const r = this.run;
    if (!r) return false;
    r.t++;
    if (r.stop > 0) { r.stop--; if (r.stop === 0 && !r.caught) r.t = r.max; return true; }
    r.x += r.dir * 0.42;
    if (r.t >= r.max || r.x < -34 || r.x > W + 34) { this.run = null; return false; }
    return true;
  },

  // where it is on screen right now, or null
  spot() {
    const r = this.run;
    if (!r) return null;
    return { x: Math.round(r.x), y: Math.round(H * 0.34 + Math.sin(r.t / 26) * 7), dir: r.dir };
  },

  draw(ctx, t) {
    const p = this.spot(), r = this.run;
    if (!p) return;
    const art = MON_ART.aarnavmon && MON_ART.aarnavmon.front;
    if (!art) return;
    const S = 26, x0 = p.x - (S >> 1), y0 = p.y - (S >> 1);
    // the light it carries, which is how you notice it before you see it: a ring, not a box
    ctx.save();
    ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.5 + Math.sin(t / 220) * 0.18;
    for (let i = 0; i < 20; i++) {
      const a = i / 20 * Math.PI * 2 + t / 900, rr = (S >> 1) + 3 + Math.sin(t / 300 + i) * 0.8;
      R(ctx, i % 5 === 0 ? "#fff6a0" : "#8cc8f0", p.x + Math.round(Math.cos(a) * rr), p.y + Math.round(Math.sin(a) * rr), 1, 1);
    }
    ctx.restore();
    // three motes trailing behind it
    for (let i = 0; i < 3; i++) {
      const b = (t / 7 + i * 29) % 34;
      R(ctx, i & 1 ? "#cfe4ff" : "#fff6a0", x0 + (S >> 1) - r.dir * (6 + b), y0 + 8 + Math.round(Math.sin((t / 90) + i * 2) * 5), 1, 1);
    }
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (r.dir < 0) { ctx.translate(x0 + S, y0); ctx.scale(-1, 1); ctx.drawImage(art, 0, 0, art.width, art.height, 0, 0, S, S); }
    else ctx.drawImage(art, 0, 0, art.width, art.height, x0, y0, S, S);
    ctx.restore();
    if (r.stop > 0) {                                     // it has noticed you
      const lab = "!";
      drawText(ctx, lab, x0 + (S >> 1) - 1, y0 - 9, "#fff6a0", "#1e3468");
    }
  },
};

// ---------------------------------------------------------------- hooked into the field
const _aarnAmbient = World.drawAmbient;
World.drawAmbient = function (ctx, cx, cy, t) {
  _aarnAmbient.call(this, ctx, cx, cy, t);
  Aarnav.draw(ctx, t);
};

const _aarnUpdate = World.update;
World.update = function () {
  const r = _aarnUpdate.call(this);
  if (Game.scene !== "world" || this.menu || this.busy) return r;
  if (Aarnav.on && !Aarnav.run && Aarnav.due()) Aarnav.start();
  if (Aarnav.run) {
    Aarnav.step();
    const run = Aarnav.run;
    if (run && !run.caught && !run.stop && Game.keys.has("a")) {    // you called to it
      run.caught = true; run.stop = 40;
      Sound.fx("select");
      this.run(async () => {
        await say("AARNAVMON stops, a hand's width off the ground, and turns to look at you.");
        await say(`The dial on its belly reads ${Aarnav.label()}. It is ${Aarnav.LATE} minutes slow, and has been all its life.`);
        Aarnav.run = null;
        const lv = Math.max(12, ((Game.party[0] && Game.party[0].level) || 12) + 3);
        await startBattle({ foes: [makeMon("aarnavmon", lv)], bg: this.map.bg, music: "boss" });
      });
    }
  }
  return r;
};

Aarnav.load();
