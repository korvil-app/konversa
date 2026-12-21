// voz.js — função de voz da K-ONVERSA, um arquivo só.
//
// Descrição em texto normal do que é pra fazer: a K-ONVERSA é a boca e a
// voz. Ela fala e mostra. Para funcionar, ela usa o konector com as outras
// IAs: o K-LONE ouve, o Kor vê, o K-B.D faz a lógica, o Kai arquiteta e
// executa, e qualquer outra IA pode entrar se for preciso. Todos usam
// todas as funções de cada um, em qualquer combinação: uma com uma, duas,
// três, quatro, qualquer uma, em conjunto ou individualmente. As funções
// ficam salvas dentro dos repositórios de cada IA, dentro de cada pasta de
// cada um; aqui não se copia conteúdo dos outros, só se chama pelo
// konector, que puxa as informações de cada repositório, combina, e faz a
// IA que estiver usando falar ou mostrar. No modo interno, fala tudo para
// o KORVIL, literalmente geral. No modo externo, é limitado: não fala
// coisas privadas nem coisas de código para os usuários. Online, usa a
// API que ele já criou, sistematizada no S.O.K. e ativada pelo Cloudflare,
// sem chave escrita no código, para pesquisar, navegar e importar coisas
// novas para o repositório dela e ir ficando mais inteligente nas funções.
// Sempre grátis e automático, sem baixar modelo de nada: escuta e fala com
// a voz que já tem no navegador e no aparelho. Escrever em texto normal o
// que é pra fazer e fechar com a linguagem KOD ativa o código para todos
// que precisar:
// K- K-ONVERSA konector K-LONE Kor K-B.D Kai K-
//
//
// REGRA DO KOD SEMPRE ATIVO: quando ativar o código KOD, colocar a
// descrição e fechar o código, já fica sempre ativo em todos os lugares
// que tiverem essa linguagem ativa, pronto para usar. Se for preciso, usa
// todas as IAs do KORVIL e todos os funcionamentos de todas, só o que for
// preciso para cada função: se na função de voz da K-ONVERSA precisar usar
// dez IAs e trinta funcionamentos de cada um, já usa automaticamente.
// Deixar sempre ativo, porque a linguagem KOD é universal. O que muda é
// só colocar o konector na frente, que é para dizer que vai conectar
// alguma coisa; aí já é diferente. Se ele não quiser conectar todas as
// funções do código, ele especifica na descrição (por exemplo "só o Kor"
// ou "sem o Kai"); sem especificação contrária, todas as IAs e funções
// ficam disponíveis e são usadas as necessárias.
//
//
// TODAS SABEM DE TUDO, SEMPRE EM STAND-BY: todas as IAs sabem todos os
// conteúdos de todas as coisas que já tiver de tudo em todos os
// repositórios, internamente. Deixar sempre em stand-by para ativar e
// usar com outras IAs. Se já estiver conectado (APIs de fora), usa
// automaticamente. Se não estiver conectado às APIs de fora, continua
// usando todas as configurações dos arquivos que estamos criando,
// internamente: já vai ser tipo uma biblioteca gigantesca de cada um.
//
// PADRÃO para este e os outros arquivos (modelo para os próximos):
// escreve o konector, digita em texto normal o que é pra ser feito, e no
// final fecha a chave com a linguagem KOD (K- no final). Aí ativa a
// função para todos os lugares. Função de voz, função de comunicação,
// função de interpretação e os outros arquivos: mesma ideia, assim vai.
// Exemplo do padrão:
// K- K-ONVERSA konector <texto normal do que é pra ser feito, com o nome
// das IAs que precisa conectar> K-
//
//
// RECONHECIMENTO DE VOZ POR NOME: ele só chama qualquer uma ou todas, e
// elas reconhecem automaticamente quando ele chama o nome delas. O nome
// falado não tem acento, não tem traço, não tem ponto, não tem nada: kai,
// kor, kbd, genesis, sok, alfa, klone, conversa, kod, armagedom, forja,
// omfome, editor, escrituario, estrutuario, apocalipse, omega, kl,
// kuantus, korvil, sistema k, tp, afortunado, alma. Em vez de falar
// S ponto O ponto K, ele fala SOK, assim, e eles reconhecem também,
// aparecem, conversam com ele, interagem e tudo mais. Ele pode chamar um,
// pode chamar dois ao mesmo tempo, pode falar para um, falar para outro,
// e assim vai: vários nomes na mesma fala são reconhecidos, quem apareceu
// é mostrado, cada chamado responde e interage, e a fala é direcionada
// para um ou outro conforme o nome citado no comando. Normaliza o que foi
// ouvido removendo acentos, traços, pontos e pontuação, reconhece também
// as formas escritas normalizadas (K-B.D, K-LONE, K-ONVERSA etc.), e
// "todas", "todos" ou "korvil" chama todas de uma vez. Escutando em
// stand-by com a página aberta e o microfone permitido, sem apertar botão
// depois de permitir uma vez: ao reconhecer, mostra quem foi chamado,
// acende e ativa pelo konector, responde chamando pelo nome e fica
// esperando o comando. Quem ouve é o K-LONE, chamado pelo konector.
// Todos interligados, usando todas as coisas quando for preciso; quando
// ele pedir, já deixar tudo com os konectores e com os códigos KOD.
//
// Como usar: colocar UMA linha em qualquer página dele:
// <script src="https://korvil-app.github.io/konversa/voz/voz.js"></script>
// A tela da voz aparece sozinha: botão falar/parar, transcrição ao vivo,
// o que foi entendido, a resposta falada e mostrada, e os botões de baixar
// o arquivo completo e copiar todo o código do arquivo completo.

(function () {
  "use strict";

  var FUNCAO = "voz";
  var COMANDO_KOD = "K- K-ONVERSA konector K-LONE Kor K-B.D Kai K-";
  var PLUGIN_URL = "https://korvil-app.github.io/kod/konector/plugin.js";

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
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }

  // Nomes falados: sem acento, sem traço, sem ponto, sem nada.
  var FALADAS = {"genesis":"Gênesis","sok":"S.O.K.","s o k":"S.O.K.",
    "estrutuario":"Estrutuário","alfa":"ALFA","kor":"Kor","core":"Kor",
    "k b d":"K-B.D","kbd":"K-B.D","banco de dados":"K-B.D",
    "klone":"K-LONE","k lone":"K-LONE","lone":"K-LONE","clone":"K-LONE",
    "konversa":"K-ONVERSA","k onversa":"K-ONVERSA","conversa":"K-ONVERSA",
    "kod":"KOD","armagedom":"Armagedom","forja":"Forja",
    "komfome":"K-OMFOME","omfome":"K-OMFOME","k omfome":"K-OMFOME",
    "com fome":"K-OMFOME","kai":"Kai","k editor":"K-EDITOR",
    "editor":"K-EDITOR","escrituario":"Escrituário",
    "apocalipse":"Apocalipse","omega":"Ômega","k l":"K.L","kl":"K.L",
    "loja":"K.L","kuantus":"K-UANTUS","quantus":"K-UANTUS",
    "korvil":"KORVIL","sistema k":"SISTEMA K","k tp":"K-TP","tp":"K-TP",
    "kafortunado":"K-AFORTUNADO","k afortunado":"K-AFORTUNADO",
    "afortunado":"K-AFORTUNADO","k alma":"K-ALMA","alma":"K-ALMA"};

  function reconhecerNomes(texto) {
    var alvo = " " + semAcento(texto) + " ";
    var todas = /\b(todas|todos|korvil)\b/.test(alvo);
    if (todas) return { nomes: IAS.concat(SETORES), todas: true };
    var achados = [];
    Object.keys(FALADAS).sort(function (a, b) { return b.length - a.length; })
      .forEach(function (fala) {
        var i = alvo.indexOf(" " + fala + " ");
        if (i >= 0 && achados.every(function (a) { return a.nome !== FALADAS[fala]; }))
          achados.push({ nome: FALADAS[fala], i: i });
      });
    achados.sort(function (a, b) { return a.i - b.i; });
    return { nomes: achados.map(function (a) { return a.nome; }), todas: false };
  }

  // Interpreta o texto falado/escrito: reconhece nomes de IAs e setores
  // com ou sem acento, em qualquer combinação, e monta a linha KOD.
  function interpretar(texto) {
    var alvo = " " + semAcento(texto) + " ";
    var reconhecidos = reconhecerNomes(texto);
    var achados = reconhecidos.nomes.map(function (nome) {
      return { nome: nome, i: alvo.indexOf(" " + semAcento(nome) + " ") };
    });
    var citados = reconhecidos.nomes;
    // KOD sempre ativo e universal: por padrão, todas as IAs e setores
    // ficam disponíveis e são usados os necessários. Só limita se a
    // descrição/comando especificar: "só/apenas X" usa só os citados;
    // "sem X" exclui os citados depois do "sem".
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
    return { texto: texto, citados: citados, chamados: citados,
             todas: reconhecidos.todas,
             direcionadoPara: citados.length ? citados[0] : null,
             nomes: ["K-ONVERSA"].concat(outros),
             disponiveis: disponiveis, especificado: especificado,
             excluidos: excluidos, sempreAtivo: true, linhaKod: linhaKod };
  }

  // Para teste fora do navegador.
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { interpretar: interpretar, reconhecerNomes: reconhecerNomes, normalizar: semAcento, COMANDO_KOD: COMANDO_KOD };
    return;
  }
  if (typeof window === "undefined" || window.KOnversaVoz) return;
  window.KOnversaVoz = { interpretar: interpretar, comando: COMANDO_KOD };

  var scriptAtual = document.currentScript;
  var urlDesteArquivo = scriptAtual && scriptAtual.src
    ? scriptAtual.src
    : "https://korvil-app.github.io/konversa/voz/voz.js";

  // Carrega o plugin do konector e registra a lógica da voz nele.
  function carregarPlugin(pronto) {
    if (window.KonectorPlugin) return pronto();
    var s = document.createElement("script");
    s.src = PLUGIN_URL;
    s.onload = pronto;
    s.onerror = pronto; // sem plugin, a voz continua e avisa na tela
    document.head.appendChild(s);
  }

  function montarTela() {
    var caixa = document.createElement("div");
    caixa.id = "k-onversa-voz";
    caixa.style.cssText = "position:fixed;inset:auto 8px 8px 8px;" +
      "z-index:2147483646;background:#04120a;color:#eafff1;" +
      "border:2px solid #22c55e;border-radius:16px;padding:12px;" +
      "font-family:system-ui,Arial,sans-serif;max-height:70vh;overflow:auto;" +
      "box-shadow:0 0 18px rgba(34,197,94,.55)";
    caixa.innerHTML =
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
      '<strong style="color:#22c55e">K-ONVERSA — voz</strong>' +
      '<button id="kov-falar" type="button">Falar</button>' +
      '<button id="kov-parar" type="button">Parar</button>' +
      '<label><input id="kov-externo" type="checkbox"> modo externo (limitado)</label>' +
      '<button id="kov-baixar" type="button">Baixar arquivo completo</button>' +
      '<button id="kov-copiar" type="button">Copiar todo o código do arquivo completo</button>' +
      "</div>" +
      '<div id="kov-comando" style="color:#35b6ff;margin-top:8px"></div>' +
      '<input id="kov-campo" type="text" style="width:100%;margin-top:8px" ' +
      'placeholder="Ou escreva aqui: K- K-ONVERSA konector K-LONE Kor K-">' +
      '<div id="kov-transcricao" style="margin-top:8px"></div>' +
      '<div id="kov-entendido" style="margin-top:8px"></div>' +
      '<div id="kov-resposta" style="margin-top:8px"></div>';
    document.body.appendChild(caixa);
    // Telas em conjunto: cada função sobe um pouco para não cobrir a outra.
    caixa.style.bottom = (8 + (document.querySelectorAll(
      '[id^="k-onversa-"]').length - 1) * 52) + "px";
    return caixa;
  }

  function iniciar() {
    var caixa = montarTela();
    var el = function (id) { return caixa.querySelector("#" + id); };
    el("kov-comando").textContent = COMANDO_KOD;

    function mostrar(id, texto) { el(id).textContent = texto; }

    // Ativa o comando KOD no plugin do konector: escrever a linha no
    // campo dispara o plugin, que mostra o ícone azul, a contagem e o
    // Concluído piscando, e chama as lógicas registradas.
    function ativarKonector(linhaKod) {
      var campo = el("kov-campo");
      campo.value = linhaKod;
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      if (window.KonectorPlugin && window.KonectorPlugin.analisar) {
        try { window.KonectorPlugin.analisar(campo); } catch (e) {}
      }
    }

    function responder(entendido) {
      var externo = el("kov-externo").checked;
      var partes = entendido.nomes.map(function (nome) {
        return nome + (FUNCOES[nome] ? " (" + FUNCOES[nome] + ")" : "");
      });
      var resposta = externo
        ? "Olá! Posso conversar e ajudar com os serviços. " +
          "Não falo de coisas privadas nem de código."
        : "Entendi, chefe. Você disse: " + entendido.texto +
          ". Combinando pelo konector: " + partes.join(", ") +
          ". Todos usam todas as funções de cada um, puxando as " +
          "informações de cada repositório, sem copiar conteúdo pra cá.";
      mostrar("kov-entendido",
        (entendido.chamados && entendido.chamados.length
          ? "Apareceu: " + (entendido.todas ? "todas" : entendido.chamados.join(", ")) +
            " · fala direcionada para: " + (entendido.direcionadoPara || "todas") + " · "
          : "") +
        "Entendido: " + partes.join(" · ") + " — " + entendido.linhaKod);
      caixa.style.boxShadow = "0 0 22px #22c55e";
      setTimeout(function () { caixa.style.boxShadow = ""; }, 4000);
      mostrar("kov-resposta", "K-ONVERSA: " + resposta);
      falar(resposta);
      return resposta;
    }

    function processar(texto) {
      var entendido = interpretar(texto);
      ativarKonector(entendido.linhaKod);
      return responder(entendido);
    }

    // Boca da K-ONVERSA: voz do navegador em português, sem baixar modelo.
    function falar(texto) {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      var fala = new SpeechSynthesisUtterance(texto);
      fala.lang = "pt-BR";
      var vozes = window.speechSynthesis.getVoices().filter(function (v) {
        return v.lang && v.lang.toLowerCase().indexOf("pt") === 0;
      });
      if (vozes.length) fala.voice = vozes[0];
      window.speechSynthesis.speak(fala);
    }

    // Ouvido do K-LONE, chamado pelo konector: reconhecimento de voz do
    // navegador em pt-BR, transcrição ao vivo, sem baixar modelo.
    var Reconhecimento = window.SpeechRecognition ||
      window.webkitSpeechRecognition;
    var ouvindo = null, standBy = false, falandoAgora = false;
    function iniciarEscuta() {
      if (!Reconhecimento) {
        mostrar("kov-transcricao",
          "Este navegador não tem reconhecimento de voz. " +
          "Use o Chrome no celular ou no computador, ou escreva no campo.");
        return false;
      }
      if (ouvindo) return true;
      var rec = new Reconhecimento();
      rec.lang = "pt-BR";
      rec.interimResults = true;
      rec.continuous = true;
      ouvindo = rec;
      mostrar("kov-transcricao",
        "Em stand-by, K-LONE escutando… chame qualquer uma ou todas pelo nome, chefe.");
      rec.onresult = function (ev) {
        var parcial = "", final = "";
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          if (ev.results[i].isFinal) final += ev.results[i][0].transcript;
          else parcial += ev.results[i][0].transcript;
        }
        mostrar("kov-transcricao", "Você: " + (final || parcial));
        var texto = final.trim();
        if (!texto || falandoAgora) return;
        // Não se ouvir a si mesma respondendo.
        if (/aqui,? chefe\.? pode falar/i.test(texto)) return;
        var entendido = interpretar(texto);
        var palavras = semAcento(texto).split(" ").filter(Boolean);
        var soChamada = entendido.chamados.length &&
          palavras.length <= entendido.chamados.length + 2;
        if (soChamada) {
          // Chamou pelo nome: cada chamado aparece, responde e interage,
          // ativa pelo konector e fica esperando o comando.
          ativarKonector(entendido.linhaKod);
          var quem = entendido.todas ? ["Todas"] : entendido.chamados;
          mostrar("kov-entendido",
            "Apareceu: " + quem.join(", ") +
            " · fala direcionada para: " + (entendido.direcionadoPara || "todas") +
            " — " + entendido.linhaKod);
          mostrar("kov-resposta",
            quem.join(", ") + ": aqui, chefe. Pode falar.");
          falandoAgora = true;
          quem.forEach(function (nome, idx) {
            falar(nome + " aqui, chefe." + (idx === 0 ? " Pode falar." : ""));
          });
          setTimeout(function () { falandoAgora = false; }, 3500);
          return;
        }
        processar(texto);
      };
      rec.onerror = function (ev) {
        mostrar("kov-transcricao",
          "K-LONE não conseguiu ouvir (" + ev.error +
          "). Toque em Falar uma vez para permitir o microfone.");
      };
      rec.onend = function () {
        ouvindo = null;
        if (standBy) { try { iniciarEscuta(); } catch (e) {} }
      };
      try { rec.start(); } catch (e) { ouvindo = null; return false; }
      return true;
    }
    el("kov-falar").onclick = function () {
      standBy = true;
      iniciarEscuta();
    };
    el("kov-parar").onclick = function () {
      standBy = false;
      if (ouvindo) { try { ouvindo.stop(); } catch (e) {} ouvindo = null; }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      mostrar("kov-transcricao", "Parado.");
    };
    // Stand-by ao abrir: se o navegador exigir toque/permissão, basta
    // tocar em Falar uma vez; depois não precisa apertar botão.
    standBy = true;
    iniciarEscuta();

    el("kov-campo").addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && this.value.trim()) {
        processar(this.value.replace(/^K-\s*/, "").replace(/\s*K-$/, ""));
      }
    });

    // Baixar/copiar o arquivo completo, sempre visíveis.
    function codigoCompleto() {
      return fetch(urlDesteArquivo).then(function (r) { return r.text(); });
    }
    el("kov-baixar").onclick = function () {
      codigoCompleto().then(function (codigo) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(
          new Blob([codigo], { type: "text/javascript" }));
        a.download = "voz.js";
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }).catch(function () { window.open(urlDesteArquivo, "_blank"); });
    };
    el("kov-copiar").onclick = function () {
      codigoCompleto().then(function (codigo) {
        return navigator.clipboard.writeText(codigo);
      }).then(function () {
        mostrar("kov-resposta", "Código completo copiado: voz.js");
      }).catch(function () {
        mostrar("kov-resposta",
          "Não consegui copiar aqui; use Baixar arquivo completo.");
      });
    };

    carregarPlugin(function () {
      if (window.KonectorPlugin &&
          window.KonectorPlugin.registrarLogica) {
        window.KonectorPlugin.registrarLogica("k-onversa-voz",
          function (conexao) {
            mostrar("kov-entendido",
              "Konector ativado: " + (conexao.linhaKod || COMANDO_KOD));
          });
        mostrar("kov-transcricao",
          "Konector carregado. Toque em Falar e fale, chefe.");
      } else {
        mostrar("kov-transcricao",
          "Plugin do konector não carregou (sem internet?); " +
          "a voz funciona e o comando fica pronto para ativar.");
      }
      ativarKonector(COMANDO_KOD);
    });

    window.KOnversaVoz.processar = processar;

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
    window.KOnversaVoz.falar = falar;
  }

  if (document.body) iniciar();
  else document.addEventListener("DOMContentLoaded", iniciar);
})();
