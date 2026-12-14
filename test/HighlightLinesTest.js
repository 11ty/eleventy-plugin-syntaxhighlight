import test from "node:test";
import assert from "node:assert/strict";
import HighlightLines from "../src/HighlightLines.js";

test("HighlightLines empty", () => {
  let hilite = new HighlightLines("");
  assert.equal(hilite.isHighlighted(0), false);
});

test("HighlightLines single 0", () => {
  let hilite = new HighlightLines("0");
  assert.equal(hilite.isHighlighted(0), true);
  assert.equal(hilite.isHighlighted(1), false);
});

test("HighlightLines single 1", () => {
  let hilite = new HighlightLines("1");
  assert.equal(hilite.isHighlighted(0), false);
  assert.equal(hilite.isHighlighted(1), true);
});

test("HighlightLines range", () => {
  let hilite = new HighlightLines("1-3");
  assert.equal(hilite.isHighlighted(0), false);
  assert.equal(hilite.isHighlighted(1), true);
  assert.equal(hilite.isHighlighted(2), true);
  assert.equal(hilite.isHighlighted(3), true);
  assert.equal(hilite.isHighlighted(4), false);
});

test("HighlightLines multiple ranges", () => {
  let hilite = new HighlightLines("1-3,5-7");
  assert.equal(hilite.isHighlighted(0), false);
  assert.equal(hilite.isHighlighted(1), true);
  assert.equal(hilite.isHighlighted(2), true);
  assert.equal(hilite.isHighlighted(3), true);
  assert.equal(hilite.isHighlighted(4), false);
  assert.equal(hilite.isHighlighted(5), true);
  assert.equal(hilite.isHighlighted(6), true);
  assert.equal(hilite.isHighlighted(7), true);
  assert.equal(hilite.isHighlighted(8), false);
});
