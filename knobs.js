// Figure 1.2: a fixed program with a few knobs. Visitors never type code. Each knob replaces one literal
// in the program, and the replacement is built only by encode() below:
//   text   -> trimmed, capped, JSON.stringify'd, "<" escaped (cannot leave the string literal)
//   color  -> must be #rrggbb, else rejected
//   number -> finite, clamped to [floor (or min), max], rounded to the step
// Slots are found once by an exact context string that must occur exactly once; otherwise that knob is disabled.
// Plain script: sets window.Knobs (the test loads it the same way, in a vm context).
(function (root) {
  "use strict";

  // The Science Week poster (teaser tile 11). context: the exact source text around the literal.
  const KNOBS = [
    { key: "headline", kind: "text", label: "Headline", max: 24,
      context: 'ctx.fillText("SCIENCE", 18, 105);', literal: '"SCIENCE"' },
    { key: "red", kind: "color", label: "Accent colour",
      context: 'const red = "#dc2b24";', literal: '"#dc2b24"' },
    { key: "size", kind: "number", label: "Headline size", min: 24, max: 72, step: 1, floor: 14,
      context: 'ctx.font = font("800", 57);', literal: "57" },
  ];

  // Auto-fit for the headline: the size written into the program is the largest whole size <= the slider value
  // at which the headline fits its column. Read from the program (each must occur exactly once, else no fitting):
  //   the font() helper's family and the headline weight "800";
  //   the left edge x = 18 (ctx.fillText(<headline>, 18, 105)) and the column's right edge x = 277, the end of the
  //   rule under the left column (ctx.lineTo(277, 201)); the programme column starts at x = 298.
  // margin: px kept free on the right in case the sandboxed page picks a different fallback font.
  const FIT = {
    family: "Helvetica Neue, Helvetica, Arial, sans-serif", weight: "800", left: 18, right: 277, margin: 4,
    checks: ['const font = (weight, size, family = "Helvetica Neue, Helvetica, Arial, sans-serif") =>',
      'ctx.font = font("800", 57);', ", 18, 105);", "ctx.lineTo(277, 201);"],
  };
  const fitReady = (src) => FIT.checks.every((c) => count(src, c) === 1);
  const fitFont = (size) => `${FIT.weight} ${size}px ${FIT.family}`;
  // measure(size) -> drawn width in px. Returns the fitted size (an integer in [floor, want]).
  function fitSize(measure, want, k) {
    const avail = FIT.right - FIT.left - FIT.margin;
    const top = Math.min(k.max, Math.max(k.min, Math.round(Number(want) || k.min)));
    for (let s = top; s > k.floor; s--) if (measure(s) <= avail) return s;
    return k.floor;
  }
  // The string the program will actually draw for a headline value (same cleaning as encode).
  const drawnText = (k, v) => { const lit = encode(k, v); return lit == null ? JSON.parse(k.literal) : JSON.parse(lit); };

  const count = (s, sub) => { let n = 0, i = 0; while ((i = s.indexOf(sub, i)) !== -1) { n++; i += sub.length; } return n; };

  // Find each knob's literal. Returns [{ ...knob, start, end, original, value }] (start/end into src), or
  // { ...knob, disabled: reason } when the context is missing or not unique.
  function locate(src, knobs = KNOBS) {
    return knobs.map((k) => {
      const n = count(src, k.context);
      if (n !== 1) return { ...k, disabled: `context found ${n} times` };
      const at = src.indexOf(k.context), off = k.context.indexOf(k.literal);
      if (off < 0 || count(k.context, k.literal) !== 1) return { ...k, disabled: "literal not unique in context" };
      const original = k.literal;
      const value = k.kind === "text" ? JSON.parse(original) : k.kind === "color" ? JSON.parse(original) : Number(original);
      return { ...k, start: at + off, end: at + off + k.literal.length, original, value };
    });
  }

  // The literal to put in the program for a visitor's value, or null to reject it.
  function encode(k, v) {
    if (k.kind === "text") {
      if (typeof v !== "string") return null;
      const s = Array.from(v.replace(/[\u0000-\u001f\u007f\u2028\u2029]/g, " ").trim()).slice(0, k.max || 24).join("");
      return JSON.stringify(s).replace(/</g, "\\u003c");
    }
    if (k.kind === "color") {
      if (typeof v !== "string" || !/^#[0-9a-f]{6}$/i.test(v)) return null;
      return JSON.stringify(v.toLowerCase());
    }
    if (k.kind === "number") {
      const x = typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
      if (!Number.isFinite(x)) return null;
      const step = k.step || 1;
      const c = Math.min(k.max, Math.max(k.floor || k.min, Math.round(x / step) * step));
      return String(Math.round(c * 1000) / 1000);
    }
    return null;
  }

  // Build the program: every enabled slot gets encode(value) (or its original literal when the value is
  // rejected). Returns { code, parts } where parts is the code split into plain text and slots, for the listing.
  function build(src, slots, values = {}) {
    const live = slots.filter((s) => !s.disabled).sort((a, b) => a.start - b.start);
    const parts = []; let i = 0;
    live.forEach((s) => {
      const lit = s.key in values ? encode(s, values[s.key]) : null;
      const text = lit == null ? s.original : lit;
      parts.push({ text: src.slice(i, s.start) }, { text, key: s.key, changed: text !== s.original });
      i = s.end;
    });
    parts.push({ text: src.slice(i) });
    return { code: parts.map((p) => p.text).join(""), parts };
  }

  const api = { KNOBS, FIT, locate, encode, build, fitReady, fitFont, fitSize, drawnText };
  root.Knobs = api;
})(typeof window !== "undefined" ? window : globalThis);
