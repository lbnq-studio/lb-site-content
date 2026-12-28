// LB site runtime: applies the edits saved in content.json, then starts the page scripts.
// Inlined in every page, right before the animation libraries.
(function () {
  var D = document, H = D.documentElement, W = window;
  var P = (H.lang || '').indexOf('pt') === 0 ? 'pt' : 'en';
  var BASE = 'https://raw.githubusercontent.com/lbnq-studio/lb-site-content/main/';
  var EDIT = /[?&]edit(\b|=|$)/.test(location.search);
  var data = null, gotData = false, libs = false, started = false;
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
  // texts and photos the page scripts build themselves (no data-k): match them by their text or address
  function late() {
    if (!data) return;
    var t = (data.t && data.t[P]) || {}, im = data.i || {};
    if (!Object.keys(t).length && !Object.keys(im).length) return;
    D.querySelectorAll('#lb-sqs ~ * p:not([data-k]), #lb-sqs ~ * h3:not([data-k]), #lb-sqs ~ * span:not([data-k]), #lb-sqs ~ * dd:not([data-k]), #lb-sqs ~ * a:not([data-k])').forEach(function (el) {
      if (el.children.length && el.querySelector('div,p,h1,h2,h3,img,svg')) return;
      var k = 't' + hash(norm(el.textContent));
      if (t[k] != null) el.innerHTML = t[k];
    });
    D.querySelectorAll('img:not([data-k])').forEach(function (el) { var s = el.getAttribute('src'); if (s) { var k = 'i' + hash(s); if (im[k]) setImg(el, im[k]); } });
  }
  function start() {
    if (started || !libs || !gotData) return;
    started = true;
    try { apply(); } catch (e) {}
    if (EDIT) {
      H.classList.remove('js'); H.classList.add('lb-edit');
      fetch(BASE + 'editor.js?t=' + Date.now()).then(function (r) { return r.text(); }).then(function (c) { (0, eval)(c); });
      return;
    }
    D.querySelectorAll('script[type="text/lb-defer"]').forEach(function (o) {
      var n = D.createElement('script'); n.text = o.text; o.parentNode.replaceChild(n, o);
    });
    setTimeout(function () { try { late(); } catch (e) {} }, 400);
  }
  function got(d) { if (gotData) return; data = d; gotData = true; W.LBC.data = d; start(); }
  W.LBC = { lang: P, hash: hash, edit: EDIT, base: BASE, apply: apply, data: null,
    libs: function () { libs = true; start(); } };
  var cached = null;
  try { cached = JSON.parse(localStorage.getItem('lbc') || 'null'); } catch (e) {}
  var bucket = EDIT ? Date.now() : Math.floor(Date.now() / 60000);
  fetch(BASE + 'content.json?v=' + bucket).then(function (r) { return r.json(); }).then(function (d) {
    try { localStorage.setItem('lbc', JSON.stringify(d)); } catch (e) {}
    got(d);
  }).catch(function () { got(cached); });
  // never hold the page for long: use the saved copy (or nothing) after a short wait
  setTimeout(function () { got(cached); }, EDIT ? 8000 : (cached ? 600 : 1500));
})();
