// Minimal BibTeX reader for the site's own papers.bib (al-folio style fields).
// Handles {…} and "…" values with nested braces, and the LaTeX accents used in the file.

export interface Paper {
  key: string;
  type: string;
  title: string;
  authors: string[];
  venue?: string;
  year?: number;
  volume?: string;
  pages?: string;
  doi?: string;
  html?: string;
  pdf?: string;
  /** Which version our PDF copy is, e.g. "Preprint (author version)" */
  pdfVersion?: string;
  arxiv?: string;
  abbr?: string;
  note?: string;
  /** The journal special issue the paper appeared in, e.g. AI+Design */
  specialIssue?: string;
  selected: boolean;
  abstract?: string;
  /** Clean BibTeX for citing: the standard fields only, as written in papers.bib */
  bibtex: string;
}

// Fields that are site bookkeeping (al-folio and ours), not part of a citation
const SITE_FIELDS = new Set(['abstract', 'selected', 'abbr', 'bibtex_show', 'preview', 'pdf', 'pdfversion', 'html', 'arxiv', 'specialissue']);

const ACCENTS: Record<string, Record<string, string>> = {
  "'": { e: 'é', a: 'á', i: 'í', o: 'ó', u: 'ú', E: 'É' },
  '`': { e: 'è', a: 'à', i: 'ì', o: 'ò', u: 'ù' },
  '"': { o: 'ö', a: 'ä', u: 'ü', O: 'Ö', A: 'Ä', U: 'Ü' },
  '^': { e: 'ê', a: 'â', o: 'ô' },
};

export function delatex(s: string): string {
  return s
    .replace(/\\(['`"^])\s*\{?\s*([A-Za-z])\}?/g, (_m, acc, ch) => ACCENTS[acc]?.[ch] ?? ch)
    .replace(/\\emph\{([^}]*)\}/g, '$1')
    .replace(/\\&/g, '&')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function readValue(src: string, i: number): [string, number] {
  while (/\s/.test(src[i])) i++;
  if (src[i] === '{' || src[i] === '"') {
    const close = src[i] === '{' ? '}' : '"';
    let depth = 0;
    let j = i;
    for (; j < src.length; j++) {
      const c = src[j];
      if (c === '{') depth++;
      else if (c === '}') depth--;
      if (close === '"' ? c === '"' && j > i && depth === 0 : depth === 0) break;
    }
    return [src.slice(i + 1, j), j + 1];
  }
  const m = /^[^,}\s]+/.exec(src.slice(i));
  const v = m ? m[0] : '';
  return [v, i + v.length];
}

export function parseBib(src: string): Paper[] {
  const papers: Paper[] = [];
  const entryRe = /@(\w+)\s*\{\s*([^,\s]+)\s*,/g;
  let m: RegExpExecArray | null;
  while ((m = entryRe.exec(src))) {
    const fields: Record<string, string> = {};
    let i = entryRe.lastIndex;
    for (;;) {
      while (i < src.length && /[\s,]/.test(src[i])) i++;
      if (i >= src.length || src[i] === '}') break;
      const nm = /^([\w-]+)\s*=/.exec(src.slice(i));
      if (!nm) break;
      i += nm[0].length;
      const [val, next] = readValue(src, i);
      fields[nm[1].toLowerCase()] = val;
      i = next;
    }
    entryRe.lastIndex = i;
    const authors = (fields.author ?? '')
      .split(/\s+and\s+/)
      .map((a) => delatex(a))
      .filter(Boolean)
      .map((a) => (a.includes(',') ? a.split(',').map((s) => s.trim()).reverse().join(' ') : a));
    papers.push({
      key: m[2],
      type: m[1].toLowerCase(),
      title: delatex(fields.title ?? ''),
      authors,
      venue: fields.journal ? delatex(fields.journal) : fields.school ? `PhD thesis, ${delatex(fields.school).replace(/"([^"]*)"/g, '“$1”')}` : undefined,
      year: fields.year ? Number(fields.year) : undefined,
      volume: fields.volume,
      pages: fields.pages,
      doi: fields.doi,
      html: fields.html,
      pdf: fields.pdf,
      arxiv: fields.arxiv,
      abbr: fields.abbr,
      note: fields.note ? delatex(fields.note) : undefined,
      specialIssue: fields.specialissue ? delatex(fields.specialissue) : undefined,
      selected: fields.selected === 'true',
      abstract: fields.abstract ? delatex(fields.abstract) : undefined,
      pdfVersion: fields.pdfversion,
      bibtex: [
        `@${m[1].toLowerCase()}{${m[2]},`,
        Object.entries(fields)
          .filter(([k]) => !SITE_FIELDS.has(k))
          .map(([k, v]) => `  ${k} = {${v.replace(/\s+/g, ' ').trim()}}`)
          .join(',\n'),
        '}',
      ].join('\n'),
    });
  }
  return papers;
}
