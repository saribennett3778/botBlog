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

for (const separator of ['\r\n', '\r', '\n', '\u2028', '\u2029']) {
  const result = renderBlog([{ title: 'Line breaks', body: `First${separator}<b>Last</b>` }]);
  assert.ok(result.includes('<p>First<br>\n&lt;b&gt;Last&lt;/b&gt;</p>'));
}

const mixedLines = renderBlog([{
  title: 'Mixed separators',
  body: '\u2028First\r\nSecond\u2029\u2028Third\rFourth\n'
}]);
assert.ok(mixedLines.includes('<p><br>\nFirst<br>\nSecond<br>\n<br>\nThird<br>\nFourth<br>\n</p>'));

for (const invalid of [null, {}, 'posts', [null], [{}], [{ title: 'Hi', body: 1 }]]) {
  assert.throws(() => renderBlog(invalid), TypeError);
}
assert.throws(() => renderBlog([], null), TypeError);

assert.throws(() => renderBlog(new Array(1)), {
  name: 'TypeError',
  message: 'Post 1 needs string title and body fields'
});

for (const invalid of [[], function post() {}]) {
  Object.assign(invalid, { title: 'Not a record', body: 'Still invalid' });
  assert.throws(() => renderBlog([posts[0], invalid]), {
    name: 'TypeError',
    message: 'Post 2 needs string title and body fields'
  });
}
