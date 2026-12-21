// idiomas.js — função de idiomas da K-ONVERSA, um arquivo só.
//
// Descrição em texto normal do que é pra fazer: os idiomas são entender e falar em vários idiomas: detectar o idioma do texto, trocar o idioma da voz e da escuta, e traduzir as frases principais. A K-ONVERSA fala em português com o KORVIL e muda de idioma quando for preciso, sempre em conjunto com voz, diálogo e conversa. Todos usam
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
//
// VOZES DIFERENTES E PERSONALIZADAS: cada IA tem a voz dela, sem
// precisar instalar nada, criar nada nem inventar nada — só as vozes que
// o navegador/aparelho já tem, combinando voz disponível, altura (pitch)
// e velocidade (rate) diferentes para cada uma das 20 IAs + 4 setores,
// incluindo vozes femininas onde combina. Não é genérico: dá para mudar
// o tom de voz (mais grave/mais agudo, velocidade), gravar o tom de voz
// de uma pessoa pelo microfone, ouvir a gravação, analisar a altura/tom
// aproximado e a velocidade da fala, e usar para personalizar a voz de
// cada IA, até com a própria voz do KORVIL, principalmente no Kai. A
// personalização fica salva no aparelho. Limite honesto: mudar o tom e
// personalizar altura/velocidade funciona no navegador sem instalar
// nada; clonar a voz de verdade, idêntica, precisa de API/modelo de voz
// externo conectado depois.
//
// Como usar: colocar UMA linha em qualquer página dele:
// <script src="https://korvil-app.github.io/konversa/idiomas/idiomas.js"></script>
// A tela aparece sozinha, com os botões de baixar o arquivo completo e
// copiar todo o código do arquivo completo.

(function () {
  "use strict";

  var COMANDO_KOD = "K- K-ONVERSA konector K-LONE Kor K-B.D Kai K-";
  var PLUGIN_URL = "https://korvil-app.github.io/kod/konector/plugin.js";
  var FUNCAO = "idiomas";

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

  // VOZES DIFERENTES E PERSONALIZADAS DE CADA IA: sem instalar nada, sem
  // criar nada, sem inventar nada — só as vozes que o navegador/aparelho
  // já tem (speechSynthesis), combinando voz disponível do aparelho,
  // altura (pitch) e velocidade (rate) diferentes para cada uma das
  // 20 IAs + 4 setores, incluindo vozes femininas onde combina, para
  // todas ficarem certas e diferentes uma da outra. E não é genérico:
  // dá para mudar o tom de voz (mais grave/mais agudo e velocidade),
  // gravar o tom de voz de uma pessoa pelo microfone, analisar a altura
  // aproximada e a velocidade da fala, e usar isso para personalizar a
  // voz de cada IA, até com a própria voz do KORVIL, principalmente no
  // Kai. A personalização fica salva no aparelho. Limite honesto: mudar
  // o tom e personalizar altura/velocidade funciona no navegador sem
  // instalar nada; clonar a voz de verdade, idêntica, precisa de
  // API/modelo de voz externo conectado depois.
  var VOZES = {
    "Gênesis":      { genero: "feminina",  pitch: 1.15, rate: 0.92, ambiente: "floresta" },
    "S.O.K.":       { genero: "masculina", pitch: 0.75, rate: 0.95, ambiente: "vento" },
    "Estrutuário":  { genero: "masculina", pitch: 0.85, rate: 0.90, ambiente: "vento" },
    "ALFA":         { genero: "masculina", pitch: 0.80, rate: 0.88, ambiente: "noite" },
    "Kor":          { genero: "masculina", pitch: 1.05, rate: 1.12, ambiente: "vento" },
    "K-B.D":        { genero: "masculina", pitch: 0.7, rate: 0.85, ambiente: "nenhum" },
    "K-LONE":       { genero: "masculina", pitch: 1.05, rate: 0.95, ambiente: "floresta" },
    "K-ONVERSA":    { genero: "feminina",  pitch: 1.10, rate: 1.00, ambiente: "chuva" },
    "KOD":          { genero: "masculina", pitch: 0.90, rate: 1.10, ambiente: "nenhum" },
    "Armagedom":    { genero: "masculina", pitch: 0.55, rate: 0.85, ambiente: "vento" },
    "Forja":        { genero: "masculina", pitch: 0.6, rate: 0.9, ambiente: "fogo" },
    "K-OMFOME":     { genero: "masculina", pitch: 0.70, rate: 1.08, ambiente: "nenhum" },
    "Kai":          { genero: "masculina", pitch: 0.9, rate: 1.0, ambiente: "chuva" },
    "K-EDITOR":     { genero: "masculina", pitch: 1.08, rate: 1.12, ambiente: "nenhum" },
    "Escrituário":  { genero: "feminina",  pitch: 1.25, rate: 1.05, ambiente: "floresta" },
    "Apocalipse":   { genero: "masculina", pitch: 0.60, rate: 0.80, ambiente: "vento" },
    "Ômega":        { genero: "masculina", pitch: 0.72, rate: 0.82, ambiente: "mar" },
    "K.L":          { genero: "feminina",  pitch: 1.20, rate: 0.98, ambiente: "nenhum" },
    "K-UANTUS":     { genero: "masculina", pitch: 0.88, rate: 1.02, ambiente: "mar" },
    "KORVIL":       { genero: "masculina", pitch: 0.78, rate: 0.97, ambiente: "chuva" },
    "SISTEMA K":    { genero: "masculina", pitch: 0.92, rate: 1.00, ambiente: "nenhum" },
    "K-TP":         { genero: "masculina", pitch: 1.02, rate: 1.18, ambiente: "vento" },
    "K-AFORTUNADO": { genero: "masculina", pitch: 0.84, rate: 1.06, ambiente: "nenhum" },
    "K-ALMA":       { genero: "feminina",  pitch: 1.30, rate: 0.90, ambiente: "mar" }
  };
  var NOMES_VOZ_FEMININA = /maria|francisca|l[uú]cia|fernanda|camila|vit[oó]ria|female|mulher|zira|helena/i;
  var NOMES_VOZ_MASCULINA = /ant[oô]nio|daniel|felipe|ricardo|male|homem|david|jorge/i;

  // Personalização salva no aparelho (tom gravado ou ajustado à mão),
  // principalmente a voz do KORVIL aplicada no Kai.
  function vozesPersonalizadas() {
    try {
      return JSON.parse(localStorage.getItem(
        "korvil-vozes-personalizadas") || "{}");
    } catch (e) { return {}; }
  }
  function salvarVozPersonalizada(nome, pitch, rate, origem, hz) {
    var todas = vozesPersonalizadas();
    todas[nome] = { pitch: pitch, rate: rate, origem: origem || "manual",
                    hz: hz || null, quando: new Date().toISOString() };
    try {
      localStorage.setItem("korvil-vozes-personalizadas",
        JSON.stringify(todas));
    } catch (e) {}
    return todas[nome];
  }
  // A personalização que vale em qualquer dispositivo fica salva no
  // repositório konversa, no arquivo vozes/vozes-personalizadas.json:
  // qualquer aparelho carrega as mesmas vozes que ele escolheu, não
  // cada aparelho com uma voz diferente. Ajuste feito num aparelho fica
  // nele até ser salvo nesse arquivo (botão de baixar a configuração).
  var VOZES_DO_REPOSITORIO = {};
  function vozDe(nome) {
    var base = VOZES[nome] || VOZES["K-ONVERSA"];
    var doRepo = VOZES_DO_REPOSITORIO[nome];
    var salva = vozesPersonalizadas()[nome];
    var cfg = salva || doRepo;
    return { genero: (doRepo && doRepo.genero) || base.genero,
             pitch: cfg ? cfg.pitch : base.pitch,
             rate: cfg ? cfg.rate : base.rate,
             ambiente: (cfg && cfg.ambiente) ||
               (doRepo && doRepo.ambiente) || base.ambiente || "nenhum",
             personalizada: !!cfg };
  }
  function carregarVozesDoRepositorio(urlArquivo, pronto) {
    var url;
    try {
      url = new URL("../vozes/vozes-personalizadas.json", urlArquivo).href;
    } catch (e) {
      url = "https://korvil-app.github.io/konversa/vozes/vozes-personalizadas.json";
    }
    return fetch(url).then(function (r) { return r.json(); })
      .then(function (dados) {
        VOZES_DO_REPOSITORIO = (dados && dados.vozes) || {};
        if (pronto) pronto(VOZES_DO_REPOSITORIO);
        return VOZES_DO_REPOSITORIO;
      }).catch(function () { return {}; });
  }
  // Configuração completa das vozes para salvar no repositório: as 24,
  // com tipo de voz, modelo de voz, tom, velocidade e som de ambiente.
  function configuracaoDasVozes() {
    var vozes = {};
    IAS.concat(SETORES).forEach(function (nome) {
      var cfg = vozDe(nome);
      var doRepo = VOZES_DO_REPOSITORIO[nome] || {};
      var salva = vozesPersonalizadas()[nome] || {};
      vozes[nome] = {
        genero: cfg.genero, pitch: cfg.pitch, rate: cfg.rate,
        ambiente: cfg.ambiente,
        tipoDeVoz: doRepo.tipoDeVoz || ("voz " + cfg.genero + " do aparelho"),
        modeloDeVoz: salva.origem === "gravacao" || doRepo.modeloDeVoz
          ? (doRepo.modeloDeVoz || "tom gravado do KORVIL (altura/velocidade)")
          : "voz do aparelho com tom e velocidade próprios",
        hzReferencia: salva.hz || doRepo.hzReferencia || null
      };
    });
    return { descricao: "Vozes personalizadas de cada IA do KORVIL: " +
               "qualquer dispositivo carrega as mesmas vozes daqui. " +
               "Tipo de voz, modelo de voz, tom (pitch), velocidade " +
               "(rate) e som de ambiente de cada uma. O Kai leva a voz " +
               "personalizada do KORVIL.",
             vozes: vozes };
  }
  // SONS DE AMBIENTE: opcionais, por IA/cena, gerados no navegador com
  // WebAudio, sem baixar arquivo nenhum: chuva, vento, mar, fogo, noite
  // e floresta. Cada IA tem a cena dela na configuração das vozes.
  var ambienteAtual = null;
  function pararSomAmbiente() {
    if (!ambienteAtual) return;
    try { ambienteAtual.nos.forEach(function (n) {
      try { n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {}
    }); } catch (e) {}
    try { ambienteAtual.ctx.close(); } catch (e) {}
    ambienteAtual = null;
  }
  function tocarSomAmbiente(cena, volume) {
    pararSomAmbiente();
    if (!cena || cena === "nenhum") return null;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      var ctx = new Ctx();
      var ganho = ctx.createGain();
      ganho.gain.value = volume == null ? 0.12 : volume;
      ganho.connect(ctx.destination);
      var nos = [ganho];
      // Ruído branco gerado na hora: base de chuva, vento, mar e fogo.
      var buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      var dados = buffer.getChannelData(0);
      var ultimo = 0;
      for (var i = 0; i < dados.length; i++) {
        var branco = Math.random() * 2 - 1;
        ultimo = (ultimo + 0.02 * branco) / 1.02;
        dados[i] = cena === "chuva" ? branco * 0.6 : ultimo * 3.5;
      }
      var fonte = ctx.createBufferSource();
      fonte.buffer = buffer; fonte.loop = true;
      var filtro = ctx.createBiquadFilter();
      var ganhoCena = ctx.createGain();
      var ajustes = {
        chuva:    { tipo: "bandpass", freq: 1400, nivel: 0.5 },
        vento:    { tipo: "lowpass",  freq: 420,  nivel: 0.9 },
        mar:      { tipo: "lowpass",  freq: 650,  nivel: 1.0 },
        fogo:     { tipo: "lowpass",  freq: 320,  nivel: 0.8 },
        noite:    { tipo: "lowpass",  freq: 300,  nivel: 0.25 },
        floresta: { tipo: "lowpass",  freq: 500,  nivel: 0.35 }
      };
      var a = ajustes[cena] || ajustes.vento;
      filtro.type = a.tipo; filtro.frequency.value = a.freq;
      ganhoCena.gain.value = a.nivel;
      fonte.connect(filtro); filtro.connect(ganhoCena);
      ganhoCena.connect(ganho);
      fonte.start();
      nos.push(fonte, filtro, ganhoCena);
      // Ondas do mar e rajadas de vento: volume subindo e descendo.
      if (cena === "mar" || cena === "vento") {
        var lfo = ctx.createOscillator();
        var lfoGanho = ctx.createGain();
        lfo.frequency.value = cena === "mar" ? 0.09 : 0.05;
        lfoGanho.gain.value = a.nivel * 0.45;
        lfo.connect(lfoGanho); lfoGanho.connect(ganhoCena.gain);
        lfo.start(); nos.push(lfo, lfoGanho);
      }
      // Grilos da noite e passarinhos da floresta: tons gerados.
      if (cena === "noite" || cena === "floresta") {
        var timer = setInterval(function () {
          if (!ambienteAtual || ambienteAtual.ctx !== ctx) {
            clearInterval(timer); return;
          }
          var osc = ctx.createOscillator();
          var g = ctx.createGain();
          var t = ctx.currentTime;
          osc.frequency.setValueAtTime(
            cena === "noite" ? 4200 : 2400 + Math.random() * 1400, t);
          osc.frequency.exponentialRampToValueAtTime(
            cena === "noite" ? 4200 : 3200 + Math.random() * 1200, t + 0.12);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(
            cena === "noite" ? 0.015 : 0.04, t + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
          osc.connect(g); g.connect(ganho);
          osc.start(t); osc.stop(t + 0.2);
        }, cena === "noite" ? 420 : 900);
        nos.push({ stop: function () { clearInterval(timer); },
                   disconnect: function () {} });
      }
      ambienteAtual = { ctx: ctx, nos: nos, cena: cena };
      return cena;
    } catch (e) { return null; }
  }

  // Escolhe, entre as vozes que o aparelho já tem, a preferida da IA:
  // português primeiro, gênero que combina, espalhando entre as vozes
  // disponíveis para cada uma soar diferente mesmo com poucas vozes.
  function escolherVozDoAparelho(nome, idioma) {
    if (!("speechSynthesis" in window)) return null;
    var todas = window.speechSynthesis.getVoices() || [];
    if (!todas.length) return null;
    var lang = (idioma || "pt-BR").slice(0, 2).toLowerCase();
    var doIdioma = todas.filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf(lang) === 0;
    });
    var lista = doIdioma.length ? doIdioma : todas;
    var cfg = VOZES[nome] || VOZES["K-ONVERSA"];
    var padrao = cfg.genero === "feminina"
      ? NOMES_VOZ_FEMININA : NOMES_VOZ_MASCULINA;
    var doGenero = lista.filter(function (v) { return padrao.test(v.name); });
    var candidatas = doGenero.length ? doGenero : lista;
    var ordem = IAS.concat(SETORES).indexOf(nome);
    if (ordem < 0) ordem = 0;
    return candidatas[ordem % candidatas.length];
  }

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

  var IDIOMAS = [
    { codigo: "pt-BR", nome: "Português (Brasil)" },
    { codigo: "en-US", nome: "English (US)" },
    { codigo: "es-ES", nome: "Español" },
    { codigo: "fr-FR", nome: "Français" },
    { codigo: "de-DE", nome: "Deutsch" },
    { codigo: "it-IT", nome: "Italiano" },
    { codigo: "ja-JP", nome: "日本語" }
  ];
  var FRASES = {
    "ola": { "pt-BR": "Olá, chefe!", "en-US": "Hello, boss!", "es-ES": "¡Hola, jefe!",
             "fr-FR": "Bonjour, chef !", "de-DE": "Hallo, Chef!", "it-IT": "Ciao, capo!",
             "ja-JP": "こんにちは、チーフ！" },
    "obrigado": { "pt-BR": "Obrigado!", "en-US": "Thank you!", "es-ES": "¡Gracias!",
             "fr-FR": "Merci !", "de-DE": "Danke!", "it-IT": "Grazie!", "ja-JP": "ありがとう！" }
  };
  function detectarIdioma(texto) {
    var t = " " + semAcento(texto) + " ";
    if (/\b(the|hello|thank|please|what|how)\b/.test(t)) return "en-US";
    if (/\b(hola|gracias|por favor|que|como)\b/.test(t) && /[ñ¡¿]/.test(texto)) return "es-ES";
    if (/\b(bonjour|merci|comment)\b/.test(t)) return "fr-FR";
    if (/\b(hallo|danke|wie)\b/.test(t)) return "de-DE";
    if (/\b(ciao|grazie|come)\b/.test(t)) return "it-IT";
    return "pt-BR";
  }
  function traduzirFrase(chave, codigo) {
    var f = FRASES[semAcento(chave).trim()];
    return f ? (f[codigo] || f["pt-BR"]) : String(chave || "");
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { interpretar: interpretar, COMANDO_KOD: COMANDO_KOD,
                       IDIOMAS: IDIOMAS, detectarIdioma: detectarIdioma, traduzirFrase: traduzirFrase, FUNCAO: FUNCAO, VOZES: VOZES, vozDe: vozDe, configuracaoDasVozes: configuracaoDasVozes };
    return;
  }
  if (typeof window === "undefined" || window.KOnversaIdiomas) return;
  window.KOnversaIdiomas = { interpretar: interpretar, comando: COMANDO_KOD };

  var scriptAtual = document.currentScript;
  var urlDesteArquivo = scriptAtual && scriptAtual.src
    ? scriptAtual.src
    : "https://korvil-app.github.io/konversa/idiomas/idiomas.js";

  function carregarPlugin(pronto) {
    if (window.KonectorPlugin) return pronto();
    var s = document.createElement("script");
    s.src = PLUGIN_URL; s.onload = pronto; s.onerror = pronto;
    document.head.appendChild(s);
  }

  // Cada IA fala com a voz dela também nos idiomas: voz do aparelho
  // que combina com o idioma e o gênero, altura e velocidade próprias,
  // ou a personalização salva no aparelho (a mesma da função de voz,
  // principalmente a voz do KORVIL aplicada no Kai).
  function falar(texto, idioma, quem) {
    try {
      var nome = quem && VOZES[quem] ? quem : "K-ONVERSA";
      var cfg = vozDe(nome);
      var u = new SpeechSynthesisUtterance(texto);
      u.lang = idioma || "pt-BR";
      u.pitch = cfg.pitch;
      u.rate = cfg.rate;
      var vozAparelho = escolherVozDoAparelho(nome, u.lang);
      if (vozAparelho) u.voice = vozAparelho;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  // GRAVADOR DE TOM DE VOZ: grava pelo microfone, deixa ouvir a
  // gravação, analisa a altura/tom aproximado (Hz) e a velocidade da
  // fala no navegador, e usa isso para personalizar a voz da IA
  // escolhida — até com a própria voz do KORVIL, principalmente no
  // Kai. Limite honesto: mudar o tom e personalizar altura/velocidade
  // funciona no navegador sem instalar nada; clonar a voz de verdade,
  // idêntica, precisa de API/modelo de voz externo conectado depois.
  var gravacao = { stream: null, recorder: null, pedacos: [],
                   url: null, audioCtx: null, analyser: null,
                   amostrasHz: [], picos: 0, inicio: 0, timer: null };
  function alturaAproximada(buf, taxa) {
    // Autocorrelação simples: acha o período dominante da voz.
    var tamanho = buf.length, rms = 0, i, j;
    for (i = 0; i < tamanho; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / tamanho);
    if (rms < 0.01) return 0;
    var minPeriodo = Math.floor(taxa / 400);
    var maxPeriodo = Math.floor(taxa / 60);
    var melhor = -1, melhorValor = 0;
    for (var periodo = minPeriodo; periodo <= maxPeriodo; periodo++) {
      var soma = 0;
      for (j = 0; j + periodo < tamanho; j++)
        soma += buf[j] * buf[j + periodo];
      if (soma > melhorValor) { melhorValor = soma; melhor = periodo; }
    }
    return melhor > 0 ? taxa / melhor : 0;
  }
  function comecarGravacaoTom(aoTerminar) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      aoTerminar(null, "Este navegador não libera o microfone aqui.");
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      gravacao.stream = stream;
      gravacao.pedacos = []; gravacao.amostrasHz = [];
      gravacao.picos = 0; gravacao.inicio = Date.now();
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        gravacao.audioCtx = new Ctx();
        var fonte = gravacao.audioCtx.createMediaStreamSource(stream);
        gravacao.analyser = gravacao.audioCtx.createAnalyser();
        gravacao.analyser.fftSize = 2048;
        fonte.connect(gravacao.analyser);
        var buf = new Float32Array(gravacao.analyser.fftSize);
        var ultimoPico = 0;
        gravacao.timer = setInterval(function () {
          gravacao.analyser.getFloatTimeDomainData(buf);
          var hz = alturaAproximada(buf, gravacao.audioCtx.sampleRate);
          if (hz >= 60 && hz <= 400) gravacao.amostrasHz.push(hz);
          var pico = 0;
          for (var i = 0; i < buf.length; i++)
            pico = Math.max(pico, Math.abs(buf[i]));
          if (pico > 0.15 && ultimoPico <= 0.15) gravacao.picos++;
          ultimoPico = pico;
        }, 80);
      } catch (e) {}
      try {
        gravacao.recorder = new MediaRecorder(stream);
        gravacao.recorder.ondataavailable = function (ev) {
          if (ev.data && ev.data.size) gravacao.pedacos.push(ev.data);
        };
        gravacao.recorder.onstop = function () {
          if (gravacao.url) URL.revokeObjectURL(gravacao.url);
          gravacao.url = URL.createObjectURL(
            new Blob(gravacao.pedacos, { type: "audio/webm" }));
        };
        gravacao.recorder.start();
      } catch (e) { gravacao.recorder = null; }
      aoTerminar(true);
    }).catch(function () {
      aoTerminar(null, "Microfone não permitido. Permita o microfone e tente de novo.");
    });
  }
  function pararGravacaoTom() {
    if (gravacao.timer) clearInterval(gravacao.timer);
    if (gravacao.recorder) { try { gravacao.recorder.stop(); } catch (e) {} }
    if (gravacao.stream)
      gravacao.stream.getTracks().forEach(function (t) { t.stop(); });
    if (gravacao.audioCtx) { try { gravacao.audioCtx.close(); } catch (e) {} }
    var segundos = Math.max(1, (Date.now() - gravacao.inicio) / 1000);
    var hz = gravacao.amostrasHz.slice().sort(function (a, b) {
      return a - b;
    });
    var mediana = hz.length ? hz[Math.floor(hz.length / 2)] : 0;
    // Altura aproximada vira pitch; picos de fala por segundo viram
    // velocidade aproximada. Sem instalar nada, sem modelo.
    var pitch = mediana
      ? Math.min(1.6, Math.max(0.5, mediana / 140)) : 1;
    var silabasPorSegundo = gravacao.picos / segundos;
    var rate = Math.min(1.3, Math.max(0.75,
      0.8 + silabasPorSegundo * 0.08));
    return { hz: Math.round(mediana), pitch: Math.round(pitch * 100) / 100,
             rate: Math.round(rate * 100) / 100, segundos: segundos };
  }


  function montarTela() {
    var caixa = document.createElement("div");
    caixa.id = "k-onversa-idiomas";
    caixa.style.cssText = "position:fixed;inset:auto 8px 8px 8px;" +
      "z-index:2147483646;background:#04120a;color:#eafff1;" +
      "border:2px solid #22c55e;border-radius:16px;padding:12px;" +
      "font-family:system-ui,Arial,sans-serif;max-height:70vh;overflow:auto;" +
      "box-shadow:0 0 18px rgba(34,197,94,.55)";
    caixa.innerHTML =
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
      '<strong style="color:#22c55e">K-ONVERSA — idiomas</strong>' +
      '<label><input id="koi-externo" type="checkbox"> modo externo (limitado)</label>' +
      '<button id="koi-baixar" type="button">Baixar arquivo completo</button>' +
      '<button id="koi-copiar" type="button">Copiar todo o código do arquivo completo</button>' +
      "</div>" +
      '<div id="koi-comando" style="color:#35b6ff;margin-top:8px"></div>' +
      '<label>Idioma <select id="koi-idioma"></select></label>' +
            '<input id="koi-campo" type="text" style="width:100%;margin-top:8px" placeholder="Escreva olá, obrigado, ou qualquer texto">' +
            '<button id="koi-falar" type="button">Falar neste idioma</button>' +
            '<button id="koi-detectar" type="button">Detectar idioma</button>' +
            '<div id="koi-saida" style="margin-top:8px;white-space:pre-wrap"></div>' +
            '<div style="margin-top:10px;border-top:1px solid #22c55e;padding-top:8px">' +
            '<strong style="color:#22c55e">Voz de cada IA — personalizar</strong>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px">' +
            '<select id="koi-voz-ia"></select>' +
            '<button id="koi-voz-ouvir" type="button">Ouvir a voz dela</button>' +
            '<button id="koi-voz-todas" type="button">Ouvir todas</button></div>' +
            '<label style="display:block;margin-top:6px">Tom (mais grave ← → mais agudo) ' +
            '<input id="koi-voz-pitch" type="range" min="0.5" max="1.6" step="0.01"></label>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">' +
      '<label>Gênero da voz <select id="koi-voz-genero">' +
      '<option value="masculina">masculina</option>' +
      '<option value="feminina">feminina</option></select></label>' +
      '<label>Idade da voz <select id="koi-voz-idade">' +
      '<option value="crianca">criança</option>' +
      '<option value="jovem">jovem</option>' +
      '<option value="adulto" selected>adulto</option>' +
      '<option value="idoso">idoso</option></select></label>' +
      '<label>Tipo de voz <select id="koi-voz-tipo">' +
      '<option value="natural">natural</option>' +
      '<option value="grave">grave</option>' +
      '<option value="aguda">aguda</option>' +
      '<option value="suave">suave</option>' +
      '<option value="forte">forte</option>' +
      '<option value="robotica">robótica</option>' +
      '<option value="personalizada">personalizada (tom gravado)</option>' +
      '</select></label></div>' +
      '<label style="display:block">Velocidade ' +
            '<input id="koi-voz-rate" type="range" min="0.7" max="1.3" step="0.01"></label>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">' +
            '<button id="koi-gravar-tom" type="button">Gravar meu tom de voz</button>' +
            '<button id="koi-parar-gravacao" type="button">Parar gravação</button>' +
            '<button id="koi-ouvir-gravacao" type="button">Ouvir a gravação</button>' +
            '<button id="koi-salvar-voz" type="button">Salvar personalização</button>' +
            '<button id="koi-restaurar-voz" type="button">Restaurar voz dela</button></div>' +
            '<div id="koi-voz-info" style="margin-top:6px"></div>' +
      '<div style="margin-top:8px"><strong>Modelos prontos — toque para escolher e editar:</strong>' +
      '<div id="koi-modelos" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"></div></div>' +

      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px">' +
      '<label>Som de ambiente <select id="koi-ambiente">' +
      '<option value="nenhum">nenhum</option><option value="chuva">chuva</option>' +
      '<option value="vento">vento</option><option value="mar">mar</option>' +
      '<option value="fogo">fogo</option><option value="noite">noite</option>' +
      '<option value="floresta">floresta</option></select></label>' +
      '<button id="koi-ambiente-ligar" type="button">Ligar som de ambiente</button>' +
      '<button id="koi-ambiente-parar" type="button">Parar som</button>' +
      '<button id="koi-baixar-config" type="button">Baixar configuração das vozes (para o repositório)</button>' +
      '</div>' +

            '<div style="margin-top:6px;opacity:.85">Mudar o tom e personalizar ' +
            'altura/velocidade funciona aqui, sem instalar nada, com as vozes que ' +
            'o aparelho já tem. Clonar a voz de verdade, idêntica, precisa de ' +
            'API/modelo de voz externo conectado depois.</div></div>';
    document.body.appendChild(caixa);
    // Telas em conjunto: cada função sobe um pouco para não cobrir a outra.
    caixa.style.bottom = (8 + (document.querySelectorAll(
      '[id^="k-onversa-"]').length - 1) * 52) + "px";
    return caixa;
  }

  function iniciar() {
    var caixa = montarTela();
    var el = function (id) { return caixa.querySelector("#" + id); };
    el("koi-comando").textContent = COMANDO_KOD;

    function ativarKonector(linhaKod) {
      var campo = el("koi-campo");
      if (campo) {
        campo.value = linhaKod;
        campo.dispatchEvent(new Event("input", { bubbles: true }));
        if (window.KonectorPlugin && window.KonectorPlugin.analisar) {
          try { window.KonectorPlugin.analisar(campo); } catch (e) {}
        }
      }
    }

    el("koi-baixar").addEventListener("click", function () {
      var a = document.createElement("a");
      a.href = urlDesteArquivo; a.download = "idiomas.js"; a.click();
    });
    el("koi-copiar").addEventListener("click", function () {
      fetch(urlDesteArquivo).then(function (r) { return r.text(); })
        .then(function (codigo) {
          if (navigator.clipboard) navigator.clipboard.writeText(codigo);
        }).catch(function () {});
    });

    var sel = el("koi-idioma");
    IDIOMAS.forEach(function (i) { var o = document.createElement("option"); o.value = i.codigo; o.textContent = i.nome; sel.appendChild(o); });
    el("koi-falar").addEventListener("click", function () {
      var texto = el("koi-campo").value.trim() || "ola";
      var dito = traduzirFrase(texto, sel.value);
      el("koi-saida").textContent = sel.value + ": " + dito;
      ativarKonector(interpretar(texto).linhaKod);
      falar(dito, sel.value, el("koi-voz-ia").value);
    });
    el("koi-detectar").addEventListener("click", function () {
      var texto = el("koi-campo").value.trim();
      el("koi-saida").textContent = "Idioma detectado: " + detectarIdioma(texto);
    });
    // Personalização de voz de cada IA (Kai já escolhido, para aplicar
    // principalmente nele a voz do KORVIL), salva no aparelho e
    // compartilhada com a função de voz.
    window.KOnversaIdiomas.vozes = VOZES;
    window.KOnversaIdiomas.vozDe = vozDe;
    window.KOnversaIdiomas.falar = falar;
    (function ligarControlesDeVoz() {
      var sel = el("koi-voz-ia");
      IAS.concat(SETORES).forEach(function (nome) {
        var o = document.createElement("option");
        o.value = nome; o.textContent = nome; sel.appendChild(o);
      });
      sel.value = "Kai";
      function mostrarCfg() {
        var cfg = vozDe(sel.value);
        el("koi-voz-pitch").value = cfg.pitch;
        el("koi-voz-rate").value = cfg.rate;
        var selAmb = el("koi-ambiente");
        if (selAmb) selAmb.value = cfg.ambiente;
        el("koi-voz-info").textContent = sel.value + ": voz " + cfg.genero +
          ", tom " + cfg.pitch + ", velocidade " + cfg.rate +
          (cfg.personalizada
            ? " (personalizada, salva neste aparelho)" : "");
      }
      sel.addEventListener("change", mostrarCfg);
      mostrarCfg();
      el("koi-voz-ouvir").addEventListener("click", function () {
        falar(sel.value + " aqui, chefe. Esta é a minha voz.",
          el("koi-idioma").value, sel.value);
      });
      el("koi-voz-todas").addEventListener("click", function () {
        IAS.concat(SETORES).forEach(function (nome) {
          var cfg = vozDe(nome);
          try {
            var u = new SpeechSynthesisUtterance(nome + " aqui, chefe.");
            u.lang = "pt-BR"; u.pitch = cfg.pitch; u.rate = cfg.rate;
            var v = escolherVozDoAparelho(nome, "pt-BR");
            if (v) u.voice = v;
            window.speechSynthesis.speak(u);
          } catch (e) {}
        });
      });
      function aplicarSliders() {
        salvarVozPersonalizada(sel.value,
          parseFloat(el("koi-voz-pitch").value),
          parseFloat(el("koi-voz-rate").value), "manual");
        mostrarCfg();
      }
      el("koi-voz-pitch").addEventListener("change", aplicarSliders);
      el("koi-voz-rate").addEventListener("change", aplicarSliders);
      el("koi-salvar-voz").addEventListener("click", function () {
        aplicarSliders();
        falar(sel.value + " aqui, chefe. Esta é a minha voz.",
          "pt-BR", sel.value);
      });
      el("koi-restaurar-voz").addEventListener("click", function () {
        var todas = vozesPersonalizadas();
        delete todas[sel.value];
        try {
          localStorage.setItem("korvil-vozes-personalizadas",
            JSON.stringify(todas));
        } catch (e) {}
        mostrarCfg();
      });
      el("koi-gravar-tom").addEventListener("click", function () {
        el("koi-voz-info").textContent =
          "Gravando seu tom de voz… fale normalmente, chefe, e toque em Parar gravação.";
        comecarGravacaoTom(function (ok, erro) {
          if (!ok) el("koi-voz-info").textContent = erro;
        });
      });
      el("koi-parar-gravacao").addEventListener("click", function () {
        var analise = pararGravacaoTom();
        if (!analise.hz) {
          el("koi-voz-info").textContent =
            "Não deu para analisar o tom (fala muito baixa ou curta). Tente de novo falando mais perto do microfone.";
          return;
        }
        salvarVozPersonalizada(sel.value, analise.pitch, analise.rate,
          "gravacao", analise.hz);
        mostrarCfg();
        el("koi-voz-info").textContent = "Tom analisado: altura aproximada de " +
          analise.hz + " Hz, velocidade aproximada " + analise.rate +
          ". Personalização salva para " + sel.value +
          " neste aparelho. Toque em Ouvir a voz dela para testar.";
      });
      el("koi-ouvir-gravacao").addEventListener("click", function () {
        if (gravacao.url) new Audio(gravacao.url).play();
        else el("koi-voz-info").textContent =
          "Ainda não há gravação. Toque em Gravar meu tom de voz.";
      });

      el("koi-ambiente-ligar").onclick = function () {
        var cena = el("koi-ambiente").value;
        tocarSomAmbiente(cena);
        (function (t) { el("koi-voz-info").textContent = t; })("Som de ambiente: " + cena + " (gerado no navegador, sem baixar arquivo).");
      };
      el("koi-ambiente-parar").onclick = function () { pararSomAmbiente(); };
      el("koi-ambiente").addEventListener("change", function () {
        var todas = vozesPersonalizadas();
        var atual = todas[sel.value] || { pitch: vozDe(sel.value).pitch,
          rate: vozDe(sel.value).rate, origem: "manual" };
        atual.ambiente = this.value;
        todas[sel.value] = atual;
        try { localStorage.setItem("korvil-vozes-personalizadas",
          JSON.stringify(todas)); } catch (e) {}
      });
      el("koi-baixar-config").onclick = function () {
        var texto = JSON.stringify(configuracaoDasVozes(), null, 2);
        var a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([texto],
          { type: "application/json" }));
        a.download = "vozes-personalizadas.json";
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        (function (t) { el("koi-voz-info").textContent = t; })("Configuração baixada: salvar como vozes/vozes-personalizadas.json no repositório konversa para qualquer dispositivo carregar as mesmas vozes.");
      };

      // Qualquer gênero, qualquer idade, qualquer tom, qualquer tipo:
      // personalizar literalmente cada IA, já salvando no aparelho e na
      // configuração para o arquivo do repositório (outros dispositivos).
      // Ao abrir, cada IA já vem com a voz dela salva — nunca volta a
      // voz errada.
      function salvarEscolhas() {
        var todas = vozesPersonalizadas();
        var atual = todas[sel.value] || {};
        atual.pitch = parseFloat(el("koi-voz-pitch").value);
        atual.rate = parseFloat(el("koi-voz-rate").value);
        atual.genero = el("koi-voz-genero").value;
        atual.idade = el("koi-voz-idade").value;
        atual.tipoDeVoz = el("koi-voz-tipo").value;
        atual.origem = atual.origem || "manual";
        todas[sel.value] = atual;
        try { localStorage.setItem("korvil-vozes-personalizadas",
          JSON.stringify(todas)); } catch (e) {}
      }
      function mostrarEscolhas() {
        var salva = vozesPersonalizadas()[sel.value] || {};
        var doRepo = VOZES_DO_REPOSITORIO[sel.value] || {};
        el("koi-voz-genero").value =
          salva.genero || doRepo.genero || vozDe(sel.value).genero;
        el("koi-voz-idade").value = salva.idade || doRepo.idade || "adulto";
        el("koi-voz-tipo").value =
          salva.tipoDeVoz || "natural";
      }
      sel.addEventListener("change", mostrarEscolhas);
      mostrarEscolhas();
      el("koi-voz-genero").addEventListener("change", function () {
        salvarEscolhas(); mostrarCfg();
      });
      el("koi-voz-tipo").addEventListener("change", function () {
        var ajustes = { grave: -0.25, aguda: 0.25, suave: 0.08,
                         forte: -0.12, robotica: 0, natural: 0,
                         personalizada: 0 };
        var base = (VOZES[sel.value] || VOZES["K-ONVERSA"]).pitch;
        el("koi-voz-pitch").value = Math.min(1.6, Math.max(0.5,
          base + (ajustes[this.value] || 0)));
        salvarEscolhas(); mostrarCfg();
      });
      el("koi-voz-idade").addEventListener("change", function () {
        var idades = { crianca: [0.35, 0.05], jovem: [0.15, 0.02],
                        adulto: [0, 0], idoso: [-0.2, -0.12] };
        var base = VOZES[sel.value] || VOZES["K-ONVERSA"];
        var ajuste = idades[this.value] || [0, 0];
        el("koi-voz-pitch").value = Math.min(1.6, Math.max(0.5,
          base.pitch + ajuste[0]));
        el("koi-voz-rate").value = Math.min(1.3, Math.max(0.7,
          base.rate + ajuste[1]));
        salvarEscolhas(); mostrarCfg();
      });

      // MODELOS PRONTOS: um modelo para cada IA, já editado (gênero, tom,
      // velocidade, idade, tipo e ambiente). Ele só escolhe: tocar no
      // modelo seleciona aquela IA, mostra a configuração dela, ouve a
      // voz dela e deixa editar tudo nos controles acima, já salvando.
      (function montarModelos() {
        var grade = el("koi-modelos");
        IAS.concat(SETORES).forEach(function (nome) {
          var b = document.createElement("button");
          b.type = "button";
          b.textContent = "Modelo voz " + nome;
          b.onclick = function () {
            sel.value = nome;
            mostrarCfg(); mostrarEscolhas();
            var selAmb = el("koi-ambiente");
            if (selAmb) selAmb.value = vozDe(nome).ambiente;
            falar(nome + " aqui, chefe. Esta é a minha voz.", "pt-BR", nome);
          };
          grade.appendChild(b);
        });
      })();
      carregarVozesDoRepositorio(urlDesteArquivo, function () {
        mostrarCfg(); mostrarEscolhas();
        el("koi-ambiente").value = vozDe(sel.value).ambiente;
      });
    })();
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
