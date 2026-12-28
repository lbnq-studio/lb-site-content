// LB site runtime v2: applies the edits saved in content.json, then starts the page scripts.
// Inlined in every page, right before the animation libraries.
// Everything beyond texts and photos (links, galleries, focus points, texts the page builds itself)
// lives in ext.js on GitHub, so new editor features don't need the pages to be pasted again.
(function () {
  var D = document, H = D.documentElement, W = window;
  var P = (H.lang || '').indexOf('pt') === 0 ? 'pt' : 'en';
  var BASE = 'https://raw.githubusercontent.com/lbnq-studio/lb-site-content/main/';
  var EDIT = /[?&]edit(\b|=|$)/.test(location.search);
  var data = null, gotData = false, gotExt = false, libs = false, started = false;
  function hash(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0).toString(36); }
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function setImg(el, u) { if (el.getAttribute('src') !== u) { el.src = u; el.removeAttribute('srcset'); el.removeAttribute('sizes'); } }
  function apply(root) {
    if (!data) return;
    var t = (data.t && data.t[P]) || {}, im = data.i || {};
    (root || D).querySelectorAll('[data-k]').forEach(function (el) {
      var k = el.getAttribute('data-k');
      if (k.charAt(0) === 'i') { if (im[k]) { if (!el.__lbo) el.__lbo = el.getAttribute('src'); setImg(el, im[k]); } }
      else if (t[k] != null && t[k] !== el.innerHTML) { if (el.__lbo == null) el.__lbo = el.innerHTML; el.innerHTML = t[k]; }
    });
  }
  function ext(fn) { try { if (W.LBX && W.LBX[fn]) W.LBX[fn](W.LBC); } catch (e) {} }
  function start() {
    if (started || !libs || !gotData || !gotExt) return;
    started = true;
    // wait for the whole page to be read, so every held script is there
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run); else run();
  }
  function run() {
    ext('before');
    try { apply(); } catch (e) {}
    if (EDIT) {
      H.classList.remove('js'); H.classList.add('lb-edit');
      fetch(BASE + 'editor.js?t=' + Date.now()).then(function (r) { return r.text(); }).then(function (c) { (0, eval)(c); });
      return;
    }
    D.querySelectorAll('script[type="text/lb-defer"]').forEach(function (o) {
      try { var n = D.createElement('script'); n.text = o.text; o.parentNode.replaceChild(n, o); } catch (e) {}
    });
    ext('after');
  }
  function got(d) { if (gotData) return; data = d; gotData = true; W.LBC.data = d; start(); }
  function gotX(c) { if (gotExt) return; gotExt = true; if (c) { try { (0, eval)(c); } catch (e) {} } start(); }
  W.LBC = { lang: P, hash: hash, norm: norm, edit: EDIT, base: BASE, apply: apply, setImg: setImg, data: null,
    libs: function () { libs = true; start(); } };
  var cached = null, cachedX = null;
  try { cached = JSON.parse(localStorage.getItem('lbc') || 'null'); cachedX = localStorage.getItem('lbx'); } catch (e) {}
  var bucket = EDIT ? Date.now() : Math.floor(Date.now() / 60000);
  fetch(BASE + 'content.json?v=' + bucket).then(function (r) { return r.json(); }).then(function (d) {
    try { localStorage.setItem('lbc', JSON.stringify(d)); } catch (e) {}
    got(d);
  }).catch(function () { got(cached); });
  fetch(BASE + 'ext.js?v=' + bucket).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (c) {
    try { localStorage.setItem('lbx', c); } catch (e) {}
    gotX(c);
  }).catch(function () { gotX(cachedX); });
  // never hold the page for long: use the saved copies (or nothing) after a short wait
  setTimeout(function () { got(cached); gotX(cachedX); }, EDIT ? 8000 : (cached ? 600 : 1500));
})();
