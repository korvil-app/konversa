/* K-ONVERSA — só voz. Nenhum código de câmera aqui: vídeo é do K-O.R, no repo kor.
   Função combinada voz+vídeo: este arquivo conversa com o video.js por eventos. */
(function () {
  'use strict';
  var reconhecimento = null, ouvindo = false, falando = false, transcricao = '';
  function emitir(nome, detalhe) { window.dispatchEvent(new CustomEvent(nome, { detail: detalhe })); }
  function vozes() { return ('speechSynthesis' in window) ? speechSynthesis.getVoices() : []; }
  function escolherVoz(nomeOuLang) {
    var lista = vozes();
    return lista.find(function (v) { return v.name === nomeOuLang; }) ||
           lista.find(function (v) { return v.lang && v.lang.toLowerCase().indexOf((nomeOuLang || 'pt-br').toLowerCase()) === 0; }) ||
           lista[0] || null;
  }
  function falar(texto, opcoes) {
    opcoes = opcoes || {};
    if (!('speechSynthesis' in window)) { emitir('korvil:voz-falando', { falando: false, erro: 'Este navegador não tem voz de leitura.' }); return false; }
    if (opcoes.interromper !== false) speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(String(texto || ''));
    u.lang = opcoes.lang || 'pt-BR'; u.rate = opcoes.velocidade || 1; u.pitch = opcoes.tom || 1;
    var v = escolherVoz(opcoes.voz || u.lang); if (v) u.voice = v;
    u.onstart = function () { falando = true; emitir('korvil:voz-falando', { falando: true, texto: u.text }); };
    u.onend = u.onerror = function () { falando = false; emitir('korvil:voz-falando', { falando: false, texto: u.text }); };
    speechSynthesis.speak(u); return true;
  }
  function pararFala() { if ('speechSynthesis' in window) speechSynthesis.cancel(); falando = false; emitir('korvil:voz-falando', { falando: false }); }
  function interpretarComando(texto) {
    var t = String(texto || '').toLowerCase();
    if (/captur|foto|fotograf/.test(t)) return 'capturar';
    if (/descrev|o que (você |vc )?v(ê|e)|olha/.test(t)) return 'descrever';
    if (/liga.*(câmera|camera|vídeo|video)/.test(t)) return 'ligar-video';
    if (/desliga.*(câmera|camera|vídeo|video)/.test(t)) return 'desligar-video';
    if (/para|silêncio|silencio|cala/.test(t)) return 'parar';
    return null;
  }
  function ouvir(opcoes) {
    opcoes = opcoes || {};
    var R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) { emitir('korvil:voz-ouvindo', { ouvindo: false, erro: 'Este navegador não reconhece voz aqui. Tente no Chrome.' }); return false; }
    if (ouvindo) return true;
    reconhecimento = new R();
    reconhecimento.lang = opcoes.lang || 'pt-BR';
    reconhecimento.continuous = opcoes.continuo !== false;
    reconhecimento.interimResults = true;
    reconhecimento.onresult = function (e) {
      var parcial = '', final = '';
      for (var i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript; else parcial += e.results[i][0].transcript;
      }
      transcricao = (final || parcial).trim();
      emitir('korvil:voz-transcricao', { texto: transcricao, final: !!final });
      if (final) {
        var comando = interpretarComando(final);
        if (comando === 'parar') pararFala();
        else if (comando) emitir('korvil:voz-comando', { comando: comando, texto: final.trim() });
        if (typeof opcoes.aoOuvir === 'function') opcoes.aoOuvir(final.trim(), comando);
      }
    };
    reconhecimento.onerror = function (e) { ouvindo = false; emitir('korvil:voz-ouvindo', { ouvindo: false, erro: e.error }); };
    reconhecimento.onend = function () { ouvindo = false; emitir('korvil:voz-ouvindo', { ouvindo: false }); };
    reconhecimento.start(); ouvindo = true; emitir('korvil:voz-ouvindo', { ouvindo: true }); return true;
  }
  function pararOuvir() { if (reconhecimento) try { reconhecimento.stop(); } catch (e) {} ouvindo = false; emitir('korvil:voz-ouvindo', { ouvindo: false }); }
  /* Combinação com o K-O.R: escuta a captura do vídeo e fala a descrição.
     O código de câmera continua só no repo kor; aqui só chega o evento. */
  function conectarVideo(KOR_VIDEO) {
    window.addEventListener('korvil:video-captura', function (e) {
      var d = e.detail || {};
      if (d.descricao) falar(d.descricao);
    });
    if (KOR_VIDEO && typeof KOR_VIDEO.conectarVoz === 'function') KOR_VIDEO.conectarVoz(window.KONVERSA_VOZ);
    return true;
  }
  window.KONVERSA_VOZ = {
    ouvir: ouvir, pararOuvir: pararOuvir, falar: falar, pararFala: pararFala,
    interromper: pararFala, vozes: vozes, escolherVoz: escolherVoz,
    interpretarComando: interpretarComando, conectarVideo: conectarVideo,
    estado: function () { return { ouvindo: ouvindo, falando: falando, transcricao: transcricao }; },
    dona: 'K-ONVERSA', repo: 'konversa'
  };
})();
