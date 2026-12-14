import test from "node:test";
import assert from "node:assert/strict";
import Eleventy from '@11ty/eleventy';

test("JavaScript Function", async () => {
  let elev = new Eleventy("./test/11tyjs-test/", "./test/11tyjs-test/_site/", {
    configPath: "./test/11tyjs-test/eleventy.config.js"
  });
  let json = await elev.toJSON();

  assert.equal(json.length, 1);
  let rendered = json[0].content;
	assert.equal(rendered, `<pre class="language-js"><code class="language-js"><span class="token keyword">var</span> test<span class="token punctuation">;</span></code></pre>`);
});

test("JavaScript Function Diff #76", async () => {
  let elev = new Eleventy("./test/11tyjs-diff/", "./test/11tyjs-diff/_site/", {
    configPath: "./test/11tyjs-diff/eleventy.config.js"
  });
  let json = await elev.toJSON();

  assert.equal(json.length, 1);
  let rendered = json[0].content;
	assert.equal(rendered, `<pre class="language-diff"><code class="language-diff"><span class="token deleted-sign deleted"><span class="token prefix deleted">-</span>var test;</span></code></pre>
<pre class="language-diff-js"><code class="language-diff-js"><span class="token deleted-sign deleted language-js"><span class="token prefix deleted">-</span><span class="token keyword">var</span> test<span class="token punctuation">;</span></span></code></pre>`);
});
