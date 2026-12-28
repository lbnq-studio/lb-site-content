// Onboarding pages (client + cast & crew), EN and PT. Builds the page part that replaces the
// thank-you page sections: { css, html, js }. Runs in the browser and in node (for checks).
(function (G) {
  const T = {
    client: {
      en: {
        eb: 'Onboarding', eb2: 'New client', h1: 'It’s a pleasure', h1b: 'to work with you.',
        p: 'I need the details below for our contract, invoices and project. It takes about 3 minutes.',
        rc: 'What happens next', ok: 'Booked',
        rows: [['Contract', 'Signed online'], ['Invoice', 'Sent by email'], ['Project', 'Starts right after'], ['Now', 'Fill in below']],
        sh: 'Client details', req: 'Fields with * are required', side: 'Your details, <em>once.</em>',
        sidep: 'These go straight into the contract and the invoices, so please use the company’s official details.',
        mail: 'Questions?', send: 'Send details', sendn: 'Your data is used only for contracts, invoices and the project.',
        err: 'Please fill in the fields marked with *.', fail: 'Something went wrong. Please try again, or email comercial@lucasbianque.com.br.',
        dh: 'Thanks, ', dh2: 'Everything’s in.', dp: 'I’ll email you the contract and the next steps.',
        files: 'Browse', fhint: 'Up to 3 files, 20 MB each', fbig: 'Over 20 MB. Pick a smaller file or email it.', fmax: 'Up to 3 files.', sending: 'Sending...', up: 'Uploading',
        phelp: 'Area code + number', other: 'Other',
        sets: [
          ['About you', [['first', 'First name', 1, 'given-name'], ['last', 'Last name', 1, 'family-name'], ['email', 'Email', 1, 'email', 'email'], ['phone', 'Phone / WhatsApp', 1, 'tel', 'tel'], ['cpf', 'CPF / Personal tax ID', 1], ['role', 'Role / Job position', 1, 'organization-title']]],
          ['Your business', [['business', 'Business name', 1, 'organization'], ['cnpj', 'CNPJ / Business tax ID (TIN, VAT, EIN)', 1], ['ie', 'IE · state registration (Brazil only)', 0], ['site', 'Portfolio, website or Instagram', 1, 'url'], ['address', 'Business full address', 1, 'street-address', 'area']]],
          ['Documents', [['files', 'CNPJ card / Business registration certificate', 0, '', 'file']]]
        ]
      },
      pt: {
        eb: 'Cadastro', eb2: 'Novo cliente', h1: 'Vai ser um prazer', h1b: 'trabalhar contigo.',
        p: 'Preciso das informações abaixo para o contrato, as faturas e o projeto. Leva uns 3 minutos.',
        rc: 'Próximos passos', ok: 'Fechado',
        rows: [['Contrato', 'Assinatura online'], ['Fatura', 'Enviada por e-mail'], ['Projeto', 'Começa logo depois'], ['Agora', 'Preencha abaixo']],
        sh: 'Dados do cliente', req: 'Campos com * são obrigatórios', side: 'Seus dados, <em>uma vez só.</em>',
        sidep: 'Eles vão direto para o contrato e as faturas, então use os dados oficiais da empresa.',
        mail: 'Dúvidas?', send: 'Enviar dados', sendn: 'Seus dados são usados só para contratos, faturas e o projeto.',
        err: 'Preencha os campos marcados com *.', fail: 'Algo deu errado. Tente de novo ou mande para comercial@lucasbianque.com.br.',
        dh: 'Obrigado, ', dh2: 'Recebi tudo.', dp: 'Vou te mandar o contrato e os próximos passos por e-mail.',
        files: 'Escolher', fhint: 'Até 3 arquivos, de até 20 MB cada', fbig: 'Acima de 20 MB. Escolha um menor ou mande por e-mail.', fmax: 'Até 3 arquivos.', sending: 'Enviando...', up: 'Enviando arquivo',
        phelp: 'DDD + número', other: 'Outro',
        sets: [
          ['Sobre você', [['first', 'Nome', 1, 'given-name'], ['last', 'Sobrenome', 1, 'family-name'], ['email', 'E-mail', 1, 'email', 'email'], ['phone', 'Telefone / WhatsApp', 1, 'tel', 'tel'], ['cpf', 'CPF', 1], ['role', 'Cargo', 1, 'organization-title']]],
          ['Sua empresa', [['business', 'Razão social / nome da empresa', 1, 'organization'], ['cnpj', 'CNPJ', 1], ['ie', 'Inscrição estadual (IE)', 0], ['site', 'Portfólio, site ou Instagram', 1, 'url'], ['address', 'Endereço completo da empresa', 1, 'street-address', 'area']]],
          ['Documentos', [['files', 'Cartão CNPJ', 0, '', 'file']]]
        ]
      }
    },
    crew: {
      en: {
        eb: 'Cast & crew', eb2: 'Sign-up', h1: 'Glad to have you', h1b: 'on set.',
        p: 'I need the details below for contracts, payments and the production schedule. It takes about 3 minutes.',
        rc: 'What happens next', ok: 'On the team',
        rows: [['Contract', 'Signed online'], ['Call sheet', 'Before the shoot'], ['Payment', 'As agreed in the contract'], ['Now', 'Fill in below']],
        sh: 'Cast & crew details', req: 'Fields with * are required', side: 'Your details, <em>once.</em>',
        sidep: 'They go into your contract and payments. If you work through an agency or a company, add its details too.',
        mail: 'Questions?', send: 'Send details', sendn: 'Your data is used only for contracts, payments and the production.',
        err: 'Please fill in the fields marked with *.', fail: 'Something went wrong. Please try again, or email comercial@lucasbianque.com.br.',
        dh: 'Thanks, ', dh2: 'You’re on the list.', dp: 'I’ll email you the contract and the production details.',
        files: 'Browse', fhint: 'Up to 3 files, 20 MB each', fbig: 'Over 20 MB. Pick a smaller file or email it.', fmax: 'Up to 3 files.', sending: 'Sending...', up: 'Uploading',
        phelp: 'Area code + number', other: 'Other',
        sets: [
          ['About you', [['first', 'First name', 1, 'given-name'], ['last', 'Last name', 1, 'family-name'], ['email', 'Email', 1, 'email', 'email'], ['phone', 'Phone / WhatsApp', 1, 'tel', 'tel'], ['cpf', 'CPF / Tax ID', 1], ['birth', 'Birth date', 1, 'bday', 'date'], ['address', 'Full address', 1, 'street-address', 'area']]],
          ['Your work', [['role', 'Role / Occupation', 1, 'organization-title'], ['agency', 'Agency / Rep / Company name', 0, 'organization'], ['cnpj', 'CNPJ / Business tax ID (VAT, TIN, EIN)', 0], ['site', 'Portfolio, website or Instagram', 1, 'url']]],
          ['Book', [['files', 'Book / Composite / Business presentation', 0, '', 'file']]]
        ]
      },
      pt: {
        eb: 'Elenco e equipe', eb2: 'Cadastro', h1: 'Que bom ter você', h1b: 'no set.',
        p: 'Preciso das informações abaixo para contratos, pagamentos e o cronograma da produção. Leva uns 3 minutos.',
        rc: 'Próximos passos', ok: 'No time',
        rows: [['Contrato', 'Assinatura online'], ['Ordem do dia', 'Antes da produção'], ['Pagamento', 'Como combinado no contrato'], ['Agora', 'Preencha abaixo']],
        sh: 'Dados de elenco e equipe', req: 'Campos com * são obrigatórios', side: 'Seus dados, <em>uma vez só.</em>',
        sidep: 'Eles vão para o seu contrato e os pagamentos. Se você trabalha por agência ou empresa, coloque os dados dela também.',
        mail: 'Dúvidas?', send: 'Enviar dados', sendn: 'Seus dados são usados só para contratos, pagamentos e a produção.',
        err: 'Preencha os campos marcados com *.', fail: 'Algo deu errado. Tente de novo ou mande para comercial@lucasbianque.com.br.',
        dh: 'Obrigado, ', dh2: 'Você está no time.', dp: 'Vou te mandar o contrato e os detalhes da produção por e-mail.',
        files: 'Escolher', fhint: 'Até 3 arquivos, de até 20 MB cada', fbig: 'Acima de 20 MB. Escolha um menor ou mande por e-mail.', fmax: 'Até 3 arquivos.', sending: 'Enviando...', up: 'Enviando arquivo',
        phelp: 'DDD + número', other: 'Outro',
        sets: [
          ['Sobre você', [['first', 'Nome', 1, 'given-name'], ['last', 'Sobrenome', 1, 'family-name'], ['email', 'E-mail', 1, 'email', 'email'], ['phone', 'Telefone / WhatsApp', 1, 'tel', 'tel'], ['cpf', 'CPF', 1], ['birth', 'Data de nascimento', 1, 'bday', 'date'], ['address', 'Endereço completo', 1, 'street-address', 'area']]],
          ['Seu trabalho', [['role', 'Função / profissão', 1, 'organization-title'], ['agency', 'Agência / representante / empresa', 0, 'organization'], ['cnpj', 'CNPJ', 0], ['site', 'Portfólio, site ou Instagram', 1, 'url']]],
          ['Book', [['files', 'Book / composite / apresentação', 0, '', 'file']]]
        ]
      }
    }
  };

  const CSS = `
.grid12{padding:0 var(--g);display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px}
.ob{padding:0 0 clamp(70px,10vh,120px)}
.ob-b{margin-top:clamp(36px,6vh,64px);align-items:start}
.ob-side{grid-column:1/span 4;position:sticky;top:110px;display:flex;flex-direction:column;gap:22px}
.ob-side h2{margin:0}.ob-side p{margin:0;font-size:17px;color:#cfd0cb;max-width:380px}
.ob-side dl{margin:12px 0 0;border-top:1px solid var(--line)}.ob-side dl div{display:flex;flex-direction:column;gap:4px;padding:14px 0;border-bottom:1px solid var(--line)}
.ob form{grid-column:6/-1;display:flex;flex-direction:column;gap:clamp(36px,5vh,52px);background:#161616;border:1px solid var(--line);border-radius:18px;padding:clamp(28px,3vw,48px)}
.ob fieldset{border:0;margin:0;padding:0;display:flex;flex-direction:column;gap:20px;min-width:0}
.ob legend{padding:0;margin-bottom:18px;font-size:clamp(24px,2vw,32px);line-height:1.1;letter-spacing:-.01em;transition:opacity .4s}
.ob legend .lab{display:inline-grid;place-items:center;width:30px;height:30px;margin:0 12px 0 0;vertical-align:middle;transform:translateY(-3px);border-radius:50%;border:1px solid var(--line);font-size:11px;letter-spacing:.04em;color:var(--mut);transition:background .4s,color .4s,border-color .4s}
.ob form:focus-within fieldset:not(:focus-within) legend{opacity:.45}
.ob fieldset:focus-within legend .lab{border-color:var(--ink);color:var(--ink)}
.ob fieldset.done legend .lab{background:var(--ink);border-color:var(--ink);color:#121212;font-size:0}
.ob fieldset.done legend .lab::after{content:"";width:9px;height:5px;border-left:1.6px solid #121212;border-bottom:1.6px solid #121212;transform:translateY(-1px) rotate(-45deg)}
.ob .row{display:grid;grid-template-columns:1fr 1fr;gap:20px 28px}
.ob .fld{display:flex;flex-direction:column;gap:6px;min-width:0}.ob .fld.wide{grid-column:1/-1}
.ob .fld label{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
.ob .fld input,.ob .fld textarea,.ob .fld select{font:inherit;font-size:17px;color:var(--ink);background:rgba(236,236,232,.04);border:1px solid rgba(236,236,232,.12);padding:12px 14px;border-radius:10px;transition:border-color .4s,background .4s;min-height:50px;width:100%;box-sizing:border-box;color-scheme:dark}
.ob .fld input:hover,.ob .fld textarea:hover,.ob .fld select:hover{border-color:rgba(236,236,232,.28)}
.ob .fld input::placeholder,.ob .fld textarea::placeholder{color:rgba(236,236,232,.32)}
.ob .fld textarea{min-height:110px;resize:vertical}
.ob .fld select option{background:#1a1a1a}
.ob .fld input:focus,.ob .fld textarea:focus,.ob .fld select:focus{outline:none;border-color:var(--ink);background:rgba(236,236,232,.06)}
.ob .fld.bad input,.ob .fld.bad textarea{border-color:#e6b3a7;background:rgba(230,179,167,.06)}
.ob .tel{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:end}.ob .tel select{min-width:104px;width:auto}
.ob .help{font-size:13px;color:var(--mut)}
.ob .file{position:relative;display:flex;align-items:center;gap:16px;cursor:pointer;border:1px dashed rgba(236,236,232,.22);border-radius:10px;padding:16px 18px;font-size:15px;color:var(--mut);text-transform:none;letter-spacing:0;line-height:1.4}
.ob .file .lab{flex:none;padding:7px 12px;border:1px solid var(--line);border-radius:999px;color:var(--ink)}
.ob .file input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:0}
.ob .flist{margin:4px 0 0;padding:0;list-style:none;font-size:14px;color:#cfd0cb}.ob .flist li{padding:6px 0;border-bottom:1px dashed rgba(236,236,232,.12)}
.ob .send{display:flex;align-items:center;gap:22px;flex-wrap:wrap;padding-top:clamp(24px,3vh,36px);border-top:1px solid var(--line)}.ob .send span{font-size:15px;color:var(--mut)}
.ob .err{margin:0;color:#e6b3a7;font-size:15px}
.ob .dn{grid-column:6/-1;outline:none}.ob .dn>.lab{display:block;margin-bottom:16px}
.ob .dn h2{margin:0 0 14px;font-size:clamp(28px,2.6vw,46px);line-height:1.05;letter-spacing:-.025em}.ob .dn h2 em{color:#cfd0cb}
.ob .dn p{margin:0;font-size:17px;color:#cfd0cb}
@media (max-width:860px){.ob-side,.ob form,.ob .dn{grid-column:1/-1}.ob-side{position:static}.ob .row{grid-template-columns:1fr}}
`;

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  function html(kind, lang) {
    const t = T[kind][lang];
    let n = 0;
    const sets = t.sets.map((s, i) => {
      const flds = s[1].map(([name, label, req, ac, type]) => {
        n++;
        const L = esc(label) + (req ? ' *' : '');
        const r = req ? ' required' : '';
        const a = ac ? ` autocomplete="${ac}"` : '';
        if (type === 'file') return `<div class="fld wide"><label for="o-files">${L}</label><label class="file" for="o-files"><span class="lab">${t.files}</span><span id="o-files-t">${t.fhint}</span><input id="o-files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.key,.ppt,.pptx,.zip"></label><ul class="flist" id="o-flist"></ul></div>`;
        if (type === 'tel') return `<div class="fld"><label for="o-phone">${L}</label><div class="tel"><select id="o-ddi" aria-label="DDI" autocomplete="tel-country-code"></select><input id="o-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national"${r}></div><span class="help" id="o-phone-help">${t.phelp}</span></div>`;
        if (type === 'area') return `<div class="fld wide"><label for="o-${name}">${L}</label><textarea id="o-${name}" name="${name}"${a}${r}></textarea></div>`;
        return `<div class="fld${name === 'site' || name === 'business' && false ? ' wide' : ''}"><label for="o-${name}">${L}</label><input id="o-${name}" name="${name}" type="${type || 'text'}"${a}${r}></div>`;
      }).join('');
      return `<fieldset class="fade"><legend class="sf"><span class="lab">0${i + 1}</span>${esc(s[0])}</legend><div class="row">${flds}</div></fieldset>`;
    }).join('\n');
    return `<section class="tx" id="top" data-intro>
<div class="sh"><span class="lab"><b>(${t.eb})</b>${t.eb2}</span><span class="lab">Lucas Bianque Studio</span></div>
<div class="grid12 tx-b">
<div class="tx-t">
<h1 class="sf split">${t.h1} <em>${t.h1b}</em></h1>
<p class="fade">${t.p}</p>
</div>
<div class="tx-img rc kit-topo crop" role="group" aria-label="${esc(t.rc)}">
<div class="rc-top"><span class="coord">${t.rc}</span><span class="rc-ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 12.5l4 4 8-9"/></svg>${t.ok}</span></div>
<p class="rc-h sf">Lucas Bianque Studio</p>
<dl class="rc-rows">
${t.rows.map((r, i) => `<div${i === 3 ? ' class="nx"' : ''}><dt>${r[0]}</dt><dd>${r[1]}${i === 3 ? ' ↓' : ''}</dd></div>`).join('\n')}
</dl>
<span class="rc-cut" aria-hidden="true"></span>
</div>
</div>
</section>

<section class="ob" id="form">
<div class="sh"><span class="lab"><b>(01)</b>${t.sh}</span><span class="lab">${t.req}</span></div>
<div class="grid12 ob-b">
<aside class="ob-side fade">
<h2 class="h2 sf split">${t.side}</h2>
<p>${t.sidep}</p>
<dl><div><dt class="lab">${t.mail}</dt><dd style="margin:0"><a class="ul" href="mailto:comercial@lucasbianque.com.br" style="font-size:16px;letter-spacing:0;text-transform:none">comercial@lucasbianque.com.br</a></dd></div></dl>
</aside>
<form id="ob" novalidate data-kind="${kind}">
<input type="text" name="hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
${sets}
<div class="send fade"><button class="btn mag" type="submit">${t.send} <i><b>→</b><b>→</b></i></button><span>${t.sendn}</span></div>
<p class="err" id="ob-err" role="alert" hidden>${t.err}</p>
</form>
<div class="dn" id="ob-done" hidden tabindex="-1">
<span class="lab"><b>(OK)</b> Lucas Bianque Studio</span>
<h2 class="sf">${t.dh}<span id="ob-name"></span>. <em>${t.dh2}</em></h2>
<p>${t.dp}</p>
</div>
</div>
</section>`;
  }

  function js(kind, lang) {
    const t = T[kind][lang];
    const M = { err: t.err, fail: t.fail, fbig: t.fbig, fmax: t.fmax, fhint: t.fhint, sending: t.sending, up: t.up, other: t.other, phelp: t.phelp };
    return `{
  const E = LB.E, KIND = ${JSON.stringify(kind)}, M = ${JSON.stringify(M)};
  const API = 'https://script.google.com/macros/s/AKfycbzXBZP1feN-sZtzbsCilA4orG8F6tv5M8Q4O6SgpuAODUF1xChJG2K_5HxsLNe6QW9OcA/exec';
  const form = document.getElementById('ob'), done = document.getElementById('ob-done'), err = document.getElementById('ob-err');
  // phone: country code + mask
  const C = [['BR','+55','(11) 91234-5678'],['US','+1','(212) 555-0123'],['PT','+351','912 345 678'],['AR','+54','11 2345-6789'],['CL','+56','9 1234 5678'],['UY','+598','94 123 456'],['MX','+52','55 1234 5678'],['ES','+34','612 34 56 78'],['GB','+44','7400 123456'],['DE','+49','1512 3456789'],['FR','+33','6 12 34 56 78'],['IT','+39','312 345 6789'],['CA','+1','(416) 555-0123'],['AU','+61','412 345 678']];
  const flag = (cc) => cc.replace(/./g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));
  const ddi = document.getElementById('o-ddi'), ph = document.getElementById('o-phone'), help = document.getElementById('o-phone-help');
  ddi.innerHTML = C.map((c) => '<option value="' + c[1] + '" data-cc="' + c[0] + '">' + flag(c[0]) + ' ' + c[1] + '</option>').join('') + '<option value="">🌐 ' + M.other + '</option>';
  const fBR = (d) => { d = d.slice(0, 11); if (d.length <= 2) return d ? '(' + d : ''; if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2); if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6); return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7); };
  const fUS = (d) => { d = d.slice(0, 10); if (d.length <= 3) return d ? '(' + d : ''; if (d.length <= 6) return '(' + d.slice(0, 3) + ') ' + d.slice(3); return '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6); };
  const mask = () => { const d = ph.value.replace(/\\D/g, ''); ph.value = ddi.value === '+55' ? fBR(d) : ddi.value === '+1' ? fUS(d) : d.slice(0, 15).replace(/(\\d{3})(?=\\d)/g, '$1 '); };
  const setCode = () => { const o = ddi.selectedOptions[0], c = C.find((x) => x[0] === (o && o.dataset.cc)); ph.placeholder = c ? c[2] : ''; help.textContent = ddi.value ? M.phelp : '+ ...'; mask(); };
  ddi.addEventListener('change', setCode); ph.addEventListener('input', mask); setCode();
  // files: up to 3, 20 MB each
  const fin = document.getElementById('o-files'), ft = document.getElementById('o-files-t'), fl = document.getElementById('o-flist');
  let picked = [];
  const size = (b) => b < 1048576 ? Math.max(1, Math.round(b / 1024)) + ' KB' : (b / 1048576).toFixed(1) + ' MB';
  const showFiles = () => { fl.innerHTML = picked.map((f, i) => '<li>' + f.name.replace(/</g, '&lt;') + ' · ' + size(f.size) + ' <a href="#" data-i="' + i + '" class="ul">×</a></li>').join(''); };
  fin.addEventListener('change', () => {
    const add = [...fin.files]; fin.value = '';
    for (const f of add) { if (f.size > 20 * 1048576) { ft.textContent = f.name + ' · ' + M.fbig; continue; } if (picked.length >= 3) { ft.textContent = M.fmax; break; } picked.push(f); ft.textContent = M.fhint; }
    showFiles();
  });
  fl.addEventListener('click', (e) => { const a = e.target.closest('a[data-i]'); if (!a) return; e.preventDefault(); picked.splice(+a.dataset.i, 1); showFiles(); });
  const b64 = (f) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(f); });
  // a block gets a check once its required fields are filled
  const valid = (f) => f.value.trim() && (f.type !== 'email' || /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(f.value.trim()));
  const markDone = () => form.querySelectorAll('fieldset').forEach((fs) => { const req = fs.querySelectorAll('[required]'); fs.classList.toggle('done', req.length ? [...req].every(valid) : picked.length > 0); });
  form.addEventListener('input', markDone); form.addEventListener('change', markDone);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach((f) => { const bad = !valid(f); f.closest('.fld').classList.toggle('bad', bad); if (bad) ok = false; });
    err.textContent = M.err; err.hidden = ok;
    if (!ok) { const f = form.querySelector('.fld.bad input, .fld.bad textarea'); f && f.focus(); return; }
    const btn = form.querySelector('button[type=submit]'), lbl = btn.firstChild.nodeValue; btn.disabled = true; btn.firstChild.nodeValue = M.sending + ' ';
    const val = (n) => { const f = form.querySelector('[name="' + n + '"]'); return f ? f.value.trim() : ''; };
    const data = { action: 'onboard', kind: KIND, hp: val('hp'), lang: document.documentElement.lang, page: location.href };
    form.querySelectorAll('input[name], textarea[name]').forEach((f) => { if (f.name !== 'hp') data[f.name] = f.value.trim(); });
    data.phone = ph.value.trim() ? (ddi.value + ' ' + ph.value.trim()).trim() : '';
    try {
      data.files = [];
      for (let i = 0; i < picked.length; i++) {
        btn.firstChild.nodeValue = M.up + ' ' + (i + 1) + '/' + picked.length + '... ';
        const f = picked[i];
        const r = await fetch(API, { method: 'POST', body: JSON.stringify({ action: 'upload', kind: KIND, who: (val('first') + ' ' + val('last')).trim(), file: { name: f.name, type: f.type, data: await b64(f) } }) }).then((x) => x.json());
        if (!r.ok) throw new Error(r.error || 'upload');
        data.files.push(r.url);
      }
      btn.firstChild.nodeValue = M.sending + ' ';
      const r = await fetch(API, { method: 'POST', body: JSON.stringify(data) }).then((x) => x.json());
      if (!r.ok) throw new Error(r.error || 'send');
    } catch (x) { err.textContent = M.fail; err.hidden = false; btn.disabled = false; btn.firstChild.nodeValue = lbl; return; }
    document.getElementById('ob-name').textContent = val('first');
    const show = () => {
      form.hidden = true; form.style.display = 'none'; done.hidden = false; done.focus({ preventScroll: true });
      const top = done.getBoundingClientRect().top + scrollY - 120;
      LB.lenis ? LB.lenis.scrollTo(top, { duration: 1.2 }) : scrollTo({ top, behavior: 'smooth' });
      if (LB.ok) gsap.from(done.children, { opacity: 0, y: 28, duration: 1, stagger: 0.08, ease: E, clearProps: 'all' });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };
    LB.ok ? gsap.to(form, { opacity: 0, y: -20, duration: 0.5, ease: 'power2.in', onComplete: show }) : show();
  });

  const tx = document.querySelector('.tx');
  setTimeout(() => tx && tx.classList.add('go'), LB.ok ? 4000 : 0);
  if (LB.ok && tx) {
    const frame = tx.querySelector('.tx-img');
    const words = tx.querySelectorAll('h1 .w > span'), fades = tx.querySelectorAll('.tx-t .fade');
    gsap.set(words, { yPercent: 110 }); gsap.set(fades, { opacity: 0, y: 24 });
    LB.intro((tl) => {
      tx.classList.add('go');
      tl.fromTo(frame, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, 0)
        .from(frame.querySelectorAll('.rc-top, .rc-h, .rc-rows div'), { opacity: 0, y: 14, duration: 0.7, stagger: 0.09, ease: E }, 0.25)
        .from(frame.querySelector('.rc-ok'), { scale: 0.6, opacity: 0, duration: 0.6, ease: 'back.out(2.2)' }, 0.9)
        .to(words, { yPercent: 0, duration: 1.2, stagger: 0.06, ease: 'expo.out', onComplete: () => tx.querySelectorAll('.w').forEach((w) => w.classList.add('in')) }, 0.45)
        .to(fades, { opacity: 1, y: 0, duration: 1, ease: E }, 0.75);
    });
  }
}`;
  }
  G.LBonb = { T, CSS, html, js };
})(typeof window !== 'undefined' ? window : globalThis);
