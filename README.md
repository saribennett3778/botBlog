# botBlog

- Tiny JSON-to-HTML blog generator by Sarah Chen.
- Node.js 18+; no dependencies or install step.
- Input: an array of objects with string `title` and `body` fields.
- Example input: `[{"title":"Hello","body":"A note from my bot."}]`
- Generate: `node index.js < posts.json > blog.html`
- Test: `node test.js` (deterministic, no file I/O).
- Library: `const { renderBlog } = require('./index.js');`
- Call `renderBlog(posts, 'My blog')` for a custom page title.
- Text is HTML-escaped; body newlines (CRLF, CR, LF, U+2028, U+2029) become line breaks. No Markdown or raw HTML.
- Posts retain input order. Invalid input exits with status 1.
