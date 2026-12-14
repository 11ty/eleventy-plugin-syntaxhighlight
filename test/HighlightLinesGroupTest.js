import test from "node:test";
import assert from "node:assert/strict";
import HighlightLinesGroup from "../src/HighlightLinesGroup.js";

test("Empty", () => {
  let hilite = new HighlightLinesGroup("");
  assert.equal(hilite.isHighlighted(0), false);
  assert.equal(hilite.isHighlighted(1), false);
});

test("Highlight irrelevant (-)", () => {
  let hilite = new HighlightLinesGroup("-");
  assert.equal(hilite.isHighlighted(0), false);
  assert.equal(hilite.isHighlighted(1), false);
});

test("Highlight simple (0)", () => {
  let hilite = new HighlightLinesGroup("0");
  assert.equal(hilite.isHighlighted(0), true);
  assert.equal(hilite.isHighlighted(1), false);
});


test("Highlight simple (1)", () => {
  let hilite = new HighlightLinesGroup("1");
  assert.equal(hilite.isHighlighted(0), false);
  assert.equal(hilite.isHighlighted(1), true);
});

test("Highlight complex", () => {
  let hilite = new HighlightLinesGroup("1-2,4");
  assert.equal(hilite.isHighlighted(0), false);
  assert.equal(hilite.isHighlighted(1), true);
  assert.equal(hilite.isHighlighted(2), true);
  assert.equal(hilite.isHighlighted(3), false);
  assert.equal(hilite.isHighlighted(4), true);
  assert.equal(hilite.isHighlighted(5), false);
});

test("Add/Remove", () => {
  let hilite = new HighlightLinesGroup("1-2,4 3");
  assert.equal(hilite.isHighlighted(0), false);
  assert.equal(hilite.isHighlighted(1), false);
  assert.equal(hilite.isHighlighted(2), false);
  assert.equal(hilite.isHighlighted(3), false);
  assert.equal(hilite.isHighlighted(4), false);
  assert.equal(hilite.isHighlighted(5), false);

  assert.equal(hilite.isHighlightedAdd(0), false);
  assert.equal(hilite.isHighlightedAdd(1), true);
  assert.equal(hilite.isHighlightedAdd(2), true);
  assert.equal(hilite.isHighlightedAdd(3), false);
  assert.equal(hilite.isHighlightedAdd(4), true);
  assert.equal(hilite.isHighlightedAdd(5), false);

  assert.equal(hilite.isHighlightedRemove(0), false);
  assert.equal(hilite.isHighlightedRemove(1), false);
  assert.equal(hilite.isHighlightedRemove(2), false);
  assert.equal(hilite.isHighlightedRemove(3), true);
  assert.equal(hilite.isHighlightedRemove(4), false);
  assert.equal(hilite.isHighlightedRemove(5), false);
});

test("Add/Remove New Delimiter", () => {
  let hilite = new HighlightLinesGroup("1-2,4/3", "/");
  assert.equal(hilite.isHighlighted(0), false);
  assert.equal(hilite.isHighlighted(1), false);
  assert.equal(hilite.isHighlighted(2), false);
  assert.equal(hilite.isHighlighted(3), false);
  assert.equal(hilite.isHighlighted(4), false);
  assert.equal(hilite.isHighlighted(5), false);

  assert.equal(hilite.isHighlightedAdd(0), false);
  assert.equal(hilite.isHighlightedAdd(1), true);
  assert.equal(hilite.isHighlightedAdd(2), true);
  assert.equal(hilite.isHighlightedAdd(3), false);
  assert.equal(hilite.isHighlightedAdd(4), true);
  assert.equal(hilite.isHighlightedAdd(5), false);

  assert.equal(hilite.isHighlightedRemove(0), false);
  assert.equal(hilite.isHighlightedRemove(1), false);
  assert.equal(hilite.isHighlightedRemove(2), false);
  assert.equal(hilite.isHighlightedRemove(3), true);
  assert.equal(hilite.isHighlightedRemove(4), false);
  assert.equal(hilite.isHighlightedRemove(5), false);
});

test("Split Line Markup", () => {
  let hilite = new HighlightLinesGroup("", " ");
  assert.equal(hilite.splitLineMarkup("Test", "BEFORE", "AFTER"), "BEFORETestAFTER");
  assert.equal(hilite.splitLineMarkup("<span>Test</span>", "BEFORE", "AFTER"), "BEFORE<span>Test</span>AFTER");
  assert.equal(hilite.splitLineMarkup("<span>Test", "BEFORE", "AFTER"), "<span>Test");
  assert.equal(hilite.splitLineMarkup("Test</span>", "BEFORE", "AFTER"), "Test</span>");
});
