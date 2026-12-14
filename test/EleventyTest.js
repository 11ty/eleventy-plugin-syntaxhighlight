import test from "node:test";
import assert from "node:assert/strict";
import Eleventy from '@11ty/eleventy';
import syntaxHighlight from "../syntaxHighlight.js";

async function render(inputfile, content) {
  let elev = new Eleventy("./test/stubs-virtual/", "./test/stubs-virtual/_site/", {
    config: function(eleventyConfig) {
      eleventyConfig.addPlugin(syntaxHighlight);
      eleventyConfig.addTemplate(inputfile, content);
    }
  });
  return elev.toJSON();
}

test("Diff output escaped #75", async () => {
  let json = await render("issue-75.njk", `{% highlight "html" %}
<p>Hello</p>
{% endhighlight %}
{% highlight "diff-html" %}
-<p>Hello</p>
{% endhighlight %}`);

  assert.equal(json.length, 1);
	assert.equal(json[0].content.trim(), `<pre class="language-html"><code class="language-html"><span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>p</span><span class="token punctuation">></span></span>Hello<span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>p</span><span class="token punctuation">></span></span></code></pre>
<pre class="language-diff-html"><code class="language-diff-html"><span class="token deleted-sign deleted language-html"><span class="token prefix deleted">-</span><span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>p</span><span class="token punctuation">></span></span>Hello<span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>p</span><span class="token punctuation">></span></span></span></code></pre>`);
});

test("diff-javascript #80", async () => {
  let json = await render("issue-80.md", `\`\`\`diff-javascript
- foo()
\`\`\``);

  assert.equal(json.length, 1);
	assert.equal(json[0].content.trim(), `<pre class="language-diff-javascript"><code class="language-diff-javascript"><span class="token deleted-sign deleted language-javascript"><span class="token prefix deleted">-</span> <span class="token function">foo</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span></code></pre>`);
});

test("Issue #77", async () => {
  let json = await render("issue-77.md", `<div>{% highlight "js" %}
// line 1

// line 3
{% endhighlight %}</div>`);

  let content = json[0].content.trim();
	assert.equal(content, `<div>\n<pre class="language-js"><code class="language-js"><span class="token comment">// line 1</span>\n\n<span class="token comment">// line 3</span></code></pre>\n</div>`);
});
