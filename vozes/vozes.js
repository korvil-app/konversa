// Central de vozes KORVIL — dona: K-ONVERSA. Cada IA puxa só a voz dela daqui.
(function(){
  var PERFIS={
    kalma:{genero:'feminina',tom:0.8,velocidade:0.95},
    kafortunado:{genero:'feminina',tom:0.75,velocidade:0.95},
    ktp:{genero:'masculina',tom:0.55,velocidade:0.95},
    sistemak:{genero:'masculina',tom:1.15,velocidade:1.05},
    omega:{genero:'feminina',tom:1.0,velocidade:1.0},
    kloja:{genero:'feminina',tom:1.1,velocidade:1.05},
    komfome:{genero:'feminina',tom:1.0,velocidade:1.05},
    kai:{genero:'masculina',tom:0.85,velocidade:0.98,audio:'https://korvil-app.github.io/konversa/vozes/kai-voz-sistema.mp3'},
    sok:{genero:'feminina',tom:1.0,velocidade:1.0},
    kbd:{genero:'masculina',tom:0.9,velocidade:1.0},
    kor:{genero:'masculina',tom:0.9,velocidade:1.0},
    alfa:{genero:'masculina',tom:0.9,velocidade:1.0},
    forja:{genero:'feminina',tom:1.0,velocidade:1.0},
    konversa:{genero:'feminina',tom:1.0,velocidade:1.0},
    keditor:{genero:'masculina',tom:0.95,velocidade:1.0},
    klone:{genero:'masculina',tom:0.9,velocidade:1.0}
  };
  function escolherVoz(genero){
    var vs=(window.speechSynthesis?speechSynthesis.getVoices():[]).filter(function(v){return /^pt/i.test(v.lang)});
    if(!vs.length) return null;
    var fem=/maria|luciana|francisca|fernanda|female|mulher|zira/i, masc=/daniel|ricardo|felipe|male|homem|david/i;
    var alvo=genero==='feminina'?fem:masc;
    return vs.find(function(v){return alvo.test(v.name)})||vs[0];
  }
  window.KORVIL_VOZES={
    perfis:PERFIS,
    falar:function(ia,texto){
      var p=PERFIS[ia]; if(!p||!window.speechSynthesis) return false;
      speechSynthesis.cancel();
      var u=new SpeechSynthesisUtterance(texto);
      u.lang='pt-BR'; u.pitch=p.tom; u.rate=p.velocidade;
      var v=escolherVoz(p.genero); if(v) u.voice=v;
      speechSynthesis.speak(u); return true;
    },
    parar:function(){ if(window.speechSynthesis) speechSynthesis.cancel(); },
    tocar:function(ia){ var p=PERFIS[ia]; if(!p||!p.audio) return false; var a=new Audio(p.audio); a.play(); return true; }
  };
  // Ligacao por pagina: <script src=".../vozes/vozes.js" data-ia="kai"></script>
  var iaPagina=(document.currentScript&&document.currentScript.dataset&&document.currentScript.dataset.ia)||null;
  window.KORVIL_VOZ_IA=iaPagina;
  window.KORVIL_FALAR=function(texto){ return iaPagina?window.KORVIL_VOZES.falar(iaPagina,texto):false; };
  // A fala que a pagina ja tinha passa a usar o perfil (genero/tom/velocidade) da IA dela.
  if(iaPagina&&PERFIS[iaPagina]&&window.speechSynthesis&&!speechSynthesis.__korvilVozes){
    var falarOriginal=speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak=function(u){
      try{
        var p=PERFIS[iaPagina];
        if(u&&(!u.lang||/^pt/i.test(u.lang))){
          u.lang='pt-BR'; u.pitch=p.tom; u.rate=p.velocidade;
          var v=escolherVoz(p.genero); if(v) u.voice=v;
        }
      }catch(e){}
      return falarOriginal(u);
    };
    speechSynthesis.__korvilVozes=true;
  }
  if(window.speechSynthesis) speechSynthesis.getVoices();
})();
