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
    if(!vs.length) vs=speechSynthesis.getVoices();
    if(!vs.length) return null;
    var fem=/maria|luciana|francisca|fernanda|camila|vitoria|vitória|joana|ines|inês|catarina|female|mulher|zira/i;
    var masc=/daniel|ricardo|felipe|antonio|antônio|joao|joão|pedro|male|homem|david/i;
    var doGenero=vs.filter(function(v){return (p.genero==='feminina'?fem:masc).test(v.name)});
    var lista=doGenero.length?doGenero:vs;
    // Posicao propria dentro do genero dela: 8 femininas e 8 masculinas,
    // nenhuma cai na mesma voz da outra quando o aparelho tem vozes variadas.
    var doMesmoGenero=ORDEM.filter(function(k){return PERFIS[k].genero===p.genero});
    return lista[doMesmoGenero.indexOf(ia)%lista.length];
  }
  function falar(ia,texto){
    var p=PERFIS[ia]; if(!p||!window.speechSynthesis) return false;
    function dizer(){
      speechSynthesis.cancel();
      var u=new SpeechSynthesisUtterance(texto||p.frase);
      u.lang='pt-BR'; u.pitch=p.tom; u.rate=p.velocidade;
      var v=escolherVoz(ia); if(v) u.voice=v;
      speechSynthesis.speak(u);
    }
    // Se as vozes do aparelho ainda nao carregaram, espera carregar para
    // nao sair na voz padrao errada.
    if(!speechSynthesis.getVoices().length&&speechSynthesis.addEventListener){
      var feito=false;
      speechSynthesis.addEventListener('voiceschanged',function(){if(!feito){feito=true;dizer();}});
      setTimeout(function(){if(!feito){feito=true;dizer();}},600);
    } else dizer();
    return true;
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
  // Icone flutuante certo da propria IA no canto, em TODAS as paginas;
  // tocar nele abre o chat dela na propria pagina e fala a frase dela.
  // Se a pagina ja tem lancador flutuante proprio de chat (ex.: K.L), nao
  // duplica: so liga a voz dela no clique dele.
  function lancadorProprio(){
    var els=document.querySelectorAll('img,button,a,div');
    for(var i=0;i<els.length;i++){
      var e=els[i]; if(e.id==='korvil-voz-icone'||e.id==='korvil-chat'||(e.id&&e.id.indexOf('korvil-')===0)) continue;
      var cs=getComputedStyle(e);
      if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden') continue;
      var r=e.getBoundingClientRect();
      if(r.width<38||r.width>96||r.height<38||r.height>96) continue;
      if(innerWidth-r.right>44||innerHeight-r.bottom>90) continue;
      if(e.querySelector&&e.querySelector('img[src*="icon"],img[src*="logotipo"],img[alt*="'+PERFIS[ia].nome+'"]')) return e;
      if(e.tagName==='IMG') return e;
    }
    return null;
  }
  function abrirChat(){
    var painel=document.getElementById('korvil-chat');
    if(painel){painel.style.display=painel.style.display==='none'?'flex':'none';return;}
    var p=PERFIS[ia];
    painel=document.createElement('div');
    painel.id='korvil-chat';
    painel.style.cssText='position:fixed;right:14px;bottom:84px;z-index:99998;width:min(340px,calc(100vw - 28px));height:min(460px,calc(100dvh - 110px));display:flex;flex-direction:column;background:#0b0618;color:#fff;border:1px solid #7c3aed;border-radius:18px;box-shadow:0 12px 40px #000c;overflow:hidden;font-family:system-ui,sans-serif';
    painel.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:#160b33;border-bottom:1px solid #7c3aed66">'
      +'<img src="https://korvil-app.github.io/'+ia+'/icon.svg" alt="" style="width:38px;height:38px;border-radius:50%;object-fit:cover;background:#120a2a">'
      +'<div style="flex:1;min-width:0"><b>'+p.nome+'</b><div style="font-size:12px;opacity:.75">chat da IA · voz dela</div></div>'
      +'<button id="korvil-chat-fechar" style="background:none;border:0;color:#fff;font-size:20px;cursor:pointer">×</button></div>'
      +'<div id="korvil-chat-msgs" style="flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px"></div>'
      +'<div style="display:flex;gap:8px;padding:10px;border-top:1px solid #7c3aed66">'
      +'<input id="korvil-chat-txt" placeholder="Mensagem para '+p.nome+'..." autocomplete="off" style="flex:1;min-width:0;background:#120a2a;border:1px solid #7c3aed66;border-radius:999px;color:#fff;padding:10px 14px">'
      +'<label title="Anexar arquivo" style="cursor:pointer;font-size:20px">📎<input id="korvil-chat-anexo" type="file" multiple style="display:none"></label>'
      +'<button id="korvil-chat-mic" title="Falar com ela" style="background:none;border:0;color:#fff;font-size:20px;cursor:pointer">🎙</button>'
      +'<button id="korvil-chat-enviar" style="background:#7c3aed;border:0;border-radius:999px;color:#fff;font-weight:800;padding:10px 16px;cursor:pointer">Enviar</button></div>';
    document.body.appendChild(painel);
    var msgs=painel.querySelector('#korvil-chat-msgs');
    function bolha(t,me){
      var d=document.createElement('div');
      d.textContent=t;
      d.style.cssText='max-width:82%;padding:9px 12px;border-radius:14px;line-height:1.4;'+(me?'align-self:flex-end;background:#7c3aed':'background:#1d1145');
      msgs.appendChild(d); msgs.scrollTop=msgs.scrollHeight;
    }
    bolha(p.frase+' Me escreve aqui que eu respondo com a minha voz.');
    function enviar(){
      var i=painel.querySelector('#korvil-chat-txt');
      if(!i.value.trim())return;
      bolha(i.value,true); i.value='';
      setTimeout(function(){
        var resp='Recebido! Eu sou '+p.nome+' e estou aqui na minha página para te atender.';
        bolha(resp); falar(ia,resp);
      },450);
    }
    painel.querySelector('#korvil-chat-enviar').onclick=enviar;
    painel.querySelector('#korvil-chat-txt').addEventListener('keydown',function(e){if(e.key==='Enter')enviar();});
    painel.querySelector('#korvil-chat-anexo').onchange=function(ev){Array.prototype.forEach.call(ev.target.files,function(f){bolha('📎 '+f.name+' ('+Math.round(f.size/1024)+' KB)',true);});var r='Arquivo recebido aqui no chat. Eu sou '+p.nome+'.';bolha(r);falar(ia,r);};
    painel.querySelector('#korvil-chat-mic').onclick=function(){var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){bolha('Microfone de voz não disponível neste navegador.');return;}var rec=new SR();rec.lang='pt-BR';rec.onresult=function(ev){painel.querySelector('#korvil-chat-txt').value=ev.results[0][0].transcript;enviar();};rec.start();};
    painel.querySelector('#korvil-chat-fechar').onclick=function(){painel.style.display='none';};
  }
  window.KORVIL_CHAT=function(){abrirChat();};
  function mostrarIcone(){
    if(document.getElementById('korvil-voz-icone')) return;
    var proprio=lancadorProprio();
    if(proprio){
      proprio.id='korvil-voz-icone';
      proprio.title='Chat e voz da '+PERFIS[ia].nome;proprio.style.top='auto';proprio.style.bottom='14px';proprio.style.right='14px';proprio.style.left='auto';
      proprio.style.pointerEvents='auto';proprio.style.zIndex='99999';proprio.style.cursor='pointer';
      proprio.addEventListener('click',function(){abrirChat();falar(ia);});
      return;
    }
    var img=document.createElement('img');
    img.id='korvil-voz-icone';
    img.src='https://korvil-app.github.io/'+ia+'/icon.svg';
    img.alt=PERFIS[ia].nome;
    img.title='Chat e voz da '+PERFIS[ia].nome;
    img.style.cssText='position:fixed;right:14px;bottom:14px;z-index:2147483000;pointer-events:auto;touch-action:manipulation;width:56px;height:56px;border-radius:50%;cursor:pointer;background:#120a2a;border:2px solid #7c3aed;box-shadow:0 0 18px #7c3aed66;object-fit:cover';
    img.addEventListener('click',function(){abrirChat();falar(ia);});
    document.body.appendChild(img);
    // Icone/logo da IA que a pagina ja mostra tambem abre o chat dela.
    var existente=document.querySelector('img[src*="icon.svg"],img[src*="logotipo"]');
    if(existente&&existente.id!=='korvil-voz-icone'&&!existente.closest('a')){
      existente.style.cursor='pointer';
      existente.title='Chat e voz da '+PERFIS[ia].nome;
      existente.addEventListener('click',function(){abrirChat();falar(ia);});
    }
  }
  if(!window.__korvilCG){var cg=document.createElement('script');cg.src='https://korvil-app.github.io/kor/CG/cg.js';cg.setAttribute('data-pagina',ia);document.head.appendChild(cg);}
  if(document.body) mostrarIcone();
  else document.addEventListener('DOMContentLoaded',mostrarIcone);
})();

/* Sem aba K-LONE no topo das paginas das IAs (K-LONE e IA tipo browse). */
(function(){try{var st=document.createElement('style');st.id='korvil-sem-klone-topo';st.textContent='#korvil-faixa a[href*="/klone/"],nav a.opcional[href*="/klone/"]{display:none!important}';(document.head||document.documentElement).appendChild(st);}catch(e){}})();
