import test from "node:test";
import assert from "node:assert/strict";
import ga from "../src/getAttributes.js";

test("Falsy", () => {
  assert.equal(ga(false), "");
  assert.equal(ga(null), "");
  assert.equal(ga(undefined), "");
  assert.equal(ga(""), "");
  assert.throws(() => {
    ga(" test='1'");
  });
});

test("Object syntax", () => {
  assert.equal(ga({}), "");
  assert.equal(ga({ hi: 1 }), ' hi="1"');
  assert.equal(ga({ hi: 1, bye: 2 }), ' hi="1" bye="2"');
  assert.equal(ga({ class: "my-class", bye: 2 }), ' class="my-class" bye="2"');
  assert.equal(ga({ hi: function(ctx) { return '1'; }, bye: 2 }), ' hi="1" bye="2"');
});

test("Function callback", () => {
  assert.equal(ga({ "data-lang": ({language}) => language }, {
    language: "html"
  }), ' class="language-html" data-lang="html"');
});

test("Function callback with class attribute (override)", () => {
  assert.equal(ga({
    class: ({language}) => "my-custom-"+language
  }, {
    language: "html"
  }), ' class="my-custom-html"');
});

test("Function callback must return string or integer", () => {
  assert.throws(() => {
    ga({ "data-lang": ({language}) => undefined }, {
      language: "html"
    })
  });

  assert.throws(() => {
    ga({ "data-lang": ({language}) => {} }, {
      language: "html"
    })
  });

  assert.throws(() => {
    ga({ "data-lang": ({language}) => false }, {
      language: "html"
    })
  });
});
