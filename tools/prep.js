// Prepares a page snippet for the site editor.
// 1. marks editable texts and photos with data-k (a hash of the English text / photo address),
// 2. holds the page scripts (type="text/lb-defer") until the saved changes are applied,
// 3. adds the small runtime that loads content.json from GitHub.
// Runs in a browser (needs DOMParser). Usage: LBprep(snippetHtml) -> { out, n, imgs, warn }
(function (G) {
  const TEXT_TAGS = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'LI', 'DT', 'DD', 'LABEL', 'FIGCAPTION', 'BLOCKQUOTE', 'A', 'BUTTON', 'SPAN', 'SMALL', 'B', 'STRONG', 'EM', 'I', 'DIV', 'TD', 'TH', 'CITE'];
  const INLINE = new Set(['EM', 'I', 'B', 'STRONG', 'BR', 'A', 'SUP', 'SUB', 'U']);
  const ALL = TEXT_TAGS.concat(['IMG']);
  const hash = (s) => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0).toString(36); };
  const norm = (s) => s.replace(/\s+/g, ' ').trim();

  function qualifies(el) {
    if (!norm(el.textContent)) return false;
    if (el.closest('.lang, .ld, [data-k-skip]')) return false;
    for (const d of el.querySelectorAll('*')) if (!INLINE.has(d.tagName)) return false;
    return true;
  }

  function prep(src) {
    const warn = [];
    // 1 · keys, decided on a parsed copy
    const doc = new DOMParser().parseFromString('<!doctype html><html><body>' + src + '</body></html>', 'text/html');
    const els = [...doc.body.querySelectorAll(ALL.join(','))];
    const keys = els.map((el) => {
      if (el.tagName === 'IMG') { const s = el.getAttribute('src') || ''; return /^https?:/.test(s) ? 'i' + hash(s) : null; }
      if (!qualifies(el)) return null;
      // outermost only: skip when an ancestor already qualifies
      for (let a = el.parentElement; a && a !== doc.body; a = a.parentElement) if (TEXT_TAGS.includes(a.tagName) && qualifies(a)) return null;
      return 't' + hash(norm(el.textContent));
    });
    // 2 · write them into the original text, tag by tag in the same order (scripts, styles and comments skipped)
    const re = /<(script|style|template|textarea|noscript)\b[^>]*>[\s\S]*?<\/\1>|<!--[\s\S]*?-->|<([a-zA-Z][a-zA-Z0-9]*)\b/g;
    const tagSet = new Set(ALL.map((t) => t.toLowerCase()));
    let out = '', last = 0, i = 0, m, n = 0, imgs = 0;
    while ((m = re.exec(src))) {
      if (m[1] || m[0].startsWith('<!--')) continue;
      const name = m[2].toLowerCase();
      if (!tagSet.has(name)) continue;
      const el = els[i];
      if (!el || el.tagName.toLowerCase() !== name) { warn.push('order mismatch at tag ' + i + ' (' + name + ')'); return { out: null, warn }; }
      const k = keys[i++];
      if (k) {
        const end = m.index + m[0].length;
        out += src.slice(last, end) + ' data-k="' + k + '"';
        last = end; n++; if (k[0] === 'i') imgs++;
      }
    }
    if (i !== els.length) { warn.push('count mismatch ' + i + ' vs ' + els.length); return { out: null, warn }; }
    out += src.slice(last);
    // 3 · hold the page scripts and add the runtime
    const libs = out.indexOf('<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/');
    const lenisEnd = out.indexOf('</script>', out.indexOf('<script src="https://cdn.jsdelivr.net/npm/lenis')) + 9;
    if (libs < 0 || lenisEnd < 9) { warn.push('libs not found'); return { out: null, warn }; }
    let tail = out.slice(lenisEnd).replace(/<script>/g, '<script type="text/lb-defer">');
    out = out.slice(0, libs) + G.LB_RUNTIME + '\n' + out.slice(libs, lenisEnd) + '\n<script>window.LBC&&LBC.libs()</script>' + tail;
    return { out, n, imgs, warn };
  }
  G.LBprep = prep;
  G.LBhash = hash;
})(globalThis);
