'use strict';

const escapeHtml = value => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

function renderBlog(posts, title = 'botBlog') {
  if (!Array.isArray(posts) || typeof title !== 'string') {
    throw new TypeError('Expected a posts array and a string title');
  }

  const articles = Array.from(posts, (post, index) => {
    if (!post || typeof post !== 'object' || Array.isArray(post) ||
        typeof post.title !== 'string' || typeof post.body !== 'string') {
      throw new TypeError(`Post ${index + 1} needs string title and body fields`);
    }
    const body = escapeHtml(post.body).replace(/\r\n|[\r\n\u2028\u2029]/g, '<br>\n');
    return `<article><h2>${escapeHtml(post.title)}</h2><p>${body}</p></article>`;
  });

  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${escapeHtml(title)}</title></head>`,
    `<body><main><h1>${escapeHtml(title)}</h1>`,
    ...articles,
    '</main></body></html>',
    ''
  ].join('\n');
}

module.exports = { renderBlog };

if (require.main === module) {
  try {
    const input = require('node:fs').readFileSync(0, 'utf8');
    process.stdout.write(renderBlog(JSON.parse(input)));
  } catch (error) {
    process.stderr.write(`botBlog: ${error.message}\n`);
    process.exitCode = 1;
  }
}
