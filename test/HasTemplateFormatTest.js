import test from "node:test";
import assert from "node:assert/strict";
import hasTemplateFormat from "../src/hasTemplateFormat.js";

test("hasTemplateFormats", () => {
  assert.equal(hasTemplateFormat("*", "liquid"), true);
  assert.equal(hasTemplateFormat([], "liquid"), false);

  // options not specified, defaults to *
  assert.equal(hasTemplateFormat(undefined, "liquid"), true);
  assert.equal(hasTemplateFormat(null, "liquid"), false);

  assert.equal(hasTemplateFormat("*", false), true);
  assert.equal(hasTemplateFormat([], false), false);

  // options not specified, defaults to *
  assert.equal(hasTemplateFormat(undefined, false), true);
  assert.equal(hasTemplateFormat(null, false), false);

  assert.equal(hasTemplateFormat(["*"], "liquid"), true);
  assert.equal(hasTemplateFormat(["liquid"], "liquid"), true);
  assert.equal(hasTemplateFormat(["liquid", "njk"], "liquid"), true);
  assert.equal(hasTemplateFormat(["liquid", "njk"], "njk"), true);
  assert.equal(hasTemplateFormat(["liquid", "njk", "md"], "md"), true);
  assert.equal(hasTemplateFormat(["liquid", "njk", "md"], "pug"), false);
});
