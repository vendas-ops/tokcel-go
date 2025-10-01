// TokCel Go — no backend, no libs
const $ = (sel) => document.querySelector(sel);
const nowISO = () => new Date().toISOString().slice(0,10);

$("#data_ass").value = nowISO();

// PWA install
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e)=>{
  e.preventDefault(); deferredPrompt = e;
  const btn = $("#installBtn"); btn.hidden = false;
  btn.onclick = async () => { btn.hidden = true; await deferredPrompt.prompt(); deferredPrompt = null; };
});

function getData(){
  const g = (id)=>$("#"+id).value.trim();
  return {
    nome:g("nome"), cpf:g("cpf"), whatsapp:g("whatsapp"), email:g("email"),
    endereco:g("endereco"), cidade:g("cidade"), uf:g("uf"), cep:g("cep"),
    marca:g("marca"), modelo:g("modelo"), imei:g("imei"),
    operacao:$("#operacao").value,
    valor_mensal:g("valor_mensal"), dia_venc:g("dia_venc"),
    valor_protecao:g("valor_protecao"),
    valor_aparelho:g("valor_aparelho"),
    data_ass:g("data_ass"), link_ass:g("link_ass"),
    empresa_nome:"TOKCEL – BACURI SERVIÇOS",
    empresa_cnpj:"33.976.760/0001-21",
    empresa_end:"Rua 13 de Maio, Vila Santa Isabel, Palestina do Pará – PA"
  };
}

function caps(s){ return (s||"").toUpperCase(); }

function layout(title, body){
  return `
  ${title}\n\n${body}\n\n
  ${caps('local e data:')} ${caps(getData().cidade)}, ${formatData(getData().data_ass)}
  `;
}

function formatData(iso){
  try{
    const d = new Date(iso+"T00:00:00");
    const meses = ["JANEIRO","FEVEREIRO","MARÇO","ABRIL","MAIO","JUNHO","JULHO","AGOSTO","SETEMBRO","OUTUBRO","NOVEMBRO","DEZEMBRO"];
    return `${String(d.getDate()).padStart(2,'0')} DE ${meses[d.getMonth()]} DE ${d.getFullYear()}`;
  }catch(e){ return iso; }
}

function contratoLocacao(){
  const d = getData();
  const head = caps("contrato de locação de celular com plano de proteção – tokcel");
  const corpo = [
    `PELO PRESENTE INSTRUMENTO, ${caps(d.empresa_nome)} (CNPJ ${d.empresa_cnpj}), COM SEDE EM ${caps(d.empresa_end)}, DORAVANTE LOCADORA; E ${caps(d.nome)} (CPF ${caps(d.cpf)}), RESIDENTE À ${caps(d.endereco)}, ${caps(d.cidade)}/${caps(d.uf)}, CEP ${caps(d.cep)}, DORAVANTE LOCATÁRIO, AJUSTAM:`,
    `CLÁUSULA 1ª – DO OBJETO. ENTREGA EM LOCAÇÃO DO APARELHO ${caps(d.marca)} / ${caps(d.modelo)} (IMEI ${caps(d.imei)}), COM ACESSÓRIOS.`,
    `CLÁUSULA 2ª – DO PRAZO. PRAZO DE 09 (NOVE) MESES. AO FINAL, COM ADIMPLEMENTO INTEGRAL, PODERÁ ADQUIRIR O APARELHO COM MAIS 01 PARCELA.`,
    `CLÁUSULA 3ª – DO VALOR E PAGAMENTO. VALOR MENSAL DE R$ ${d.valor_mensal}, VENCIMENTO TODO DIA ${d.dia_venc}. ATRASO: MULTA 2%, JUROS 1% A.M. E CORREÇÃO. INADIMPLÊNCIA > 30 DIAS: RESCISÃO E RECOLHA.`,
    `CLÁUSULA 4ª – PLANO DE PROTEÇÃO. COBERTURA: ROUBO, FURTO QUALIFICADO, DANOS ACIDENTAIS E POR LÍQUIDO. EXCLUSÕES: PERDA SIMPLES, USO INDEVIDO, SEM CAPA/PELÍCULA, DEFEITOS DE FÁBRICA. FRANQUIA 20%. LIMITE R$ 1.500,00 (1 SINISTRO/ANO).`,
    `CLÁUSULA 5ª – OBRIGAÇÕES. ZELAR PELO APARELHO; CAPA E PELÍCULA; NÃO REMOVER APPS DE SEGURANÇA; COMUNICAR SINISTROS.`,
    `CLÁUSULA 6ª – BLOQUEIO REMOTO. POSSÍVEL EM CASO DE ATRASO > 10 DIAS OU FRAUDE.`,
    `CLÁUSULA 7ª – AQUISIÇÃO AO FINAL. APÓS A 10ª PARCELA, PROPRIEDADE TRANSFERIDA.`,
    `CLÁUSULA 8ª – RESCISÃO. POR DESCUMPRIMENTO, INADIMPLÊNCIA > 30 DIAS, OU AVISO DE 30 DIAS.`,
    `CLÁUSULA 9ª – ASSINATURA ELETRÔNICA. ASSINAR PELO LINK: ${d.link_ass}. VALIDADE: MP 2.200-2/2001.`,
    `FORO: ${caps(d.cidade)}.`,
    `\n\nLOCADORA: ${caps(d.empresa_nome)} – CNPJ ${d.empresa_cnpj}\nASSINATURA: __________________________`,
    `\nLOCATÁRIO: ${caps(d.nome)} – CPF ${caps(d.cpf)}\nASSINATURA: __________________________`
  ].join("\n\n");
  $("#preview").textContent = layout(head, corpo);
}

function contratoPlano(){
  const d = getData();
  const head = caps("contrato de plano de proteção – tokcel");
  const corpo = [
    `ENTRE ${caps(d.empresa_nome)} (CNPJ ${d.empresa_cnpj}), PRESTADOR, E ${caps(d.nome)} (CPF ${caps(d.cpf)}), CLIENTE, AJUSTA-SE PLANO DE PROTEÇÃO PARA ${caps(d.marca)}/${caps(d.modelo)} (IMEI ${caps(d.imei)}).`,
    `1ª – OBJETO. DISPONIBILIZAÇÃO DO PLANO DE PROTEÇÃO.`,
    `2ª – COBERTURA. DANOS ACIDENTAIS, LÍQUIDO, ROUBO/FURTO QUALIFICADO (BO). EXCLUSÕES: PERDA SIMPLES, MAU USO, INTENCIONAL, DEFEITO DE FÁBRICA.`,
    `3ª – FRANQUIA/LIMITE. FRANQUIA 20%. LIMITE: R$ 1.500,00; 1 SINISTRO/ANO.`,
    `4ª – VALOR/PAGAMENTO. MENSALIDADE R$ ${d.valor_protecao}, VENCE DIA ${d.dia_venc}. ATRASO SUSPENDE COBERTURA.`,
    `5ª – SINISTRO. COMUNICAR EM ATÉ 48H ÚTEIS; APRESENTAR BO E DOCUMENTOS.`,
    `6ª – VIGÊNCIA. 12 MESES; RENOVAÇÃO AUTOMÁTICA.`,
    `FORO: ${caps(d.cidade)}.`,
    `\nCLIENTE: ${caps(d.nome)} – CPF ${caps(d.cpf)}\nASSINATURA: __________________________`
  ].join("\n\n");
  $("#preview").textContent = layout(head, corpo);
}

function contratoVenda(){
  const d = getData();
  const head = caps("contrato de compra e venda de aparelho celular");
  const corpo = [
    `VENDEDOR(A): ${caps(d.nome)}, CPF ${caps(d.cpf)}, RESIDENTE À ${caps(d.endereco)}, ${caps(d.cidade)}/${caps(d.uf)}, CEP ${caps(d.cep)}.`,
    `COMPRADOR (TOKCEL): ${caps(d.empresa_nome)} – CNPJ ${d.empresa_cnpj}, SEDE EM ${caps(d.empresa_end)}.`,
    `CLÁUSULA 1ª – DO OBJETO. O VENDEDOR DECLARA SER LEGÍTIMO PROPRIETÁRIO DO APARELHO ${caps(d.marca)} / ${caps(d.modelo)} (IMEI ${caps(d.imei)}), LIVRE DE ÔNUS.`,
    `CLÁUSULA 2ª – PREÇO E PAGAMENTO. O VALOR DA VENDA É DE R$ ${d.valor_aparelho}, PAGO VIA PIX NA DATA DA ASSINATURA, COM QUITAÇÃO PLENA.`,
    `CLÁUSULA 3ª – ENTREGA E TRANSFERÊNCIA. ENTREGA NESTA DATA; PROPRIEDADE E RISCOS PASSAM AO COMPRADOR NA ASSINATURA.`,
    `CLÁUSULA 4ª – DECLARAÇÕES DO VENDEDOR. SEM BLOQUEIOS/CONTAS; NÃO PROVENIENTE DE ILÍCITO.`,
    `CLÁUSULA 5ª – FORO. FICA ELEITO O FORO DE ${caps(d.cidade)}.`,
    `\nVENDEDOR: ${caps(d.nome)}\nASSINATURA: __________________________`,
    `\nCOMPRADOR: ${caps(d.empresa_nome)} – CNPJ ${d.empresa_cnpj}\nASSINATURA: __________________________`
  ].join("\n\n");
  $("#preview").textContent = layout(head, corpo);
}

function gerar(op){
  if(op==='aluguel'){ contratoLocacao(); }
  if(op==='venda'){ contratoVenda(); }
}

$("#gerarContrato").onclick = ()=> gerar($("#operacao").value);
$("#gerarPlano").onclick = ()=> contratoPlano();
$("#gerarManual").onclick = ()=> {
  const d = getData();
  $("#preview").textContent = layout(
    caps("manual do cliente – ciência"),
    [
      `DECLARO QUE LI E COMPREENDEI O MANUAL DO CLIENTE – PLANO DE PROTEÇÃO.`,
      `• USAR CAPA E PELÍCULA. • NÃO REMOVER APPS DE SEGURANÇA.`,
      `• COMUNICAR DANOS EM ATÉ 48H; BO EM 48H PARA ROUBO/FURTO.`,
      `• COBERTURA VÁLIDA APENAS COM PAGAMENTOS EM DIA.`,
      `• FRANQUIA 20% • LIMITE R$ 1.500,00 (1 SINISTRO/ANO).`,
      `\nASSINATURA: __________________________`,
      `NOME: ${caps(d.nome)}  CPF: ${caps(d.cpf)}`
    ].join("\n\n")
  );
};

$("#abrirWhats").onclick = ()=>{
  const d = getData();
  const msg = `Olá ${d.nome}, seu contrato está pronto. Vencimento dia ${d.dia_venc}. Link p/ assinar: ${d.link_ass}`;
  const phone = d.whatsapp.replace(/\D+/g,'');
  const url = `https://wa.me/55${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
};

$("#salvarRegistro").onclick = ()=>{
  const d = getData();
  const arr = JSON.parse(localStorage.getItem("tokcel-registros")||"[]");
  arr.unshift({dt:new Date().toISOString(), nome:d.nome, tipo:d.operacao, modelo:d.modelo, valor: d.operacao==='venda'? d.valor_aparelho : d.valor_mensal });
  localStorage.setItem("tokcel-registros", JSON.stringify(arr));
  renderTabela();
};

$("#exportarCSV").onclick = ()=>{
  const arr = JSON.parse(localStorage.getItem("tokcel-registros")||"[]");
  const header = "dt;nome;tipo;modelo;valor\n";
  const rows = arr.map(o => [o.dt,o.nome,o.tipo,o.modelo,o.valor].join(";")).join("\n");
  const blob = new Blob([header+rows], {type:"text/csv;charset=utf-8"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "registros_tokcel.csv";
  a.click();
};

$("#limpar").onclick = ()=>{
  document.querySelectorAll("input").forEach(i=> i.value="");
  $("#operacao").value="aluguel";
  $("#preview").textContent = "";
};

function renderTabela(){
  const tbody = $("#tabela tbody"); tbody.innerHTML = "";
  const arr = JSON.parse(localStorage.getItem("tokcel-registros")||"[]");
  for(const r of arr.slice(0,20)){
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${new Date(r.dt).toLocaleString()}</td><td>${r.nome}</td><td>${r.tipo}</td><td>${r.modelo}</td><td>${r.valor||""}</td>`;
    tbody.appendChild(tr);
  }
}

renderTabela();

// Register service worker when hosted (HTTPS / localhost)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', ()=> {
    navigator.serviceWorker.register('sw.js').catch(()=>{});
  });
}
