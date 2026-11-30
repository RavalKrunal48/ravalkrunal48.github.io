// Build-time hyphenation: inserts soft hyphens (U+00AD) so justified text breaks evenly in every
// browser, whether or not it ships a hyphenation dictionary. Tags, URLs and emails are left alone.
import hyphen from 'hyphen/en/index.js';

const run = hyphen.hyphenateSync;

export const hy = (html: string) => run(html, { minWordLength: 7 });
