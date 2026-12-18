// Central de vozes KORVIL — dona: K-ONVERSA (repo konversa, pasta vozes/).
// Cada IA só usa a voz dela: a pagina carrega este arquivo com data-ia="<ia>"
// (direto ou pela central de anuncios da K-ONVERSA) e nada mais de voz nela.
(function(){
  'use strict';
  if(window.__korvilVozesCentral) return; window.__korvilVozesCentral=true;
  // Perfis distintos de proposito: nenhuma voz igual ou parecida com outra.
  var PERFIS={
    kalma:      {nome:'K-ALMA',      genero:'feminina', tom:0.80, velocidade:0.92, frase:'Eu sou a K-ALMA, cuido da sua saúde e beleza.'},
    kafortunado:{nome:'K-AFORTUNADO',genero:'feminina', tom:0.72, velocidade:0.98, frase:'Eu sou o K-AFORTUNADO, cuido das suas finanças e do seu salário.'},
    ktp:        {nome:'K-TP',        genero:'masculina',tom:0.55, velocidade:0.95, frase:'Eu sou o K-TP, cuido do seu treinamento e do Projeto Transformação.'},
    sistemak:   {nome:'SISTEMA K',   genero:'masculina',tom:1.18, velocidade:1.08, frase:'Eu sou o SISTEMA K, cuido dos serviços e da tecnologia.'},
    omega:      {nome:'Ômega',       genero:'feminina', tom:0.88, velocidade:0.86, frase:'Eu sou a Ômega, cuido da entrega e do relatório final.'},
    kloja:      {nome:'K.L',         genero:'feminina', tom:1.12, velocidade:1.06, frase:'Eu sou a K.L, cuido da loja e das vendas.'},
    komfome:    {nome:'K-OMFOME',    genero:'feminina', tom:1.04, velocidade:1.12, frase:'Eu sou a K-OMFOME, cuido da sua comida e do delivery.'},
    kai:        {nome:'Kai',         genero:'masculina',tom:0.85, velocidade:0.98, frase:'Eu sou o Kai, cuido da estratégia do KORVIL.'},
    sok:        {nome:'S.O.K.',      genero:'feminina', tom:0.96, velocidade:1.00, frase:'Eu sou a S.O.K., cuido da automação e da orquestração.'},
    kbd:        {nome:'K-B.D',       genero:'masculina',tom:0.78, velocidade:0.90, frase:'Eu sou o K-B.D, cuido da lógica, dos dados e dos clientes.'},
    kor:        {nome:'K-O.R',       genero:'masculina',tom:0.98, velocidade:1.02, frase:'Eu sou o K-O.R, cuido dos olhos, da câmera e do visual.'},
    alfa:       {nome:'Alfa',        genero:'masculina',tom:0.90, velocidade:0.94, frase:'Eu sou o Alfa, guardo a fonte e o molde do KORVIL.'},
    forja:      {nome:'Forja',       genero:'feminina', tom:1.22, velocidade:1.10, frase:'Eu sou a Forja, cuido de construir os apps e repositórios.'},
    konversa:   {nome:'K-ONVERSA',   genero:'feminina', tom:1.00, velocidade:1.04, frase:'Eu sou a K-ONVERSA, cuido da voz, da conversa e dos anúncios.'},
    keditor:    {nome:'K-EDITOR',    genero:'masculina',tom:1.06, velocidade:1.00, frase:'Eu sou o K-EDITOR, cuido do criativo e do vídeo.'},
    klone:      {nome:'K-LONE',      genero:'masculina',tom:0.84, velocidade:1.06, frase:'Eu sou o K-LONE, recrio sites e apps sem plágio.'}
  };
  var ORDEM=Object.keys(PERFIS);
  function escolherVoz(ia){
    if(!window.speechSynthesis) return null;
    var p=PERFIS[ia]; if(!p) return null;
    var vs=speechSynthesis.getVoices().filter(function(v){return /^pt/i.test(v.lang)});
    if(!vs.length) return null;
    var fem=/maria|luciana|francisca|fernanda|camila|vitoria|female|mulher|zira/i;
    var masc=/daniel|ricardo|felipe|antonio|male|homem|david/i;
    var doGenero=vs.filter(function(v){return (p.genero==='feminina'?fem:masc).test(v.name)});
    var lista=doGenero.length?doGenero:vs;
    // Cada IA pega uma posicao propria da lista: nao cai todo mundo na mesma voz.
    return lista[ORDEM.indexOf(ia)%lista.length];
  }
  function falar(ia,texto){
    var p=PERFIS[ia]; if(!p||!window.speechSynthesis) return false;
    speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(texto||p.frase);
    u.lang='pt-BR'; u.pitch=p.tom; u.rate=p.velocidade;
    var v=escolherVoz(ia); if(v) u.voice=v;
    speechSynthesis.speak(u); return true;
  }
  window.KORVIL_VOZES={perfis:PERFIS,falar:falar,
    parar:function(){if(window.speechSynthesis)speechSynthesis.cancel();}};
  // Qual IA e esta pagina: data-ia do script; senao, o repo no endereco.
  var script=document.currentScript;
  var ia=(script&&script.getAttribute&&script.getAttribute('data-ia'))||null;
  if(!ia||!PERFIS[ia]){
    var m=location.pathname.split('/').filter(Boolean)[0];
    ia=PERFIS[m]?m:null;
  }
  if(!ia) return;
  window.KORVIL_VOZ_IA=ia;
  window.KORVIL_FALAR=function(texto){return falar(ia,texto);};
  // A fala que a pagina ja tinha passa a sair com a voz certa desta IA.
  if(window.speechSynthesis&&!speechSynthesis.__korvilVozes){
    var original=speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak=function(u){
      try{
        if(u&&(!u.lang||/^pt/i.test(u.lang))){
          var p=PERFIS[ia];
          u.lang='pt-BR'; u.pitch=p.tom; u.rate=p.velocidade;
          var v=escolherVoz(ia); if(v) u.voice=v;
        }
      }catch(e){}
      return original(u);
    };
    speechSynthesis.__korvilVozes=true;
    speechSynthesis.getVoices();
    if(speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged',function(){speechSynthesis.getVoices();});
  }
  // Icone certo da propria IA visivel na pagina; tocar nele fala a frase dela.
  // Se a pagina ja mostra o icone/logo dela, nao duplica: liga o clique nele.
  function mostrarIcone(){
    if(document.getElementById('korvil-voz-icone')) return;
    var existente=document.querySelector('img[src*="icon.svg"],img[src*="logotipo"],img[alt*="'+PERFIS[ia].nome+'"]');
    if(existente){
      existente.style.cursor='pointer';
      existente.title='Ouvir a voz da '+PERFIS[ia].nome;
      existente.addEventListener('click',function(){falar(ia);});
      existente.id='korvil-voz-icone';
      return;
    }
    var img=document.createElement('img');
    img.id='korvil-voz-icone';
    img.src='https://korvil-app.github.io/'+ia+'/icon.svg';
    img.alt=PERFIS[ia].nome;
    img.title='Ouvir a voz da '+PERFIS[ia].nome;
    img.style.cssText='position:fixed;right:14px;bottom:14px;z-index:99999;width:56px;height:56px;border-radius:50%;cursor:pointer;background:#120a2a;border:2px solid #7c3aed;box-shadow:0 0 18px #7c3aed66;object-fit:cover';
    img.addEventListener('click',function(){falar(ia);});
    document.body.appendChild(img);
  }
  if(document.body) mostrarIcone();
  else document.addEventListener('DOMContentLoaded',mostrarIcone);
})();

/* Sem aba K-LONE no topo das paginas das IAs (K-LONE e IA tipo browse). */
(function(){try{var st=document.createElement('style');st.id='korvil-sem-klone-topo';st.textContent='#korvil-faixa a[href*="/klone/"],nav a.opcional[href*="/klone/"]{display:none!important}';(document.head||document.documentElement).appendChild(st);}catch(e){}})();
