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
        dh: 'Thanks, ', dh2: 'Everything’s in.', dp: 'I’ve emailed you a summary. Here’s what comes next.',
        files: 'Browse', fhint: 'Up to 3 files, 20 MB each', fbig: 'Over 20 MB. Pick a smaller file or email it.', fmax: 'Up to 3 files.', sending: 'Sending...', up: 'Uploading',
        phelp: 'Area code + number', other: 'Other',
        ph: { k: 'ionbcli1', src: 'https://images.squarespace-cdn.com/content/6632f86dfb79920c08096ef3/5fe0fef6-977e-4dd7-8754-49462677f631/lb-hw-3.jpg', alt: 'Campaign shot on the coast' },
        prog: 'Progress', consent: 'I agree to the use of this data for contracts, invoices and the project, under Brazil’s data protection law (LGPD).', found: 'Found',
        dlab: 'Details received', dsteps: [['Details', 'Received'], ['Contract', 'Signed online, by email'], ['Invoice', 'Sent by email'], ['Project', 'Starts right after']], dhelp: 'Something wrong?', nobook: '',
        sets: [
          ['About you', [['first', 'First name', 1, 'given-name'], ['last', 'Last name', 1, 'family-name'], ['email', 'Email', 1, 'email', 'email'], ['phone', 'Phone / WhatsApp', 1, 'tel', 'tel'], ['cpf', 'CPF / Personal tax ID', 1], ['role', 'Role / Job position', 1, 'organization-title']]],
          ['Your business', [['business', 'Business name', 1, 'organization'], ['cnpj', 'CNPJ / Business tax ID (TIN, VAT, EIN)', 1, '', '', 'With a Brazilian CNPJ I fill in the business name and address'], ['ie', 'IE · state registration (Brazil only)', 0], ['site', 'Portfolio, website or Instagram', 1, 'url'], ['finemail', 'Finance email for invoices', 0, 'email', 'email', 'Only if invoices go to someone else'], ['address', 'Business full address', 1, 'street-address', 'area']]],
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
        dh: 'Obrigado, ', dh2: 'Recebi tudo.', dp: 'Te mandei um resumo por e-mail. Os próximos passos são esses.',
        files: 'Escolher', fhint: 'Até 3 arquivos, de até 20 MB cada', fbig: 'Acima de 20 MB. Escolha um menor ou mande por e-mail.', fmax: 'Até 3 arquivos.', sending: 'Enviando...', up: 'Enviando arquivo',
        phelp: 'DDD + número', other: 'Outro',
        ph: { k: 'ionbcli1', src: 'https://images.squarespace-cdn.com/content/6632f86dfb79920c08096ef3/5fe0fef6-977e-4dd7-8754-49462677f631/lb-hw-3.jpg', alt: 'Foto de campanha no litoral' },
        prog: 'Seu progresso', consent: 'Autorizo o uso destes dados para contratos, faturas e o projeto, de acordo com a LGPD.', found: 'Encontrei',
        dlab: 'Cadastro recebido', dsteps: [['Cadastro', 'Recebido'], ['Contrato', 'Assinatura online, por e-mail'], ['Fatura', 'Enviada por e-mail'], ['Projeto', 'Começa logo depois']], dhelp: 'Algo errado?', nobook: '',
        sets: [
          ['Sobre você', [['first', 'Nome', 1, 'given-name'], ['last', 'Sobrenome', 1, 'family-name'], ['email', 'E-mail', 1, 'email', 'email'], ['phone', 'Telefone / WhatsApp', 1, 'tel', 'tel'], ['cpf', 'CPF', 1], ['role', 'Cargo', 1, 'organization-title']]],
          ['Sua empresa', [['business', 'Razão social / nome da empresa', 1, 'organization'], ['cnpj', 'CNPJ', 1, '', '', 'Com o CNPJ eu preencho a razão social e o endereço'], ['ie', 'Inscrição estadual (IE)', 0], ['site', 'Portfólio, site ou Instagram', 1, 'url'], ['finemail', 'E-mail do financeiro', 0, 'email', 'email', 'Só se as faturas forem para outra pessoa'], ['address', 'Endereço completo da empresa', 1, 'street-address', 'area']]],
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
        dh: 'Thanks, ', dh2: 'You’re on the list.', dp: 'I’ve emailed you a summary. Here’s what comes next.',
        files: 'Browse', fhint: 'Up to 3 files, 20 MB each', fbig: 'Over 20 MB. Pick a smaller file or email it.', fmax: 'Up to 3 files.', sending: 'Sending...', up: 'Uploading',
        phelp: 'Area code + number', other: 'Other',
        ph: { k: 'ionbcrw1', src: 'https://images.squarespace-cdn.com/content/6632f86dfb79920c08096ef3/94e5b79c-96e7-4ddc-8a51-af7306b36561/lb-hw-2.jpg', alt: 'Behind the scenes on set' },
        prog: 'Progress', consent: 'I agree to the use of this data for contracts, payments and the production, under Brazil’s data protection law (LGPD).', found: 'Found',
        dlab: 'Details received', dsteps: [['Details', 'Received'], ['Contract', 'Signed online, by email'], ['Call sheet', 'Before the shoot'], ['Payment', 'As agreed in the contract']], dhelp: 'Something wrong?', nobook: 'If you have a book or composite, feel free to email it to me later.',
        sets: [
          ['About you', [['first', 'First name', 1, 'given-name'], ['last', 'Last name', 1, 'family-name'], ['email', 'Email', 1, 'email', 'email'], ['phone', 'Phone / WhatsApp', 1, 'tel', 'tel'], ['cpf', 'CPF / Tax ID', 1], ['birth', 'Birth date', 1, 'bday', 'date'], ['address', 'Full address', 1, 'street-address', 'area'], ['city', 'City / State / Country', 1, 'address-level2'], ['emergency', 'Emergency contact (name and phone)', 1], ['diet', 'Dietary restrictions or allergies', 0]]],
          ['Your work', [['role', 'Role / Occupation', 1, 'organization-title'], ['agency', 'Agency / Rep / Company name', 0, 'organization'], ['cnpj', 'CNPJ / Business tax ID (VAT, TIN, EIN)', 0], ['site', 'Portfolio, website or Instagram', 1, 'url'], ['model', 'I’m a model or athlete', 0, '', 'toggle', [['height', 'Height (cm)', '170', 'cm'], ['top', 'Top / T-shirt', 'XS to XL'], ['bottom', 'Pants / bottom', 'US 6, EU 38'], ['shoe', 'Shoe size', 'US 8, EU 38'], ['bust', 'Bust / chest (cm)', '', 'cm'], ['waist', 'Waist (cm)', '', 'cm'], ['hips', 'Hips (cm)', '', 'cm']]]]],
          ['Payment', [['pix', 'PIX key or how you get paid', 1, '', '', 'Outside Brazil, write PayPal, Wise or bank transfer'], ['bank', 'Bank details (bank, branch, account / IBAN)', 0]]],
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
        dh: 'Obrigado, ', dh2: 'Você está no time.', dp: 'Te mandei um resumo por e-mail. Os próximos passos são esses.',
        files: 'Escolher', fhint: 'Até 3 arquivos, de até 20 MB cada', fbig: 'Acima de 20 MB. Escolha um menor ou mande por e-mail.', fmax: 'Até 3 arquivos.', sending: 'Enviando...', up: 'Enviando arquivo',
        phelp: 'DDD + número', other: 'Outro',
        ph: { k: 'ionbcrw1', src: 'https://images.squarespace-cdn.com/content/6632f86dfb79920c08096ef3/94e5b79c-96e7-4ddc-8a51-af7306b36561/lb-hw-2.jpg', alt: 'Bastidores de uma produção' },
        prog: 'Seu progresso', consent: 'Autorizo o uso destes dados para contratos, pagamentos e a produção, de acordo com a LGPD.', found: 'Encontrei',
        dlab: 'Cadastro recebido', dsteps: [['Cadastro', 'Recebido'], ['Contrato', 'Assinatura online, por e-mail'], ['Ordem do dia', 'Antes da produção'], ['Pagamento', 'Como combinado no contrato']], dhelp: 'Algo errado?', nobook: 'Se tiver book ou composite, pode me mandar depois por e-mail.',
        sets: [
          ['Sobre você', [['first', 'Nome', 1, 'given-name'], ['last', 'Sobrenome', 1, 'family-name'], ['email', 'E-mail', 1, 'email', 'email'], ['phone', 'Telefone / WhatsApp', 1, 'tel', 'tel'], ['cpf', 'CPF', 1], ['birth', 'Data de nascimento', 1, 'bday', 'date'], ['address', 'Endereço completo', 1, 'street-address', 'area'], ['city', 'Cidade / estado', 1, 'address-level2'], ['emergency', 'Contato de emergência (nome e telefone)', 1], ['diet', 'Restrição alimentar ou alergia', 0]]],
          ['Seu trabalho', [['role', 'Função / profissão', 1, 'organization-title'], ['agency', 'Agência / representante / empresa', 0, 'organization'], ['cnpj', 'CNPJ', 0], ['site', 'Portfólio, site ou Instagram', 1, 'url'], ['model', 'Sou modelo ou atleta', 0, '', 'toggle', [['height', 'Altura (cm)', '170', 'cm'], ['top', 'Top / camiseta', 'PP a GG'], ['bottom', 'Calça / bottom', '38'], ['shoe', 'Calçado', '37'], ['bust', 'Busto / tórax (cm)', '', 'cm'], ['waist', 'Cintura (cm)', '', 'cm'], ['hips', 'Quadril (cm)', '', 'cm']]]]],
          ['Pagamento', [['pix', 'Chave PIX', 1], ['bank', 'Banco, agência e conta', 0, '', '', 'Opcional, se preferir transferência']]],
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
.ob legend .lab{position:relative}.ob fieldset.done legend .lab::after{content:"";position:absolute;left:50%;top:50%;width:9px;height:5px;border-left:1.6px solid #121212;border-bottom:1.6px solid #121212;transform:translate(-50%,-70%) rotate(-45deg)}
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
.ob-ph{padding:clamp(48px,8vh,96px) var(--g) clamp(8px,2vh,24px)}
.ob-fig{margin:0;position:relative;border-radius:16px;overflow:hidden;aspect-ratio:21/9;background:#1a1a1a}
.ob-fig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%;display:block}
.ob-steps{list-style:none;margin:6px 0 0;padding:0;border-top:1px solid var(--line)}
.ob-steps li{display:flex;align-items:center;gap:14px;padding:13px 0;border-bottom:1px solid var(--line);font-size:16px;color:var(--mut);cursor:pointer;transition:color .4s}
.ob-steps li .lab{display:inline-grid;place-items:center;flex:none;width:26px;height:26px;border-radius:50%;border:1px solid var(--line);font-size:10px;letter-spacing:.04em;transition:background .4s,border-color .4s,color .4s}
.ob-steps li.on{color:var(--ink)}.ob-steps li.on .lab{border-color:var(--ink);color:var(--ink)}
.ob-steps li.done{color:var(--ink)}.ob-steps li.done .lab{background:var(--ink);border-color:var(--ink);color:#121212;font-size:0;line-height:0}
.ob-steps li .lab{position:relative}.ob-steps li.done .lab::after{content:"";position:absolute;left:50%;top:50%;width:8px;height:4px;border-left:1.6px solid #121212;border-bottom:1.6px solid #121212;transform:translate(-50%,-70%) rotate(-45deg)}
.ob .fld label.ck{display:flex;align-items:flex-start;gap:14px;cursor:pointer;font-size:15px;line-height:1.5;color:#cfd0cb;text-transform:none;letter-spacing:0}
.ob .fld label.ck input{appearance:none;-webkit-appearance:none;flex:none;width:22px;height:22px;min-height:0;margin:1px 0 0;padding:0;border:1px solid rgba(236,236,232,.35);border-radius:6px;background:transparent;display:grid;place-items:center;cursor:pointer;transition:background .3s,border-color .3s}
.ob .fld label.ck input::after{content:"";width:9px;height:5px;border-left:1.6px solid #121212;border-bottom:1.6px solid #121212;transform:translateY(-1px) rotate(-45deg);opacity:0}
.ob .fld label.ck input:checked{background:var(--ink);border-color:var(--ink)}.ob .fld label.ck input:checked::after{opacity:1}
.ob .fld label.ck input:focus-visible{outline:1px solid var(--ink);outline-offset:3px}
.ob .fld.bad .ck input{border-color:#e6b3a7}
.ob .sub{display:grid;align-items:end;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px 20px;grid-column:1/-1;padding:18px;border:1px solid var(--line);border-radius:12px}
.ob .sub[hidden]{display:none}
.ob .unit{position:relative}.ob .unit input{padding-right:46px}.ob .unit span{position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:14px;color:var(--mut);pointer-events:none}
.ob .found{color:#a9d8b0}
.ob .dn .dn-steps{list-style:none;margin:clamp(28px,4vh,40px) 0 0;padding:clamp(22px,2.2vw,32px);border:1px solid var(--line);border-radius:16px;background:#151515;--topo:.06}
.ob .dn-steps li{display:grid;grid-template-columns:30px 1fr auto;align-items:center;gap:14px;padding:15px 0;border-bottom:1px dashed rgba(236,236,232,.14);font-size:16px;color:var(--mut)}
.ob .dn-steps li:last-child{border-bottom:0}
.ob .dn-steps li b{font-weight:400;font-size:12px;letter-spacing:.14em;text-transform:uppercase}
.ob .dn-steps li span{text-align:right}
.ob .dn-steps li i{width:22px;height:22px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center}
.ob .dn-steps li.ok{color:var(--ink)}.ob .dn-steps li.ok i{background:var(--ink);border-color:var(--ink)}
.ob .dn-steps li.ok i::after{content:"";width:8px;height:4px;border-left:1.6px solid #121212;border-bottom:1.6px solid #121212;transform:translateY(-1px) rotate(-45deg)}
.ob .dn-steps li.nx{color:var(--ink)}.ob .dn-steps li.nx i{border-color:var(--ink)}
.ob .dn-steps li.nx i::after{content:"";width:6px;height:6px;border-radius:50%;background:var(--ink);animation:obp 1.8s ease-in-out infinite}
@keyframes obp{0%,100%{opacity:1}50%{opacity:.25}}
.ob .dn .dn-help{margin-top:22px;font-size:15px;color:var(--mut)}.ob .dn .dn-help a{color:var(--ink);text-transform:none;letter-spacing:0;font-size:15px}
.ob .dn #ob-nobook{margin-top:10px}
/* Safari: keep the topo texture and the sticky column on their own layers so scrolling doesn't repaint them */
.is-safari .kit-topo::before{-webkit-transform:translateZ(0);transform:translateZ(0)}
.is-safari .ob-side{-webkit-transform:translateZ(0);transform:translateZ(0)}
.is-safari .ob-fig img{-webkit-transform:translateZ(0);transform:translateZ(0)}
@media (max-width:860px){.ob-side,.ob form,.ob .dn{grid-column:1/-1}.ob-side{position:static}.ob-steps{display:none}.ob .row{grid-template-columns:1fr}.ob-fig{aspect-ratio:4/3}.ob .sub{grid-template-columns:1fr 1fr}.ob .dn-steps li{grid-template-columns:30px 1fr}.ob .dn-steps li span{grid-column:2;text-align:left}}
`;

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  function html(kind, lang) {
    const t = T[kind][lang];
    const WIDE = ['address', 'finemail', 'diet'];
    const fld = ([name, label, req, ac, type, help]) => {
      const L = esc(label) + (req ? ' *' : '');
      const r = req ? ' required' : '';
      const a = ac ? ` autocomplete="${ac}"` : '';
      const h = help && typeof help === 'string' ? `<span class="help" id="o-${name}-help">${esc(help)}</span>` : '';
      if (type === 'file') return `<div class="fld wide"><label for="o-files">${L}</label><label class="file" for="o-files"><span class="lab">${t.files}</span><span id="o-files-t">${t.fhint}</span><input id="o-files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.key,.ppt,.pptx,.zip"></label><ul class="flist" id="o-flist"></ul></div>`;
      if (type === 'tel') return `<div class="fld"><label for="o-phone">${L}</label><div class="tel"><select id="o-ddi" aria-label="DDI" autocomplete="tel-country-code"></select><input id="o-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national"${r}></div><span class="help" id="o-phone-help">${t.phelp}</span></div>`;
      if (type === 'area') return `<div class="fld wide"><label for="o-${name}">${L}</label><textarea id="o-${name}" name="${name}"${a}${r}></textarea>${h}</div>`;
      if (type === 'toggle') return `<div class="fld wide"><label class="ck"><input type="checkbox" id="o-${name}" name="${name}" value="${lang === 'pt' ? 'Sim' : 'Yes'}" aria-controls="o-${name}-sub"><span>${esc(label)}</span></label></div><div class="sub" id="o-${name}-sub" hidden>${help.map(([n, l, ph, u]) => `<div class="fld"><label for="o-${n}">${esc(l)}</label>${u ? `<div class="unit"><input id="o-${n}" name="${n}" type="text" inputmode="numeric" maxlength="3"${ph ? ` placeholder="${esc(ph)}"` : ''}><span>cm</span></div>` : `<input id="o-${n}" name="${n}" type="text"${ph ? ` placeholder="${esc(ph)}"` : ''}>`}</div>`).join('')}</div>`;
      return `<div class="fld${WIDE.includes(name) ? ' wide' : ''}"><label for="o-${name}">${L}</label><input id="o-${name}" name="${name}" type="${type || 'text'}"${a}${r}${name === 'cpf' || name === 'cnpj' ? ' inputmode="text"' : ''}>${h}</div>`;
    };
    const sets = t.sets.map((s, i) => `<fieldset class="fade" id="o-set-${i}"><legend class="sf"><span class="lab">0${i + 1}</span>${esc(s[0])}</legend><div class="row">${s[1].map(fld).join('')}</div></fieldset>`).join('\n');
    const steps = t.sets.map((s, i) => `<li data-i="${i}"><span class="lab">0${i + 1}</span>${esc(s[0])}</li>`).join('');
    const dsteps = t.dsteps.map((d, i) => `<li class="${i === 0 ? 'ok' : i === 1 ? 'nx' : ''}"><i></i><b>${esc(d[0])}</b><span>${esc(d[1])}</span></li>`).join('');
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

<section class="ob-ph"><figure class="ob-fig fade"><img data-k="${t.ph.k}" src="${t.ph.src}" alt="${esc(t.ph.alt)}" loading="lazy" decoding="async"></figure></section>

<section class="ob" id="form">
<div class="sh"><span class="lab"><b>(01)</b>${t.sh}</span><span class="lab">${t.req}</span></div>
<div class="grid12 ob-b">
<aside class="ob-side fade">
<h2 class="h2 sf split">${t.side}</h2>
<p>${t.sidep}</p>
<ol class="ob-steps" aria-label="${esc(t.prog)}">${steps}</ol>
<dl><div><dt class="lab">${t.mail}</dt><dd style="margin:0"><a class="ul" href="mailto:comercial@lucasbianque.com.br" style="font-size:16px;letter-spacing:0;text-transform:none">comercial@lucasbianque.com.br</a></dd></div></dl>
</aside>
<form id="ob" novalidate data-kind="${kind}">
<input type="text" name="hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
${sets}
<div class="fld ckf fade"><label class="ck"><input type="checkbox" id="o-consent" name="consent" value="${lang === 'pt' ? 'Sim' : 'Yes'}" required><span>${esc(t.consent)} *</span></label></div>
<div class="send fade"><button class="btn mag" type="submit">${t.send} <i><b>→</b><b>→</b></i></button><span>${t.sendn}</span></div>
<p class="err" id="ob-err" role="alert" hidden>${t.err}</p>
</form>
<div class="dn" id="ob-done" hidden tabindex="-1">
<span class="lab"><b>(OK)</b> ${t.dlab}</span>
<h2 class="sf">${t.dh}<span id="ob-name"></span>. <em>${t.dh2}</em></h2>
<p>${t.dp}</p>
<ol class="dn-steps kit-topo">${dsteps}</ol>
${t.nobook ? `<p id="ob-nobook" hidden>${esc(t.nobook)}</p>` : ''}
<p class="dn-help">${t.dhelp} <a class="ul" href="mailto:comercial@lucasbianque.com.br">comercial@lucasbianque.com.br</a></p>
</div>
</div>
</section>`;
  }

  function js(kind, lang) {
    const t = T[kind][lang];
    const M = { err: t.err, fail: t.fail, fbig: t.fbig, fmax: t.fmax, fhint: t.fhint, sending: t.sending, up: t.up, other: t.other, phelp: t.phelp, found: t.found };
    return `{
  const E = LB.E, KIND = ${JSON.stringify(kind)}, M = ${JSON.stringify(M)};
  const API = 'https://script.google.com/macros/s/AKfycbzXBZP1feN-sZtzbsCilA4orG8F6tv5M8Q4O6SgpuAODUF1xChJG2K_5HxsLNe6QW9OcA/exec';
  const form = document.getElementById('ob'), done = document.getElementById('ob-done'), err = document.getElementById('ob-err');
  const go = (el) => { const top = el.getBoundingClientRect().top + scrollY - 120; LB.lenis ? LB.lenis.scrollTo(top, { duration: 1.2 }) : scrollTo({ top, behavior: 'smooth' }); };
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
  // CPF and CNPJ get their dots and dashes while typing, only for Brazilian numbers (letters are left alone)
  const BR = () => ddi.value === '+55' || document.documentElement.lang.startsWith('pt');
  const pat = (d, p) => { let o = '', i = 0; for (const ch of p) { if (i >= d.length) break; if (ch === '#') o += d[i++]; else o += ch; } return o; };
  const fmt = (el, n, p) => { if (!el) return; el.addEventListener('input', () => { if (!BR() || /[a-z]/i.test(el.value)) return; const d = el.value.replace(/\\D/g, '').slice(0, n); el.value = pat(d, p); }); };
  const cpf = form.querySelector('[name="cpf"]'), cnpj = form.querySelector('[name="cnpj"]');
  fmt(cpf, 11, '###.###.###-##'); fmt(cnpj, 14, '##.###.###/####-##');
  // a Brazilian CNPJ fills in the company name and address from the public registry, without overwriting anything typed
  if (cnpj) {
    const note = document.getElementById('o-cnpj-help') || (() => { const n = document.createElement('span'); n.className = 'help'; cnpj.after(n); return n; })();
    const hint = note.textContent; let last = '';
    const look = async () => {
      const d = cnpj.value.replace(/\\D/g, ''); if (d.length !== 14 || d === last) return; last = d;
      try {
        const r = await fetch('https://brasilapi.com.br/api/cnpj/v1/' + d); if (!r.ok) { note.textContent = hint; note.classList.remove('found'); return; }
        const j = await r.json();
        const fill = (n, v) => { const f = form.querySelector('[name="' + n + '"]'); if (f && !f.value.trim() && v) { f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); } };
        const cep = String(j.cep || '').replace(/\\D/g, '');
        const addr = [[j.descricao_tipo_de_logradouro, j.logradouro].filter(Boolean).join(' ') + (j.numero ? ', ' + j.numero : ''), j.complemento, j.bairro, [j.municipio, j.uf].filter(Boolean).join(' - '), cep.length === 8 ? 'CEP ' + cep.slice(0, 5) + '-' + cep.slice(5) : ''].map((x) => String(x || '').trim()).filter(Boolean).join(', ');
        if (KIND === 'client') { fill('business', j.razao_social); fill('address', addr); } else fill('agency', j.nome_fantasia || j.razao_social);
        if (j.razao_social) { note.textContent = M.found + ' · ' + j.razao_social; note.classList.add('found'); }
      } catch (x) {}
    };
    cnpj.addEventListener('blur', look); cnpj.addEventListener('input', () => { if (cnpj.value.replace(/\\D/g, '').length === 14) look(); });
  }
  // measurements in cm take digits only
  form.querySelectorAll('.unit input').forEach((i) => i.addEventListener('input', () => { i.value = i.value.replace(/\\D/g, '').slice(0, 3); }));
  // model / athlete toggle shows the sizes
  form.querySelectorAll('input[type=checkbox][aria-controls]').forEach((c) => { const sub = document.getElementById(c.getAttribute('aria-controls')); const set = () => { sub.hidden = !c.checked; if (window.ScrollTrigger) ScrollTrigger.refresh(); }; c.addEventListener('change', set); set(); });
  // files: up to 3, 20 MB each
  const fin = document.getElementById('o-files'), ft = document.getElementById('o-files-t'), fl = document.getElementById('o-flist');
  let picked = [];
  const size = (b) => b < 1048576 ? Math.max(1, Math.round(b / 1024)) + ' KB' : (b / 1048576).toFixed(1) + ' MB';
  const showFiles = () => { fl.innerHTML = picked.map((f, i) => '<li>' + f.name.replace(/</g, '&lt;') + ' · ' + size(f.size) + ' <a href="#" data-i="' + i + '" class="ul">×</a></li>').join(''); markDone(); };
  fin.addEventListener('change', () => {
    const add = [...fin.files]; fin.value = '';
    for (const f of add) { if (f.size > 20 * 1048576) { ft.textContent = f.name + ' · ' + M.fbig; continue; } if (picked.length >= 3) { ft.textContent = M.fmax; break; } picked.push(f); ft.textContent = M.fhint; }
    showFiles();
  });
  fl.addEventListener('click', (e) => { const a = e.target.closest('a[data-i]'); if (!a) return; e.preventDefault(); picked.splice(+a.dataset.i, 1); showFiles(); });
  const b64 = (f) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(f); });
  // a block gets a check once its required fields are filled, here and in the progress list beside the form
  const sets = [...form.querySelectorAll('fieldset')], steps = [...document.querySelectorAll('.ob-steps li')];
  const valid = (f) => f.type === 'checkbox' ? f.checked : f.value.trim() && (f.type !== 'email' || /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(f.value.trim()));
  const markDone = () => sets.forEach((fs, i) => { const req = fs.querySelectorAll('[required]'); const ok = req.length ? [...req].every(valid) : picked.length > 0; fs.classList.toggle('done', ok); steps[i] && steps[i].classList.toggle('done', ok); });
  form.addEventListener('input', markDone); form.addEventListener('change', markDone);
  form.addEventListener('focusin', () => sets.forEach((fs, i) => steps[i] && steps[i].classList.toggle('on', fs.contains(document.activeElement))));
  steps.forEach((li, i) => li.addEventListener('click', () => { go(sets[i]); const f = sets[i].querySelector('input:not([type=checkbox]), textarea'); f && setTimeout(() => f.focus({ preventScroll: true }), 700); }));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach((f) => { const bad = !valid(f); f.closest('.fld').classList.toggle('bad', bad); if (bad) ok = false; });
    err.textContent = M.err; err.hidden = ok;
    if (!ok) { const f = form.querySelector('.fld.bad input, .fld.bad textarea'); f && f.focus(); return; }
    const btn = form.querySelector('button[type=submit]'), lbl = btn.firstChild.nodeValue; btn.disabled = true; btn.firstChild.nodeValue = M.sending + ' ';
    const val = (n) => { const f = form.querySelector('[name="' + n + '"]'); return f ? f.value.trim() : ''; };
    const data = { action: 'onboard', kind: KIND, hp: val('hp'), lang: document.documentElement.lang, page: location.href };
    form.querySelectorAll('input[name], textarea[name]').forEach((f) => { if (f.name === 'hp') return; if (f.type === 'checkbox') data[f.name] = f.checked ? f.value : ''; else if (!f.closest('[hidden]')) data[f.name] = f.value.trim(); });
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
    const nb = document.getElementById('ob-nobook'); if (nb) nb.hidden = picked.length > 0;
    steps.forEach((li) => { li.classList.add('done'); li.classList.remove('on'); });
    const show = () => {
      form.hidden = true; form.style.display = 'none'; done.hidden = false; done.focus({ preventScroll: true });
      go(done);
      if (LB.ok) {
        gsap.from(done.querySelectorAll(':scope > *'), { opacity: 0, y: 28, duration: 1, stagger: 0.08, ease: E, clearProps: 'all' });
        gsap.from(done.querySelectorAll('.dn-steps li'), { opacity: 0, x: -16, duration: 0.8, stagger: 0.12, ease: E, delay: 0.35, clearProps: 'all' });
      }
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
