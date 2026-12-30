// Vozes das IAs — K-ONVERSA (repo konversa, pasta vozes/vozes-das-ias/).
// Funcao de configuracao: escolher voz feminina ou masculina para cada
// uma das 26 IAs, sempre tentando igualar metade/metade (13/13).
// O dono vai escolhendo aos poucos: quem ainda nao foi escolhido fica
// "a escolher", sem genero atribuido por conta propria.
// A Central de Vozes continua sendo vozes/vozes.js + vozes/vozes.json
// (perfil de cada IA); aqui fica so a escolha M/F e a ponte em JSON
// para o app nativo/configuracoes lerem. Nada existente foi alterado.
(function (global) {
  'use strict';

  var META_DE_CADA = 13; // 26 IAs = 13 masculinas + 13 femininas
  var CHAVE_LOCAL = 'korvil.vozesDasIas.v1';

  // Ordem exata da lista das IAs (mesma do menu lateral do KORVIL APP).
  // "central" = chave do perfil ja existente em vozes/vozes.json, quando tem.
  var IAS = [
    { id: 'korvil',       nome: 'KORVIL' },
    { id: 'k-alma',       nome: 'K-ALMA',       central: 'kalma' },
    { id: 'k-afortunado', nome: 'K-AFORTUNADO', central: 'kafortunado' },
    { id: 'k-tp',         nome: 'K-TP',         central: 'ktp' },
    { id: 'sistema-k',    nome: 'SISTEMA K',    central: 'sistemak' },
    { id: 'genesis',      nome: 'GENESIS' },
    { id: 'k-o-d',        nome: 'K-O.D' },
    { id: 'k-onector',    nome: 'K-ONECTOR' },
    { id: 'estrutuario',  nome: 'ESTRUTUARIO' },
    { id: 'k-uantus',     nome: 'K-UANTUS' },
    { id: 's-o-k',        nome: 'S.O.K',        central: 'sok' },
    { id: 'alfa',         nome: 'ALFA',         central: 'alfa' },
    { id: 'k-lone',       nome: 'K-LONE',       central: 'klone' },
    { id: 'k-o-r',        nome: 'K-O.R',        central: 'kor' },
    { id: 'k-b-d',        nome: 'K-B.D',        central: 'kbd' },
    { id: 'k-onversa',    nome: 'K-ONVERSA',    central: 'konversa' },
    { id: 'armagedom',    nome: 'ARMAGEDOM' },
    { id: 'forja',        nome: 'FORJA',        central: 'forja' },
    { id: 'k-omfome',     nome: 'K-OMFOME',     central: 'komfome' },
    { id: 'k-a-i',        nome: 'K-A.I',        central: 'kai' },
    { id: 'k-editor',     nome: 'K-EDITOR',     central: 'keditor' },
    { id: 'escrituario',  nome: 'ESCRITUARIO' },
    { id: 'apocalipse',   nome: 'APOCALIPSE' },
    { id: 'omega',        nome: 'OMEGA',        central: 'omega' },
    { id: 'k-l',          nome: 'K.L',          central: 'kloja' },
    { id: 'k-ara',        nome: 'K-ARA' }
  ];

  // Escolhas ja feitas pelo dono em 2026-12-29. ALFA entrou feminina
  // ("pode ser que seja feminino") e pode ser trocada na tela.
  // Todas as outras: a escolher.
  var PRESETS = {
    'k-a-i': 'masculina', // Kai
    'k-o-r': 'masculina', // Kor
    'k-b-d': 'masculina',
    'omega': 'masculina',
    'alfa': 'feminina'
  };

  function estadoInicial() {
    var estado = {};
    IAS.forEach(function (ia) { estado[ia.id] = PRESETS[ia.id] || null; });
    return estado;
  }

  function normalizar(bruto) {
    var estado = estadoInicial();
    if (bruto && typeof bruto === 'object') {
      var fonte = bruto.vozes && typeof bruto.vozes === 'object' ? bruto.vozes : bruto;
      IAS.forEach(function (ia) {
        var v = fonte[ia.id];
        if (v === 'masculina' || v === 'feminina') estado[ia.id] = v;
        else if (v === null || v === 'a-escolher' || v === '') estado[ia.id] = null;
      });
    }
    return estado;
  }

  function contar(estado) {
    var c = { masculinas: 0, femininas: 0, aEscolher: 0, total: IAS.length, meta: META_DE_CADA };
    IAS.forEach(function (ia) {
      if (estado[ia.id] === 'masculina') c.masculinas++;
      else if (estado[ia.id] === 'feminina') c.femininas++;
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
    IAS.forEach(function (ia) { vozes[ia.id] = estado[ia.id] || null; });
    return {
      funcao: 'vozes-das-ias',
      dona: 'K-ONVERSA',
      versao: 1,
      regra: '26 IAs, metade masculina e metade feminina (13/13); quem esta null ainda esta a escolher.',
      contagem: contar(estado),
      vozes: vozes
    };
  }

  // ---- aparelho: salvar/carregar (localStorage) ----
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
  // Mesma ideia da Central (vozes.js): procura voz pt-BR do genero
  // escolhido pelo nome; se o aparelho nao tiver, usa a voz que tiver
  // e ajusta o tom (pitch) como reserva — sem fingir voz que nao existe.
  var NOMES_FEM = /maria|luciana|francisca|fernanda|camila|vitoria|vitória|joana|ines|inês|catarina|female|mulher|zira/i;
  var NOMES_MASC = /daniel|ricardo|felipe|antonio|antônio|joao|joão|pedro|male|homem|david/i;

  function escolherVozDoAparelho(genero, vozes) {
    if (!vozes || !vozes.length) return null;
    var pt = vozes.filter(function (v) { return /^pt/i.test(v.lang || ''); });
    var lista = pt.length ? pt : vozes;
    var padrao = genero === 'feminina' ? NOMES_FEM : NOMES_MASC;
    var doGenero = lista.filter(function (v) { return padrao.test(v.name || ''); });
    return doGenero.length ? doGenero[0] : lista[0];
  }

  function ouvirPrevia(ia, genero, aoAvisar) {
    if (!global.speechSynthesis || typeof global.SpeechSynthesisUtterance !== 'function') {
      if (aoAvisar) aoAvisar('Este aparelho/navegador não tem voz (speechSynthesis) para a prévia.');
      return false;
    }
    if (!genero) {
      if (aoAvisar) aoAvisar(ia.nome + ' ainda está a escolher: toque em Masculina ou Feminina antes de ouvir.');
      return false;
    }
    function dizer() {
      var vozes = global.speechSynthesis.getVoices() || [];
      var voz = escolherVozDoAparelho(genero, vozes);
      var u = new global.SpeechSynthesisUtterance('Eu sou ' + ia.nome + '.');
      u.lang = 'pt-BR';
      u.pitch = genero === 'feminina' ? 1.1 : 0.85;
      u.rate = 1.0;
      if (voz) u.voice = voz;
      global.speechSynthesis.cancel();
      global.speechSynthesis.speak(u);
      if (aoAvisar) {
        var achouGenero = voz && (genero === 'feminina' ? NOMES_FEM : NOMES_MASC).test(voz.name || '');
        aoAvisar(achouGenero
          ? 'Prévia de ' + ia.nome + ' na voz ' + genero + ' do aparelho (' + voz.name + ').'
          : 'Prévia de ' + ia.nome + ': o aparelho não mostrou voz ' + genero + ' pt-BR, então foi a voz disponível com tom ajustado.');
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
