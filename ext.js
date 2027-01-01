// LB site extensions, loaded by the page runtime (and by the editor) from GitHub.
// Applies what the runtime itself doesn't: link targets (h), galleries (g), focus points (f),
// and gives an editing key to every text the page code didn't mark.
// Changes here go live on every page without pasting the pages again.
(function (W) {
  var D = document;
  var INLINE = { EM: 1, I: 1, B: 1, STRONG: 1, BR: 1, A: 1, SUP: 1, SUB: 1, U: 1 };
  var SKIP = 'script,style,noscript,svg,template,textarea,input,select,option,.lang,.ld,[data-k-skip],[class^="lbx"],[id^="lbx"]';
  var X = {};

  function L() { return W.LBC; }
  function scope() { var s = D.getElementById('lb-sqs'); var r = []; if (s) { for (var n = s.nextElementSibling; n; n = n.nextElementSibling) r.push(n); } return r.length ? r : [D.body]; }
  function hash(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0).toString(36); }
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function setImg(el, u) { if (el.getAttribute('src') !== u) { el.src = u; el.removeAttribute('srcset'); el.removeAttribute('sizes'); } }

  // page and link identity, the same in English and Portuguese
  function pageId(p) {
    p = (p || location.pathname).replace(/\/+$/, '') || '/';
    if (p === '/br' || p === '/br/inicio' || p === '/home-new') return '/';
    if (p.indexOf('/br/') === 0) p = p.slice(3);
    return p.replace(/-br$/, '');
  }
  function normHref(h) {
    if (!h) return '';
    if (/^https?:\/\/(www\.)?lucasbianque\.com\.br/.test(h)) h = h.replace(/^https?:\/\/(www\.)?lucasbianque\.com\.br/, '') || '/';
    if (h.charAt(0) === '/') { var q = h.split(/([?#].*)/); return pageId(q[0]) + (q[1] || ''); }
    return h;
  }
  X.pageId = pageId; X.normHref = normHref;
  // a link saved in English form, written for the current language
  X.localHref = function (h) {
    if (L().lang !== 'pt' || !h || h.charAt(0) !== '/') return h;
    var q = h.split(/([?#].*)/), p = q[0] || '/';
    if (/^\/thx-deposit$/.test(p)) p = '/thx-deposit-br';
    else p = p === '/' ? '/br/inicio' : '/br' + p;
    return p + (q[1] || '');
  };

  // ---------- texts without a key ----------
  function qualifies(el) {
    if (!norm(el.textContent)) return false;
    var all = el.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) if (!INLINE[all[i].tagName]) return false;
    return true;
  }
  function trivial(s) { return s.length < 2 || /^[\d\s\/·()→←↓↑+×—–.:%,#*-]+$/.test(s); }
  X.keyify = function (roots) {
    var made = 0; X.fresh = [];
    (roots || scope()).forEach(function (root) {
      var walker = D.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], n;
      while ((n = walker.nextNode())) list.push(n);
      list.forEach(function (t) {
        var s = norm(t.nodeValue); if (trivial(s)) return;
        var p = t.parentElement; if (!p || p.closest('[data-k]') || p.closest(SKIP)) return;
        // climb to the outermost element that holds only this kind of text
        var best = null;
        for (var a = p; a && a !== root.parentElement; a = a.parentElement) {
          if (a.closest(SKIP)) { best = null; break; }
          if (qualifies(a)) best = a; else break;
        }
        if (best && !best.hasAttribute('data-k')) { best.setAttribute('data-k', 't' + hash(norm(best.textContent))); X.fresh.push(best); made++; return; }
        if (!best) { // loose text beside other elements: wrap it
          var sp = D.createElement('span'); sp.setAttribute('data-k', 't' + hash(s)); sp.className = 'lbk';
          var lead = t.nodeValue.match(/^\s*/)[0], tail = t.nodeValue.match(/\s*$/)[0];
          sp.textContent = t.nodeValue.trim();
          var frag = D.createDocumentFragment();
          if (lead) frag.appendChild(D.createTextNode(lead));
          frag.appendChild(sp);
          if (tail && tail !== t.nodeValue) frag.appendChild(D.createTextNode(tail));
          t.parentNode.replaceChild(frag, t); X.fresh.push(sp); made++;
        }
      });
    });
    return made;
  };

  // ---------- links ----------
  X.keyLinks = function () {
    var seen = {}, pid = pageId();
    scope().forEach(function (root) {
      root.querySelectorAll('a[href]').forEach(function (a) {
        if (a.closest('.lang') || a.hasAttribute('data-lba')) return;
        var h = normHref(a.getAttribute('href')); var c = (seen[h] = (seen[h] || 0) + 1);
        a.setAttribute('data-lba', 'a' + hash(pid + '|' + h + '|' + c));
        if (a.__lbh == null) a.__lbh = a.getAttribute('href');
      });
    });
  };
  X.applyLinks = function (d) {
    var h = (d && d.h) || {};
    D.querySelectorAll('a[data-lba]').forEach(function (a) {
      var v = h[a.getAttribute('data-lba')];
      if (v) { a.setAttribute('href', X.localHref(v)); if (/^https?:/.test(v) && !/lucasbianque\.com\.br/.test(v)) { a.target = '_blank'; a.rel = 'noopener'; } }
    });
  };

  // ---------- galleries ----------
  function media(el) { return el.tagName === 'IMG' || el.tagName === 'VIDEO' ? el : el.querySelector('img,video'); }
  function isSlot(c) {
    if (/^(SCRIPT|STYLE)$/.test(c.tagName)) return false;
    var m = c.tagName === 'IMG' ? [c] : c.querySelectorAll('img,video');
    if (m.length !== 1) return false;
    if (c.querySelector && c.querySelector('h1,h2,h3,p')) return false;
    return true;
  }
  X.keyGalleries = function () {
    var out = [];
    scope().forEach(function (root) {
      root.querySelectorAll('*').forEach(function (el) {
        if (el.hasAttribute('data-lbg') || el.closest('.mq,.flt,[data-k-skip]')) return;
        var slots = [].filter.call(el.children, isSlot);
        if (slots.length < 2 || slots.length < el.children.length - 2) return;
        var keys = slots.map(function (s) { var m = media(s); return m.getAttribute('data-k') || ('i' + hash(m.getAttribute('src') || '')); });
        var k = 'g' + hash(keys.join('|'));
        el.setAttribute('data-lbg', k);
        el.__lbSlots = slots.map(function (s) { return s.cloneNode(true); });
        el.__lbFirst = slots[0];
        out.push(el);
      });
    });
    return out;
  };
  function isH(it) { return it.r && it.r > 1.15; }
  function setMedia(slot, it) {
    var m = media(slot), ar = isH(it) ? '3/2' : '';
    if (it.t === 'v') {
      var v = D.createElement('video');
      v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
      v.preload = 'none'; if (it.p) v.poster = it.p;
      v.className = m.className; v.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;' + (it.f ? 'object-position:' + it.f : '');
      v.setAttribute('data-lbv', it.u);
      m.parentNode.replaceChild(v, m);
      X.watchVideo(v);
    } else {
      if (m.tagName === 'VIDEO') { var im = D.createElement('img'); im.className = m.className; m.parentNode.replaceChild(im, m); m = im; }
      setImg(m, it.u); m.removeAttribute('data-k'); m.loading = 'lazy';
      if (it.f) m.style.objectPosition = it.f;
    }
    if (slot !== m && ar) { slot.style.aspectRatio = ar; slot.setAttribute('data-ar', 'h'); }
    if (!it.r) { var mm = media(slot); if (mm) mm.__lbAuto = 1; }
  }
  // foto ou vídeo trocado numa galeria: se o arquivo for horizontal, o quadro vira horizontal (e volta a vertical se trocar de novo)
  function fitSlot(m) {
    if (!m || !(m.__lbo != null || m.__lbAuto)) return;
    var slot = m.parentElement; while (slot && slot.parentElement && !slot.parentElement.hasAttribute('data-lbg')) slot = slot.parentElement;
    if (!slot || !slot.parentElement || slot === m) return;
    var w = m.naturalWidth || m.videoWidth, h = m.naturalHeight || m.videoHeight; if (!w || !h) return;
    if (w / h > 1.15) { slot.style.aspectRatio = '3/2'; slot.setAttribute('data-ar', 'h'); }
    else if (slot.getAttribute('data-ar') === 'h') { slot.style.aspectRatio = ''; slot.removeAttribute('data-ar'); }
  }
  function onMedia(e) { var t = e.target; if (t && (t.tagName === 'IMG' || t.tagName === 'VIDEO')) fitSlot(t); }
  D.addEventListener('load', onMedia, true); D.addEventListener('loadedmetadata', onMedia, true);
  X.fitAll = function () { D.querySelectorAll('[data-lbg] img, [data-lbg] video').forEach(function (m) { if (m.complete || m.readyState > 0) fitSlot(m); }); };
  X.applyGalleries = function (d) {
    var g = (d && d.g) || {};
    D.querySelectorAll('[data-lbg]').forEach(function (el) {
      var list = g[el.getAttribute('data-lbg')]; if (!list || !list.length || !el.__lbSlots) return;
      var tpl = el.__lbSlots, cur = [].filter.call(el.children, isSlot);
      var anchor = cur.length ? cur[0] : null, parent = el;
      var before = anchor ? anchor.previousSibling : el.lastChild;
      cur.forEach(function (c) { c.remove(); });
      var frag = D.createDocumentFragment();
      list.forEach(function (it, i) { var s = tpl[i % tpl.length].cloneNode(true); setMedia(s, it); frag.appendChild(s); });
      if (before && before.parentNode === parent) parent.insertBefore(frag, before.nextSibling); else parent.insertBefore(frag, parent.firstChild);
    });
  };

  // ---------- phone versions of photos (<picture><source media=...>) ----------
  X.keySources = function () {
    D.querySelectorAll('picture source[srcset]').forEach(function (so) {
      if (so.hasAttribute('data-k')) return;
      var u = so.getAttribute('srcset').split(/\s+/)[0];
      so.setAttribute('data-k', 'i' + hash(u)); so.__lbo = u;
    });
  };
  X.applySources = function (d) {
    var im = (d && d.i) || {};
    D.querySelectorAll('picture source[data-k]').forEach(function (so) { var v = im[so.getAttribute('data-k')]; if (v) so.setAttribute('srcset', v); });
  };

  // ---------- focus points ----------
  X.applyFocus = function (d) {
    var f = (d && d.f) || {};
    D.querySelectorAll('img[data-k]').forEach(function (im) { var v = f[im.getAttribute('data-k')]; if (v) im.style.objectPosition = v; });
  };

  // ---------- videos (loaded only near the screen; HLS through a small player when needed) ----------
  var hlsP = null;
  function hls() { return hlsP || (hlsP = new Promise(function (ok) { var s = D.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.light.min.js'; s.onload = function () { ok(W.Hls); }; s.onerror = function () { ok(null); }; D.head.appendChild(s); })); }
  function load(v) {
    if (v.__lbl) return; v.__lbl = 1; var u = v.getAttribute('data-lbv');
    if (/\.m3u8(\?|$)/.test(u) && !v.canPlayType('application/vnd.apple.mpegurl')) {
      hls().then(function (H) { if (H && H.isSupported()) { var h = new H(); h.loadSource(u); h.attachMedia(v); v.play().catch(function () {}); } });
    } else { v.src = u; v.play().catch(function () {}); }
  }
  var io = 'IntersectionObserver' in W ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } }); }, { rootMargin: '600px' }) : null;
  X.watchVideo = function (v) { if (io) io.observe(v); else load(v); };

  // ---------- run ----------
  // edits published from this browser in the last minutes: GitHub can serve the old content.json for up to
  // 5 minutes, so the editor keeps what it published and lays it over the file until the file catches up
  X.pending = function (C) {
    var d = C.data, p;
    try { p = JSON.parse(localStorage.getItem('lbpend') || 'null'); } catch (e) { p = null; }
    if (!p || !d) return;
    if ((d.v || 0) >= p.v || Date.now() - p.v > 15 * 60000) { try { localStorage.removeItem('lbpend'); } catch (e) {} return; }
    var put = function (dst, src) { Object.keys(src || {}).forEach(function (k) { if (src[k] === null) delete dst[k]; else dst[k] = src[k]; }); };
    d.t = d.t || {}; ['en', 'pt'].forEach(function (l) { d.t[l] = d.t[l] || {}; put(d.t[l], (p.t || {})[l]); });
    ['i', 'h', 'g', 'f'].forEach(function (k) { d[k] = d[k] || {}; put(d[k], p[k]); });
  };
  // textos iguais em lugares diferentes que precisam de edição separada: o segundo ganha uma chave própria
  var SPLIT = [['tw4nt3r', 'strong'], ['t1pucsan', 'strong']];
  X.split = function () {
    // item de menu: a chave vai para o link de dentro, assim trocar o texto não apaga o link
    D.querySelectorAll('li[data-k]').forEach(function (li) {
      var a = li.children.length === 1 && li.firstElementChild.tagName === 'A' ? li.firstElementChild : null;
      if (a && !a.hasAttribute('data-k') && li.textContent.trim() === a.textContent.trim()) { a.setAttribute('data-k', li.getAttribute('data-k')); li.removeAttribute('data-k'); }
    });
    SPLIT.forEach(function (s) { D.querySelectorAll(s[1] + '[data-k="' + s[0] + '"]').forEach(function (e) { e.setAttribute('data-k', s[0] + 's'); }); });
  };
  // português ocupa mais espaço: títulos serifados um pouco menores e o título da home com a largura toda
  X.ptType = function (C) {
    if (C.lang !== 'pt' || D.getElementById('lb-pt-type')) return;
    var st = D.createElement('style'); st.id = 'lb-pt-type';
    st.textContent = '@media (min-width:768px){html .hero .hero-c h1{grid-column:1/-1;font-size:clamp(44px,6vw,105px)}' +
      'html body .h2{font-size:clamp(36px,4.25vw,74px)}html body .hw-l .h2{font-size:clamp(32px,3.35vw,60px)}}';
    D.head.appendChild(st);
  };
// versão compacta no computador: encolhe tudo o que tem tamanho fixo em px (letras, espaços, botões) para 85%,
// como o zoom de 85% do navegador faria, sem mexer nas medidas que as animações usam (vh, vw, %)
X.compact = function (C) {
  // no computador, 88% em português e 91% em inglês; ?compacto=NN no endereço testa outro valor (100 = tamanho original)
  var q = location.search.match(/[?&]compacto(?:=(\d{2,3}))?\b/), F = q && q[1] ? Math.min(1, Math.max(0.8, q[1] / 100)) : (C && C.lang === 'pt' ? 0.88 : 0.91);
  if (F >= 1) return;
  var FT = Math.min(1, F + 0.09); // parágrafos sem serifa encolhem menos (1 a 2 px maiores que o resto)
  if (!W.matchMedia || !W.matchMedia('(min-width: 1000px)').matches || D.documentElement.hasAttribute('data-lbz')) return;
  D.documentElement.setAttribute('data-lbz', '');
  var rx = /(-?\d*\.?\d+)px/g, rv = /(-?\d*\.?\d+)vw/g;
  var VW = /^(font-size|letter-spacing|gap|row-gap|column-gap|padding|margin)/;
  var SERIF = /(^|[\s,>+~])(h1|h2|h3|h4|blockquote|summary|dt)\b|\.sf\b|\.h2\b|\.q\b|em\b/;
  var scale = function (v, p, sel) {
    var f = F;
    if (p === 'font-size' && !SERIF.test(sel || '')) { var px = (v.match(rx) || []).map(parseFloat); if (px.length && Math.max.apply(0, px) >= 14 && Math.max.apply(0, px) <= 24) f = FT; }
    v = v.replace(rx, function (m, n) { var x = parseFloat(n); if (Math.abs(x) <= 2) return m; return (Math.round(x * f * 100) / 100) + 'px'; });
    // letras e espaços que acompanham a largura da tela (vw) também diminuem, senão os títulos grandes ficam iguais
    if (VW.test(p)) v = v.replace(rv, function (m, n) { return (Math.round(parseFloat(n) * f * 1000) / 1000) + 'vw'; });
    return v;
  };
  var walk = function (rules) {
    [].forEach.call(rules, function (r) {
      if (r.style) {
        for (var i = 0; i < r.style.length; i++) {
          var p = r.style[i]; if (/^(border(?!-radius)|outline|box-shadow|transition|animation)/.test(p)) continue;
          var v = r.style.getPropertyValue(p); if (v.indexOf('px') < 0 && v.indexOf('vw') < 0) continue;
          r.style.setProperty(p, scale(v, p, r.selectorText), r.style.getPropertyPriority(p));
        }
      }
      if (r.cssRules && !(r.media && /max-width/.test(r.media.mediaText))) walk(r.cssRules);
    });
  };
  D.querySelectorAll('.sqs-block style, #lb-pt-type').forEach(function (st) { try { walk(st.sheet.cssRules); } catch (e) {} });
};
  X.before = function (C) {
    X.ptType(C);
    X.compact(C);
    X.split();
    X.pending(C);
    var d = C.data || {};
    X.keyify(); X.keyLinks(); X.keyGalleries(); X.keySources();
    X.applyGalleries(d); X.applyLinks(d); X.applyFocus(d); X.applySources(d);
  };
  X.after = function (C) {
    // texts the page scripts build (form options, sliders…): key them and apply saved edits as they appear
    var d = C.data || {}, n = 0;
    setTimeout(X.fitAll, 0);
    // só aplica nos textos que acabaram de ganhar chave: reaplicar em tudo desmontava os títulos animados (já divididos em palavras)
    function pass() {
      if (X.keyify()) { var t = (d.t && d.t[C.lang]) || {}; X.fresh.forEach(function (el) { var v = t[el.getAttribute('data-k')]; if (v != null && v !== el.innerHTML) { if (el.__lbo == null) el.__lbo = el.innerHTML; el.innerHTML = v; } }); }
      X.keyLinks(); X.applyLinks(d);
    }
    var mo = 'MutationObserver' in W ? new MutationObserver(function () { if (n++ < 400) pass(); }) : null;
    setTimeout(pass, 0); setTimeout(pass, 400);
    if (mo) { scope().forEach(function (r) { mo.observe(r, { childList: true, subtree: true }); }); setTimeout(function () { mo.disconnect(); }, 4000); }
  };
  W.LBX = X;
})(window);
