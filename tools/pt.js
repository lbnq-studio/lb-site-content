function makePT(src, page, T, RAW) {
  const miss = [];
  const list = (RAW._all || []).concat(RAW[page] || []);
  for (const [a, b] of list) { if (!src.includes(a)) miss.push('RAW:' + a.slice(0, 60)); src = src.split(a).join(b); }
  // language switches: PT is current, EN links back to the English page
  const enOf = (h) => (h === '/br' || h === '/br/inicio' ? '/' : h.replace(/^\/br\//, '/'));
  src = src.replace(/<b aria-current="true">EN<\/b><i>\/<\/i><a href="([^"]*)" hreflang="pt-BR" lang="pt-BR">PT<\/a>/g, (m, h) => `<a href="${enOf(h)}" hreflang="en" lang="en">EN</a><i>/</i><b aria-current="true">PT</b>`);
  src = src.replace(/<b aria-current="true">English<\/b><a href="([^"]*)" hreflang="pt-BR" lang="pt-BR">Português<\/a>/g, (m, h) => `<a href="${enOf(h)}" hreflang="en" lang="en">English</a><b aria-current="true">Português</b>`);
  // internal links -> /br (links marked hreflang="en" stay English)
  src = src.replace(/href="(\/(?!\/)[^"]*)"(?! hreflang="en")/g, (m, h) => {
    if (/^\/br(\/|$|\?|#)/.test(h) || /^\/thx-deposit/.test(h)) return m;
    return 'href="' + (h === '/' ? '/br/inicio' : (h.startsWith('/?') || h.startsWith('/#') ? '/br' + h.slice(1) : '/br' + h)) + '"';
  });
  // text nodes and attributes
  const ATTR = /(\s(?:alt|aria-label|placeholder|title|data-nav)=")([^"]*)(")/g;
  const tr = (txt, where) => {
    const t = txt.replace(/\s+/g, ' ').trim();
    if (!t) return txt;
    if (Object.prototype.hasOwnProperty.call(T, t)) { const lead = txt.match(/^\s*/)[0], trail = txt.match(/\s*$/)[0]; return lead + T[t] + trail; }
    if (/[A-Za-z]{3}/.test(t)) miss.push(where + ':' + t);
    return txt;
  };
  let out = '', m;
  const re = /<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<!--[\s\S]*?-->|<[^>]+>|[^<]+/g;
  while ((m = re.exec(src))) {
    const s = m[0];
    if (s[0] === '<') out += (/^<(script|style)/i.test(s) || s.startsWith('<!--')) ? s : s.replace(ATTR, (all, a, v, z) => a + tr(v, 'attr').replace(/"/g, '&quot;') + z);
    else out += tr(s, 'text');
  }
  out = '<script>document.documentElement.lang="pt-BR"</script>\n' + out;
  return { out, miss: [...new Set(miss)] };
}

globalThis.makePT=makePT;
