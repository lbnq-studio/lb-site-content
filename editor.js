// Editor do site · Lucas Bianque Studio
// Abre com ?edit no fim do endereço de qualquer página. Textos e fotos marcados com data-k podem ser trocados.
// Salva no content.json deste repositório pelo script do Google (que guarda a senha e a chave do GitHub).
(function () {
  if (window.__lbEditor) return; window.__lbEditor = 1;
  const API = 'https://script.google.com/macros/s/AKfycbzXBZP1feN-sZtzbsCilA4orG8F6tv5M8Q4O6SgpuAODUF1xChJG2K_5HxsLNe6QW9OcA/exec';
  const C = window.LBC, L = C.lang, O = L === 'pt' ? 'en' : 'pt';
  const NAME = { en: 'inglês', pt: 'português' };
  const D = document;
  const data = C.data || { t: { en: {}, pt: {} }, i: {}, p: { en: [], pt: [] } };
  const pending = new Set(((data.p || {})[L]) || []);
  const ch = { t: { en: {}, pt: {} }, i: {}, p: { en: {}, pt: {} } };
  const KEEP = 30 * 864e5;
  let key = (() => { try { const o = JSON.parse(localStorage.getItem('lbk') || 'null'); return o && o.t > Date.now() - KEEP ? o.k : ''; } catch (_) { return ''; } })();
  const saveKey = (k) => { try { k ? localStorage.setItem('lbk', JSON.stringify({ k, t: Date.now() })) : localStorage.removeItem('lbk'); } catch (_) {} };
  let count = 0;

  // ---------- estilo ----------
  const css = D.createElement('style');
  css.textContent = `
  html.lb-edit .ld{display:none!important}
  html.lb-edit{scroll-behavior:auto}
  html.lb-edit .hs-track,html.lb-edit .rail,html.lb-edit .pv-rail{flex-wrap:wrap!important;width:auto!important;max-width:100%!important;transform:none!important;row-gap:48px}
  html.lb-edit .hs,html.lb-edit .hs-pin,html.lb-edit .rail-w,html.lb-edit .pv-wrap{height:auto!important;overflow:visible!important}
  html.lb-edit body{padding-top:56px!important}
  html.lb-edit [data-k]{cursor:text;outline:1px dashed rgba(236,236,232,.0);outline-offset:3px;transition:outline-color .2s}
  html.lb-edit [data-k]:hover{outline-color:rgba(236,236,232,.55)}
  html.lb-edit img[data-k]{cursor:pointer}
  html.lb-edit img[data-k]:hover{outline:2px solid #e9c46a;outline-offset:-2px}
  html.lb-edit [data-k].lbx-on{outline:1px solid #e9c46a!important;background:rgba(233,196,106,.08)}
  html.lb-edit [data-k].lbx-ch{outline:1px solid rgba(120,200,140,.8)}
  html.lb-edit [data-k].lbx-pend{outline:1px dashed #e9a46a}
  .lbx-bar,.lbx-pan,.lbx-mod,.lbx-toast{font:13px/1.4 "Helvetica Neue",Helvetica,Arial,sans-serif;color:#ecece8;letter-spacing:0;text-transform:none}
  .lbx-bar{position:fixed;left:0;right:0;top:0;height:56px;z-index:2147483000;background:#0b0b0b;border-bottom:1px solid #2a2a2a;display:flex;align-items:center;gap:10px;padding:0 16px}
  .lbx-bar b{font-weight:500}
  .lbx-bar .sp{flex:1}
  .lbx-btn{appearance:none;border:1px solid #3a3a3a;background:#1a1a1a;color:#ecece8;border-radius:999px;padding:8px 14px;font:inherit;cursor:pointer}
  .lbx-btn:hover{border-color:#777}
  .lbx-btn.pri{background:#ecece8;color:#121212;border-color:#ecece8}
  .lbx-btn[disabled]{opacity:.4;cursor:default}
  .lbx-mut{color:#9a9a95}
  .lbx-pan{position:fixed;right:16px;bottom:16px;width:min(440px,calc(100vw - 32px));max-height:70vh;overflow:auto;z-index:2147483001;background:#151515;border:1px solid #333;border-radius:14px;padding:16px;box-shadow:0 20px 60px rgba(0,0,0,.6)}
  .lbx-pan h4{margin:0 0 8px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#9a9a95;font-weight:400}
  .lbx-pan textarea,.lbx-mod input{width:100%;box-sizing:border-box;background:#0d0d0d;color:#ecece8;border:1px solid #333;border-radius:10px;padding:10px;font:14px/1.45 "Helvetica Neue",Helvetica,Arial,sans-serif}
  .lbx-pan textarea{min-height:90px;resize:vertical}
  .lbx-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
  .lbx-mod{position:fixed;inset:0;z-index:2147483002;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:20px}
  .lbx-box{background:#151515;border:1px solid #333;border-radius:16px;padding:22px;width:min(760px,100%);max-height:86vh;overflow:auto}
  .lbx-box h3{margin:0 0 6px;font-size:18px;font-weight:500}
  .lbx-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
  .lbx-tabs button{font:inherit;font-size:13px;padding:7px 14px;border-radius:999px;border:1px solid #444;background:none;color:inherit;cursor:pointer}
  .lbx-tabs button.on{background:#f2f0ea;color:#121212;border-color:#f2f0ea}
  .lbx-tabs small{opacity:.6;margin-left:6px}
  .lbx-grid figure{margin:0;cursor:pointer}
  .lbx-grid figcaption{font-size:11px;opacity:.6;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .lbx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;margin-top:14px}
  .lbx-grid img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;cursor:pointer;border:2px solid transparent}
  .lbx-grid img:hover{border-color:#e9c46a}
  .lbx-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483003;background:#ecece8;color:#121212;padding:10px 16px;border-radius:999px}
  `;
  D.head.appendChild(css);

  // ---------- utilidades ----------
  const $ = (h) => { const t = D.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const toast = (m, ms) => { const t = $('<div class="lbx-toast"></div>'); t.textContent = m; D.body.appendChild(t); setTimeout(() => t.remove(), ms || 3500); };
  const post = (action, extra) => fetch(API, { method: 'POST', body: JSON.stringify(Object.assign({ action, key }, extra || {})) }).then((r) => r.json());
  const all = (k) => [...D.querySelectorAll('[data-k="' + k + '"]')];
  // só marcação de texto simples: itálico, negrito e quebra de linha
  function clean(html) {
    const box = D.createElement('div'); box.innerHTML = html;
    const walk = (n) => {
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3) return;
        if (c.nodeType !== 1) { c.remove(); return; }
        walk(c);
        const tag = c.tagName;
        if (['EM', 'I', 'B', 'STRONG', 'BR', 'SPAN', 'SMALL', 'A'].includes(tag)) {
          if (tag === 'SPAN' || tag === 'A') { [...c.attributes].forEach((a) => { if (!/^(class|href)$/.test(a.name)) c.removeAttribute(a.name); }); }
          else [...c.attributes].forEach((a) => c.removeAttribute(a.name));
        } else { c.replaceWith(...c.childNodes); }
      });
    };
    walk(box);
    return box.innerHTML.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  }
  const origOf = (el) => (el.__lbo != null ? el.__lbo : el.innerHTML);

  // ---------- barra ----------
  const bar = $(`<div class="lbx-bar">
    <b>Editor do site</b><span class="lbx-mut">· página em ${NAME[L]}</span>
    <span class="sp"></span>
    <span class="lbx-mut" id="lbx-n">Nenhuma mudança</span>
    <button class="lbx-btn" id="lbx-other">Ver em ${NAME[O]}</button>
    <button class="lbx-btn" id="lbx-drop" disabled>Descartar</button>
    <button class="lbx-btn pri" id="lbx-pub" disabled>Publicar</button>
    <button class="lbx-btn" id="lbx-exit">Sair</button></div>`);
  D.body.appendChild(bar);
  const upd = () => {
    count = Object.keys(ch.t.en).length + Object.keys(ch.t.pt).length + Object.keys(ch.i).length + Object.keys(ch.p.en).length + Object.keys(ch.p.pt).length;
    bar.querySelector('#lbx-n').textContent = count ? count + (count === 1 ? ' mudança para publicar' : ' mudanças para publicar') : 'Nenhuma mudança';
    bar.querySelector('#lbx-pub').disabled = !count; bar.querySelector('#lbx-drop').disabled = !count;
  };
  const leaving = (e) => { if (count) { e.preventDefault(); e.returnValue = ''; } };
  window.addEventListener('beforeunload', leaving);
  bar.querySelector('#lbx-exit').onclick = () => { if (count && !confirm('Sair sem publicar? As mudanças vão se perder.')) return; window.removeEventListener('beforeunload', leaving); location.href = location.pathname; };
  bar.querySelector('#lbx-drop').onclick = () => { if (!confirm('Descartar as mudanças desta página?')) return; window.removeEventListener('beforeunload', leaving); location.reload(); };
  bar.querySelector('#lbx-other').onclick = () => {
    const a = D.querySelector('.lang a[hreflang]');
    if (!a) return toast('Essa página não tem versão em ' + NAME[O]);
    if (count && !confirm('Publique antes de trocar de idioma, ou as mudanças vão se perder. Trocar mesmo assim?')) return;
    window.removeEventListener('beforeunload', leaving); location.href = a.getAttribute('href') + '?edit';
  };

  // marca o que já tem tradução pendente
  D.querySelectorAll('[data-k]').forEach((el) => { if (pending.has(el.getAttribute('data-k'))) el.classList.add('lbx-pend'); });
  // links não navegam no modo editor
  D.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && !e.target.closest('.lbx-bar,.lbx-pan,.lbx-mod')) e.preventDefault(); }, true);
  D.querySelectorAll('details').forEach((d) => { d.open = true; });

  // ---------- senha ----------
  function login() {
    return new Promise((res) => {
      const m = $(`<div class="lbx-mod"><form class="lbx-box" style="max-width:380px">
        <h3>Editor do site</h3><p class="lbx-mut" style="margin:0 0 14px">Digite a senha do editor.</p>
        <input type="password" autocomplete="current-password" placeholder="Senha">
        <p class="lbx-mut" id="lbx-err" style="color:#e98a6a;min-height:18px;margin:8px 0 0"></p>
        <div class="lbx-row"><button class="lbx-btn pri" type="submit">Entrar</button></div></form></div>`);
      D.body.appendChild(m);
      const inp = m.querySelector('input'); inp.focus();
      m.querySelector('form').onsubmit = (e) => {
        e.preventDefault(); key = inp.value; m.querySelector('#lbx-err').textContent = 'Conferindo...';
        post('auth').then((r) => {
          if (r.ok) { saveKey(key); m.remove(); res(); }
          else m.querySelector('#lbx-err').textContent = r.error === 'locked' ? 'Muitas tentativas. Tente de novo em 1 hora.' : 'Senha errada.';
        }).catch(() => { m.querySelector('#lbx-err').textContent = 'Sem conexão com o servidor.'; });
      };
    });
  }

  // ---------- painel de tradução ----------
  let pan = null;
  function panel(k, html) {
    if (pan) pan.remove();
    const otherHas = data.t && data.t[O] && data.t[O][k] != null;
    pan = $(`<div class="lbx-pan">
      <h4>Versão em ${NAME[O]}</h4>
      <textarea placeholder="Traduzindo..."></textarea>
      <p class="lbx-mut" style="margin:6px 0 0">Sugestão do tradutor do Google. Ajuste o que quiser antes de usar.</p>
      <div class="lbx-row">
        <button class="lbx-btn pri" id="lbx-use">Usar em ${NAME[O]}</button>
        <button class="lbx-btn" id="lbx-later">Revisar depois</button>
        <button class="lbx-btn" id="lbx-keep">Não mexer</button>
      </div></div>`);
    D.body.appendChild(pan);
    const ta = pan.querySelector('textarea');
    post('translate', { text: html, from: L, to: O }).then((r) => { ta.value = r.ok ? r.text : ''; if (!r.ok) ta.placeholder = 'Não consegui traduzir agora. Escreva aqui se quiser.'; })
      .catch(() => { ta.placeholder = 'Não consegui traduzir agora. Escreva aqui se quiser.'; });
    pan.querySelector('#lbx-use').onclick = () => { const v = clean(ta.value); if (!v) return; ch.t[O][k] = v; delete ch.p[O][k]; upd(); pan.remove(); pan = null; toast('Versão em ' + NAME[O] + ' guardada'); };
    pan.querySelector('#lbx-later').onclick = () => { ch.p[O][k] = 1; delete ch.t[O][k]; upd(); pan.remove(); pan = null; toast('Marcado para revisar em ' + NAME[O]); };
    pan.querySelector('#lbx-keep').onclick = () => { pan.remove(); pan = null; };
    if (otherHas) pan.querySelector('h4').textContent += ' · já tem um texto editado';
  }

  // ---------- edição de texto ----------
  let cur = null;
  function startEdit(el) {
    if (cur === el) return;
    if (cur) stopEdit();
    cur = el; el.__before = el.innerHTML;
    el.contentEditable = 'true'; el.classList.add('lbx-on'); el.focus();
    const sel = getSelection(); const r = D.createRange(); r.selectNodeContents(el); r.collapse(false); sel.removeAllRanges(); sel.addRange(r);
  }
  function stopEdit(cancel) {
    const el = cur; if (!el) return; cur = null;
    el.contentEditable = 'false'; el.classList.remove('lbx-on');
    if (cancel) { el.innerHTML = el.__before; return; }
    const k = el.getAttribute('data-k'), html = clean(el.innerHTML);
    if (html === clean(el.__before)) return;
    if (!html) { el.innerHTML = el.__before; return toast('O texto não pode ficar vazio'); }
    const orig = clean(origOf(el));
    all(k).forEach((x) => { if (x !== el) { if (x.__lbo == null) x.__lbo = x.innerHTML; x.innerHTML = html; } x.classList.add('lbx-ch'); x.classList.remove('lbx-pend'); });
    if (el.__lbo == null) el.__lbo = el.__before;
    const saved = data.t && data.t[L] && data.t[L][k] != null;
    if (html !== orig) ch.t[L][k] = html;        // texto novo
    else if (saved) ch.t[L][k] = null;            // voltou ao original: apaga a edição publicada
    else delete ch.t[L][k];                       // voltou ao original e nunca foi publicado
    delete ch.p[L][k];
    upd();
    const n = all(k).length;
    if (n > 1) toast('Mudou em ' + n + ' lugares desta página. Nas outras páginas também muda.');
    panel(k, html);
  }
  D.addEventListener('click', (e) => {
    if (e.target.closest('.lbx-bar,.lbx-pan,.lbx-mod')) return;
    const img = e.target.closest('img[data-k]');
    if (img) { e.preventDefault(); e.stopPropagation(); if (cur) stopEdit(); return pickImage(img); }
    const el = e.target.closest('[data-k]');
    if (el && el.tagName !== 'IMG') { e.preventDefault(); startEdit(el); }
    else if (cur && !e.target.closest('[data-k]')) stopEdit();
  }, true);
  D.addEventListener('keydown', (e) => {
    if (!cur) return;
    if (e.key === 'Escape') { e.preventDefault(); stopEdit(true); }
    else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); stopEdit(); }
  }, true);
  D.addEventListener('paste', (e) => {
    if (!cur) return; e.preventDefault();
    D.execCommand('insertText', false, (e.clipboardData.getData('text/plain') || '').replace(/\s+/g, ' '));
  }, true);
  D.addEventListener('focusout', (e) => { if (cur && e.target === cur && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.lbx-pan'))) setTimeout(() => { if (cur === e.target) stopEdit(); }, 120); }, true);

  // ---------- fotos ----------
  // a biblioteca do Squarespace, por pasta (library.json no GitHub)
  const LIB = 'https://raw.githubusercontent.com/lbnq-studio/lb-site-content/main/library.json';
  let library = null;
  async function getLibrary() {
    if (library) return library;
    try { library = await (await fetch(LIB + '?v=' + Math.floor(Date.now() / 6e4))).json(); } catch (_) { library = { folders: [] }; }
    return library;
  }
  const libUrl = (lib, it) => `https://images.squarespace-cdn.com/content/${lib}/${it[0]}/${encodeURIComponent(it[1] || 'foto')}`;
  function pageImages() {
    const set = new Set();
    D.querySelectorAll('img').forEach((i) => { const s = i.getAttribute('src'); if (s && /images\.squarespace-cdn\.com/.test(s)) set.add(s.split('?')[0]); });
    return [...set];
  }
  async function pickImage(img) {
    const k = img.getAttribute('data-k');
    const m = $(`<div class="lbx-mod"><div class="lbx-box" style="width:min(960px,94vw)">
      <h3>Trocar foto</h3>
      <p class="lbx-mut" style="margin:0">Escolha uma foto da biblioteca do Squarespace, por pasta, ou cole o link de uma foto.</p>
      <div class="lbx-row"><input placeholder="https://images.squarespace-cdn.com/..." style="flex:1"><button class="lbx-btn pri" id="lbx-link">Usar link</button></div>
      <div class="lbx-row"><button class="lbx-btn" id="lbx-back">Voltar à foto original</button><button class="lbx-btn" id="lbx-cancel">Cancelar</button></div>
      <div class="lbx-tabs"></div>
      <div class="lbx-grid"><p class="lbx-mut">Carregando a biblioteca...</p></div></div></div>`);
    D.body.appendChild(m);
    const close = () => m.remove();
    const use = (u) => {
      all(k).forEach((x) => { if (x.__lbo == null) x.__lbo = x.getAttribute('src'); x.src = u; x.removeAttribute('srcset'); x.removeAttribute('sizes'); x.classList.add('lbx-ch'); });
      ch.i[k] = u; upd(); close(); toast('Foto trocada nas duas versões do site');
    };
    m.querySelector('#lbx-cancel').onclick = close;
    m.addEventListener('click', (e) => { if (e.target === m) close(); });
    m.querySelector('#lbx-link').onclick = () => { const u = m.querySelector('input').value.trim(); if (!/^https:\/\//.test(u)) return toast('Cole um link que comece com https://'); use(u); };
    m.querySelector('#lbx-back').onclick = () => {
      all(k).forEach((x) => { x.src = x.__lbo || x.src; });
      if (data.i && data.i[k]) ch.i[k] = null; else delete ch.i[k];
      upd(); close();
    };
    const lib = await getLibrary();
    const tabs = [{ name: 'Nesta página', type: 'image', urls: pageImages() }].concat((lib.folders || []).map((f) => ({ name: f.name, type: f.type, urls: f.type === 'image' ? f.items.map((it) => libUrl(lib.lib, it)) : [], items: f.items })));
    const bar2 = m.querySelector('.lbx-tabs'), grid = m.querySelector('.lbx-grid');
    const show = (t, btn) => {
      bar2.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === btn));
      grid.innerHTML = '';
      if (t.type === 'video') {
        grid.innerHTML = '<p class="lbx-mut" style="grid-column:1/-1">Vídeos da biblioteca: ' + t.items.map((it) => it[1]).join(', ') + '. A troca de vídeo ainda não está no editor.</p>';
        return;
      }
      const frag = D.createDocumentFragment();
      t.urls.forEach((u) => {
        const f = D.createElement('figure'), i = D.createElement('img'), c = D.createElement('figcaption');
        i.loading = 'lazy'; i.src = u + '?format=300w'; i.onerror = () => f.remove();
        c.textContent = decodeURIComponent(u.split('/').pop()) === 'foto' ? '' : decodeURIComponent(u.split('/').pop());
        f.append(i, c); f.onclick = () => use(u); frag.appendChild(f);
      });
      grid.appendChild(frag);
      if (!t.urls.length) grid.innerHTML = '<p class="lbx-mut">Nada aqui.</p>';
    };
    tabs.forEach((t, n) => {
      const b = D.createElement('button'); b.type = 'button';
      b.innerHTML = t.name + '<small>' + (t.type === 'video' ? t.items.length : t.urls.length) + '</small>';
      b.onclick = () => show(t, b); bar2.appendChild(b);
      if (n === 1) show(t, b);
    });
    if (tabs.length === 1) show(tabs[0], bar2.firstChild);
  }

  // ---------- publicar ----------
  bar.querySelector('#lbx-pub').onclick = async () => {
    if (cur) stopEdit();
    const btn = bar.querySelector('#lbx-pub'); btn.disabled = true; btn.textContent = 'Publicando...';
    const changes = { t: ch.t, i: ch.i, p: { en: Object.keys(ch.p.en), pt: Object.keys(ch.p.pt) } };
    try {
      const r = await post('publish', { changes, page: location.pathname });
      if (!r.ok) throw new Error(r.error || 'erro');
      Object.assign(ch, { t: { en: {}, pt: {} }, i: {}, p: { en: {}, pt: {} } }); upd();
      toast('Publicado. Em até 1 minuto aparece para todo mundo.', 6000);
      window.removeEventListener('beforeunload', leaving);
      setTimeout(() => location.reload(), 1800);
    } catch (e) {
      toast(e.message === 'auth' ? 'A senha expirou. Entre de novo e publique.' : 'Não consegui publicar (' + e.message + '). Tente de novo.', 6000);
      if (e.message === 'auth') { saveKey(''); key = ''; login(); }
    } finally { btn.textContent = 'Publicar'; upd(); }
  };

  // ---------- começo ----------
  (key ? post('auth').then((r) => (r.ok ? null : login())).catch(() => login()) : login()).then(() => {
    toast('Clique num texto ou numa foto para editar. Enter salva, Esc cancela.', 5000);
  });
})();
