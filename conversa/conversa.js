// conversa.js — função de conversa da K-ONVERSA, um arquivo só.
//
// Descrição em texto normal do que é pra fazer: a conversa junta tudo funcionando em conjunto: voz, comunicação, diálogo, idiomas, interpretação e interação. Não é separado no funcionamento: se tem voz é porque vai falar, se vai falar é porque vai conversar, se vai conversar é porque vai comunicar, e assim vai. Aqui o KORVIL escreve ou fala, a interpretação entende, o diálogo guarda o contexto, a comunicação envia, os idiomas trocam a língua, a interação responde na tela e a voz fala a resposta. Todos usam
// todas as funções de cada um, em qualquer combinação: uma com uma, duas,
// três, quatro, qualquer uma, em conjunto ou individualmente. Não é
// separado no funcionamento: só criar as coisas separadas, cada função no
// seu arquivo e na sua pasta; o funcionamento normalmente é em conjunto,
// dentro de todos os lugares, cada coisa que for preciso. As funções
// ficam salvas dentro dos repositórios de cada IA, dentro de cada pasta de
// cada um, tudo já criado de cada repositório dentro de cada coisa; aqui
// não se copia conteúdo dos outros, só se chama pelo konector, que puxa as
// informações de cada repositório, combina, e faz a IA que estiver usando
// falar ou mostrar. No modo interno, fala tudo para o KORVIL, literalmente
// geral. No modo externo, é limitado: não fala coisas privadas nem coisas
// de código para os usuários. Online, usa a API que ele já criou,
// sistematizada no S.O.K. e ativada pelo Cloudflare, sem chave escrita no
// código. Sempre grátis e automático, sem baixar modelo de nada.
// Escrever em texto normal o que é pra fazer, escrevendo o konector, e
// fechar a chave com a linguagem KOD ativa o código para todos que
// precisar:
// K- K-ONVERSA konector K-LONE Kor K-B.D Kai K-
//
// REGRA DO KOD SEMPRE ATIVO: quando ativar o código KOD, colocar a
// descrição e fechar o código, já fica sempre ativo em todos os lugares
// que tiverem essa linguagem ativa, pronto para usar. Se for preciso, usa
// todas as IAs do KORVIL e todos os funcionamentos de todas, só o que for
// preciso para cada função: se precisar usar dez IAs e trinta
// funcionamentos de cada um, já usa automaticamente. Deixar sempre ativo,
// porque a linguagem KOD é universal e híbrida, usa qualquer linguagem.
// O que muda é só colocar o konector na frente, que é para dizer que vai
// conectar alguma coisa; aí já é diferente. Se ele não quiser conectar
// todas as funções do código, ele especifica na descrição (por exemplo
// "só o Kor" ou "sem o Kai"); sem especificação contrária, todas as IAs
// e funções ficam disponíveis e são usadas as necessárias.
//
// TODAS SABEM DE TUDO, SEMPRE EM STAND-BY: todas as IAs sabem todos os
// conteúdos de todas as coisas que já tiver de tudo em todos os
// repositórios, internamente. Deixar sempre em stand-by para ativar e
// usar com outras IAs. Se já estiver conectado (APIs de fora), usa
// automaticamente. Se não estiver conectado às APIs de fora, continua
// usando todas as configurações dos arquivos que estamos criando,
// internamente: já vai ser tipo uma biblioteca gigantesca de cada um.
//
// PADRÃO para este e os outros arquivos (modelo): escreve o konector,
// digita em texto normal o que é pra ser feito, e no final fecha a chave
// com a linguagem KOD (K- no final). Aí ativa a função para todos os
// lugares. Voz, comunicação, diálogo, idiomas, interpretação, interação
// e conversa: mesma ideia, assim vai.
//
// Como usar: colocar UMA linha em qualquer página dele:
// <script src="https://korvil-app.github.io/konversa/conversa/conversa.js"></script>
// A tela aparece sozinha, com os botões de baixar o arquivo completo e
// copiar todo o código do arquivo completo.

(function () {
  "use strict";

  var COMANDO_KOD = "K- K-ONVERSA konector K-LONE Kor K-B.D Kai K-";
  var PLUGIN_URL = "https://korvil-app.github.io/kod/konector/plugin.js";
  var FUNCAO = "conversa";

  var IAS = ["Gênesis", "S.O.K.", "Estrutuário", "ALFA", "Kor", "K-B.D",
    "K-LONE", "K-ONVERSA", "KOD", "Armagedom", "Forja", "K-OMFOME", "Kai",
    "K-EDITOR", "Escrituário", "Apocalipse", "Ômega", "K.L", "K-UANTUS",
    "KORVIL"];
  var SETORES = ["SISTEMA K", "K-TP", "K-AFORTUNADO", "K-ALMA"];
  var FUNCOES = {
    "K-LONE": "ouve", "Kor": "vê", "K-B.D": "faz a lógica",
    "Kai": "arquiteta e executa", "K-ONVERSA": "fala e mostra",
    "Gênesis": "cria", "S.O.K.": "sistematiza o corpo",
    "ALFA": "cabeça, cérebro, memória e mentalidade",
    "KOD": "língua e linguagem de código",
    "Armagedom": "coração, vigilante e segurança",
    "Forja": "core, gera", "K-OMFOME": "estômago e fome",
    "K-EDITOR": "mãos, edita", "Escrituário": "dedos e conexões",
    "Estrutuário": "esqueleto e estrutura", "Apocalipse": "pernas",
    "Ômega": "pés, conclusão final", "K.L": "armadura",
    "K-UANTUS": "sangue", "KORVIL": "todas juntas, o completo"
  };

  function semAcento(x) {
    return String(x).toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  // Interpreta texto/fala: reconhece IAs e setores com ou sem acento, em
  // qualquer combinação, e monta a linha KOD. Sempre ativo: por padrão
  // todas ficam disponíveis; só limita com especificação na descrição.
  function interpretar(texto) {
    var alvo = " " + semAcento(texto) + " ";
    var achados = [];
    IAS.concat(SETORES).forEach(function (nome) {
      var i = alvo.indexOf(semAcento(nome));
      if (i >= 0) achados.push({ nome: nome, i: i });
    });
    achados.sort(function (a, b) { return a.i - b.i; });
    var citados = achados.map(function (a) { return a.nome; });
    var disponiveis = IAS.concat(SETORES);
    var especificado = /\b(so|apenas|somente)\b/.test(alvo);
    var excluidos = [];
    var posSem = alvo.indexOf(" sem ");
    if (posSem >= 0) {
      excluidos = achados.filter(function (a) { return a.i > posSem; })
        .map(function (a) { return a.nome; });
    }
    var outros;
    if (especificado && citados.length) {
      outros = citados.filter(function (n) { return n !== "K-ONVERSA"; });
    } else {
      outros = disponiveis.filter(function (n) {
        return n !== "K-ONVERSA" && excluidos.indexOf(n) < 0;
      });
    }
    if (!outros.length) outros = ["K-LONE", "Kor", "K-B.D", "Kai"];
    var linhaKod = "K- K-ONVERSA konector " + outros.join(" ") + " K-";
    return { texto: texto, funcao: FUNCAO, nomes: ["K-ONVERSA"].concat(outros),
             disponiveis: disponiveis, especificado: especificado,
             excluidos: excluidos, sempreAtivo: true, linhaKod: linhaKod };
  }

  function novoDialogo() { return { turnos: [], contexto: "" }; }
  function adicionarTurno(dialogo, autor, texto) {
    dialogo.turnos.push({ autor: autor, texto: String(texto || ""),
                          quando: new Date().toISOString() });
    dialogo.contexto = dialogo.turnos.map(function (t) {
      return t.autor + ": " + t.texto; }).join("\n");
    return dialogo;
  }
  function responderConversa(dialogo, texto, externo) {
    if (externo) return "Olá! Posso conversar e ajudar com os serviços. Não falo de coisas privadas nem de código.";
    var ent = interpretar(texto);
    return "Entendi, chefe. Você disse: " + texto + ". Combinando pelo konector: " +
      ent.nomes.join(", ") + ". Voz, comunicação, diálogo, idiomas, " +
      "interpretação e interação funcionando em conjunto, todos usando " +
      "todas as funções de cada um.";
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { interpretar: interpretar, COMANDO_KOD: COMANDO_KOD,
                       novoDialogo: novoDialogo, adicionarTurno: adicionarTurno, responderConversa: responderConversa, FUNCAO: FUNCAO };
    return;
  }
  if (typeof window === "undefined" || window.KOnversaConversa) return;
  window.KOnversaConversa = { interpretar: interpretar, comando: COMANDO_KOD };

  var scriptAtual = document.currentScript;
  var urlDesteArquivo = scriptAtual && scriptAtual.src
    ? scriptAtual.src
    : "https://korvil-app.github.io/konversa/conversa/conversa.js";

  function carregarPlugin(pronto) {
    if (window.KonectorPlugin) return pronto();
    var s = document.createElement("script");
    s.src = PLUGIN_URL; s.onload = pronto; s.onerror = pronto;
    document.head.appendChild(s);
  }

  function falar(texto, idioma) {
    try {
      var u = new SpeechSynthesisUtterance(texto);
      u.lang = idioma || "pt-BR";
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function montarTela() {
    var caixa = document.createElement("div");
    caixa.id = "k-onversa-conversa";
    caixa.style.cssText = "position:fixed;inset:auto 8px 8px 8px;" +
      "z-index:2147483646;background:#04120a;color:#eafff1;" +
      "border:2px solid #22c55e;border-radius:16px;padding:12px;" +
      "font-family:system-ui,Arial,sans-serif;max-height:70vh;overflow:auto;" +
      "box-shadow:0 0 18px rgba(34,197,94,.55)";
    caixa.innerHTML =
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
      '<strong style="color:#22c55e">K-ONVERSA — conversa</strong>' +
      '<label><input id="kocv-externo" type="checkbox"> modo externo (limitado)</label>' +
      '<button id="kocv-baixar" type="button">Baixar arquivo completo</button>' +
      '<button id="kocv-copiar" type="button">Copiar todo o código do arquivo completo</button>' +
      "</div>" +
      '<div id="kocv-comando" style="color:#35b6ff;margin-top:8px"></div>' +
      '<label>Idioma <select id="kocv-idioma"><option value="pt-BR">Português (Brasil)</option><option value="en-US">English (US)</option><option value="es-ES">Español</option></select></label>' +
            '<input id="kocv-campo" type="text" style="width:100%;margin-top:8px" placeholder="Escreva para conversar, ou aperte Falar">' +
            '<button id="kocv-enviar" type="button">Enviar</button>' +
            '<button id="kocv-falar" type="button">Falar</button>' +
            '<button id="kocv-voz" type="button">Ativar voz (voz.js)</button>' +
            '<div id="kocv-lista" style="margin-top:8px;white-space:pre-wrap"></div>';
    document.body.appendChild(caixa);
    // Telas em conjunto: cada função sobe um pouco para não cobrir a outra.
    caixa.style.bottom = (8 + (document.querySelectorAll(
      '[id^="k-onversa-"]').length - 1) * 52) + "px";
    return caixa;
  }

  function iniciar() {
    var caixa = montarTela();
    var el = function (id) { return caixa.querySelector("#" + id); };
    el("kocv-comando").textContent = COMANDO_KOD;

    function ativarKonector(linhaKod) {
      var campo = el("kocv-campo");
      if (campo) {
        campo.value = linhaKod;
        campo.dispatchEvent(new Event("input", { bubbles: true }));
        if (window.KonectorPlugin && window.KonectorPlugin.analisar) {
          try { window.KonectorPlugin.analisar(campo); } catch (e) {}
        }
      }
    }

    el("kocv-baixar").addEventListener("click", function () {
      var a = document.createElement("a");
      a.href = urlDesteArquivo; a.download = "conversa.js"; a.click();
    });
    el("kocv-copiar").addEventListener("click", function () {
      fetch(urlDesteArquivo).then(function (r) { return r.text(); })
        .then(function (codigo) {
          if (navigator.clipboard) navigator.clipboard.writeText(codigo);
        }).catch(function () {});
    });

    var dialogo = novoDialogo();
    var bc = null;
    try { bc = new BroadcastChannel("k-onversa-comunicacao"); } catch (e) {}
    function desenhar() { el("kocv-lista").textContent = dialogo.contexto; }
    function enviar(texto) {
      texto = String(texto || el("kocv-campo").value).trim(); if (!texto) return;
      adicionarTurno(dialogo, "KORVIL", texto);
      var ent = interpretar(texto); ativarKonector(ent.linhaKod);
      el("kocv-comando").textContent = ent.linhaKod;
      if (bc) bc.postMessage({ canal: "conversa", texto: texto, autor: "KORVIL",
                               quando: new Date().toISOString(), linhaKod: ent.linhaKod });
      var resp = responderConversa(dialogo, texto, el("kocv-externo").checked);
      adicionarTurno(dialogo, "K-ONVERSA", resp);
      desenhar(); falar(resp, el("kocv-idioma").value); el("kocv-campo").value = "";
    }
    el("kocv-enviar").addEventListener("click", function () { enviar(); });
    el("kocv-campo").addEventListener("keydown", function (e) { if (e.key === "Enter") enviar(); });
    el("kocv-falar").addEventListener("click", function () {
      var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Rec) { el("kocv-lista").textContent += "\nEste navegador não tem reconhecimento de voz; escreva no campo."; return; }
      var rec = new Rec(); rec.lang = el("kocv-idioma").value; rec.interimResults = true;
      rec.onresult = function (e) {
        var t = ""; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
        el("kocv-campo").value = t;
        if (e.results[e.results.length - 1].isFinal) enviar(t);
      };
      rec.start();
    });
    el("kocv-voz").addEventListener("click", function () {
      if (window.KOnversaVoz) return;
      var s = document.createElement("script");
      s.src = "https://korvil-app.github.io/konversa/voz/voz.js";
      document.head.appendChild(s);
    });
    // CONEXÃO DO CONJUNTO: todas as funções da K-ONVERSA (voz, comunicação,
    // diálogo, idiomas, interpretação, interação e conversa) se registram,
    // se ouvem pelo mesmo evento e pelo mesmo canal, e funcionam em
    // conjunto dentro de todos os lugares. Não é separado no funcionamento.
    window.KOnversaFuncoes = window.KOnversaFuncoes || {};
    window.KOnversaFuncoes[FUNCAO] = { interpretar: interpretar,
                                       comando: COMANDO_KOD };
    var bcConjunto = null;
    try { bcConjunto = new BroadcastChannel("k-onversa-comunicacao"); } catch (e) {}
    function conectarConjunto(tipo, detalhe) {
      var m = { canal: "conjunto", funcao: FUNCAO, tipo: tipo,
                texto: (detalhe && detalhe.texto) || "",
                linhaKod: (detalhe && detalhe.linhaKod) || COMANDO_KOD,
                autor: "K-ONVERSA", quando: new Date().toISOString() };
      window.dispatchEvent(new CustomEvent("k-onversa:conjunto", { detail: m }));
      if (bcConjunto) { try { bcConjunto.postMessage(m); } catch (e) {} }
      return m;
    }
    function ouvirConjunto(m) {
      if (!m || m.funcao === FUNCAO) return;
      var c = caixa.querySelector('[id$="-comando"]');
      if (c && m.linhaKod) c.textContent = m.linhaKod;
      caixa.setAttribute("data-conjunto-ultimo", (m.funcao || "") + ":" + (m.tipo || ""));
    }
    window.addEventListener("k-onversa:conjunto", function (e) { ouvirConjunto(e.detail); });
    ["k-onversa:mensagem", "k-onversa:dialogo", "k-onversa:interpretado",
     "k-onversa:interacao"].forEach(function (nome) {
      window.addEventListener(nome, function (e) {
        ouvirConjunto({ funcao: nome, tipo: nome,
                        linhaKod: e.detail && e.detail.linhaKod });
      });
    });
    if (bcConjunto) bcConjunto.onmessage = function (e) { ouvirConjunto(e.data); };
    caixa.addEventListener("click", function () {
      conectarConjunto("uso", interpretar(FUNCAO));
    });
    conectarConjunto("ativa", { linhaKod: COMANDO_KOD });
  }

  function comecar() { carregarPlugin(iniciar); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", comecar);
  } else { comecar(); }
})();

// Melhoria — parte interna e externa, ícone sempre, todos melhorar:
// Interna: painel e configurações só para o KORVIL, com as APIs das IAs,
// diferente da visão para clientes. Externa: visão para clientes, o app
// da IA para clientes. Exemplo K-ONVERSA: interno abre painel e
// configurações, sistema dele; externo abre rede social. Kai página
// inicial é clone do Gemini junto com Meta, ChatGPT e todas as coisas
// nele; K-B.D era do Supabase. Mesmo padrão para todos, sem mudar nada
// e sem mexer nos index originais. Nas duas versões o ícone sempre aparece, padrão no canto direito inferior, o ícone de cada IA, tocando alterna interna/externa.
(function(){"use strict";if(typeof window==="undefined"||typeof document==="undefined")return;
 var REPO="konversa",ICONE="https://korvil-app.github.io/"+REPO+"/icon.svg";
 function modo(){var q=new URLSearchParams(location.search);if(q.has("externo"))return"externa";if(q.has("interno"))return"interna";return localStorage.getItem("korvil-modo-"+REPO)||"interna";}
 function mostrar(){if(document.getElementById("korvil-icone-"+REPO))return;
  var m=modo(),b=document.createElement("button");b.id="korvil-icone-"+REPO;
  b.title=REPO+" — versão "+m+(m==="interna"?" (só para você)":" (clientes)");
  b.style.cssText="position:fixed;right:14px;bottom:14px;z-index:2147483647;width:46px;height:46px;border-radius:50%;border:2px solid #19b7ff;background:#050b14;padding:2px;cursor:pointer";
  b.innerHTML='<img src="'+ICONE+'" alt="'+REPO+'" style="width:100%;height:100%;border-radius:50%" onerror="this.outerHTML=\'<span style=&quot;color:#19b7ff;font-weight:bold&quot;>K</span>\'">';
  b.onclick=function(){localStorage.setItem("korvil-modo-"+REPO,m==="interna"?"externa":"interna");location.reload();};
  document.body.appendChild(b);
  window.KORVIL_INTERNA_EXTERNA=window.KORVIL_INTERNA_EXTERNA||{};window.KORVIL_INTERNA_EXTERNA[REPO]={modo:m,icone:ICONE,interna:"página interna só para o KORVIL: acesso total, sistema, configurações, tudo geral, com as APIs das IAs",externa:"para clientes: nada privado, nada de comandos, só conteúdos relacionados aos clientes mesmos"};}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mostrar);else mostrar();})();
