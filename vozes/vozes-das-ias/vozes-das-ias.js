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

  var TIMBRES = ['natural', 'suave', 'firme', 'grave', 'agudo', 'robotico', 'quente', 'jovem', 'maduro'];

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
      volume: 1.0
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
          c.pitch = limitar(v.pitch, 0.5, 1.5, c.pitch);
          c.rate = limitar(v.rate, 0.5, 1.5, c.rate);
          c.volume = limitar(v.volume, 0, 1, c.volume);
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
        volume: c.volume
      };
    });
    return {
      funcao: 'vozes-das-ias',
      dona: 'K-ONVERSA',
      versao: 2,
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
    if (config.modelo) {
      var alvo = String(config.modelo).toLowerCase();
      var doModelo = vozes.filter(function (v) {
        return (v.name || '').toLowerCase().indexOf(alvo) >= 0;
      });
      if (doModelo.length) return doModelo[0];
    }
    var pt = vozes.filter(function (v) { return /^pt/i.test(v.lang || ''); });
    var lista = pt.length ? pt : vozes;
    var padrao = config.genero === 'feminina' ? NOMES_FEM : NOMES_MASC;
    var doGenero = lista.filter(function (v) { return padrao.test(v.name || ''); });
    return doGenero.length ? doGenero[0] : lista[0];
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
    function dizer() {
      var vozes = global.speechSynthesis.getVoices() || [];
      var voz = escolherVozDoAparelho(config, vozes);
      var u = new global.SpeechSynthesisUtterance('Eu sou ' + (config.nome || ia.nome) + '. ' + (config.personalidade || ''));
      u.lang = 'pt-BR';
      u.pitch = limitar(config.pitch, 0.5, 1.5, 1);
      u.rate = limitar(config.rate, 0.5, 1.5, 1);
      u.volume = limitar(config.volume, 0, 1, 1);
      if (voz) u.voice = voz;
      global.speechSynthesis.cancel();
      global.speechSynthesis.speak(u);
      if (aoAvisar) {
        var achouModelo = config.modelo && voz &&
          (voz.name || '').toLowerCase().indexOf(String(config.modelo).toLowerCase()) >= 0;
        var achouGenero = voz && (config.genero === 'feminina' ? NOMES_FEM : NOMES_MASC).test(voz.name || '');
        aoAvisar(achouModelo
          ? 'Prévia de ' + ia.nome + ' no modelo ' + voz.name + ', com os ajustes do painel.'
          : achouGenero
            ? 'Prévia de ' + ia.nome + ' na voz ' + config.genero + ' do aparelho (' + voz.name + '), com os ajustes do painel.'
            : 'Prévia de ' + ia.nome + ': o aparelho não mostrou voz ' + config.genero + ' pt-BR, então foi a voz disponível com os ajustes do painel.');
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
