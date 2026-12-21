// interacao.js — função de interação da K-ONVERSA, um arquivo só.
//
// Descrição em texto normal do que é pra fazer: a interação é o toque e a resposta na tela: botões rápidos, gestos simples de deslizar, vibração do aparelho quando tiver, e a resposta aparecendo e falando na hora. Interagir é conversar também: cada toque vira comando KOD e chama as IAs que for preciso, em conjunto com voz e conversa. Todos usam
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
// <script src="https://korvil-app.github.io/konversa/interacao/interacao.js"></script>
// A tela aparece sozinha, com os botões de baixar o arquivo completo e
// copiar todo o código do arquivo completo.

(function () {
  "use strict";

  var COMANDO_KOD = "K- K-ONVERSA konector K-LONE Kor K-B.D Kai K-";
  var PLUGIN_URL = "https://korvil-app.github.io/kod/konector/plugin.js";
  var FUNCAO = "interação";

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

  var ACOES = [
    { id: "falar", rotulo: "Falar", texto: "K-ONVERSA fala comigo" },
    { id: "ver", rotulo: "Ver", texto: "Kor vê e mostra" },
    { id: "ouvir", rotulo: "Ouvir", texto: "K-LONE ouve" },
    { id: "logica", rotulo: "Lógica", texto: "K-B.D faz a lógica" },
    { id: "criar", rotulo: "Criar", texto: "Kai e Gênesis criam" },
    { id: "todas", rotulo: "Todas juntas", texto: "todas as IAs juntas" }
  ];
  function gesto(dx, dy) {
    if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return "toque";
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? "deslizar-direita" : "deslizar-esquerda";
    return dy > 0 ? "deslizar-baixo" : "deslizar-cima";
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { interpretar: interpretar, COMANDO_KOD: COMANDO_KOD,
                       ACOES: ACOES, gesto: gesto, FUNCAO: FUNCAO };
    return;
  }
  if (typeof window === "undefined" || window.KOnversaInteracao) return;
  window.KOnversaInteracao = { interpretar: interpretar, comando: COMANDO_KOD };

  var scriptAtual = document.currentScript;
  var urlDesteArquivo = scriptAtual && scriptAtual.src
    ? scriptAtual.src
    : "https://korvil-app.github.io/konversa/interacao/interacao.js";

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
    caixa.id = "k-onversa-interacao";
    caixa.style.cssText = "position:fixed;inset:auto 8px 8px 8px;" +
      "z-index:2147483646;background:#04120a;color:#eafff1;" +
      "border:2px solid #22c55e;border-radius:16px;padding:12px;" +
      "font-family:system-ui,Arial,sans-serif;max-height:70vh;overflow:auto;" +
      "box-shadow:0 0 18px rgba(34,197,94,.55)";
    caixa.innerHTML =
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
      '<strong style="color:#22c55e">K-ONVERSA — interação</strong>' +
      '<label><input id="koin-externo" type="checkbox"> modo externo (limitado)</label>' +
      '<button id="koin-baixar" type="button">Baixar arquivo completo</button>' +
      '<button id="koin-copiar" type="button">Copiar todo o código do arquivo completo</button>' +
      "</div>" +
      '<div id="koin-comando" style="color:#35b6ff;margin-top:8px"></div>' +
      '<div id="koin-botoes" style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"></div>' +
            '<div id="koin-area" style="margin-top:8px;border:1px dashed #22c55e;border-radius:12px;padding:18px;text-align:center">Toque ou deslize aqui</div>' +
            '<div id="koin-saida" style="margin-top:8px;white-space:pre-wrap"></div>';
    document.body.appendChild(caixa);
    // Telas em conjunto: cada função sobe um pouco para não cobrir a outra.
    caixa.style.bottom = (8 + (document.querySelectorAll(
      '[id^="k-onversa-"]').length - 1) * 52) + "px";
    return caixa;
  }

  function iniciar() {
    var caixa = montarTela();
    var el = function (id) { return caixa.querySelector("#" + id); };
    el("koin-comando").textContent = COMANDO_KOD;

    function ativarKonector(linhaKod) {
      var campo = el("koin-campo");
      if (campo) {
        campo.value = linhaKod;
        campo.dispatchEvent(new Event("input", { bubbles: true }));
        if (window.KonectorPlugin && window.KonectorPlugin.analisar) {
          try { window.KonectorPlugin.analisar(campo); } catch (e) {}
        }
      }
    }

    el("koin-baixar").addEventListener("click", function () {
      var a = document.createElement("a");
      a.href = urlDesteArquivo; a.download = "interacao.js"; a.click();
    });
    el("koin-copiar").addEventListener("click", function () {
      fetch(urlDesteArquivo).then(function (r) { return r.text(); })
        .then(function (codigo) {
          if (navigator.clipboard) navigator.clipboard.writeText(codigo);
        }).catch(function () {});
    });

    var botoes = el("koin-botoes");
    function responder(texto) {
      var ent = interpretar(texto);
      el("koin-comando").textContent = ent.linhaKod;
      el("koin-saida").textContent = "Interação: " + texto + "\n" + ent.linhaKod;
      ativarKonector(ent.linhaKod);
      if (navigator.vibrate) navigator.vibrate(30);
      falar(el("koin-externo").checked ? "Olá! Posso ajudar." : "Entendi, chefe: " + texto);
      window.dispatchEvent(new CustomEvent("k-onversa:interacao", { detail: ent }));
    }
    ACOES.forEach(function (a) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = a.rotulo;
      b.addEventListener("click", function () { responder(a.texto); });
      botoes.appendChild(b);
    });
    var inicio = null, area = el("koin-area");
    area.addEventListener("pointerdown", function (e) { inicio = { x: e.clientX, y: e.clientY }; });
    area.addEventListener("pointerup", function (e) {
      if (!inicio) return;
      var g = gesto(e.clientX - inicio.x, e.clientY - inicio.y); inicio = null;
      responder("gesto " + g + " na K-ONVERSA");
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
