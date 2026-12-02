// Build-time hyphenation: inserts soft hyphens (U+00AD) so justified text breaks evenly in every
// browser, whether or not it ships a hyphenation dictionary. Tags, URLs and emails are left alone.
import hyphen from 'hyphen/en/index.js';

const run = hyphen.hyphenateSync;

// Short hyphenated terms ("B-spline", "TB-splines", "hp-refinement", "k-adaptivity") must not break
// at their hyphen. The fonts have no non-breaking hyphen glyph (U+2011), so wrap them in a nowrap span.
// Only text between tags is touched; input must already be HTML-escaped.
const TERM = /(?<![\p{L}\d-])(\p{L}{1,2}-\p{L}+)/gu;
export const keep = (html: string) =>
  html.replace(/(<[^>]*>)|([^<]+)/g, (_m, tag?: string, text?: string) => tag ?? text!.replace(TERM, '<span class="nb">$1</span>'));

export const hy = (html: string) => run(keep(html), { minWordLength: 7 });
