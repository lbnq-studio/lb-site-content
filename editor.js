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
  const ch = { t: { en: {}, pt: {} }, i: {}, p: { en: {}, pt: {} }, h: {}, g: {}, f: {} };
  const KEEP = 30 * 864e5;
  let key = (() => { try { const o = JSON.parse(localStorage.getItem('lbk') || 'null'); return o && o.t > Date.now() - KEEP ? o.k : ''; } catch (_) { return ''; } })();
  const saveKey = (k) => { try { k ? localStorage.setItem('lbk', JSON.stringify({ k, t: Date.now() })) : localStorage.removeItem('lbk'); } catch (_) {} };
  let count = 0;

  // ---------- estilo ----------
  const css = D.createElement('style');
  css.textContent = `
  html.lb-edit .ld{display:none!important}
  html.lb-edit{scroll-behavior:auto}
  html.lb-edit .hs-track,html.lb-edit .rail,html.lb-edit .pv-rail{flex-wrap:wrap!important;width:auto!important;max-width:100%!important;transform:none!important;row-gap:48px;height:auto!important;min-height:0!important;align-items:flex-start!important}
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
  .lbx-lnk{position:absolute;z-index:2147483001;background:#151515;border:1px solid #444;border-radius:12px;padding:10px;width:min(520px,calc(100vw - 24px));box-shadow:0 14px 40px rgba(0,0,0,.6)}
  .lbx-lnk input,.lbx-box input{width:100%;box-sizing:border-box;background:#0d0d0d;color:#ecece8;border:1px solid #333;border-radius:8px;padding:8px;font:13px "Helvetica Neue",Helvetica,Arial,sans-serif}
  .lbx-lnk .lbx-btn{padding:6px 11px;font-size:12px}
  .lbx-box p{margin:0 0 10px}
  html.lb-edit a[data-lba]{outline:1px dotted rgba(233,196,106,.35);outline-offset:4px}
  html.lb-edit .lbx-miss{outline:2px solid #e05a4a!important;outline-offset:2px;background:rgba(224,90,74,.12)!important}
  .lbx-gbtn{display:inline-flex;margin:10px 24px;position:relative;z-index:5}
  .lbx-org{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:14px}
  .lbx-org .it{position:relative;border:1px solid #333;border-radius:10px;padding:6px;background:#0f0f0f;cursor:grab}
  .lbx-org .it.drag{opacity:.4}.lbx-org .it.over{border-color:#e9c46a}
  .lbx-org .it img,.lbx-org .it .vd{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:6px;display:block;background:#222}
  .lbx-org .it.h img,.lbx-org .it.h .vd{aspect-ratio:3/2}
  .lbx-org .it .vd{display:flex;align-items:center;justify-content:center;font-size:12px;color:#aaa;overflow:hidden}
  .lbx-org .it .n{position:absolute;left:10px;top:10px;background:#000a;border-radius:999px;padding:2px 8px;font-size:11px;z-index:1}
  .lbx-org .it .x{position:absolute;right:10px;top:10px;background:#000c;border:0;color:#fff;border-radius:999px;width:24px;height:24px;cursor:pointer;z-index:1}
  .lbx-org .it .ac{display:flex;gap:4px;margin-top:6px}.lbx-org .it .ac button{flex:1;font-size:11px;padding:5px 0;border-radius:6px;border:1px solid #333;background:#1a1a1a;color:#ddd;cursor:pointer}
  .lbx-foc{position:relative;display:inline-block;cursor:crosshair;max-width:100%}
  .lbx-foc img{max-width:100%;max-height:60vh;display:block;border-radius:8px}
  .lbx-foc i{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 2px #000a;pointer-events:none}
  .lbx-tb{position:absolute;z-index:2147483001;display:flex;gap:4px;background:#151515;border:1px solid #444;border-radius:999px;padding:4px;box-shadow:0 10px 30px rgba(0,0,0,.5);font:12px "Helvetica Neue",Helvetica,Arial,sans-serif}
  .lbx-tb button{appearance:none;border:0;background:none;color:#ecece8;border-radius:999px;padding:6px 11px;font:inherit;cursor:pointer;white-space:nowrap}
  .lbx-tb button:hover{background:#2a2a2a}
  .lbx-tb .i{font-style:italic;font-family:Georgia,serif;font-size:14px}.lbx-tb .b{font-weight:700}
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
      [...n.childNodes].forEach((c0) => {
        let c = c0;
        if (c.nodeType === 3) return;
        if (c.nodeType !== 1) { c.remove(); return; }
        walk(c);
        let tag = c.tagName;
        // o Safari guarda itálico e negrito como <span style>: vira <em>/<b> antes de limpar os estilos
        if (tag === 'SPAN' && c.getAttribute('style') && !c.className) {
          const st = c.style, it = /italic/.test(st.fontStyle), bd = /bold|[6-9]00/.test(st.fontWeight);
          if (it || bd) { const nw = D.createElement(it ? 'em' : 'b'); nw.append(...c.childNodes); c.replaceWith(nw); c = nw; tag = nw.tagName; }
        }
        // itálico do navegador (<i>) vira <em>, que é o itálico com o estilo do site. As setas dos botões (<i><b>→</b><b>→</b></i>) ficam como estão
        if (tag === 'I' && !c.querySelector('b')) { const nw = D.createElement('em'); nw.append(...c.childNodes); c.replaceWith(nw); c = nw; tag = 'EM'; }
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
    <button class="lbx-btn" id="lbx-hid" title="Textos que o código monta, como as opções do formulário">Escondidos</button>
    <button class="lbx-btn" id="lbx-aud" title="Destaca em vermelho o que ainda não dá para editar">Não editáveis</button>
    <button class="lbx-btn" id="lbx-tr" title="Liga ou desliga a sugestão de tradução depois de editar">Tradução</button>
    <button class="lbx-btn" id="lbx-other">Ver em ${NAME[O]}</button>
    <button class="lbx-btn" id="lbx-drop" disabled>Descartar</button>
    <button class="lbx-btn pri" id="lbx-pub" disabled>Publicar</button>
    <button class="lbx-btn" id="lbx-exit">Sair</button></div>`);
  D.body.appendChild(bar);
  const upd = () => {
    count = Object.keys(ch.t.en).length + Object.keys(ch.t.pt).length + Object.keys(ch.i).length + Object.keys(ch.p.en).length + Object.keys(ch.p.pt).length + Object.keys(ch.h).length + Object.keys(ch.g).length + Object.keys(ch.f).length;
    bar.querySelector('#lbx-n').textContent = count ? count + (count === 1 ? ' mudança para publicar' : ' mudanças para publicar') : 'Nenhuma mudança';
    bar.querySelector('#lbx-pub').disabled = !count; bar.querySelector('#lbx-drop').disabled = !count;
    saveDraft();
  };
  // rascunho: tudo o que ainda não foi publicado fica guardado neste navegador, para não se perder se a página recarregar
  const DK = 'lbdraft:' + location.pathname;
  let draftReady = false;
  function saveDraft() { if (!draftReady) return; try { count ? localStorage.setItem(DK, JSON.stringify({ v: Date.now(), ch })) : localStorage.removeItem(DK); } catch (_) {} }
  function dropDraft() { try { localStorage.removeItem(DK); } catch (_) {} }
  function restoreDraft() {
    let o = null; try { o = JSON.parse(localStorage.getItem(DK) || 'null'); } catch (_) {}
    draftReady = true;
    if (!o || !o.ch || Date.now() - o.v > 14 * 864e5) return;
    const d = o.ch, n = ['en', 'pt'].reduce((a, l) => a + Object.keys((d.t || {})[l] || {}).length + Object.keys((d.p || {})[l] || {}).length, 0) + ['i', 'h', 'g', 'f'].reduce((a, k) => a + Object.keys(d[k] || {}).length, 0);
    if (!n) return dropDraft();
    if (!confirm('Você tem ' + n + (n === 1 ? ' mudança' : ' mudanças') + ' desta página que não foram publicadas. Recuperar?')) return dropDraft();
    ['en', 'pt'].forEach((l) => { Object.assign(ch.t[l], (d.t || {})[l] || {}); Object.assign(ch.p[l], (d.p || {})[l] || {}); });
    ['i', 'h', 'g', 'f'].forEach((k) => Object.assign(ch[k], d[k] || {}));
    Object.keys(ch.t[L]).forEach((k) => { const v = ch.t[L][k]; all(k).forEach((x) => { if (x.__lbo == null) x.__lbo = x.innerHTML; if (v != null) x.innerHTML = v; x.classList.add('lbx-ch'); }); });
    upd(); toast('Mudanças recuperadas. Confira e publique.', 5000);
  }
  const leaving = (e) => { if (count) { e.preventDefault(); e.returnValue = ''; } };
  window.addEventListener('beforeunload', leaving);
  bar.querySelector('#lbx-exit').onclick = () => { if (count && !confirm('Sair sem publicar? As mudanças vão se perder.')) return; dropDraft(); window.removeEventListener('beforeunload', leaving); location.href = location.pathname; };
  bar.querySelector('#lbx-drop').onclick = () => { if (!confirm('Descartar as mudanças desta página?')) return; dropDraft(); window.removeEventListener('beforeunload', leaving); location.reload(); };
  bar.querySelector('#lbx-other').onclick = () => {
    const a = D.querySelector('.lang a[hreflang]');
    if (!a) return toast('Essa página não tem versão em ' + NAME[O]);
    if (count && !confirm('Publique antes de trocar de idioma, ou as mudanças vão se perder. Trocar mesmo assim?')) return;
    window.removeEventListener('beforeunload', leaving); location.href = a.getAttribute('href') + '?edit';
  };

  // marca o que já tem tradução pendente
  D.querySelectorAll('[data-k]').forEach((el) => { if (pending.has(el.getAttribute('data-k'))) el.classList.add('lbx-pend'); });
  // links não navegam no modo editor
  D.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && !e.target.closest('.lbx-bar,.lbx-pan,.lbx-mod,.lbx-tb')) e.preventDefault(); }, true);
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
  // no português vem desligado (para só ajustar a tradução); no inglês vem ligado. A escolha fica salva.
  let suggest = (() => { try { const v = localStorage.getItem('lbtr-' + L); return v == null ? L === 'en' : v === '1'; } catch (_) { return L === 'en'; } })();
  const trBtn = bar.querySelector('#lbx-tr');
  const trLabel = () => { trBtn.textContent = 'Sugerir ' + NAME[O] + ': ' + (suggest ? 'sim' : 'não'); };
  trLabel();
  trBtn.onclick = () => { suggest = !suggest; try { localStorage.setItem('lbtr-' + L, suggest ? '1' : '0'); } catch (_) {} trLabel(); toast(suggest ? 'Depois de editar, aparece a sugestão em ' + NAME[O] : 'Edições só nesta língua. O ' + NAME[O] + ' fica como está.'); };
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
  let cur = null, tb = null;
  // barrinha de formatação: selecione as palavras e clique
  function showTools(el) {
    if (tb) tb.remove();
    tb = $(`<div class="lbx-tb">
      <button class="i" data-a="italic" title="Itálico (Cmd+I)">Itálico</button>
      <button class="b" data-a="bold" title="Negrito (Cmd+B)">Negrito</button>
      <button data-a="plain" title="Tira itálico e negrito das palavras selecionadas">Sem formatação</button>
      <button data-a="orig" title="Volta o texto e a formatação ao que está publicado">Desfazer tudo</button></div>`);
    D.body.appendChild(tb);
    const r = el.getBoundingClientRect();
    tb.style.left = Math.max(8, r.left + scrollX) + 'px';
    tb.style.top = Math.max(64 + scrollY, r.top + scrollY - 44) + 'px';
    tb.addEventListener('mousedown', (e) => e.preventDefault());
    tb.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || !cur) return;
      e.preventDefault(); e.stopPropagation();
      const a = b.getAttribute('data-a'), sel = getSelection();
      if (a === 'orig') { cur.innerHTML = cur.__before; return; }
      if (!sel.rangeCount || sel.isCollapsed || !cur.contains(sel.anchorNode)) return toast('Selecione as palavras primeiro');
      if (a === 'plain') {
        D.execCommand('removeFormat');
      } else D.execCommand(a === 'italic' ? 'italic' : 'bold');
    });
  }
  function startEdit(el) {
    if (cur === el) return;
    if (cur) stopEdit();
    cur = el; el.__before = el.innerHTML;
    el.contentEditable = 'true'; el.classList.add('lbx-on');
    // setas dos botões não são editáveis, para não desmontar o botão
    el.querySelectorAll('i').forEach((x) => { if (x.querySelector('b')) x.contentEditable = 'false'; });
    el.focus();
    showTools(el);
    const sel = getSelection(); const r = D.createRange(); r.selectNodeContents(el); r.collapse(false); sel.removeAllRanges(); sel.addRange(r);
  }
  function stopEdit(cancel) {
    const el = cur; if (!el) return; cur = null;
    if (tb) { tb.remove(); tb = null; }
    el.contentEditable = 'false'; el.classList.remove('lbx-on');
    if (cancel) { el.innerHTML = el.__before; return; }
    const k = el.getAttribute('data-k'), html = clean(el.innerHTML);
    if (html === clean(el.__before)) return;
    if (!html) { el.innerHTML = el.__before; return toast('O texto não pode ficar vazio'); }
    // base = o texto que estava na página quando o editor abriu (já com o que foi publicado antes)
    if (el.__lbo == null) el.__lbo = el.__before;
    const base = clean(el.__lbo);
    all(k).forEach((x) => { if (x !== el) { if (x.__lbo == null) x.__lbo = x.innerHTML; x.innerHTML = html; } x.classList.toggle('lbx-ch', html !== base); x.classList.remove('lbx-pend'); });
    if (html !== base) ch.t[L][k] = html;         // texto novo
    else delete ch.t[L][k];                       // voltou ao que estava: nada a publicar
    delete ch.p[L][k];
    upd();
    const n = all(k).length;
    if (n > 1) toast('Mudou em ' + n + ' lugares desta página. Nas outras páginas também muda.');
    if (suggest) panel(k, html);
  }
  D.addEventListener('click', (e) => {
    if (e.target.closest('.lbx-bar,.lbx-pan,.lbx-mod,.lbx-tb')) return;
    if (e.target.closest('.lbx-lnk,.lbx-gbtn')) return;
    const lnk = e.target.closest('a[data-lba]');
    if (lnk) linkBar(lnk); else if (lbar) { lbar.remove(); lbar = null; }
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

  // ---------- extensões (links, galerias, foco) ----------
  async function ensureExt() {
    if (!window.LBX) { try { (0, eval)(await (await fetch(C.base + 'ext.js?t=' + Date.now())).text()); window.LBX.before(C); } catch (_) {} }
    return window.LBX;
  }
  const X = () => window.LBX || {};

  // ---------- biblioteca do Squarespace ----------
  const LIB = C.base + 'library.json';
  const SQS = 'https://ferret-guava-j97w.squarespace.com/config/asset-library';
  let library = null;
  async function getLibrary(fresh) {
    if (library && !fresh) return library;
    try { library = await (await fetch(LIB + '?v=' + (fresh ? Date.now() : Math.floor(Date.now() / 6e4)))).json(); } catch (_) { library = { items: [] }; }
    if (!library.items && library.folders) { // formato antigo
      library.items = []; library.folders.forEach((f) => f.items.forEach((it) => library.items.push([it[0], it[1], f.type === 'video' ? '' : (f.name === 'Sem pasta' ? '' : f.name), f.type === 'video' ? 'v' : 'i'])));
    }
    return library;
  }
  const libImg = (lib, it) => `https://images.squarespace-cdn.com/content/${lib}/${it[0]}/${encodeURIComponent(it[1] || 'foto')}`;
  const libVid = (lib, it) => `https://video.squarespace-cdn.com/content/v1/${lib}/${it[0]}/playlist.m3u8`;
  const libThumb = (lib, it) => `https://video.squarespace-cdn.com/content/v1/${lib}/${it[0]}/thumbnail`;
  function pageImages() {
    const set = new Set();
    D.querySelectorAll('img').forEach((i) => { const s = i.getAttribute('src'); if (s && /images\.squarespace-cdn\.com/.test(s)) set.add(s.split('?')[0]); });
    return [...set];
  }
  const ratio = (u) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i.naturalWidth / i.naturalHeight || 0); i.onerror = () => ok(0); i.src = u + (u.includes('?') ? '&' : '?') + 'format=100w'; });

  // escolhe uma foto (ou vídeo) e devolve { t:'i'|'v', u, p? }
  function chooseMedia(opts) {
    opts = opts || {};
    return new Promise(async (done) => {
      const m = $(`<div class="lbx-mod"><div class="lbx-box" style="width:min(980px,94vw)">
        <h3>${opts.title || 'Escolher foto'}</h3>
        <p class="lbx-mut" style="margin:0">Fotos e vídeos da biblioteca do Squarespace, por pasta. Também dá para colar um link.</p>
        <div class="lbx-row"><input placeholder="https://images.squarespace-cdn.com/... ou link de um vídeo .mp4" style="flex:1"><button class="lbx-btn pri" id="lbx-link">Usar link</button></div>
        <div class="lbx-row">${opts.extra || ''}<button class="lbx-btn" id="lbx-sync">Atualizar mídias</button><button class="lbx-btn" id="lbx-cancel">Cancelar</button></div>
        <div class="lbx-tabs"></div>
        <div class="lbx-grid"><p class="lbx-mut">Carregando a biblioteca...</p></div></div></div>`);
      D.body.appendChild(m);
      const close = (v) => { m.remove(); done(v || null); };
      m.__close = close;
      m.querySelector('#lbx-cancel').onclick = () => close();
      m.addEventListener('click', (e) => { if (e.target === m) close(); });
      m.querySelector('#lbx-link').onclick = () => {
        const u = m.querySelector('input').value.trim();
        if (!/^https:\/\//.test(u)) return toast('Cole um link que comece com https://');
        close({ t: /\.(mp4|webm|mov|m3u8)(\?|$)/i.test(u) ? 'v' : 'i', u });
      };
      m.querySelector('#lbx-sync').onclick = () => { syncHelp(() => { close(); chooseMedia(opts).then(done); }); };
      if (opts.onReady) opts.onReady(m, close);
      const lib = await getLibrary();
      const items = lib.items || [];
      const imgs = items.filter((it) => it[3] !== 'v'), vids = items.filter((it) => it[3] === 'v');
      const folders = [...new Set(imgs.map((it) => it[2] || ''))].filter(Boolean).sort();
      const tabs = [{ name: 'Todas', list: imgs }];
      folders.forEach((f) => tabs.push({ name: f, list: imgs.filter((it) => it[2] === f) }));
      if (imgs.some((it) => !it[2])) tabs.push({ name: 'Sem pasta', list: imgs.filter((it) => !it[2]) });
      tabs.push({ name: 'Nesta página', urls: pageImages() });
      if (opts.video !== false) tabs.push({ name: 'Vídeos', vids });
      const bar2 = m.querySelector('.lbx-tabs'), grid = m.querySelector('.lbx-grid');
      const show = (t, btn) => {
        bar2.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === btn));
        grid.innerHTML = '';
        const frag = D.createDocumentFragment();
        const add = (thumb, cap, pick) => {
          const f = D.createElement('figure'), i = D.createElement('img'), c = D.createElement('figcaption');
          i.loading = 'lazy'; i.src = thumb; i.onerror = () => { i.style.visibility = 'hidden'; };
          c.textContent = cap || ''; f.append(i, c); f.onclick = pick; frag.appendChild(f);
        };
        if (t.vids) {
          if (!t.vids.length) grid.innerHTML = '<p class="lbx-mut" style="grid-column:1/-1">Nenhum vídeo na biblioteca. Você também pode colar o link de um .mp4 no campo acima.</p>';
          t.vids.forEach((it) => add(libThumb(lib.lib, it), it[1], () => close({ t: 'v', u: libVid(lib.lib, it), p: libThumb(lib.lib, it) })));
          if (t.vids.length) { const p = $('<p class="lbx-mut" style="grid-column:1/-1;margin:0">Vídeos tocam sozinhos, sem som e em loop. Se um vídeo da biblioteca não tocar no site, coloque ele uma vez num bloco de vídeo de qualquer página do Squarespace (isso libera o vídeo para uso público) ou cole o link de um .mp4.</p>'); grid.appendChild(p); }
        } else if (t.urls) {
          t.urls.forEach((u) => add(u + '?format=300w', decodeURIComponent(u.split('/').pop()), () => close({ t: 'i', u })));
        } else {
          t.list.forEach((it) => { const u = libImg(lib.lib, it); add(u + '?format=300w', it[1], () => close({ t: 'i', u })); });
        }
        grid.appendChild(frag);
        if (!grid.children.length) grid.innerHTML = '<p class="lbx-mut">Nada aqui.</p>';
      };
      tabs.forEach((t, n) => {
        const b = D.createElement('button'); b.type = 'button';
        const len = t.vids ? t.vids.length : t.urls ? t.urls.length : t.list.length;
        b.innerHTML = esc(t.name) + '<small>' + len + '</small>';
        b.onclick = () => show(t, b); bar2.appendChild(b);
        if (n === 0) show(t, b);
      });
      if (lib.updated) { const u = $('<p class="lbx-mut" style="margin:10px 0 0;font-size:12px"></p>'); u.textContent = 'Lista da biblioteca de ' + new Date(lib.updated).toLocaleString('pt-BR') + '. Subiu foto nova? Clique em Atualizar mídias.'; bar2.after(u); }
    });
  }

  // ---------- atualizar mídias (favorito no navegador, dentro do painel do Squarespace) ----------
  const BOOK = "javascript:(async()=>{const L='6632f86dfb79920c08096ef3',A='" + API + "';if(!/squarespace\\.com$/.test(location.hostname)){alert('Abra a biblioteca de arquivos do Squarespace (Assets) e clique de novo.');return}const g=u=>new Promise(r=>{const x=new XMLHttpRequest;x.open('GET',u);x.withCredentials=true;x.setRequestHeader('X-Library-Id',L);x.onload=()=>r(x.status==200?JSON.parse(x.responseText):null);x.onerror=()=>r(null);x.send()});const B='https://media-api.squarespace.com/user/libraries/'+L;const fs=await g(B+'/folders?limit=200')||[];const nm={};const walk=(a,p)=>a.forEach(f=>{nm[f.folderId]=(p?p+' / ':'')+f.folderName;walk(f.subFolders||[],nm[f.folderId])});walk(fs,'');let u=B+'/assets?order=DESC&orderBy=CREATED_AT&assetTypes=VIDEO,IMAGE&assetSources=UPLOAD,FLICKR,SMUGMUG,DROPBOX,FIVEHUNDREDPX,REHOST,SQUARESPACE_APP,SQUARESPACE_APP_BULK,AI,AI_GENERATED,AI_SECTION_BG&limit=100&offset=0',all=[];for(let i=0;i<60&&u;i++){const j=await g(u);if(!j){alert('Nao consegui ler a biblioteca. Voce esta logado no Squarespace?');return}all=all.concat(j.assetRecords||[]);u=j.next}const seen={},items=[];all.forEach(a=>{if(a.archived||!/^[0-9a-f-]{36}$/.test(a.id))return;const v=a.assetType=='VIDEO',n=v?(a.stringMetaData||{}).fileName||'video':decodeURIComponent((a.assetUrl||'').split('/').pop().split('?')[0]),f=nm[a.logicalPath]||'',k=f+'|'+n;if(!v&&seen[k])return;seen[k]=1;items.push([a.id,n,f,v?'v':'i'])});let key='';try{const o=JSON.parse(localStorage.getItem('lbk')||'null');key=o&&o.k||''}catch(e){}if(key&&Date.now()-((JSON.parse(localStorage.getItem('lbk')||'{}')||{}).t||0)>2592e6)key='';const ask=()=>prompt('Senha do editor do site ('+items.length+' arquivos encontrados):');const send=k=>fetch(A,{method:'POST',body:JSON.stringify({action:'images',key:k,lib:{lib:L,items}})}).then(r=>r.json()).catch(()=>({ok:false}));key=key||ask();if(!key)return;let r=await send(key);if(!r.ok&&r.error=='auth'){try{localStorage.removeItem('lbk')}catch(e){}key=ask();if(!key)return;r=await send(key)}if(r.ok){try{localStorage.setItem('lbk',JSON.stringify({k:key,t:Date.now()}))}catch(e){}alert('Biblioteca do site atualizada: '+r.n+' arquivos. Volte ao editor e clique em Recarregar.')}else alert('Nao deu certo ('+(r.error||'erro')+'). Confira a senha e tente de novo.')})()";
  function syncHelp(after) {
    const m = $(`<div class="lbx-mod"><div class="lbx-box" style="max-width:620px">
      <h3>Atualizar mídias</h3>
      <p>Só o painel do Squarespace consegue ler a sua biblioteca, então a atualização é feita lá, por um favorito do navegador.</p>
      <p><b>Uma vez só:</b> arraste este botão para a barra de favoritos do navegador.</p>
      <p><a class="lbx-btn pri" id="lbx-bm" href="#">Atualizar biblioteca LB</a></p>
      <p><b>Sempre que subir fotos ou vídeos:</b></p>
      <p class="lbx-mut" style="margin:0">1. Abra a biblioteca do Squarespace (botão abaixo).<br>2. Clique no favorito “Atualizar biblioteca LB”.<br>3. Volte aqui e clique em Recarregar. As pastas do Squarespace viram abas.</p>
      <div class="lbx-row"><a class="lbx-btn" href="${SQS}" target="_blank" rel="noopener">Abrir biblioteca do Squarespace</a><button class="lbx-btn pri" id="lbx-reload">Recarregar</button><button class="lbx-btn" id="lbx-x">Fechar</button></div></div></div>`);
    D.body.appendChild(m);
    const bm = m.querySelector('#lbx-bm'); bm.setAttribute('href', BOOK);
    bm.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); toast('Arraste o botão para a barra de favoritos'); }, true);
    m.querySelector('#lbx-x').onclick = () => m.remove();
    m.querySelector('#lbx-reload').onclick = async () => { await getLibrary(true); m.remove(); toast('Biblioteca recarregada: ' + ((library.items || []).length) + ' arquivos'); if (after) after(); };
  }

  // ---------- ponto de foco ----------
  function focusPicker(u, cur) {
    return new Promise((done) => {
      const m = $(`<div class="lbx-mod"><div class="lbx-box" style="width:auto;max-width:90vw;text-align:center">
        <h3>Ponto de foco</h3><p class="lbx-mut" style="margin:0 0 12px">Clique no que não pode sumir quando a foto for cortada (um rosto, o produto).</p>
        <div class="lbx-foc"><img src="${esc(u)}${u.includes('?') ? '&' : '?'}format=1000w"><i></i></div>
        <div class="lbx-row" style="justify-content:center"><button class="lbx-btn pri" id="ok">Usar este ponto</button><button class="lbx-btn" id="mid">Centro</button><button class="lbx-btn" id="no">Cancelar</button></div></div></div>`);
      D.body.appendChild(m);
      const box = m.querySelector('.lbx-foc'), dot = box.querySelector('i');
      let v = cur || '50% 50%';
      const put = () => { const [x, y] = v.split(' '); dot.style.left = x; dot.style.top = y; };
      put();
      box.onclick = (e) => { const r = box.getBoundingClientRect(); v = Math.round((e.clientX - r.left) / r.width * 100) + '% ' + Math.round((e.clientY - r.top) / r.height * 100) + '%'; put(); };
      m.querySelector('#ok').onclick = () => { m.remove(); done(v); };
      m.querySelector('#mid').onclick = () => { m.remove(); done('50% 50%'); };
      m.querySelector('#no').onclick = () => { m.remove(); done(null); };
    });
  }

  // ---------- trocar uma foto ----------
  async function pickImage(img) {
    const k = img.getAttribute('data-k');
    const src = img.getAttribute('src') || '';
    const mob = img.parentElement && img.parentElement.tagName === 'PICTURE' ? img.parentElement.querySelector('source[data-k]') : null;
    const r = await chooseMedia({ title: 'Trocar foto', video: false,
      extra: (mob ? '<button class="lbx-btn" id="lbx-mob">Trocar a foto do celular</button>' : '') + '<button class="lbx-btn" id="lbx-foc">Ponto de foco</button><button class="lbx-btn" id="lbx-back">Voltar à foto original</button>',
      onReady: (m, close) => {
        m.querySelector('#lbx-back').onclick = () => {
          all(k).forEach((x) => { x.src = x.__lbo || x.src; });
          if (data.i && data.i[k]) ch.i[k] = null; else delete ch.i[k];
          upd(); close();
        };
        if (mob) m.querySelector('#lbx-mob').onclick = async () => {
          close();
          const mk = mob.getAttribute('data-k');
          const r2 = await chooseMedia({ title: 'Foto do celular (vertical)', video: false,
            extra: '<button class="lbx-btn" id="lbx-mback">Voltar à original do celular</button>',
            onReady: (m2, close2) => { m2.querySelector('#lbx-mback').onclick = () => {
              D.querySelectorAll('source[data-k="' + mk + '"]').forEach((x) => { if (x.__lbo) x.setAttribute('srcset', x.__lbo); });
              if (data.i && data.i[mk]) ch.i[mk] = null; else delete ch.i[mk]; upd(); close2();
            }; } });
          if (!r2 || r2.t !== 'i') return;
          D.querySelectorAll('source[data-k="' + mk + '"]').forEach((x) => { x.setAttribute('srcset', r2.u); });
          ch.i[mk] = r2.u; upd(); toast('Foto do celular trocada nas duas versões do site');
        };
        m.querySelector('#lbx-foc').onclick = async () => {
          close();
          const v = await focusPicker(src, img.style.objectPosition || (data.f || {})[k]);
          if (!v) return;
          all(k).forEach((x) => { x.style.objectPosition = v; });
          ch.f[k] = v === '50% 50%' && !(data.f || {})[k] ? undefined : v; if (ch.f[k] === undefined) delete ch.f[k];
          upd(); toast('Ponto de foco guardado nas duas versões do site');
        };
      } });
    if (!r) return;
    if (r.t === 'v') return toast('Vídeo só entra em galerias. Use “Organizar galeria”.');
    all(k).forEach((x) => { if (x.__lbo == null) x.__lbo = x.getAttribute('src'); x.src = r.u; x.removeAttribute('srcset'); x.removeAttribute('sizes'); x.classList.add('lbx-ch'); });
    ch.i[k] = r.u; upd(); toast(mob ? 'Foto do computador trocada. No celular aparece a outra: use “Trocar a foto do celular”.' : 'Foto trocada nas duas versões do site', mob ? 7000 : 3500);
  }

  // ---------- destino dos links ----------
  let lbar = null;
  const QUICK = [['Contato', '/contact'], ['Projetos', '/work'], ['Sobre', '/about'], ['Início', '/'], ['E-mail', 'mailto:comercial@lucasbianque.com.br']];
  function linkBar(a) {
    if (lbar) lbar.remove();
    const k = a.getAttribute('data-lba');
    const curH = ch.h[k] !== undefined ? (ch.h[k] || X().normHref(a.__lbh)) : X().normHref(a.getAttribute('href'));
    lbar = $(`<div class="lbx-lnk"><div class="lbx-mut" style="margin-bottom:6px">Destino deste link (vale nas duas versões; no português o /br entra sozinho)</div>
      <input value="${esc(curH)}">
      <div class="lbx-row" style="margin-top:8px">${QUICK.map((q) => `<button class="lbx-btn" data-h="${q[1]}">${q[0]}</button>`).join('')}</div>
      <div class="lbx-row" style="margin-top:8px"><button class="lbx-btn pri" id="s">Salvar destino</button><button class="lbx-btn" id="o">Voltar ao original</button><button class="lbx-btn" id="c">Fechar</button></div></div>`);
    D.body.appendChild(lbar);
    const r = a.getBoundingClientRect();
    lbar.style.top = (scrollY + r.bottom + 8) + 'px'; lbar.style.left = Math.max(12, Math.min(scrollX + r.left, scrollX + innerWidth - lbar.offsetWidth - 12)) + 'px';
    const inp = lbar.querySelector('input');
    lbar.querySelectorAll('[data-h]').forEach((b) => { b.onclick = () => { inp.value = b.getAttribute('data-h'); }; });
    const same = (k2) => [...D.querySelectorAll('a[data-lba="' + k2 + '"]')];
    lbar.querySelector('#s').onclick = () => {
      let v = inp.value.trim();
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) v = 'mailto:' + v;
      if (/^www\./.test(v)) v = 'https://' + v;
      if (!/^(\/|#|https?:\/\/|mailto:|tel:)/.test(v)) return toast('Use um caminho do site (/contact), um link completo (https://...) ou um e-mail');
      v = X().normHref(v);
      const orig = X().normHref(a.__lbh != null ? a.__lbh : a.getAttribute('href'));
      const saved = data.h && data.h[k];
      if (v === orig) { if (saved) ch.h[k] = null; else delete ch.h[k]; } else ch.h[k] = v;
      same(k).forEach((x) => { x.setAttribute('href', X().localHref(v)); x.classList.add('lbx-ch'); });
      upd(); lbar.remove(); lbar = null; toast('Destino guardado');
    };
    lbar.querySelector('#o').onclick = () => { inp.value = X().normHref(a.__lbh != null ? a.__lbh : a.getAttribute('href')); };
    lbar.querySelector('#c').onclick = () => { lbar.remove(); lbar = null; };
  }

  // ---------- organizar galerias ----------
  function itemsOf(el) {
    const saved = ch.g[el.getAttribute('data-lbg')] || (data.g || {})[el.getAttribute('data-lbg')];
    if (saved) return JSON.parse(JSON.stringify(saved));
    return [...el.children].filter((c) => c.querySelector && (c.matches('img,video') || c.querySelector('img,video'))).map((c) => {
      const mm = c.matches('img,video') ? c : c.querySelector('img,video');
      return mm.tagName === 'VIDEO' ? { t: 'v', u: mm.getAttribute('data-lbv') || mm.src, p: mm.poster || undefined } : { t: 'i', u: (mm.getAttribute('src') || '').split('?')[0], f: mm.style.objectPosition || undefined };
    });
  }
  function setupGalleries() {
    D.querySelectorAll('[data-lbg]').forEach((el) => {
      if (el.__lbBtn) return;
      const b = $('<button class="lbx-btn lbx-gbtn" type="button">Organizar galeria</button>');
      el.parentNode.insertBefore(b, el); el.__lbBtn = b;
      b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); organize(el); };
    });
  }
  function organize(el) {
    const gk = el.getAttribute('data-lbg');
    let items = itemsOf(el);
    const m = $(`<div class="lbx-mod"><div class="lbx-box" style="width:min(1000px,94vw)">
      <h3>Organizar galeria</h3>
      <p class="lbx-mut" style="margin:0">Arraste para mudar a ordem. Fotos e vídeos horizontais ficam mais largos no layout. Vale nas duas versões do site.</p>
      <div class="lbx-row"><button class="lbx-btn" id="add">+ Foto ou vídeo</button><button class="lbx-btn" id="orig">Voltar ao original</button><span style="flex:1"></span><button class="lbx-btn" id="no">Cancelar</button><button class="lbx-btn pri" id="ok">Aplicar</button></div>
      <div class="lbx-org"></div></div></div>`);
    D.body.appendChild(m);
    const box = m.querySelector('.lbx-org');
    let from = -1;
    const render = () => {
      box.innerHTML = '';
      items.forEach((it, i) => {
        const d = $(`<div class="it${it.r > 1.15 ? ' h' : ''}" draggable="true"><span class="n">${i + 1}</span><button class="x" title="Remover">×</button>
          ${it.t === 'v' ? `<div class="vd">${it.p ? `<img src="${esc(it.p)}">` : 'vídeo'}</div>` : `<img src="${esc(it.u)}?format=300w" style="${it.f ? 'object-position:' + it.f : ''}">`}
          <div class="ac">${it.t === 'v' ? '<button data-a="swap">Trocar</button>' : '<button data-a="swap">Trocar</button><button data-a="foc">Foco</button>'}</div></div>`);
        d.querySelector('.x').onclick = () => { if (items.length <= 1) return toast('A galeria precisa de pelo menos 1 item'); items.splice(i, 1); render(); };
        d.querySelectorAll('[data-a]').forEach((b) => { b.onclick = async () => {
          if (b.dataset.a === 'foc') { const v = await focusPicker(it.u, it.f); if (v) { it.f = v; render(); } return; }
          const r = await chooseMedia({ title: 'Trocar item ' + (i + 1) }); if (!r) return;
          items[i] = await withRatio(r); render();
        }; });
        d.addEventListener('dragstart', () => { from = i; d.classList.add('drag'); });
        d.addEventListener('dragend', () => d.classList.remove('drag'));
        d.addEventListener('dragover', (e) => { e.preventDefault(); d.classList.add('over'); });
        d.addEventListener('dragleave', () => d.classList.remove('over'));
        d.addEventListener('drop', (e) => { e.preventDefault(); if (from < 0 || from === i) return; const [x] = items.splice(from, 1); items.splice(i, 0, x); from = -1; render(); });
        box.appendChild(d);
      });
    };
    render();
    m.querySelector('#add').onclick = async () => { const r = await chooseMedia({ title: 'Adicionar à galeria' }); if (r) { items.push(await withRatio(r)); render(); } };
    m.querySelector('#orig').onclick = () => {
      if ((data.g || {})[gk]) ch.g[gk] = null; else delete ch.g[gk];
      upd(); m.remove(); toast('Volta ao original quando você publicar');
    };
    m.querySelector('#no').onclick = () => m.remove();
    m.querySelector('#ok').onclick = () => {
      ch.g[gk] = items.map((it) => { const o = { t: it.t, u: it.u }; if (it.r) o.r = Math.round(it.r * 100) / 100; if (it.f) o.f = it.f; if (it.p) o.p = it.p; return o; });
      X().applyGalleries({ g: { [gk]: ch.g[gk] } });
      upd(); m.remove(); toast('Galeria organizada. Publique para valer no site.');
    };
  }
  async function withRatio(r) { if (r.t === 'i') r.r = await ratio(r.u); else if (r.p) r.r = await ratio(r.p); return r; }

  // ---------- ver o que não edita ----------
  let audit = false;
  bar.querySelector('#lbx-aud').onclick = () => {
    audit = !audit;
    D.querySelectorAll('.lbx-miss').forEach((e) => e.classList.remove('lbx-miss'));
    if (!audit) return;
    if (X().keyify) X().keyify();
    const seen = new Set();
    const w = D.createTreeWalker(D.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) {
      const s = n.nodeValue.replace(/\s+/g, ' ').trim(); if (s.length < 2 || /^[\d\s\/·()→←↓↑+×—–.:%,#*-]+$/.test(s)) continue;
      const p = n.parentElement; if (!p || p.closest('[data-k],script,style,noscript,.lbx-bar,.lbx-pan,.lbx-mod,.lbx-lnk,.lbx-gbtn,.lang,.ld,[data-k-skip]')) continue;
      if (!p.offsetParent && getComputedStyle(p).position !== 'fixed') continue;
      p.classList.add('lbx-miss'); seen.add(p);
    }
    toast(seen.size ? seen.size + ' textos sem edição destacados em vermelho' : 'Tudo o que aparece nesta página dá para editar');
  };

  // ---------- textos escondidos (montados pelo código da página) ----------
  bar.querySelector('#lbx-hid').onclick = () => {
    const m = $(`<div class="lbx-mod"><div class="lbx-box" style="width:min(820px,94vw)">
      <h3>Textos escondidos</h3><p class="lbx-mut" style="margin:0">Textos que só aparecem com a página funcionando, como as opções do formulário e os campos. Procurando...</p>
      <div id="lst" style="margin-top:14px"></div>
      <div class="lbx-row"><span style="flex:1"></span><button class="lbx-btn" id="no">Fechar</button><button class="lbx-btn pri" id="ok">Guardar</button></div></div></div>`);
    D.body.appendChild(m);
    m.querySelector('#no').onclick = () => { m.remove(); fr.remove(); };
    const fr = D.createElement('iframe'); fr.style.cssText = 'position:fixed;left:-3000px;top:0;width:1280px;height:900px;opacity:0';
    fr.src = location.pathname; D.body.appendChild(fr);
    fr.onload = () => setTimeout(() => {
      const have = new Set([...D.querySelectorAll('[data-k]')].map((e) => e.getAttribute('data-k')));
      const fd = fr.contentDocument; const got = new Map();
      try { if (fr.contentWindow.LBX) fr.contentWindow.LBX.keyify(); } catch (_) {}
      fd.querySelectorAll('[data-k]').forEach((e) => { const k = e.getAttribute('data-k'); if (k[0] === 't' && !have.has(k) && !got.has(k)) got.set(k, e.innerHTML); });
      const lst = m.querySelector('#lst');
      m.querySelector('p').textContent = got.size ? 'Textos que só aparecem com a página funcionando, como as opções do formulário. Edite aqui e clique em Guardar.' : 'Nenhum texto escondido nesta página.';
      got.forEach((html, k) => {
        const v = ch.t[L][k] != null ? ch.t[L][k] : html;
        const row = $(`<div style="margin-bottom:8px"><input data-k2="${k}" value="${esc(v)}" data-o="${esc(html)}"></div>`);
        lst.appendChild(row);
      });
      m.querySelector('#ok').onclick = () => {
        let n2 = 0;
        lst.querySelectorAll('input').forEach((i) => {
          const k = i.getAttribute('data-k2'), v = clean(i.value), o = clean(i.getAttribute('data-o'));
          if (v && v !== o) { ch.t[L][k] = v; n2++; }
        });
        upd(); m.remove(); fr.remove(); toast(n2 ? n2 + ' textos guardados. Publique para valer no site.' : 'Nada mudou');
      };
    }, 3500);
  };

  // ---------- publicar ----------
  bar.querySelector('#lbx-pub').onclick = async () => {
    if (cur) stopEdit();
    const btn = bar.querySelector('#lbx-pub'); btn.disabled = true; btn.textContent = 'Publicando...';
    const changes = { t: ch.t, i: ch.i, h: ch.h, g: ch.g, f: ch.f, p: { en: Object.keys(ch.p.en), pt: Object.keys(ch.p.pt) } };
    const t0 = Date.now();
    try {
      const r = await post('publish', { changes, page: location.pathname });
      if (!r.ok) throw new Error(r.error || 'erro');
      // keep what was published so this browser shows it right away, while GitHub still serves the old file
      try {
        const o = JSON.parse(localStorage.getItem('lbpend') || 'null'), pd = o && Date.now() - o.v < 15 * 60000 ? o : { t: { en: {}, pt: {} }, i: {}, h: {}, g: {}, f: {} };
        ['en', 'pt'].forEach((l) => Object.assign(pd.t[l], changes.t[l] || {}));
        ['i', 'h', 'g', 'f'].forEach((k) => Object.assign(pd[k], changes[k] || {}));
        pd.v = t0; localStorage.setItem('lbpend', JSON.stringify(pd));
      } catch (_) {}
      Object.assign(ch, { t: { en: {}, pt: {} }, i: {}, p: { en: {}, pt: {} }, h: {}, g: {}, f: {} }); dropDraft(); upd();
      toast('Publicado: ' + (r.n || 0) + ((r.n || 0) === 1 ? ' mudança' : ' mudanças') + '. No seu navegador já aparece. Para os visitantes, em até 5 minutos.', 6000);
      window.removeEventListener('beforeunload', leaving);
      if (cur) stopEdit(true);
      D.documentElement.style.pointerEvents = 'none';
      setTimeout(() => location.reload(), 1800);
    } catch (e) {
      toast(e.message === 'auth' ? 'A senha expirou. Entre de novo e publique.' : 'Não consegui publicar (' + e.message + '). Tente de novo.', 6000);
      if (e.message === 'auth') { saveKey(''); key = ''; login(); }
    } finally { btn.textContent = 'Publicar'; upd(); }
  };

  // ---------- começo ----------
  ensureExt().then(() => { setupGalleries(); try { X().fitAll(); } catch (_) {} });
  (key ? post('auth').then((r) => (r.ok ? null : login())).catch(() => login()) : login()).then(() => {
    restoreDraft();
    toast('Clique num texto ou numa foto para editar. Enter salva, Esc cancela.', 5000);
  });
})();
