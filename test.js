'use strict';

const assert = require('node:assert/strict');
const { renderBlog } = require('./index.js');

const posts = [
  { title: '<script>"&\'</script>', body: 'First\r\nSecond\rThird\n<b>Last</b>' },
  { title: 'Next post', body: '' }
];
const before = JSON.stringify(posts);
const html = renderBlog(posts, 'Bots & notes');

assert.ok(html.startsWith('<!doctype html>\n'));
assert.ok(html.endsWith('</main></body></html>\n'));
assert.ok(html.includes('<title>Bots &amp; notes</title>'));
assert.ok(html.includes('<h1>Bots &amp; notes</h1>'));
assert.ok(html.includes('<h2>&lt;script&gt;&quot;&amp;&#39;&lt;/script&gt;</h2>'));
assert.ok(html.includes('<p>First<br>\nSecond<br>\nThird<br>\n&lt;b&gt;Last&lt;/b&gt;</p>'));
assert.ok(html.indexOf('Next post') > html.indexOf('&lt;script&gt;'));
assert.equal(JSON.stringify(posts), before);
assert.equal(renderBlog(posts, 'Bots & notes'), html);
assert.ok(renderBlog([]).includes('<h1>botBlog</h1>'));
assert.ok(!renderBlog([]).includes('<article>'));

for (const invalid of [null, {}, 'posts', [null], [{}], [{ title: 'Hi', body: 1 }]]) {
  assert.throws(() => renderBlog(invalid), TypeError);
}
assert.throws(() => renderBlog([], null), TypeError);

console.log('All tests passed');
