/* K-ONVERSA — Modos de conversa por voz (aprimoramentos-clone-v1)
   Dona do nicho: voz. Escuta e fala em português brasileiro, com modos
   live, tradução, entrevista, estudo e especialista, transcrição e
   eventos korvil:voz-*. Sem imagem de câmera aqui: quem vê é o K-O.R;
   quando ele captura, este módulo escuta o evento e fala a descrição.
   Pronúncia: nomes falados sem dizer os sinais do nome escrito.
   Código nosso, recriado a partir das ideias das plataformas citadas. */
(function (global) {
  'use strict';

  var MODOS = {
    live: { nome: 'Live', abertura: 'Modo live ligado. Pode falar comigo como numa conversa.' },
    traducao: { nome: 'Tradução', abertura: 'Modo tradução. Fale uma frase curta que eu tento passar para o inglês com meu dicionário local.' },
    entrevista: { nome: 'Entrevista', abertura: 'Modo entrevista. Vou fazer perguntas e ouvir suas respostas.' },
    estudo: { nome: 'Estudo', abertura: 'Modo estudo. Me diga o tema que eu pergunto e a gente aprende falando.' },
    especialista: { nome: 'Especialista', abertura: 'Modo especialista. Pergunte direto que eu respondo curto e objetivo, ou passo para o Kai pensar a fundo.' }
  };

  var PERGUNTAS_ENTREVISTA = [
    'Me conte, com suas palavras, qual é o seu objetivo principal hoje?',
    'O que você já tentou até agora?',
    'Qual é a maior dificuldade no caminho?',
    'Se desse tudo certo, como estaria daqui a três meses?',
    'Qual é o próximo passo pequeno que você consegue fazer hoje?'
  ];

  // Dicionário local pequeno e honesto: tradução de verdade pede serviço conectado.
  var DICIONARIO = {
    'oi': 'hi', 'olá': 'hello', 'obrigado': 'thank you', 'obrigada': 'thank you',
    'bom dia': 'good morning', 'boa noite': 'good night', 'boa tarde': 'good afternoon',
    'tudo bem': 'how are you', 'eu quero': 'I want', 'eu preciso': 'I need',
    'quanto custa': 'how much is it', 'onde fica': 'where is', 'ajuda': 'help',
    'sim': 'yes', 'não': 'no', 'por favor': 'please', 'até logo': 'see you later',
    'treino': 'workout', 'água': 'water', 'comida': 'food', 'casa': 'house', 'trabalho': 'work'
  };

  function traduzirLocal(texto) {
    var limpo = String(texto || '').toLowerCase().trim().replace(/[.!?]+$/, '');
    if (DICIONARIO[limpo]) return { traducao: DICIONARIO[limpo], completa: true };
    var palavras = limpo.split(/\s+/);
    var traduzidas = palavras.map(function (p) { return DICIONARIO[p] || p; });
    var achou = traduzidas.some(function (p, i) { return p !== palavras[i]; });
    return { traducao: traduzidas.join(' '), completa: false, parcial: achou };
  }

  // Resposta local por modo (regra simples, sem fingir modelo de linguagem).
  // estado: {passo} para entrevista/estudo. Função pura e testável.
  function responderLocal(modo, texto, estado) {
    estado = estado || { passo: 0 };
    var fala = String(texto || '').trim();
    if (!fala) return { resposta: 'Não ouvi nada. Pode repetir?', estado: estado };
    if (modo === 'traducao') {
      var t = traduzirLocal(fala);
      return {
        resposta: t.completa ? 'Em inglês: ' + t.traducao + '.'
          : 'Tradução parcial do meu dicionário local: ' + t.traducao + '. Para traduzir frases inteiras, conecte um serviço de tradução ou peça ao Kai.',
        estado: estado
      };
    }
    if (modo === 'entrevista') {
      var proxima = PERGUNTAS_ENTREVISTA[estado.passo];
      estado = { passo: estado.passo + 1 };
      return { resposta: proxima || 'Entrevista completa. Quer que eu passe esse resumo para o Kai organizar?', estado: estado };
    }
    if (modo === 'estudo') {
      var perguntas = [
        'Tema recebido: ' + fala + '. O que você já sabe sobre isso?',
        'Boa. E qual parte parece mais difícil?',
        'Consegue me dar um exemplo da sua vida sobre isso?',
        'Agora tente explicar com suas palavras, como se fosse ensinar alguém.'
      ];
      var idx = Math.min(estado.passo, perguntas.length - 1);
      return { resposta: perguntas[idx], estado: { passo: estado.passo + 1 } };
    }
    if (modo === 'especialista') {
      return {
        resposta: 'Anotado: ' + fala + '. Para uma resposta de especialista de verdade, passo isso ao Kai pelo evento de comando e ele monta o raciocínio.',
        estado: estado, encaminharParaKai: true
      };
    }
    return { resposta: 'Ouvi você dizer: ' + fala + '. Quer que eu transforme isso em comando para outra IA do KORVIL?', estado: estado };
  }

  function emitir(nome, detalhe) {
    if (typeof document !== 'undefined') document.dispatchEvent(new CustomEvent(nome, { detail: detalhe }));
    return { evento: nome, detalhe: detalhe };
  }

  /* ---------- navegador: escutar e falar ---------- */

  function suporteVoz() {
    if (typeof window === 'undefined') return { escuta: false, fala: false };
    return {
      escuta: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
      fala: Boolean(window.speechSynthesis)
    };
  }

  function listarVozes() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return [];
    return window.speechSynthesis.getVoices().map(function (v) {
      return { nome: v.name, idioma: v.lang, padrao: v.default };
    });
  }

  function falar(texto, opcoes) {
    opcoes = opcoes || {};
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      return Promise.reject(new Error('fala não é suportada neste navegador'));
    }
    return new Promise(function (resolve) {
      var frase = new SpeechSynthesisUtterance(String(texto));
      frase.lang = opcoes.idioma || 'pt-BR';
      frase.rate = opcoes.velocidade || 1;
      if (opcoes.voz) {
        var achada = window.speechSynthesis.getVoices().filter(function (v) { return v.name === opcoes.voz; })[0];
        if (achada) frase.voice = achada;
      }
      frase.onstart = function () { emitir('korvil:voz-falando', { texto: String(texto), fase: 'inicio' }); };
      frase.onend = function () { emitir('korvil:voz-falando', { texto: String(texto), fase: 'fim' }); resolve(); };
      frase.onerror = function () { resolve(); };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(frase);
    });
  }

  function criarEscuta(opcoes) {
    opcoes = opcoes || {};
    if (typeof window === 'undefined') throw new Error('escuta só funciona no navegador');
    var Reconhecedor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Reconhecedor) throw new Error('reconhecimento de fala não é suportado neste navegador; tente Chrome ou Edge');
    var rec = new Reconhecedor();
    rec.lang = opcoes.idioma || 'pt-BR';
    rec.interimResults = true;
    rec.continuous = Boolean(opcoes.continuo);
    rec.onstart = function () { emitir('korvil:voz-ouvindo', { fase: 'inicio' }); if (opcoes.aoComecar) opcoes.aoComecar(); };
    rec.onend = function () { emitir('korvil:voz-ouvindo', { fase: 'fim' }); if (opcoes.aoParar) opcoes.aoParar(); };
    rec.onerror = function (e) { if (opcoes.aoErro) opcoes.aoErro(e.error || 'erro de escuta'); };
    rec.onresult = function (e) {
      var parcial = '', final = '';
      for (var i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript;
        else parcial += e.results[i][0].transcript;
      }
      if (parcial && opcoes.aoParcial) opcoes.aoParcial(parcial);
      if (final) {
        var texto = final.trim();
        emitir('korvil:voz-transcricao', { texto: texto, idioma: rec.lang, quando: Date.now() });
        emitir('korvil:voz-comando', { comando: texto, texto: texto });
        if (opcoes.aoTexto) opcoes.aoTexto(texto);
      }
    };
    return {
      iniciar: function () { rec.start(); },
      parar: function () { rec.stop(); }
    };
  }

  // Quando o K-O.R captura e descreve, a K-ONVERSA fala a descrição.
  function escutarCapturas(opcoes) {
    opcoes = opcoes || {};
    if (typeof document === 'undefined') return function () {};
    function aoReceber(e) {
      var descricao = e.detail && e.detail.descricao;
      if (!descricao) return;
      var opts = typeof opcoes === 'function' ? opcoes() : opcoes;
      if (opts.aoDescrever) opts.aoDescrever(descricao);
      falar(descricao, opts).catch(function () {});
    }
    document.addEventListener('korvil:video-captura', aoReceber);
    return function () { document.removeEventListener('korvil:video-captura', aoReceber); };
  }

  var api = {
    MODOS: MODOS, PERGUNTAS_ENTREVISTA: PERGUNTAS_ENTREVISTA,
    responderLocal: responderLocal, traduzirLocal: traduzirLocal,
    suporteVoz: suporteVoz, listarVozes: listarVozes, falar: falar,
    criarEscuta: criarEscuta, escutarCapturas: escutarCapturas, emitir: emitir
  };
  global.KonversaVoz = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
