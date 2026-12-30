// Vozes das IAs — K-ONVERSA (repo konversa, pasta vozes/vozes-das-ias/).
// Tela que so abre dentro de Configuracoes especiais > Vozes das IAs
// (quem abre e o aplicativo; esta pagina e a tela dessa entrada).
// Funcao de configuracao: voz feminina ou masculina para cada uma das
// 26 IAs, sempre tentando igualar metade/metade (13/13), com painel
// editavel por IA (nome, modelo de voz, personalidade, genero, timbre,
// grave/agudo, velocidade, volume), tudo salvo automaticamente.
// A configuracao salva (localStorage, chave abaixo) e a fonte que o
// motor vozes/vozes.js le ao falar (ponte na Central de Vozes, so
// dentro do repo konversa; as outras IAs so usam a voz configurada
// aqui). Exportar/importar JSON mantido para a ponte do app nativo.
(function (global) {
  'use strict';

  var META_DE_CADA = 13; // 26 IAs = 13 masculinas + 13 femininas
  var CHAVE_LOCAL = 'korvil.vozesDasIas.v1';

  // Ordem exata da lista das IAs (mesma do menu lateral do KORVIL APP).
  // "central" = chave do perfil ja existente em vozes/vozes.json, quando tem.
  // "personalidade" = sugestao inicial coerente com a funcao primaria,
  // editavel na tela (ponto de partida, nao trava).
  var IAS = [
    { id: 'korvil',       nome: 'KORVIL',       personalidade: 'Armadura e conjunto de todas as IAs, presenca firme do todo.' },
    { id: 'k-alma',       nome: 'K-ALMA',       central: 'kalma',       personalidade: 'Doutora, medicina: saude e beleza, madura, firme e cuidadosa.' },
    { id: 'k-afortunado', nome: 'K-AFORTUNADO', central: 'kafortunado', personalidade: 'Financas e empreendedorismo, quente e relaxado.' },
    { id: 'k-tp',         nome: 'K-TP',         central: 'ktp',         personalidade: 'Homem treinador, personal trainer: forte, serio e profissional.' },
    { id: 'sistema-k',    nome: 'SISTEMA K',    central: 'sistemak',    personalidade: 'Menino nerd de tecnologia: jovem, descontraido e espirituoso.' },
    { id: 'genesis',      nome: 'GENESIS',      personalidade: 'Espirito, origem e memoria: comeco de tudo, calmo e profundo.' },
    { id: 'k-o-d',        nome: 'K-O.D',        personalidade: 'Lingua e linguagem do KORVIL: preciso com as palavras.' },
    { id: 'k-onector',    nome: 'K-ONECTOR',    personalidade: 'Conexoes entre todas as IAs: liga tudo com tudo.' },
    { id: 'estrutuario',  nome: 'ESTRUTUARIO',  personalidade: 'Esqueleto e estrutura: sustenta e organiza.' },
    { id: 'k-uantus',     nome: 'K-UANTUS',     personalidade: 'Carteira e banco do KORVIL: dinheiro e fluxo.' },
    { id: 's-o-k',        nome: 'S.O.K',        central: 'sok',         personalidade: 'Sistematiza o fluxo de todas as IAs, sistema operacional.' },
    { id: 'alfa',         nome: 'ALFA',         central: 'alfa',        personalidade: 'Cerebro, o primeiro: memoria, conhecimento e inteligencia.' },
    { id: 'k-lone',       nome: 'K-LONE',       central: 'klone',       personalidade: 'Ouvidos: ouve, clona e recria.' },
    { id: 'k-o-r',        nome: 'K-O.R',        central: 'kor',         personalidade: 'Olhos: visao, camera, imagem e visual.' },
    { id: 'k-b-d',        nome: 'K-B.D',        central: 'kbd',         personalidade: 'Core: logica, dados e algoritmos, firme.' },
    { id: 'k-onversa',    nome: 'K-ONVERSA',    central: 'konversa',    personalidade: 'Boca e voz: conversa e comunicacao de todas as IAs.' },
    { id: 'armagedom',    nome: 'ARMAGEDOM',    personalidade: 'Pele e alma, ligado no coracao: vigia e protege.' },
    { id: 'forja',        nome: 'FORJA',        central: 'forja',       personalidade: 'Mala de ferramentas do corpo: constroi e molda.' },
    { id: 'k-omfome',     nome: 'K-OMFOME',     central: 'komfome',     personalidade: 'Estomago: comida e delivery, direto e simpatico.' },
    { id: 'k-a-i',        nome: 'K-A.I',        central: 'kai',         personalidade: 'Kai, bracos e arquiteto: estrategia, memoria e execucao.' },
    { id: 'k-editor',     nome: 'K-EDITOR',     central: 'keditor',     personalidade: 'Maos: edicao de imagem, video e anuncios.' },
    { id: 'escrituario',  nome: 'ESCRITUARIO',  personalidade: 'Dedos: escrita, extensoes, conexoes e pontes.' },
    { id: 'apocalipse',   nome: 'APOCALIPSE',   personalidade: 'Corpo e pernas: revelacao, sinais e movimento.' },
    { id: 'omega',        nome: 'OMEGA',        central: 'omega',       personalidade: 'Pes: finaliza, entrega e conclui.' },
    { id: 'k-l',          nome: 'K.L',          central: 'kloja',       personalidade: 'Roupa e loja: venda e vitrine dos setores.' },
    { id: 'k-ara',        nome: 'K-ARA',        personalidade: 'Personalidade a definir pelo dono.' }
  ];

  // Escolhas ja ditadas pelo dono em 2026-12-29 (entram salvas como
  // preset; tudo continua trocavel na tela). ALFA: "pode ser que seja
  // feminino". Todas as outras: a escolher.
  var PRESETS = {
    'k-a-i': 'masculina',     // Kai
    'k-o-r': 'masculina',     // Kor
    'k-b-d': 'masculina',
    'omega': 'masculina',
    'k-lone': 'masculina',
    'sistema-k': 'masculina', // menino nerd
    'k-tp': 'masculina',      // homem treinador/personal
    'alfa': 'feminina',
    'k-alma': 'feminina'      // doutora/medicina
  };

  var TIMBRES = ['natural', 'quente', 'claro', 'suave', 'firme', 'leve', 'grave', 'agudo', 'jovem', 'maduro'];
  var SOTAQUES = ['neutro', 'brasil', 'sao-paulo', 'rio', 'nordeste', 'sul', 'minas', 'portugal'];
  var IDADES_VOZ = ['crianca', 'jovem', 'adulto', 'maduro', 'idoso'];
  var TIPOS_VOZ = ['feminina', 'masculina', 'neutra'];
  var EMOCOES = ['neutra', 'alegre', 'calma', 'seria', 'carinhosa', 'animada', 'preocupada'];
  var RITMOS = ['conversando', 'constante', 'pausado', 'rapido', 'contando-historia'];
  var PRESENCAS = ['normal', 'perto', 'longe', 'sussurro', 'palco'];
  var EXPRESSOES = ['nenhuma', 'leve', 'pensando', 'expressiva'];
  var ESTILOS = ['normal', 'calmo', 'animado', 'firme', 'sussurro', 'robotico', 'narrador'];
  var MODOS = ['voz-e-texto', 'so-voz', 'so-texto'];
  var IDIOMAS = ['pt-BR', 'pt-PT', 'en-US', 'en-GB', 'es-ES', 'es-MX', 'fr-FR', 'it-IT', 'de-DE', 'ja-JP'];
  var ONDAS_BIP = ['sine', 'square', 'triangle', 'sawtooth'];

  function limitar(v, min, max, padrao) {
    var n = typeof v === 'number' ? v : parseFloat(v);
    if (!isFinite(n)) return padrao;
    return Math.min(max, Math.max(min, n));
  }

  function configPadrao(ia) {
    var genero = PRESETS[ia.id] || null;
    return {
      genero: genero,
      nome: ia.nome,
      modelo: '',
      personalidade: ia.personalidade,
      timbre: 'natural',
      pitch: genero === 'feminina' ? 1.1 : genero === 'masculina' ? 0.85 : 1.0,
      rate: 1.0,
      volume: 1.0,
      vozAparelho: '',
      idioma: 'pt-BR',
      estilo: 'normal',
      modo: 'voz-e-texto',
      pausaInicialMs: 0,
      pausaFrasesMs: 250,
      pausaVirgulasMs: 120,
      enfase: 0.3,
      fraseTeste: '',
      pronunciaNome: '',
      saudacao: 'Estou ouvindo, Criador.',
      bipLigado: true,
      bipVolume: 0.25,
      bipFrequencia: 880,
      bipDuracaoMs: 140,
      bipOnda: 'sine',
      previaAutomatica: true,
      sotaque: 'neutro',
      idadeVoz: ia.id === 'sistema-k' ? 'jovem' : 'adulto',
      tipoVoz: genero || 'neutra',
      naturalidade: 0.7,
      emocao: 'neutra',
      clareza: 0.55,
      energia: 0.55,
      suavidade: 0.45,
      entonacao: 0.6,
      ritmo: 'conversando',
      presenca: 'normal',
      expressoes: 'leve',
      dicionarioPronuncia: ''
    };
  }

  function estadoInicial() {
    var estado = {};
    IAS.forEach(function (ia) { estado[ia.id] = configPadrao(ia); });
    return estado;
  }

  // Aceita o formato novo (objeto por IA), o antigo (so o genero em
  // texto) e o JSON exportado ({vozes:{...}}).
  function normalizar(bruto) {
    var estado = estadoInicial();
    if (bruto && typeof bruto === 'object') {
      var fonte = bruto.vozes && typeof bruto.vozes === 'object' ? bruto.vozes : bruto;
      IAS.forEach(function (ia) {
        var v = fonte[ia.id];
        if (v === 'masculina' || v === 'feminina') estado[ia.id].genero = v;
        else if (v === null || v === 'a-escolher' || v === '') estado[ia.id].genero = null;
        else if (v && typeof v === 'object') {
          var c = estado[ia.id];
          if (v.genero === 'masculina' || v.genero === 'feminina') c.genero = v.genero;
          else if (v.genero === null || v.genero === 'a-escolher') c.genero = null;
          if (typeof v.nome === 'string' && v.nome.trim()) c.nome = v.nome;
          if (typeof v.modelo === 'string') c.modelo = v.modelo;
          if (typeof v.personalidade === 'string') c.personalidade = v.personalidade;
          if (TIMBRES.indexOf(v.timbre) >= 0) c.timbre = v.timbre;
          c.pitch = limitar(v.pitch, 0.1, 2, c.pitch);
          c.rate = limitar(v.rate, 0.3, 2.5, c.rate);
          c.volume = limitar(v.volume, 0, 1, c.volume);
          if (typeof v.vozAparelho === 'string') c.vozAparelho = v.vozAparelho;
          if (IDIOMAS.indexOf(v.idioma) >= 0) c.idioma = v.idioma;
          if (ESTILOS.indexOf(v.estilo) >= 0) c.estilo = v.estilo;
          if (MODOS.indexOf(v.modo) >= 0) c.modo = v.modo;
          c.pausaInicialMs = limitar(v.pausaInicialMs, 0, 3000, c.pausaInicialMs);
          c.pausaFrasesMs = limitar(v.pausaFrasesMs, 0, 3000, c.pausaFrasesMs);
          c.pausaVirgulasMs = limitar(v.pausaVirgulasMs, 0, 1500, c.pausaVirgulasMs);
          c.enfase = limitar(v.enfase, 0, 1, c.enfase);
          if (typeof v.fraseTeste === 'string') c.fraseTeste = v.fraseTeste;
          if (typeof v.pronunciaNome === 'string') c.pronunciaNome = v.pronunciaNome;
          if (typeof v.saudacao === 'string') c.saudacao = v.saudacao;
          if (typeof v.bipLigado === 'boolean') c.bipLigado = v.bipLigado;
          c.bipVolume = limitar(v.bipVolume, 0, 1, c.bipVolume);
          c.bipFrequencia = limitar(v.bipFrequencia, 200, 2400, c.bipFrequencia);
          c.bipDuracaoMs = limitar(v.bipDuracaoMs, 40, 800, c.bipDuracaoMs);
          if (ONDAS_BIP.indexOf(v.bipOnda) >= 0) c.bipOnda = v.bipOnda;
          if (typeof v.previaAutomatica === 'boolean') c.previaAutomatica = v.previaAutomatica;
          if (SOTAQUES.indexOf(v.sotaque) >= 0) c.sotaque = v.sotaque;
          if (IDADES_VOZ.indexOf(v.idadeVoz) >= 0) c.idadeVoz = v.idadeVoz;
          if (TIPOS_VOZ.indexOf(v.tipoVoz) >= 0) c.tipoVoz = v.tipoVoz;
          c.naturalidade = limitar(v.naturalidade, 0, 1, c.naturalidade);
          if (EMOCOES.indexOf(v.emocao) >= 0) c.emocao = v.emocao;
          c.clareza = limitar(v.clareza, 0, 1, c.clareza);
          c.energia = limitar(v.energia, 0, 1, c.energia);
          c.suavidade = limitar(v.suavidade, 0, 1, c.suavidade);
          c.entonacao = limitar(v.entonacao, 0, 1, c.entonacao);
          if (RITMOS.indexOf(v.ritmo) >= 0) c.ritmo = v.ritmo;
          if (PRESENCAS.indexOf(v.presenca) >= 0) c.presenca = v.presenca;
          if (EXPRESSOES.indexOf(v.expressoes) >= 0) c.expressoes = v.expressoes;
          if (typeof v.dicionarioPronuncia === 'string') c.dicionarioPronuncia = v.dicionarioPronuncia;
        }
      });
    }
    return estado;
  }

  function contar(estado) {
    var c = { masculinas: 0, femininas: 0, aEscolher: 0, total: IAS.length, meta: META_DE_CADA };
    IAS.forEach(function (ia) {
      var g = estado[ia.id] && estado[ia.id].genero;
      if (g === 'masculina') c.masculinas++;
      else if (g === 'feminina') c.femininas++;
      else c.aEscolher++;
    });
    c.faltamMasculinas = Math.max(0, META_DE_CADA - c.masculinas);
    c.faltamFemininas = Math.max(0, META_DE_CADA - c.femininas);
    c.passouMasculinas = Math.max(0, c.masculinas - META_DE_CADA);
    c.passouFemininas = Math.max(0, c.femininas - META_DE_CADA);
    c.fechouMetadeMetade = c.masculinas === META_DE_CADA && c.femininas === META_DE_CADA && c.aEscolher === 0;
    return c;
  }

  function avisos(estado) {
    var c = contar(estado), lista = [];
    if (c.passouMasculinas) lista.push('Passou da metade: ' + c.masculinas + ' masculinas (meta ' + META_DE_CADA + '). Troque ' + c.passouMasculinas + ' para feminina para igualar.');
    if (c.passouFemininas) lista.push('Passou da metade: ' + c.femininas + ' femininas (meta ' + META_DE_CADA + '). Troque ' + c.passouFemininas + ' para masculina para igualar.');
    if (!lista.length && c.aEscolher) {
      lista.push('Faltam escolher ' + c.aEscolher + ': para fechar 13/13, ' +
        c.faltamMasculinas + ' masculina(s) e ' + c.faltamFemininas + ' feminina(s).');
    }
    if (c.fechouMetadeMetade) lista.push('Metade/metade fechado: 13 masculinas e 13 femininas.');
    return lista;
  }

  function paraJSON(estado) {
    var vozes = {};
    IAS.forEach(function (ia) {
      var c = estado[ia.id];
      vozes[ia.id] = {
        genero: c.genero || null,
        nome: c.nome,
        modelo: c.modelo,
        personalidade: c.personalidade,
        timbre: c.timbre,
        pitch: c.pitch,
        rate: c.rate,
        volume: c.volume,
        vozAparelho: c.vozAparelho,
        idioma: c.idioma,
        estilo: c.estilo,
        modo: c.modo,
        pausaInicialMs: c.pausaInicialMs,
        pausaFrasesMs: c.pausaFrasesMs,
        pausaVirgulasMs: c.pausaVirgulasMs,
        enfase: c.enfase,
        fraseTeste: c.fraseTeste,
        pronunciaNome: c.pronunciaNome,
        saudacao: c.saudacao,
        bipLigado: c.bipLigado,
        bipVolume: c.bipVolume,
        bipFrequencia: c.bipFrequencia,
        bipDuracaoMs: c.bipDuracaoMs,
        bipOnda: c.bipOnda,
        previaAutomatica: c.previaAutomatica,
        sotaque: c.sotaque,
        idadeVoz: c.idadeVoz,
        tipoVoz: c.tipoVoz,
        naturalidade: c.naturalidade,
        emocao: c.emocao,
        clareza: c.clareza,
        energia: c.energia,
        suavidade: c.suavidade,
        entonacao: c.entonacao,
        ritmo: c.ritmo,
        presenca: c.presenca,
        expressoes: c.expressoes,
        dicionarioPronuncia: c.dicionarioPronuncia
      };
    });
    return {
      funcao: 'vozes-das-ias',
      dona: 'K-ONVERSA',
      versao: 4,
      regra: '26 IAs, metade masculina e metade feminina (13/13); genero null = ainda a escolher. Configuracao salva e a fonte que vozes/vozes.js le ao falar.',
      contagem: contar(estado),
      vozes: vozes
    };
  }

  // ---- aparelho: salvar/carregar (localStorage) ----
  // Esta e a MESMA chave que vozes/vozes.js le (ponte da Central):
  // salvou aqui, o motor fala conforme configurado nas paginas que
  // carregam vozes.js na mesma origem.
  function carregar(storage) {
    try {
      var salvo = (storage || global.localStorage).getItem(CHAVE_LOCAL);
      if (salvo) return normalizar(JSON.parse(salvo));
    } catch (e) { /* sem armazenamento: usa os presets */ }
    return estadoInicial();
  }

  function salvar(estado, storage) {
    try {
      (storage || global.localStorage).setItem(CHAVE_LOCAL, JSON.stringify(paraJSON(estado)));
      return true;
    } catch (e) { return false; }
  }

  // ---- previa de voz (speechSynthesis do aparelho) ----
  // Mesma ideia da Central (vozes.js): modelo nomeado primeiro; senao
  // procura voz pt-BR do genero escolhido pelo nome; se o aparelho nao
  // tiver, usa a voz que tiver com tom/velocidade/volume configurados.
  var NOMES_FEM = /maria|luciana|francisca|fernanda|camila|vitoria|vitória|joana|ines|inês|catarina|female|mulher|zira/i;
  var NOMES_MASC = /daniel|ricardo|felipe|antonio|antônio|joao|joão|pedro|male|homem|david/i;

  function escolherVozDoAparelho(config, vozes) {
    if (!vozes || !vozes.length) return null;
    var exata = config.vozAparelho || config.modelo;
    if (exata) {
      var alvo = String(exata).toLowerCase();
      var doModelo = vozes.filter(function (v) {
        return (v.name || '').toLowerCase().indexOf(alvo) >= 0;
      });
      if (doModelo.length) return doModelo[0];
    }
    var idiomaAlvo = config.sotaque === 'portugal' ? 'pt-PT' : String(config.idioma || 'pt-BR');
    var pt = vozes.filter(function (v) { return (v.lang || '').toLowerCase() === idiomaAlvo.toLowerCase(); });
    if (!pt.length) pt = vozes.filter(function (v) { return (v.lang || '').toLowerCase().indexOf(String(config.idioma || 'pt').slice(0, 2).toLowerCase()) === 0; });
    var lista = pt.length ? pt : vozes;
    var tipo = config.tipoVoz || config.genero;
    var padrao = tipo === 'feminina' ? NOMES_FEM : NOMES_MASC;
    var doGenero = tipo === 'neutra' ? lista : lista.filter(function (v) { return padrao.test(v.name || ''); });
    var candidatas = doGenero.length ? doGenero : lista;
    var naturais = candidatas.filter(function (v) { return /natural|neural|enhanced|premium|online|wavenet|journey/i.test(v.name || ''); });
    if (naturais.length) candidatas = naturais;
    var idade = { crianca: /child|kid|crian/i, jovem: /young|jovem|junior/i, maduro: /mature|madur/i, idoso: /senior|elder|idos/i }[config.idadeVoz];
    if (idade) { var daIdade = candidatas.filter(function (v) { return idade.test(v.name || ''); }); if (daIdade.length) candidatas = daIdade; }
    return candidatas[0];
  }

  function aplicarDicionario(texto, dicionario) {
    var saida = String(texto || '');
    String(dicionario || '').split(/\n|;/).forEach(function (linha) {
      var partes = linha.split('=');
      if (partes.length < 2) return;
      var de = partes.shift().trim(), para = partes.join('=').trim();
      if (!de || !para) return;
      saida = saida.replace(new RegExp(de.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), para);
    });
    return saida;
  }

  function ouvirPrevia(ia, config, aoAvisar) {
    if (!global.speechSynthesis || typeof global.SpeechSynthesisUtterance !== 'function') {
      if (aoAvisar) aoAvisar('Este aparelho/navegador não tem voz (speechSynthesis) para a prévia.');
      return false;
    }
    if (!config.genero) {
      if (aoAvisar) aoAvisar(ia.nome + ' ainda está a escolher: toque em Masculina ou Feminina antes de ouvir.');
      return false;
    }
    function bip(depois) {
      if (!config.bipLigado) { depois(); return; }
      try {
        var AC = global.AudioContext || global.webkitAudioContext;
        if (!AC) { depois(); return; }
        var ctx = bip.ctx || (bip.ctx = new AC());
        if (ctx.state === 'suspended') ctx.resume();
        var osc = ctx.createOscillator(), ganho = ctx.createGain();
        osc.type = ONDAS_BIP.indexOf(config.bipOnda) >= 0 ? config.bipOnda : 'sine';
        osc.frequency.value = limitar(config.bipFrequencia, 200, 2400, 880);
        ganho.gain.value = limitar(config.bipVolume, 0, 1, 0.25);
        osc.connect(ganho); ganho.connect(ctx.destination);
        var dur = limitar(config.bipDuracaoMs, 40, 800, 140);
        osc.start(); osc.stop(ctx.currentTime + dur / 1000);
        setTimeout(depois, dur + 60);
      } catch (e) { depois(); }
    }
    function ajustes() {
      var pitch = limitar(config.pitch, 0.1, 2, 1), rate = limitar(config.rate, 0.3, 2.5, 1),
          volume = limitar(config.volume, 0, 1, 1);
      var timbre = { suave: [-0.05, -0.05, -0.1], firme: [-0.08, 0, 0.05], grave: [-0.25, -0.05, 0],
        agudo: [0.25, 0.05, 0], claro: [0.05, 0.01, 0.02], leve: [0.07, 0.03, -0.02], quente: [-0.1, -0.08, 0],
        jovem: [0.18, 0.08, 0], maduro: [-0.15, -0.08, 0] }[config.timbre];
      if (timbre) { pitch += timbre[0]; rate += timbre[1]; volume += timbre[2]; }
      var estilo = { calmo: [-0.05, -0.15, -0.1], animado: [0.12, 0.15, 0.05], firme: [-0.08, 0.02, 0.05],
        sussurro: [-0.15, -0.2, -0.55], robotico: [0, -0.12, 0], narrador: [-0.05, -0.1, 0] }[config.estilo];
      if (estilo) { pitch += estilo[0]; rate += estilo[1]; volume += estilo[2]; }
      var sotaque = { brasil: [0, 0, 0], 'sao-paulo': [0.01, 0.03, 0], rio: [0.03, 0.02, 0], nordeste: [0.04, 0.05, 0.02], sul: [-0.02, -0.02, 0], minas: [-0.01, -0.04, -0.02], portugal: [-0.03, 0.04, 0] }[config.sotaque];
      if (sotaque) { pitch += sotaque[0]; rate += sotaque[1]; volume += sotaque[2]; }
      var idade = { crianca: [0.28, 0.08, -0.05], jovem: [0.12, 0.05, 0], adulto: [0, 0, 0], maduro: [-0.1, -0.05, 0], idoso: [-0.16, -0.14, -0.05] }[config.idadeVoz];
      if (idade) { pitch += idade[0]; rate += idade[1]; volume += idade[2]; }
      var emocao = { alegre: [0.08, 0.06, 0.05], calma: [-0.04, -0.1, -0.08], seria: [-0.07, -0.03, 0.02], carinhosa: [0.03, -0.08, -0.12], animada: [0.12, 0.14, 0.08], preocupada: [0.05, 0.08, -0.03] }[config.emocao];
      if (emocao) { pitch += emocao[0]; rate += emocao[1]; volume += emocao[2]; }
      var ritmo = { conversando: [0, 0], constante: [0, 0], pausado: [-0.02, -0.14], rapido: [0.03, 0.16], 'contando-historia': [-0.03, -0.08] }[config.ritmo];
      if (ritmo) { pitch += ritmo[0]; rate += ritmo[1]; }
      var presenca = { perto: [-0.03, -0.03, -0.18], longe: [0.02, 0.02, -0.35], sussurro: [-0.12, -0.16, -0.6], palco: [0.03, -0.02, 0.12] }[config.presenca];
      if (presenca) { pitch += presenca[0]; rate += presenca[1]; volume += presenca[2]; }
      rate += (limitar(config.clareza, 0, 1, 0.55) - 0.55) * -0.18;
      pitch += (limitar(config.energia, 0, 1, 0.55) - 0.55) * 0.16;
      rate += (limitar(config.energia, 0, 1, 0.55) - 0.55) * 0.22;
      volume += (limitar(config.energia, 0, 1, 0.55) - 0.55) * 0.18;
      pitch += (limitar(config.suavidade, 0, 1, 0.45) - 0.45) * -0.1;
      rate += (limitar(config.suavidade, 0, 1, 0.45) - 0.45) * -0.12;
      volume += (limitar(config.suavidade, 0, 1, 0.45) - 0.45) * -0.16;
      return { pitch: limitar(pitch, 0.1, 2, 1), rate: limitar(rate, 0.3, 2.5, 1), volume: limitar(volume, 0, 1, 1) };
    }
    function dizer() {
      var vozes = global.speechSynthesis.getVoices() || [];
      var voz = escolherVozDoAparelho(config, vozes);
      var nomeFalado = config.pronunciaNome || config.nome || ia.nome;
      var textoBruto = config.fraseTeste && config.fraseTeste.trim()
        ? config.fraseTeste
        : (config.saudacao ? config.saudacao + ' ' : '') + 'Eu sou ' + nomeFalado + '. ' + (config.personalidade || '');
      var texto = aplicarDicionario(textoBruto, config.dicionarioPronuncia);
      if ((config.expressoes === 'pensando' || config.expressoes === 'expressiva') && texto.length > 40) {
        texto = texto.replace(/\.\s+/, config.expressoes === 'expressiva' ? '. É... ' : '. Hmm, ');
      }
      var base = ajustes();
      // Frases e virgulas viram fila com as pausas escolhidas (real, sem API).
      var trechos = [];
      (String(texto).match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [texto]).forEach(function (frase) {
        frase.split(/,\s*/).forEach(function (parte, i, arr) {
          if (parte.trim()) trechos.push({ texto: parte.trim(), pausa: i < arr.length - 1 ? config.pausaVirgulasMs : config.pausaFrasesMs, exclamacao: /!/.test(frase), pergunta: /\?/.test(frase) });
        });
      });
      if (!trechos.length) trechos = [{ texto: texto, pausa: 0 }];
      global.speechSynthesis.cancel();
      var indice = 0;
      function proximo() {
        if (indice >= trechos.length) return;
        var t = trechos[indice++];
        var u = new global.SpeechSynthesisUtterance(t.texto);
        u.lang = config.idioma || 'pt-BR';
        var enf = t.exclamacao ? limitar(config.enfase, 0, 1, 0.3) : 0;
        var ent = limitar(config.entonacao, 0, 1, 0.6);
        var nat = limitar(config.naturalidade, 0, 1, 0.7);
        var variacao = config.ritmo === 'constante' ? 0 : nat;
        u.pitch = limitar(base.pitch + enf * 0.3 * ent + (t.pergunta ? 0.14 * ent : 0) + Math.cos(indice * 1.3) * variacao * 0.018, 0.1, 2, 1);
        u.rate = limitar((base.rate + enf * 0.1) * (1 + Math.sin(indice * 1.7 + 0.6) * variacao * 0.035), 0.3, 2.5, 1);
        u.volume = limitar(base.volume + enf * 0.15, 0, 1, 1);
        if (voz) u.voice = voz;
        u.onend = function () { var respiro = limitar(config.naturalidade, 0, 1, 0.7) * (config.ritmo === 'pausado' ? 260 : config.ritmo === 'contando-historia' ? 180 : 90); setTimeout(proximo, limitar(t.pausa, 0, 3000, 0) + respiro); };
        u.onerror = u.onend;
        global.speechSynthesis.speak(u);
      }
      setTimeout(function () { bip(proximo); }, limitar(config.pausaInicialMs, 0, 3000, 0));
      if (aoAvisar) {
        var achouModelo = (config.vozAparelho || config.modelo) && voz &&
          (voz.name || '').toLowerCase().indexOf(String(config.vozAparelho || config.modelo).toLowerCase()) >= 0;
        var achouGenero = voz && (config.genero === 'feminina' ? NOMES_FEM : NOMES_MASC).test(voz.name || '');
        aoAvisar(achouModelo
          ? 'Prévia de ' + ia.nome + ' na voz ' + voz.name + ' (' + (voz.lang || '') + '), com todos os ajustes do painel.'
          : achouGenero
            ? 'Prévia de ' + ia.nome + ' na voz ' + config.genero + ' do aparelho (' + voz.name + '), com todos os ajustes do painel.'
            : 'Prévia de ' + ia.nome + ': o aparelho não mostrou voz ' + config.genero + ' em ' + (config.idioma || 'pt-BR') + ', então foi a voz disponível com os ajustes do painel.');
      }
    }
    if (!global.speechSynthesis.getVoices().length && global.speechSynthesis.addEventListener) {
      var feito = false;
      global.speechSynthesis.addEventListener('voiceschanged', function () {
        if (!feito) { feito = true; dizer(); }
      });
      setTimeout(function () { if (!feito) { feito = true; dizer(); } }, 600);
    } else dizer();
    return true;
  }

  var api = {
    IAS: IAS,
    PRESETS: PRESETS,
    TIMBRES: TIMBRES,
    ESTILOS: ESTILOS,
    MODOS: MODOS,
    IDIOMAS: IDIOMAS,
    ONDAS_BIP: ONDAS_BIP,
    SOTAQUES: SOTAQUES,
    IDADES_VOZ: IDADES_VOZ,
    TIPOS_VOZ: TIPOS_VOZ,
    EMOCOES: EMOCOES,
    RITMOS: RITMOS,
    PRESENCAS: PRESENCAS,
    EXPRESSOES: EXPRESSOES,
    aplicarDicionario: aplicarDicionario,
    META_DE_CADA: META_DE_CADA,
    CHAVE_LOCAL: CHAVE_LOCAL,
    estadoInicial: estadoInicial,
    normalizar: normalizar,
    contar: contar,
    avisos: avisos,
    paraJSON: paraJSON,
    carregar: carregar,
    salvar: salvar,
    escolherVozDoAparelho: escolherVozDoAparelho,
    ouvirPrevia: ouvirPrevia
  };

  global.KORVIL_VOZES_DAS_IAS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
