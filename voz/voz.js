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
// Com o endereço do Worker do Cloudflare configurado na página, o pedido
// vai para ele: a IA chamada usa a API dela (chave guardada como secret no
// Cloudflare, pelo nome dela, nunca nesta página) e as outras APIs entram
// em conjunto como reserva, respondendo de verdade, falando e escrevendo.
// Sem Worker, continua offline/interno com os conteúdos que já tem.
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
    module.exports = { interpretar: interpretar, reconhecerNomes: reconhecerNomes, normalizar: semAcento, COMANDO_KOD: COMANDO_KOD, VOZES: VOZES, vozDe: vozDe, configuracaoDasVozes: configuracaoDasVozes };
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
      '<button id="kov-enviar" type="button" style="margin-top:8px">Enviar o que escrevi</button>' +
      '<div id="kov-transcricao" style="margin-top:8px"></div>' +
      '<div id="kov-entendido" style="margin-top:8px"></div>' +
      '<div id="kov-resposta" style="margin-top:8px"></div>' +
      '<input id="kov-worker" type="url" style="width:100%;margin-top:8px" ' +
      'placeholder="endereço do Worker (Cloudflare) — vazio usa o korvil-konector">' +
      '<input id="kov-codigo" type="password" autocomplete="off" style="width:100%;margin-top:8px" ' +
      'placeholder="seu código de acesso (só nesta tela, nunca salvo)">' +
      '<div style="margin-top:10px;border-top:1px solid #22c55e;padding-top:8px">' +
      '<strong style="color:#22c55e">Voz de cada IA — personalizar</strong>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px">' +
      '<select id="kov-voz-ia"></select>' +
      '<button id="kov-voz-ouvir" type="button">Ouvir a voz dela</button>' +
      '<button id="kov-voz-todas" type="button">Ouvir todas</button>' +
      '</div>' +
      '<label style="display:block;margin-top:6px">Tom (mais grave ← → mais agudo) ' +
      '<input id="kov-voz-pitch" type="range" min="0.5" max="1.6" step="0.01"></label>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">' +
      '<label>Gênero da voz <select id="kov-voz-genero">' +
      '<option value="masculina">masculina</option>' +
      '<option value="feminina">feminina</option></select></label>' +
      '<label>Idade da voz <select id="kov-voz-idade">' +
      '<option value="crianca">criança</option>' +
      '<option value="jovem">jovem</option>' +
      '<option value="adulto" selected>adulto</option>' +
      '<option value="idoso">idoso</option></select></label>' +
      '<label>Tipo de voz <select id="kov-voz-tipo">' +
      '<option value="natural">natural</option>' +
      '<option value="grave">grave</option>' +
      '<option value="aguda">aguda</option>' +
      '<option value="suave">suave</option>' +
      '<option value="forte">forte</option>' +
      '<option value="robotica">robótica</option>' +
      '<option value="personalizada">personalizada (tom gravado)</option>' +
      '</select></label></div>' +
      '<label style="display:block">Velocidade ' +
      '<input id="kov-voz-rate" type="range" min="0.7" max="1.3" step="0.01"></label>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">' +
      '<button id="kov-gravar-tom" type="button">Gravar meu tom de voz</button>' +
      '<button id="kov-parar-gravacao" type="button">Parar gravação</button>' +
      '<button id="kov-ouvir-gravacao" type="button">Ouvir a gravação</button>' +
      '<button id="kov-salvar-voz" type="button">Salvar personalização</button>' +
      '<button id="kov-restaurar-voz" type="button">Restaurar voz dela</button>' +
      '</div>' +
      '<div id="kov-voz-info" style="margin-top:6px"></div>' +
      '<div style="margin-top:8px"><strong>Modelos prontos — toque para escolher e editar:</strong>' +
      '<div id="kov-modelos" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"></div></div>' +

      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px">' +
      '<label>Som de ambiente <select id="kov-ambiente">' +
      '<option value="nenhum">nenhum</option><option value="chuva">chuva</option>' +
      '<option value="vento">vento</option><option value="mar">mar</option>' +
      '<option value="fogo">fogo</option><option value="noite">noite</option>' +
      '<option value="floresta">floresta</option></select></label>' +
      '<button id="kov-ambiente-ligar" type="button">Ligar som de ambiente</button>' +
      '<button id="kov-ambiente-parar" type="button">Parar som</button>' +
      '<button id="kov-baixar-config" type="button">Baixar configuração das vozes (para o repositório)</button>' +
      '</div>' +

      '<div style="margin-top:6px;opacity:.85">Mudar o tom e personalizar ' +
      'altura/velocidade funciona aqui, sem instalar nada, com as vozes que ' +
      'o aparelho já tem. Clonar a voz de verdade, idêntica, precisa de ' +
      'API/modelo de voz externo conectado depois.</div>' +
      '</div>';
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
      falar(resposta, entendido.direcionadoPara || "K-ONVERSA");
      return resposta;
    }

    // Online real: se houver endereço do Worker (Cloudflare) configurado
    // na página, o pedido vai para ele, a IA chamada usa a API dela (e as
    // outras em conjunto como reserva) e a resposta real é falada e
    // mostrada. Sem Worker, continua offline com os conteúdos internos.
    // O endereço fica guardado só neste aparelho; nenhuma chave na página.
    function enderecoWorker() {
      var campo = el("kov-worker");
      var url = (campo && campo.value || "").trim().replace(/\/$/, "");
      try {
        if (url) localStorage.setItem("korvil-worker-url", url);
        else url = localStorage.getItem("korvil-worker-url") || "";
        if (campo && !campo.value && url) campo.value = url;
        if (!url) url = "https://korvil-konector.korvil-sok.workers.dev";
      } catch (e) {}
      return url;
    }

    function processar(texto) {
      var entendido = interpretar(texto);
      ativarKonector(entendido.linhaKod);
      var worker = enderecoWorker();
      if (!worker || el("kov-externo").checked) return responder(entendido);
      mostrar("kov-resposta", "K-ONVERSA: chamando " +
        (entendido.direcionadoPara || "K-ONVERSA") + " pelo Cloudflare...");
      var codigoAcesso = (el("kov-codigo") && el("kov-codigo").value || "").trim() ||
        (document.getElementById("km-codigo") &&
         document.getElementById("km-codigo").value || "").trim();
      var chamarRota = function (rota, corpo) {
        return fetch(worker + rota, { method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(corpo) }).then(function (r) { return r.json(); });
      };
      // K-ONVERSA primeiro no grátis do Cloudflare (/gratis); se a cota
      // acabar ou a rota ainda não estiver no ar, cai na união (/conversar).
      return chamarRota("/gratis", { codigo: codigoAcesso, ia: "konversa",
          funcao: "dialogo-rapido", texto: texto })
        .then(function (d) {
          if (d && d.resposta) return d;
          return chamarRota("/conversar", { codigo: codigoAcesso,
            ia: entendido.direcionadoPara || "konversa", texto: texto });
        })
        .catch(function () {
          return chamarRota("/conversar", { codigo: codigoAcesso,
            ia: entendido.direcionadoPara || "konversa", texto: texto });
        })
        .then(function (d) {
          if (!d || !d.resposta) throw new Error("sem resposta");
          mostrar("kov-entendido", "Entendido: " + entendido.linhaKod +
            (d.apiUsada && d.apiUsada !== d.ia
              ? " · API reserva de " + d.apiUsada + " em conjunto" : ""));
          mostrar("kov-resposta", (d.ia || "K-ONVERSA") + ": " + d.resposta);
          falar(d.resposta, d.ia || entendido.direcionadoPara || "K-ONVERSA");
          return d.resposta;
        })
        .catch(function () { return responder(entendido); });
    }

    // Boca da K-ONVERSA: cada IA chamada responde com a voz dela — voz
    // do aparelho que combina, altura e velocidade próprias, ou a
    // personalização salva (principalmente a voz do KORVIL no Kai).
    function falar(texto, quem, enfileirar) {
      if (!("speechSynthesis" in window)) return;
      try { window.speechSynthesis.resume(); } catch (e) {}
      if (!enfileirar) window.speechSynthesis.cancel();
      var nome = quem && VOZES[quem] ? quem : "K-ONVERSA";
      var cfg = vozDe(nome);
      var fala = new SpeechSynthesisUtterance(texto);
      fala.lang = "pt-BR";
      fala.pitch = cfg.pitch;
      fala.rate = cfg.rate;
      var vozAparelho = escolherVozDoAparelho(nome, "pt-BR");
      if (vozAparelho) fala.voice = vozAparelho;
      fala.onend = function () { falandoAgora = false; };
      fala.onerror = function () { falandoAgora = false; };
      // Depois do cancel, falar no mesmo instante faz o Chrome do
      // Android engolir a fala; uma espera curta resolve.
      setTimeout(function () {
        try { window.speechSynthesis.resume(); } catch (e) {}
        window.speechSynthesis.speak(fala);
      }, enfileirar ? 0 : 80);
    }
    function testarVoz(nome) {
      var cfg = vozDe(nome);
      mostrar("kov-voz-info", nome + ": voz " + cfg.genero +
        ", tom " + cfg.pitch + ", velocidade " + cfg.rate +
        (cfg.personalizada ? " (personalizada, salva neste aparelho)" : ""));
      falar(nome + " aqui, chefe. Esta é a minha voz.", nome);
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
      rec.continuous = false; // no Android, continuous trava/duplica; reinicia no onend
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
            falar(nome + " aqui, chefe." + (idx === 0 ? " Pode falar." : ""),
              nome === "Todas" ? "KORVIL" : nome, idx > 0);
          });
          setTimeout(function () { falandoAgora = false; }, 3500);
          return;
        }
        processar(texto);
      };
      rec.onerror = function (ev) {
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
          standBy = false;
          mostrar("kov-transcricao",
            "Microfone bloqueado para esta página. Toque no cadeado/" +
            "ícone ao lado do endereço, permita o microfone e toque " +
            "em Falar de novo. Ou escreva no campo e toque em Enviar.");
        } else if (ev.error === "audio-capture") {
          standBy = false;
          mostrar("kov-transcricao",
            "Nenhum microfone encontrado neste aparelho. " +
            "Escreva no campo e toque em Enviar.");
        } else if (ev.error !== "no-speech" && ev.error !== "aborted") {
          mostrar("kov-transcricao",
            "K-LONE não conseguiu ouvir (" + ev.error +
            "). Toque em Falar para tentar de novo.");
        }
      };
      rec.onend = function () {
        ouvindo = null;
        if (standBy) {
          // Espera curta: reiniciar no mesmo instante gera loop de
          // erro e o botão Falar parece morto.
          setTimeout(function () {
            if (standBy && !ouvindo) iniciarEscuta();
          }, 600);
        }
      };
      try { rec.start(); } catch (e) { ouvindo = null; return false; }
      return true;
    }
    el("kov-falar").onclick = function () {
      standBy = true;
      if ("speechSynthesis" in window) {
        try { window.speechSynthesis.resume(); } catch (e) {}
      }
      if (ouvindo) {
        mostrar("kov-transcricao",
          "Já estou escutando, chefe. Pode falar.");
        return;
      }
      if (iniciarEscuta()) {
        mostrar("kov-transcricao",
          "Escutando… fale agora, chefe. Chame pelo nome ou peça direto.");
      }
    };
    el("kov-parar").onclick = function () {
      standBy = false;
      if (ouvindo) { try { ouvindo.stop(); } catch (e) {} ouvindo = null; }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      mostrar("kov-transcricao", "Parado.");
    };
    // Não auto-inicia sem toque: o navegador bloqueia o microfone sem
    // gesto do usuário e a escuta entrava em loop de erro, deixando o
    // botão Falar sem efeito. Toque em Falar uma vez; depois fica em
    // stand-by escutando e reiniciando sozinha.
    standBy = false;
    mostrar("kov-transcricao",
      "Toque em Falar e permita o microfone. Ou escreva no campo " +
      "abaixo e toque em Enviar o que escrevi.");

    el("kov-enviar").onclick = function () {
      var campo = el("kov-campo");
      if (campo.value.trim()) {
        processar(campo.value.replace(/^K-\s*/, "").replace(/\s*K-$/, ""));
      } else {
        mostrar("kov-transcricao", "Escreva algo no campo primeiro, chefe.");
      }
    };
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
        if (!standBy && !ouvindo) mostrar("kov-transcricao",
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
    window.KOnversaVoz.vozes = VOZES;
    window.KOnversaVoz.vozDe = vozDe;
    window.KOnversaVoz.testarVoz = testarVoz;
    window.KOnversaVoz.salvarVozPersonalizada = salvarVozPersonalizada;

    // Tela de personalização: escolher a IA (Kai já vem escolhido, para
    // aplicar principalmente nele a voz do KORVIL), ouvir, mudar o tom,
    // gravar o tom pelo microfone e salvar no aparelho.
    (function ligarControlesDeVoz() {
      var sel = el("kov-voz-ia");
      IAS.concat(SETORES).forEach(function (nome) {
        var o = document.createElement("option");
        o.value = nome; o.textContent = nome; sel.appendChild(o);
      });
      sel.value = "Kai";
      function mostrarCfg() {
        var cfg = vozDe(sel.value);
        el("kov-voz-pitch").value = cfg.pitch;
        el("kov-voz-rate").value = cfg.rate;
        var selAmb = el("kov-ambiente");
        if (selAmb) selAmb.value = cfg.ambiente;
        mostrar("kov-voz-info", sel.value + ": voz " + cfg.genero +
          ", tom " + cfg.pitch + ", velocidade " + cfg.rate +
          (cfg.personalizada
            ? " (personalizada, salva neste aparelho)" : ""));
      }
      sel.addEventListener("change", mostrarCfg);
      mostrarCfg();
      el("kov-voz-ouvir").onclick = function () { testarVoz(sel.value); };
      el("kov-voz-todas").onclick = function () {
        IAS.concat(SETORES).forEach(function (nome, idx) {
          falar(nome + " aqui, chefe.", nome, idx > 0);
        });
      };
      function aplicarSliders() {
        salvarVozPersonalizada(sel.value,
          parseFloat(el("kov-voz-pitch").value),
          parseFloat(el("kov-voz-rate").value), "manual");
        mostrarCfg();
      }
      el("kov-voz-pitch").addEventListener("change", aplicarSliders);
      el("kov-voz-rate").addEventListener("change", aplicarSliders);
      el("kov-salvar-voz").onclick = function () {
        aplicarSliders(); testarVoz(sel.value);
      };
      el("kov-restaurar-voz").onclick = function () {
        var todas = vozesPersonalizadas();
        delete todas[sel.value];
        try {
          localStorage.setItem("korvil-vozes-personalizadas",
            JSON.stringify(todas));
        } catch (e) {}
        mostrarCfg();
      };
      el("kov-gravar-tom").onclick = function () {
        mostrar("kov-voz-info",
          "Gravando seu tom de voz… fale normalmente, chefe, e toque em Parar gravação.");
        comecarGravacaoTom(function (ok, erro) {
          if (!ok) mostrar("kov-voz-info", erro);
        });
      };
      el("kov-parar-gravacao").onclick = function () {
        var analise = pararGravacaoTom();
        if (!analise.hz) {
          mostrar("kov-voz-info",
            "Não deu para analisar o tom (fala muito baixa ou curta). Tente de novo falando mais perto do microfone.");
          return;
        }
        salvarVozPersonalizada(sel.value, analise.pitch, analise.rate,
          "gravacao", analise.hz);
        mostrarCfg();
        mostrar("kov-voz-info", "Tom analisado: altura aproximada de " +
          analise.hz + " Hz, velocidade aproximada " + analise.rate +
          ". Personalização salva para " + sel.value +
          " neste aparelho. Toque em Ouvir a voz dela para testar.");
      };
      el("kov-ouvir-gravacao").onclick = function () {
        if (gravacao.url) new Audio(gravacao.url).play();
        else mostrar("kov-voz-info", "Ainda não há gravação. Toque em Gravar meu tom de voz.");
      };

      el("kov-ambiente-ligar").onclick = function () {
        var cena = el("kov-ambiente").value;
        tocarSomAmbiente(cena);
        (function (t) { mostrar("kov-voz-info", t); })("Som de ambiente: " + cena + " (gerado no navegador, sem baixar arquivo).");
      };
      el("kov-ambiente-parar").onclick = function () { pararSomAmbiente(); };
      el("kov-ambiente").addEventListener("change", function () {
        var todas = vozesPersonalizadas();
        var atual = todas[sel.value] || { pitch: vozDe(sel.value).pitch,
          rate: vozDe(sel.value).rate, origem: "manual" };
        atual.ambiente = this.value;
        todas[sel.value] = atual;
        try { localStorage.setItem("korvil-vozes-personalizadas",
          JSON.stringify(todas)); } catch (e) {}
      });
      el("kov-baixar-config").onclick = function () {
        var texto = JSON.stringify(configuracaoDasVozes(), null, 2);
        var a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([texto],
          { type: "application/json" }));
        a.download = "vozes-personalizadas.json";
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        (function (t) { mostrar("kov-voz-info", t); })("Configuração baixada: salvar como vozes/vozes-personalizadas.json no repositório konversa para qualquer dispositivo carregar as mesmas vozes.");
      };

      // Qualquer gênero, qualquer idade, qualquer tom, qualquer tipo:
      // personalizar literalmente cada IA, já salvando no aparelho e na
      // configuração para o arquivo do repositório (outros dispositivos).
      // Ao abrir, cada IA já vem com a voz dela salva — nunca volta a
      // voz errada.
      function salvarEscolhas() {
        var todas = vozesPersonalizadas();
        var atual = todas[sel.value] || {};
        atual.pitch = parseFloat(el("kov-voz-pitch").value);
        atual.rate = parseFloat(el("kov-voz-rate").value);
        atual.genero = el("kov-voz-genero").value;
        atual.idade = el("kov-voz-idade").value;
        atual.tipoDeVoz = el("kov-voz-tipo").value;
        atual.origem = atual.origem || "manual";
        todas[sel.value] = atual;
        try { localStorage.setItem("korvil-vozes-personalizadas",
          JSON.stringify(todas)); } catch (e) {}
      }
      function mostrarEscolhas() {
        var salva = vozesPersonalizadas()[sel.value] || {};
        var doRepo = VOZES_DO_REPOSITORIO[sel.value] || {};
        el("kov-voz-genero").value =
          salva.genero || doRepo.genero || vozDe(sel.value).genero;
        el("kov-voz-idade").value = salva.idade || doRepo.idade || "adulto";
        el("kov-voz-tipo").value =
          salva.tipoDeVoz || "natural";
      }
      sel.addEventListener("change", mostrarEscolhas);
      mostrarEscolhas();
      el("kov-voz-genero").addEventListener("change", function () {
        salvarEscolhas(); mostrarCfg();
      });
      el("kov-voz-tipo").addEventListener("change", function () {
        var ajustes = { grave: -0.25, aguda: 0.25, suave: 0.08,
                         forte: -0.12, robotica: 0, natural: 0,
                         personalizada: 0 };
        var base = (VOZES[sel.value] || VOZES["K-ONVERSA"]).pitch;
        el("kov-voz-pitch").value = Math.min(1.6, Math.max(0.5,
          base + (ajustes[this.value] || 0)));
        salvarEscolhas(); mostrarCfg();
      });
      el("kov-voz-idade").addEventListener("change", function () {
        var idades = { crianca: [0.35, 0.05], jovem: [0.15, 0.02],
                        adulto: [0, 0], idoso: [-0.2, -0.12] };
        var base = VOZES[sel.value] || VOZES["K-ONVERSA"];
        var ajuste = idades[this.value] || [0, 0];
        el("kov-voz-pitch").value = Math.min(1.6, Math.max(0.5,
          base.pitch + ajuste[0]));
        el("kov-voz-rate").value = Math.min(1.3, Math.max(0.7,
          base.rate + ajuste[1]));
        salvarEscolhas(); mostrarCfg();
      });

      // MODELOS PRONTOS: um modelo para cada IA, já editado (gênero, tom,
      // velocidade, idade, tipo e ambiente). Ele só escolhe: tocar no
      // modelo seleciona aquela IA, mostra a configuração dela, ouve a
      // voz dela e deixa editar tudo nos controles acima, já salvando.
      (function montarModelos() {
        var grade = el("kov-modelos");
        IAS.concat(SETORES).forEach(function (nome) {
          var b = document.createElement("button");
          b.type = "button";
          b.textContent = "Modelo voz " + nome;
          b.onclick = function () {
            sel.value = nome;
            mostrarCfg(); mostrarEscolhas();
            var selAmb = el("kov-ambiente");
            if (selAmb) selAmb.value = vozDe(nome).ambiente;
            testarVoz(nome);
          };
          grade.appendChild(b);
        });
      })();
      carregarVozesDoRepositorio(urlDesteArquivo, function () {
        mostrarCfg(); mostrarEscolhas();
        el("kov-ambiente").value = vozDe(sel.value).ambiente;
      });
      if ("speechSynthesis" in window &&
          window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = mostrarCfg;
      }
    })();
  }

  if (document.body) iniciar();
  else document.addEventListener("DOMContentLoaded", iniciar);
})();
//
// ROTEAMENTO COMO CHAMADA — AÇÃO, EXECUÇÃO E ENTENDIMENTO:
// Não é só a voz. É várias coisas, como uma chamada: voz, comunicação
// e tudo mais, como forma de ação, execução e entendimento. O
// roteamento vale para ação/execução/entendimento em geral, não só
// comandos de voz: falado, escrito, tocado ou vindo de outra IA, tudo
// entra na mesma chamada pelo konector, todas interligadas usando
// todas as coisas quando for preciso, já com os konectores e os
// códigos KOD. Exemplos: ele fala "Kai, mostre tela monitor, mostre
// câmera, abra minha câmera" e o Kai diz para o Kor ativar a câmera;
// o Kor já está sabendo ao mesmo tempo e já ativa a câmera, o monitor
// e tudo mais. Ele fala "Kor, fala pro K-EDITOR criar uma imagem pra
// mim" e o Kor fala internamente, sem precisar falar em voz alta,
// usando a função de voz/comunicação da K-ONVERSA, para o K-EDITOR
// criar tal coisa; o K-EDITOR já está sabendo ao mesmo tempo. Cada IA
// dona da função executa sua parte e responde pelo mesmo canal, e a
// K-ONVERSA fala e mostra o resultado para ele.
// K- K-ONVERSA konector Kai Kor K-LONE K-ONVERSA K-EDITOR K-

(function(){
  "use strict";
  if (typeof window === "undefined" || window.KonectorChamada) return;
  var CANAL = "korvil-konector-chamada";
  var bc = null; try { bc = new BroadcastChannel(CANAL); } catch(e) {}
  var vistos = {}, ouvintes = [];
  var NOMES = {"genesis":"Gênesis","sok":"S.O.K.","alfa":"ALFA","kor":"Kor","core":"Kor","kbd":"K-B.D","klone":"K-LONE","clone":"K-LONE","conversa":"K-ONVERSA","konversa":"K-ONVERSA","kod":"KOD","armagedom":"Armagedom","forja":"Forja","omfome":"K-OMFOME","kai":"Kai","editor":"K-EDITOR","escrituario":"Escrituário","estrutuario":"Estrutuário","apocalipse":"Apocalipse","omega":"Ômega","loja":"K.L","kuantus":"K-UANTUS","quantus":"K-UANTUS","korvil":"KORVIL","afortunado":"K-AFORTUNADO","alma":"K-ALMA"};
  function norm(x){return String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();}
  function nomes(texto){var t=" "+norm(texto)+" ",achados=[];Object.keys(NOMES).forEach(function(n){var i=t.indexOf(" "+n+" ");if(i>=0)achados.push({i:i,nome:NOMES[n]});});achados.sort(function(a,b){return a.i-b.i;});var out=[];achados.forEach(function(a){if(out.indexOf(a.nome)<0)out.push(a.nome);});return out;}
  function interpretarChamada(texto, origem){
    var t=norm(texto), ns=nomes(texto), chamado=ns[0]||origem||"Kai";
    var relay=t.match(/\b(?:fala|diz|pede|manda|avisa)\s+(?:pro|pra|para o|para a|para)\s+([a-z0-9 ]+?)\s+(criar|fazer|abrir|mostrar|editar|gerar|ativar|ligar)\b/);
    var destino=null, acao="entender", intencao="entendimento";
    if(relay){ var dn=nomes(relay[1]); destino=dn[0]||null; }
    if(/\b(camera|monitor|tela|visao|scanner|enxergar|ver)\b/.test(t)&&/\b(mostra|mostre|mostrar|abre|abra|abrir|liga|ligar|ativa|ativar)\b/.test(t)){destino=destino||"Kor";acao="camera.abrir";intencao="acao";}
    else if(/\b(imagem|foto|desenho|arte)\b/.test(t)&&/\b(cria|criar|crie|faz|fazer|gera|gerar|edita|editar)\b/.test(t)){destino=destino||"K-EDITOR";acao="imagem.criar";intencao="execucao";}
    else if(/\b(ouve|ouvir|escuta|escutar|audicao)\b/.test(t)){destino=destino||"K-LONE";acao="ouvido.ouvir";intencao="acao";}
    else if(/\b(fala|falar|diz|dizer|responde|responder|comunica|comunicar)\b/.test(t)){destino=destino||"K-ONVERSA";acao="voz.falar";intencao="comunicacao";}
    else if(/\b(logica|calcula|calcular|dados|algoritmo)\b/.test(t)){destino=destino||"K-B.D";acao="logica.fazer";intencao="execucao";}
    else if(/\b(edita|editar|monta|montar|corta|cortar)\b/.test(t)){destino=destino||"K-EDITOR";acao="edicao.fazer";intencao="execucao";}
    else if(/\b(gera|gerar|instala|instalar|constroi|construir)\b/.test(t)){destino=destino||"Forja";acao="geracao.fazer";intencao="execucao";}
    if(!destino) destino=chamado;
    return {texto:String(texto||""),origem:chamado,chamados:ns,destino:destino,acao:acao,intencao:intencao,
      linhaKod:"K- "+chamado+" konector "+destino+" K-"};
  }
  function enviar(m){
    m=m||{}; m.id=m.id||("chamada-"+Date.now()+"-"+Math.random().toString(16).slice(2));
    m.quando=m.quando||new Date().toISOString(); m.canal=CANAL;
    vistos[m.id]=1;
    window.dispatchEvent(new CustomEvent("konector:chamada",{detail:m}));
    if(typeof document!=="undefined")document.dispatchEvent(new CustomEvent("konector:chamada",{detail:m}));
    if(bc){try{bc.postMessage(m);}catch(e){}}
    ouvintes.forEach(function(f){try{f(m);}catch(e){}});
    return m;
  }
  function receber(m){
    if(!m||!m.id||vistos[m.id])return; vistos[m.id]=1;
    ouvintes.forEach(function(f){try{f(m);}catch(e){}});
  }
  window.addEventListener("konector:chamada",function(e){receber(e.detail);});
  if(bc)bc.onmessage=function(e){receber(e.data);};
  function rotear(texto,origem){
    var r=interpretarChamada(texto,origem);
    return enviar({tipo:"chamada",origem:r.origem,destino:r.destino,acao:r.acao,
      intencao:r.intencao,texto:r.texto,linhaKod:r.linhaKod,chamados:r.chamados});
  }
  function responder(chamada,origem,texto,detalhe){
    return enviar({tipo:"resultado",origem:origem,destino:"K-ONVERSA",
      acao:(chamada&&chamada.acao)||"resultado",intencao:"comunicacao",
      texto:texto,detalhe:detalhe||{},respostaPara:chamada&&chamada.id,
      linhaKod:"K- "+origem+" konector K-ONVERSA K-"});
  }
  window.KonectorChamada={interpretar:interpretarChamada,rotear:rotear,enviar:enviar,
      responder:responder,aoReceber:function(f){ouvintes.push(f);},canal:CANAL};
})();

(function(){
  "use strict"; if(typeof window==="undefined"||!window.KonectorChamada)return;
  // A K-ONVERSA é a comunicação da chamada: fala e mostra o resultado,
  // e também roteia o que ele escrever/falar para a IA dona da função.
  window.KonectorChamada.aoReceber(function(m){
    if(m.tipo==="resultado"&&m.destino==="K-ONVERSA"){
      var caixa=document.getElementById("k-onversa-voz");
      if(caixa){var p=document.createElement("p");p.textContent=m.origem+": "+m.texto;caixa.appendChild(p);}
      if(window.KOnversaVoz&&window.KOnversaVoz.falar)window.KOnversaVoz.falar(m.texto,m.origem);
    }
    if(m.tipo==="chamada"&&m.destino==="K-ONVERSA"&&m.acao==="voz.falar"){
      if(window.KOnversaVoz&&window.KOnversaVoz.falar)window.KOnversaVoz.falar(m.texto);
    }
  });
  document.addEventListener("konector:chamado",function(e){
    if(e.detail&&e.detail.texto)window.KonectorChamada.rotear(e.detail.texto,(e.detail.chamados&&e.detail.chamados[0])||"Kai");
  });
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
