// Central de vozes KORVIL — dona: K-ONVERSA (repo konversa, pasta vozes/).
// Cada IA só usa a voz dela: a página carrega este arquivo com data-ia="<ia>"
// (direto ou pela central de anuncios da K-ONVERSA) e nada mais de voz nela.
// O chat responde com motor LOCAL de conhecimento (sem chave em HTML
// publico, sem fingir IA externa) e navega clicando no botao/link visivel
// da pagina ou do iframe filho. Dentro de iframe nao cria icone/chat/CG:
// o topo ja tem, duplicar bagunca a tela (Mapa K + Torre K).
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
  // Ponte Vozes das IAs (Configuracoes especiais > Vozes das IAs, tela em
  // vozes/vozes-das-ias/): a configuracao salva pelo dono no aparelho
  // (localStorage, mesma chave da tela) e a fonte que este motor le ao
  // falar. So dentro do repo konversa; as outras IAs so usam a voz
  // configurada aqui. Sem configuracao salva, vale o perfil acima.
  (function(){
    try{
      var salvo=window.localStorage&&localStorage.getItem('korvil.vozesDasIas.v1');
      if(!salvo) return;
      var dados=JSON.parse(salvo);
      var vozes=(dados&&dados.vozes)||dados||{};
      var mapa={kalma:'k-alma',kafortunado:'k-afortunado',ktp:'k-tp',sistemak:'sistema-k',
        omega:'omega',kloja:'k-l',komfome:'k-omfome',kai:'k-a-i',sok:'s-o-k',kbd:'k-b-d',
        kor:'k-o-r',alfa:'alfa',forja:'forja',konversa:'k-onversa',keditor:'k-editor',klone:'k-lone'};
      function limitar(v,min,max,padrao){var n=parseFloat(v);return isFinite(n)?Math.min(max,Math.max(min,n)):padrao;}
      Object.keys(mapa).forEach(function(chave){
        var cfg=vozes[mapa[chave]], perfil=PERFIS[chave];
        if(!cfg||!perfil) return;
        if(typeof cfg==='string'){ if(cfg==='masculina'||cfg==='feminina') perfil.genero=cfg; return; }
        if(cfg.genero==='masculina'||cfg.genero==='feminina') perfil.genero=cfg.genero;
        if(typeof cfg.nome==='string'&&cfg.nome.trim()&&cfg.nome!==perfil.nome){
          perfil.nome=cfg.nome; perfil.frase='Eu sou '+cfg.nome+'.';
        }
        if(typeof cfg.modelo==='string') perfil.modelo=cfg.modelo;
        if(typeof cfg.personalidade==='string') perfil.personalidade=cfg.personalidade;
        if(typeof cfg.timbre==='string') perfil.timbre=cfg.timbre;
        perfil.tom=limitar(cfg.pitch,0.1,2,perfil.tom);
        perfil.velocidade=limitar(cfg.rate,0.3,2.5,perfil.velocidade);
        perfil.volume=limitar(cfg.volume,0,1,1);
        if(typeof cfg.vozAparelho==='string'&&cfg.vozAparelho) perfil.modelo=cfg.vozAparelho;
        if(typeof cfg.idioma==='string') perfil.idioma=cfg.idioma;
        if(typeof cfg.estilo==='string') perfil.estilo=cfg.estilo;
        if(typeof cfg.modo==='string') perfil.modo=cfg.modo;
        perfil.pausaInicialMs=limitar(cfg.pausaInicialMs,0,3000,0);
        perfil.pausaFrasesMs=limitar(cfg.pausaFrasesMs,0,3000,250);
        perfil.pausaVirgulasMs=limitar(cfg.pausaVirgulasMs,0,1500,120);
        perfil.enfase=limitar(cfg.enfase,0,1,0.3);
        if(typeof cfg.pronunciaNome==='string') perfil.pronunciaNome=cfg.pronunciaNome;
        if(typeof cfg.saudacao==='string') perfil.saudacao=cfg.saudacao;
        perfil.bipLigado=cfg.bipLigado!==false;
        perfil.bipVolume=limitar(cfg.bipVolume,0,1,0.25);
        perfil.bipFrequencia=limitar(cfg.bipFrequencia,200,2400,880);
        perfil.bipDuracaoMs=limitar(cfg.bipDuracaoMs,40,800,140);
        if(typeof cfg.bipOnda==='string') perfil.bipOnda=cfg.bipOnda;
        if(typeof cfg.sotaque==='string') perfil.sotaque=cfg.sotaque;
        if(typeof cfg.idadeVoz==='string') perfil.idadeVoz=cfg.idadeVoz;
        if(typeof cfg.tipoVoz==='string') perfil.tipoVoz=cfg.tipoVoz;
        perfil.naturalidade=limitar(cfg.naturalidade,0,1,0.7);
        if(typeof cfg.emocao==='string') perfil.emocao=cfg.emocao;
        perfil.clareza=limitar(cfg.clareza,0,1,0.55);
        perfil.energia=limitar(cfg.energia,0,1,0.55);
        perfil.suavidade=limitar(cfg.suavidade,0,1,0.45);
        perfil.entonacao=limitar(cfg.entonacao,0,1,0.6);
        if(typeof cfg.ritmo==='string') perfil.ritmo=cfg.ritmo;
        if(typeof cfg.presenca==='string') perfil.presenca=cfg.presenca;
        if(typeof cfg.expressoes==='string') perfil.expressoes=cfg.expressoes;
        if(typeof cfg.dicionarioPronuncia==='string') perfil.dicionarioPronuncia=cfg.dicionarioPronuncia;
      });
    }catch(e){/* configuracao ilegivel: segue com os perfis da Central */}
  })();
  function escolherVoz(ia){
    if(!window.speechSynthesis) return null;
    var p=PERFIS[ia]; if(!p) return null;
    if(p.modelo){
      var doModelo=speechSynthesis.getVoices().filter(function(v){
        return (v.name||'').toLowerCase().indexOf(String(p.modelo).toLowerCase())>=0;});
      if(doModelo.length) return doModelo[0];
    }
    var idioma=(p.sotaque==='portugal'?'pt-PT':(p.idioma||'pt-BR')).toLowerCase();
    var vs=speechSynthesis.getVoices().filter(function(v){return (v.lang||'').toLowerCase()===idioma});
    if(!vs.length) vs=speechSynthesis.getVoices().filter(function(v){return (v.lang||'').toLowerCase().indexOf(idioma.slice(0,2))===0});
    if(!vs.length) vs=speechSynthesis.getVoices();
    if(!vs.length) return null;
    var fem=/maria|luciana|francisca|fernanda|camila|vitoria|vitória|joana|ines|inês|catarina|female|mulher|zira/i;
    var masc=/daniel|ricardo|felipe|antonio|antônio|joao|joão|pedro|male|homem|david/i;
    var tipo=p.tipoVoz||p.genero;
    var doGenero=tipo==='neutra'?vs:vs.filter(function(v){return (tipo==='feminina'?fem:masc).test(v.name)});
    var lista=doGenero.length?doGenero:vs;
    var naturais=lista.filter(function(v){return /natural|neural|enhanced|premium|online|wavenet|journey/i.test(v.name||'')});
    if(naturais.length) lista=naturais;
    var idade={crianca:/child|kid|crian/i,jovem:/young|jovem|junior/i,maduro:/mature|madur/i,idoso:/senior|elder|idos/i}[p.idadeVoz];
    if(idade){var daIdade=lista.filter(function(v){return idade.test(v.name||'')}); if(daIdade.length) lista=daIdade;}
    // Posicao propria dentro do genero dela: 8 femininas e 8 masculinas,
    // nenhuma cai na mesma voz da outra quando o aparelho tem vozes variadas.
    var doMesmoGenero=ORDEM.filter(function(k){return PERFIS[k].genero===p.genero});
    return lista[doMesmoGenero.indexOf(ia)%lista.length];
  }
  function ajustesDe(p){
    var pitch=p.tom,rate=p.velocidade,volume=(typeof p.volume==='number'?p.volume:1);
    var timbre={suave:[-0.05,-0.05,-0.1],firme:[-0.08,0,0.05],grave:[-0.25,-0.05,0],agudo:[0.25,0.05,0],
      claro:[0.05,0.01,0.02],leve:[0.07,0.03,-0.02],quente:[-0.1,-0.08,0],jovem:[0.18,0.08,0],maduro:[-0.15,-0.08,0]}[p.timbre];
    if(timbre){pitch+=timbre[0];rate+=timbre[1];volume+=timbre[2];}
    var estilo={calmo:[-0.05,-0.15,-0.1],animado:[0.12,0.15,0.05],firme:[-0.08,0.02,0.05],
      sussurro:[-0.15,-0.2,-0.55],robotico:[0,-0.12,0],narrador:[-0.05,-0.1,0]}[p.estilo];
    if(estilo){pitch+=estilo[0];rate+=estilo[1];volume+=estilo[2];}
    var sotaque={brasil:[0,0,0],'sao-paulo':[0.01,0.03,0],rio:[0.03,0.02,0],nordeste:[0.04,0.05,0.02],sul:[-0.02,-0.02,0],minas:[-0.01,-0.04,-0.02],portugal:[-0.03,0.04,0]}[p.sotaque];
    if(sotaque){pitch+=sotaque[0];rate+=sotaque[1];volume+=sotaque[2];}
    var idade={crianca:[0.28,0.08,-0.05],jovem:[0.12,0.05,0],adulto:[0,0,0],maduro:[-0.1,-0.05,0],idoso:[-0.16,-0.14,-0.05]}[p.idadeVoz];
    if(idade){pitch+=idade[0];rate+=idade[1];volume+=idade[2];}
    var emocao={alegre:[0.08,0.06,0.05],calma:[-0.04,-0.1,-0.08],seria:[-0.07,-0.03,0.02],carinhosa:[0.03,-0.08,-0.12],animada:[0.12,0.14,0.08],preocupada:[0.05,0.08,-0.03]}[p.emocao];
    if(emocao){pitch+=emocao[0];rate+=emocao[1];volume+=emocao[2];}
    var ritmo={conversando:[0,0],constante:[0,0],pausado:[-0.02,-0.14],rapido:[0.03,0.16],'contando-historia':[-0.03,-0.08]}[p.ritmo];
    if(ritmo){pitch+=ritmo[0];rate+=ritmo[1];}
    var presenca={perto:[-0.03,-0.03,-0.18],longe:[0.02,0.02,-0.35],sussurro:[-0.12,-0.16,-0.6],palco:[0.03,-0.02,0.12]}[p.presenca];
    if(presenca){pitch+=presenca[0];rate+=presenca[1];volume+=presenca[2];}
    function num(v,padrao){return typeof v==='number'&&isFinite(v)?v:padrao;}
    rate+=(num(p.clareza,0.55)-0.55)*-0.18;
    pitch+=(num(p.energia,0.55)-0.55)*0.16; rate+=(num(p.energia,0.55)-0.55)*0.22; volume+=(num(p.energia,0.55)-0.55)*0.18;
    pitch+=(num(p.suavidade,0.45)-0.45)*-0.1; rate+=(num(p.suavidade,0.45)-0.45)*-0.12; volume+=(num(p.suavidade,0.45)-0.45)*-0.16;
    function lim(v,a,b){return Math.min(b,Math.max(a,v));}
    return {pitch:lim(pitch,0.1,2),rate:lim(rate,0.3,2.5),volume:lim(volume,0,1)};
  }
  function bipDe(p,depois){
    if(p.bipLigado===false){depois();return;}
    try{
      var AC=window.AudioContext||window.webkitAudioContext; if(!AC){depois();return;}
      var ctx=bipDe.ctx||(bipDe.ctx=new AC()); if(ctx.state==='suspended')ctx.resume();
      var osc=ctx.createOscillator(),g=ctx.createGain();
      osc.type=['sine','square','triangle','sawtooth'].indexOf(p.bipOnda)>=0?p.bipOnda:'sine';
      osc.frequency.value=p.bipFrequencia||880; g.gain.value=(typeof p.bipVolume==='number'?p.bipVolume:0.25);
      osc.connect(g); g.connect(ctx.destination);
      var dur=p.bipDuracaoMs||140; osc.start(); osc.stop(ctx.currentTime+dur/1000);
      setTimeout(depois,dur+60);
    }catch(e){depois();}
  }
  function falar(ia,texto){
    var p=PERFIS[ia]; if(!p||!window.speechSynthesis) return false;
    if(p.modo==='so-texto') return false; // configurado pelo dono: nao fala
    function dizer(){
      speechSynthesis.cancel();
      var fala=texto||((p.saudacao?p.saudacao+' ':'')+(p.pronunciaNome?'Eu sou '+p.pronunciaNome+'.':p.frase));
      String(p.dicionarioPronuncia||'').split(/\n|;/).forEach(function(linha){
        var partes=linha.split('='); if(partes.length<2) return;
        var de=partes.shift().trim(),para=partes.join('=').trim(); if(!de||!para) return;
        fala=String(fala).replace(new RegExp(de.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),para);
      });
      if((p.expressoes==='pensando'||p.expressoes==='expressiva')&&String(fala).length>40){
        fala=String(fala).replace(/\.\s+/,p.expressoes==='expressiva'?'. É... ':'. Hmm, ');
      }
      var base=ajustesDe(p), voz=escolherVoz(ia), trechos=[];
      (String(fala).match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[fala]).forEach(function(frase){
        frase.split(/,\s*/).forEach(function(parte,i,arr){
          if(parte.trim()) trechos.push({texto:parte.trim(),
            pausa:i<arr.length-1?(p.pausaVirgulasMs||0):(p.pausaFrasesMs||0),excl:/!/.test(frase),perg:/\?/.test(frase)});
        });
      });
      var indice=0;
      function proximo(){
        if(indice>=trechos.length) return;
        var t=trechos[indice++], u=new SpeechSynthesisUtterance(t.texto);
        var enf=t.excl?(p.enfase||0):0;
        var ent=typeof p.entonacao==='number'?p.entonacao:0.6;
        var nat=typeof p.naturalidade==='number'?p.naturalidade:0.7;
        var variacao=p.ritmo==='constante'?0:nat;
        u.lang=p.sotaque==='portugal'?'pt-PT':(p.idioma||'pt-BR');
        u.pitch=Math.min(2,Math.max(0.1,base.pitch+enf*0.3*ent+(t.perg?0.14*ent:0)+Math.cos(indice*1.3)*variacao*0.018));
        u.rate=Math.min(2.5,Math.max(0.3,(base.rate+enf*0.1)*(1+Math.sin(indice*1.7+0.6)*variacao*0.035)));
        u.volume=Math.min(1,Math.max(0,base.volume+enf*0.15));
        if(voz) u.voice=voz;
        u.onend=function(){var respiro=(typeof p.naturalidade==='number'?p.naturalidade:0.7)*(p.ritmo==='pausado'?260:p.ritmo==='contando-historia'?180:90);setTimeout(proximo,(t.pausa||0)+respiro);};
        u.onerror=u.onend;
        speechSynthesis.speak(u);
      }
      setTimeout(function(){bipDe(p,proximo);},p.pausaInicialMs||0);
    }
    if(!speechSynthesis.getVoices().length&&speechSynthesis.addEventListener){
      var feito=false;
      speechSynthesis.addEventListener('voiceschanged',function(){if(!feito){feito=true;dizer();}});
      setTimeout(function(){if(!feito){feito=true;dizer();}},600);
    } else dizer();
    return true;
  }
  window.KORVIL_VOZES={perfis:PERFIS,falar:falar,
    parar:function(){if(window.speechSynthesis)speechSynthesis.cancel();}};
  // Qual IA e esta página: data-ia do script; senao, o repo no endereco.
  var script=document.currentScript;
  var ia=(script&&script.getAttribute&&script.getAttribute('data-ia'))||null;
  if(!ia||!PERFIS[ia]){
    var m=location.pathname.split('/').filter(Boolean)[0];
    ia=PERFIS[m]?m:null;
  }
  if(!ia) return;
  window.KORVIL_VOZ_IA=ia;
  window.KORVIL_FALAR=function(texto){return falar(ia,texto);};

  // ===== Chat com motor LOCAL de conhecimento =====
  // Sem chave/segredo em HTML publico e sem fingir IA externa: entende
  // portugues com ou sem acento, responde sobre a IA da página e sobre a
  // Torre/Mapa K, e EXECUTA navegacao clicando no botao/link visivel da
  // página (ou do iframe filho, via postMessage). O que nao sabe, diz.
  var emIframe=false;
  try{emIframe=window.top!==window;}catch(e){emIframe=true;}
  var ehTorre=(ia==='alfa'||/mapa|torre/i.test(location.pathname||''));
  function norm(s){
    s=String(s==null?'':s).toLowerCase();
    if(s.normalize) s=s.normalize('NFD').replace(/[̀-ͯ]/g,'');
    return ' '+s.replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim()+' ';
  }
  function tem(t){for(var i=1;i<arguments.length;i++){if(t.indexOf(' '+arguments[i]+' ')>=0)return true;}return false;}
  function algum(t,lista){for(var i=0;i<lista.length;i++){if(t.indexOf(' '+lista[i]+' ')>=0)return true;}return false;}

  var FUNCOES={
    kalma:'Eu sou a K-ALMA, setor 4 da Torre K: saúde e beleza. Saúde tem Terapia Holística, Fisioterapia e Dentista; Beleza tem Cabeleireiro Unissex, Manicure e Pedicure e Esteticista.',
    kafortunado:'Eu sou o K-AFORTUNADO, setor 3 da Torre K: empreendedorismo e finanças, com consultoria nos dois ambientes. Cuido do dinheiro, do caixa e do salário do dono.',
    ktp:'Eu sou o K-TP, setor 2 da Torre K: Treinamento Personalizado e o Projeto Transformação, o ambiente tipo academia com os alunos.',
    sistemak:'Eu sou o SISTEMA K, setor 1 da Torre K: Serviços Profissionais (salas por profissão, tipo eletricista, faxineira e piscineiro) e Tecnologias, para o dono e para todos os setores.',
    omega:'Eu sou a Ômega: cuido da entrega, da execução e do relatório final. Minha sala fica dentro do Estrutuário da Forja, no andar -7.',
    kloja:'Eu sou a K.L: cuido da loja, das vendas e do checkout do KORVIL.',
    komfome:'Eu sou a K-OMFOME: cuido da comida e do delivery do KORVIL.',
    kai:'Eu sou o Kai (K-A.I): cuido da estratégia, da oferta e do texto do KORVIL. Meu estrutuário é o andar -4.',
    sok:'Eu sou a S.O.K., o sistema operacional do KORVIL: automação, orquestração e o controlador universal de aparelhos. Meu estrutuário é o andar -3, com sala de cada IA e das sub-IAs.',
    kbd:'Eu sou o K-B.D: cuido da lógica, dos dados, dos clientes e dos protocolos. Meu estrutuário é o andar -5.',
    kor:'Eu sou o K-O.R: cuido dos olhos do KORVIL, câmera, imagem, visual e HDMI. O CG, comandos por gestos e câmera, é meu; a sala do K-EDITOR fica dentro do meu estrutuário, andar -6.',
    alfa:'Eu sou o Alfa: guardo a fonte e o molde do KORVIL. O Mapa K, a Torre K e os estrutuários moram em mim; meu estrutuário é o andar -2. Pergunta dos andares ou pede, por exemplo: "vai pro K-TP" ou "abre a sala do dentista".',
    forja:'Eu sou a Forja: construo os apps e repositórios do KORVIL. Meu estrutuário é o andar -7, com a sala da Ômega dentro.',
    konversa:'Eu sou a K-ONVERSA: cuido da voz, da conversa, da rede social e dos anúncios. O CV, comando de voz, é meu, e a central de vozes das 16 IAs mora em mim.',
    keditor:'Eu sou o K-EDITOR: cuido do criativo, da imagem e do vídeo. Minha sala fica dentro do Estrutuário K-O.R, andar -6.',
    klone:'Eu sou o K-LONE: recrio sites e apps sem plágio, cada função no nicho da IA dona dela.'
  };
  var ANDARES_TEXTO='Andares da Torre K, de baixo para cima: -7 Estrutuário Forja, -6 Estrutuário K-O.R, -5 Estrutuário K-B.D, -4 Estrutuário Kai, -3 Estrutuário S.O.K., -2 Estrutuário Alfa, -1 Subsolo Laboratório Privado, 0 Garagem Exclusiva (meio subsolo), T Térreo Central, 1 SISTEMA K, 2 K-TP, 3 K-AFORTUNADO, 4 K-ALMA, K Morada do Dono e H Heliponto. Cliente vai do T ao 4; o dono, a todos.';
  var AMBIENTES={
    central:'No T, Central: depois das recepções A, B, C e D vêm Desenvolvimento Humano (sala Agência de Talentos), Cursos/Áreas (Tecnologias com Manutenção de Celulares; Educação Física com K-TP; Empreendedorismo; Finanças; Saúde com K-TH, Massoterapia e Terapia Holística; Beleza com Cabeleireiro, Barbeiro, Manicure e Pedicure e Estética) e Negócios (sala Parcerias).',
    sistemak:'No 1, SISTEMA K: recepções A, B, C e D, depois Serviços Profissionais (salas por profissão: eletricista, faxineira, piscineiro e outras) e Tecnologias (salas de tecnologia para o dono e para todos os setores).',
    ktp:'No 2, K-TP: recepções A, B, C e D, depois Treinamento Personalizado e o Projeto Transformação, o ambiente tipo academia.',
    kafortunado:'No 3, K-AFORTUNADO: recepções A, B, C e D, depois Empreendedorismo (sala Consultoria) e Finanças (sala Consultoria).',
    kalma:'No 4, K-ALMA: recepções A, B, C e D, depois Saúde (Terapia Holística, Fisioterapia e Dentista) e Beleza (Cabeleireiro Unissex, Manicure e Pedicure e Esteticista).'
  };
  var ESTRUTUARIOS=['Alfa','S.O.K.','Kai','K-B.D','K-O.R','Forja']; // -2..-7

  // Destinos navegaveis: [apelidos no texto, termo de busca, rotulo, variantes de botao, info]
  var DESTINOS=[
    [['estrutura externa','aba externa','parte de fora','lado de fora'],'estrutura externa','a Estrutura Externa',['estrutura externa','externa'],'Na aba Estrutura Externa você vê a parte de fora da torre real: clicar num andar mostra o exterior dele.'],
    [['estrutura interna','aba interna','parte de dentro','lado de dentro'],'estrutura interna','a Estrutura Interna',['estrutura interna','interna'],'Na aba Estrutura Interna tudo é dentro da Torre K: o elevador leva ao andar, mostra a recepção interna, e clicando no ambiente e na sala você entra na animação 3D de cada um.'],
    [['estrutuario central'],'estrutuario central','o Estrutuário Central',['estrutuario central'],'O Estrutuário Central é o ambiente 3D principal de criação do dono, com o ESCRITUÁRIO, o livro de registro das criações, dentro dele.'],
    [['estrutuario alfa'],'estrutuario alfa','o Estrutuário Alfa',['estrutuario alfa','alfa'],'O Estrutuário Alfa é o andar -2, logo abaixo do laboratório privado.'],
    [['estrutuario s o k','estrutuario sok'],'estrutuario sok','o Estrutuário S.O.K.',['estrutuario s o k','s o k','sok'],'O Estrutuário S.O.K. é o andar -3, com salas de cada IA e das sub-IAs.'],
    [['estrutuario kai'],'estrutuario kai','o Estrutuário Kai',['estrutuario kai','kai'],'O Estrutuário Kai é o andar -4.'],
    [['estrutuario k b d','estrutuario kbd'],'estrutuario kbd','o Estrutuário K-B.D',['estrutuario k b d','k b d','kbd'],'O Estrutuário K-B.D é o andar -5.'],
    [['estrutuario k o r','estrutuario kor'],'estrutuario kor','o Estrutuário K-O.R',['estrutuario k o r','k o r','kor'],'O Estrutuário K-O.R é o andar -6, com a sala do K-EDITOR dentro.'],
    [['estrutuario forja'],'estrutuario forja','o Estrutuário Forja',['estrutuario forja','forja'],'O Estrutuário Forja é o andar -7, com a sala da Ômega dentro.'],
    [['projeto transformacao','transformacao','academia'],'projeto transformacao','o Projeto Transformação',['projeto transformacao','transformacao'],'O Projeto Transformação fica no 2, K-TP: é o ambiente tipo academia, com os alunos do treinamento.'],
    [['treinamento personalizado','treinamento'],'treinamento personalizado','o Treinamento Personalizado',['treinamento personalizado'],'Treinamento Personalizado é um ambiente do 2, K-TP.'],
    [['agencia de talentos'],'agencia de talentos','a Agência de Talentos',['agencia de talentos'],'A Agência de Talentos é a sala de Desenvolvimento Humano, no T, Central.'],
    [['desenvolvimento humano'],'desenvolvimento humano','o Desenvolvimento Humano',['desenvolvimento humano'],'Desenvolvimento Humano fica no T, Central, com a sala Agência de Talentos.'],
    [['manutencao de celulares','manutencao celular'],'manutencao de celulares','a Manutenção de Celulares',['manutencao de celulares','manutencao'],'Manutenção de Celulares é sala de Tecnologias nos Cursos do T, Central.'],
    [['servicos profissionais','servico profissional'],'servicos profissionais','os Serviços Profissionais',['servicos profissionais'],'Serviços Profissionais é um ambiente do 1, SISTEMA K, com salas por profissão.'],
    [['terapia holistica'],'terapia holistica','a sala de Terapia Holística',['terapia holistica'],'Terapia Holística é sala de Saúde no 4, K-ALMA, e também aparece nos Cursos do T, Central.'],
    [['fisioterapia'],'fisioterapia','a sala de Fisioterapia',['fisioterapia'],'Fisioterapia é sala de Saúde no 4, K-ALMA.'],
    [['dentista'],'dentista','a sala do Dentista',['dentista'],'A sala do Dentista fica na Saúde do 4, K-ALMA.'],
    [['massoterapia'],'massoterapia','a Massoterapia',['massoterapia'],'Massoterapia aparece nos Cursos de Saúde do T, Central.'],
    [['cabeleireiro unissex','cabeleireiro'],'cabeleireiro','o Cabeleireiro',['cabeleireiro unissex','cabeleireiro'],'Cabeleireiro Unissex é sala de Beleza no 4, K-ALMA; também há Cabeleireiro nos Cursos do T.'],
    [['barbeiro','barbearia'],'barbeiro','o Barbeiro',['barbeiro','barbearia'],'Barbeiro aparece nos Cursos de Beleza do T, Central.'],
    [['manicure e pedicure','manicure','pedicure'],'manicure e pedicure','a Manicure e Pedicure',['manicure e pedicure','manicure'],'Manicure e Pedicure é sala de Beleza no 4, K-ALMA.'],
    [['esteticista','estetica'],'esteticista','a Esteticista',['esteticista','estetica'],'Esteticista é sala de Beleza no 4, K-ALMA; Estética também aparece nos Cursos do T.'],
    [['parcerias','parceria'],'parcerias','a sala de Parcerias',['parcerias'],'Parcerias é a sala de Negócios, no T, Central.'],
    [['negocios'],'negocios','os Negócios',['negocios'],'Negócios fica no T, Central, com a sala Parcerias.'],
    [['cursos','curso'],'cursos','os Cursos',['cursos'],'Os Cursos ficam no T, Central: Tecnologias, Educação Física, Empreendedorismo, Finanças, Saúde e Beleza.'],
    [['tecnologias','tecnologia'],'tecnologias','as Tecnologias',['tecnologias'],'Tecnologias é um ambiente do 1, SISTEMA K, e também area de Cursos no T, Central.'],
    [['empreendedorismo'],'empreendedorismo','o Empreendedorismo',['empreendedorismo'],'Empreendedorismo é um ambiente do 3, K-AFORTUNADO, com sala Consultoria; também é área de Cursos no T.'],
    [['financas','financeiro'],'financas','as Finanças',['financas'],'Finanças é um ambiente do 3, K-AFORTUNADO, com sala Consultoria; também é área de Cursos no T.'],
    [['consultoria'],'consultoria','a Consultoria',['consultoria'],'Há sala Consultoria em Empreendedorismo e em Finanças, no 3, K-AFORTUNADO.'],
    [['saude'],'saude','a Saúde',['saude'],'Saúde é um ambiente do 4, K-ALMA: Terapia Holística, Fisioterapia e Dentista.'],
    [['beleza'],'beleza','a Beleza',['beleza'],'Beleza é um ambiente do 4, K-ALMA: Cabeleireiro Unissex, Manicure e Pedicure e Esteticista.'],
    [['morada do dono','morada'],'morada do dono','a Morada do Dono',['morada do dono','morada'],'A Morada do Dono é o andar K, acima do 4, K-ALMA. Acesso só do dono.'],
    [['heliponto'],'heliponto','o Heliponto',['heliponto'],'O Heliponto é o andar H, o topo da Torre K, acima da Morada do Dono.'],
    [['garagem exclusiva','garagem'],'garagem exclusiva','a Garagem Exclusiva',['garagem exclusiva','garagem'],'A Garagem Exclusiva é o andar 0, meio subsolo, com recepçãozinha própria e vagas dos dois lados de cada entrada.'],
    [['laboratorio privado','laboratorio','subsolo'],'laboratorio privado','o Subsolo Laboratório Privado',['laboratorio privado','subsolo','laboratorio'],'O Subsolo Laboratório Privado é o andar -1, abaixo da garagem. Sem acesso para clientes.'],
    [['elevador'],'elevador','o elevador',['elevador'],'O elevador fica no centro da torre, no cruzamento das alas A, B, C e D. No menu lateral, o botão ELEVADOR deixa a torre translúcida e mostra ele indo aos andares; cliente vai do T ao 4, o dono a todos.'],
    [['torre k','torre'],'torre k','a Torre K',['torre k','torre'],'A Torre K é quadrada e preta, com 4 alas: A frente, B direita, C atrás e D esquerda. '+ANDARES_TEXTO],
    [['mapa k','mapa'],'mapa k','o Mapa K',['mapa k','mapa'],'O Mapa K é o mapa grande do KORVIL no Alfa: menu lateral esquerdo navega para todas as partes, Torre K, andares, salas e estrutuários, sem sair dele.'],
    [['escrituario'],'escrituario','o ESCRITUÁRIO',['escrituario'],'ESCRITUÁRIO é o livro/registro onde as criações ficam salvas, a parte virtual. ESTRUTUÁRIO é o ambiente físico animado onde o dono cria.'],
    [['estrutuario'],'estrutuario','o Estrutuário',['estrutuario central','estrutuario'],'ESTRUTUÁRIO é o homelab, o ambiente físico animado de criação; o ESCRITUÁRIO, registro das criações, fica dentro dele. Abaixo do -1, os estrutuários descem: -2 Alfa, -3 S.O.K., -4 Kai, -5 K-B.D, -6 K-O.R e -7 Forja.'],
    [['central','terreo'],'central','o T, Central',['t central','central','terreo'],AMBIENTES.central],
    [['k alma','kalma'],'k alma','o 4, K-ALMA',['4 k alma','k alma','kalma'],FUNCOES.kalma],
    [['k afortunado','kafortunado'],'k afortunado','o 3, K-AFORTUNADO',['3 k afortunado','k afortunado','kafortunado'],FUNCOES.kafortunado],
    [['k tp','ktp'],'k tp','o 2, K-TP',['2 k tp','k tp','ktp'],FUNCOES.ktp],
    [['sistema k','sistemak'],'sistema k','o 1, SISTEMA K',['1 sistema k','sistema k','sistemak'],FUNCOES.sistemak],
    [['k l','kloja','loja'],'k l','a K.L',['k l','kloja','loja'],FUNCOES.kloja],
    [['k omfome','komfome','delivery'],'k omfome','a K-OMFOME',['k omfome','komfome'],FUNCOES.komfome],
    [['kai','k a i'],'kai','o Kai',['kai'],FUNCOES.kai],
    [['s o k','sok'],'s o k','a S.O.K.',['s o k','sok'],FUNCOES.sok],
    [['k b d','kbd'],'k b d','o K-B.D',['k b d','kbd'],FUNCOES.kbd],
    [['k o r','kor'],'k o r','o K-O.R',['k o r','kor'],FUNCOES.kor],
    [['alfa'],'alfa','o Alfa',['alfa'],FUNCOES.alfa],
    [['forja'],'forja','a Forja',['forja'],FUNCOES.forja],
    [['k onversa','konversa'],'k onversa','a K-ONVERSA',['k onversa','konversa'],FUNCOES.konversa],
    [['k editor','keditor'],'k editor','o K-EDITOR',['k editor','keditor'],FUNCOES.keditor],
    [['k lone','klone'],'k lone','o K-LONE',['k lone','klone'],FUNCOES.klone],
    [['omega'],'omega','a Ômega',['omega'],FUNCOES.omega],
    [['cv','comando de voz'],'cv','o CV',['cv','comando de voz'],'CV é o Comando de Voz, da K-ONVERSA: falar com a IA e comandar por voz. O editor CG/CV edita em qualquer página, sem abrir a página da K-ONVERSA.'],
    [['cg','comando de gesto','comandos de gesto','gestos'],'cg','o CG',['cg'],'CG são os comandos por gestos e câmera, do K-O.R. O botão CG abre esse controle na página.']
  ];
  function acharDestino(t,bruto){
    // Recepcao, com ala e/ou andar quando a pessoa especifica.
    if(tem(t,'recepcao','recepcoes')){
      // Ala so quando dita de verdade: "ala B" ou "recepcao B".
      // ("a recepcao" sozinha nao e ala A.)
      var ala=(t.match(/ ala ([abcd]) /)||t.match(/ recepcao ([abcd]) /)||[])[1]||null;
      var andar=null,variantes=null,rotulo='a recepção';
      if(tem(t,'terreo','central')){andar='terreo';variantes=['recepcao terreo','terreo recepcao','recepcao central','central recepcao','recepcao t'];rotulo='a recepção do térreo, T Central';}
      else if(tem(t,'k tp','ktp','segundo')){andar='k tp';variantes=['recepcao k tp','k tp recepcao','recepcao 2'];rotulo='a recepção do 2, K-TP';}
      else if(tem(t,'k alma','kalma','quarto')){andar='k alma';variantes=['recepcao k alma','k alma recepção','recepcao 4'];rotulo='a recepção do 4, K-ALMA';}
      else if(tem(t,'k afortunado','kafortunado','terceiro')){andar='k afortunado';variantes=['recepcao k afortunado','k afortunado recepcao','recepcao 3'];rotulo='a recepção do 3, K-AFORTUNADO';}
      else if(tem(t,'sistema k','sistemak','primeiro')){andar='sistema k';variantes=['recepcao sistema k','sistema k recepcao','recepcao 1'];rotulo='a recepção do 1, SISTEMA K';}
      if(ala){
        var comAla=['recepcao '+ala,ala+' recepcao'];
        if(andar) comAla=['recepcao '+ala+' '+andar,'recepcao '+ala,ala+' recepcao'];
        variantes=comAla;
        var andarNome={terreo:'T Central','k tp':'2, K-TP','k alma':'4, K-ALMA','k afortunado':'3, K-AFORTUNADO','sistema k':'1, SISTEMA K'}[andar];
        rotulo='a recepção da ala '+ala.toUpperCase()+(andarNome?' ('+andarNome+')':'');
      }
      if(!variantes) variantes=['recepcao'];
      return {termo:variantes[0],variantes:variantes,rotulo:rotulo,
        info:'São 20 recepções no total: uma dentro de cada ala A, B, C e D em cada um dos 5 andares T Central, 1 SISTEMA K, 2 K-TP, 3 K-AFORTUNADO e 4 K-ALMA. A recepção é a entrada interna do andar naquela ala; depois dela vêm os ambientes e salas do setor.'};
    }
    // Andar numerado, inclusive negativo: "andar -3", "menos 3", "segundo andar".
    var neg=String(bruto||'').toLowerCase().match(/-\s*([1-7])\b/);
    var menos=t.match(/ menos (um|dois|tres|quatro|cinco|seis|sete|[1-7]) /);
    var nNeg=neg?+neg[1]:(menos?({um:1,dois:2,tres:3,quatro:4,cinco:5,seis:6,sete:7}[menos[1]]||+menos[1]):0);
    if(nNeg===1) return {termo:'laboratorio privado',variantes:['laboratorio privado','subsolo'],rotulo:'o andar -1, Subsolo Laboratório Privado',info:'O andar -1 é o Subsolo Laboratório Privado, abaixo da garagem, sem acesso para clientes.'};
    if(nNeg>=2&&nNeg<=7){
      var nomeEst=ESTRUTUARIOS[nNeg-2];
      return {termo:'estrutuario '+norm(nomeEst).trim(),variantes:['estrutuario '+norm(nomeEst).trim(),norm(nomeEst).trim()],rotulo:'o andar -'+nNeg+', Estrutuário '+nomeEst,info:'O andar -'+nNeg+' é o Estrutuário '+nomeEst+'. Abaixo do -1 descem: -2 Alfa, -3 S.O.K., -4 Kai, -5 K-B.D, -6 K-O.R e -7 Forja.'};
    }
    if(tem(t,'andar 0','zero')&&tem(t,'andar','garagem')) return {termo:'garagem exclusiva',variantes:['garagem exclusiva','garagem'],rotulo:'o andar 0, Garagem Exclusiva',info:'O andar 0 é a Garagem Exclusiva, meio subsolo, com recepçãozinha própria.'};
    var numAndar=t.match(/ andar ([0-4]) /)||t.match(/ ([0-4]) andar /);
    var ordAndar=tem(t,'primeiro')?1:tem(t,'segundo')?2:tem(t,'terceiro')?3:tem(t,'quarto')?4:0;
    var nAndar=numAndar?+numAndar[1]:(tem(t,'andar')?ordAndar:0);
    if(nAndar||(numAndar&&+numAndar[1]===0)){
      var mapaAndar={0:['garagem exclusiva','o andar 0, Garagem Exclusiva',['garagem exclusiva','garagem']],1:['sistema k','o andar 1, SISTEMA K',['1 sistema k','sistema k']],2:['k tp','o andar 2, K-TP',['2 k tp','k tp']],3:['k afortunado','o andar 3, K-AFORTUNADO',['3 k afortunado','k afortunado']],4:['k alma','o andar 4, K-ALMA',['4 k alma','k alma']]};
      var ma=mapaAndar[nAndar];
      if(ma) return {termo:ma[0],variantes:ma[2],rotulo:ma[1],info:AMBIENTES[{1:'sistemak',2:'ktp',3:'kafortunado',4:'kalma'}[nAndar]]||'O andar 0 é a Garagem Exclusiva, meio subsolo.'};
    }
    if(tem(t,'andar t')||(tem(t,'andar')&&tem(t,'terreo'))) return {termo:'central',variantes:['t central','central','terreo'],rotulo:'o andar T, Central',info:AMBIENTES.central};
    if(tem(t,'andar k')) return {termo:'morada do dono',variantes:['morada do dono','morada'],rotulo:'o andar K, Morada do Dono',info:'O andar K é a Morada do Dono, acima do 4. Acesso só do dono.'};
    if(tem(t,'andar h')) return {termo:'heliponto',variantes:['heliponto'],rotulo:'o andar H, Heliponto',info:'O andar H é o Heliponto, o topo da Torre K.'};
    // Tabela: ganha o apelido mais longo que casar ("estrutuario alfa" > "alfa").
    var melhor=null,melhorTam=0;
    for(var i=0;i<DESTINOS.length;i++){
      var d=DESTINOS[i];
      for(var j=0;j<d[0].length;j++){
        var apelido=d[0][j];
        if(t.indexOf(' '+apelido+' ')>=0&&apelido.length>melhorTam){
          melhorTam=apelido.length;
          melhor={termo:d[1],variantes:d[3],rotulo:d[2],info:d[4]};
        }
      }
    }
    return melhor;
  }

  function opcoesTexto(){
    return ehTorre
      ?'Pede um destes: T Central, 1 SISTEMA K, 2 K-TP, 3 K-AFORTUNADO, 4 K-ALMA, recepção do térreo, sala do dentista, Estrutuário Alfa, estrutura interna, estrutura externa ou elevador. Ou pergunta: "quais são os andares?"'
      :'Pergunta o que eu faço, ou pede para abrir uma parte desta página pelo nome dela. Escreve "ajuda" para ver exemplos.';
  }
  function responder(bruto){
    var texto=String(bruto||'').trim();
    var t=norm(texto);
    var palavras=t.trim()?t.trim().split(' ').length:0;
    if(!texto) return {texto:'Me escreve ou fala alguma coisa que eu respondo.'};
    if(palavras<=4&&algum(t,['oi','ola','opa','bom dia','boa tarde','boa noite','e ai','hey']))
      return {texto:'Oi! '+(FUNCOES[ia]||PERFIS[ia].frase)+' '+opcoesTexto()};
    if(algum(t,['ajuda','o que voce sabe','o que voce consegue','o que voce pode fazer','opcoes','menu de ajuda','exemplos']))
      return {texto:'Eu respondo aqui mesmo, com motor local, sem internet: explico a minha função, '+(ehTorre?'os andares, recepções, ambientes e salas da Torre K, os estrutuários, CV/CG, aba interna/externa e o elevador, e abro o lugar que você pedir. ':'as partes desta página, e abro a parte que você pedir pelo nome. ')+opcoesTexto()};
    if(algum(t,['quem e voce','qual seu nome','seu nome','o que voce faz','qual sua funcao','sua funcao','voce faz o que','para que voce serve','pra que voce serve']))
      return {texto:FUNCOES[ia]||PERFIS[ia].frase};
    if(palavras<=4&&algum(t,['obrigado','obrigada','valeu','tchau','ate mais']))
      return {texto:'Por nada! Estou aqui na página da '+PERFIS[ia].nome+' quando precisar.'};
    var pergunta=algum(t,['o que','qual','quais','onde','como','quantas','quantos','quem','explica','explique','por que','quando','diferenca']);
    var verboForte=algum(t,['vai','va','abre','abrir','abra','mostra','mostrar','mostre','leva','leve','levar','entra','entrar','entre','acessa','acessar','navega','navegar','clica','clicar','seleciona','me leva','quero ir','quero ver','troca para','muda para','ir para','ir pro','ir pra']);
    var destino=acharDestino(t,texto);
    var destinoSolto=!!destino&&palavras<=4&&!pergunta;
    if((verboForte||destinoSolto)&&!(pergunta&&!verboForte)){
      if(destino) return {termo:destino.termo,variantes:destino.variantes,rotulo:destino.rotulo,texto:'Abrindo '+destino.rotulo+'...'};
      // Comando de ir sem destino conhecido: procura o resto da frase no menu.
      var resto=t.trim().replace(/^(por favor )?(me )?(vai|va|abre|abrir|abra|mostra|mostrar|mostre|leva|leve|levar|entra|entrar|entre|acessa|acessar|navega|navegar|clica|clicar|seleciona|quero ir|quero ver|troca|muda)( para| pro| pra| ao| a| o| na| no| em)? /,'').trim();
      resto=resto.replace(/^(a|o|as|os|um|uma) /,'').trim();
      if(resto.length>=3) return {termo:resto,variantes:[resto],rotulo:'"'+resto+'"',texto:'Procurando "'+resto+'" na página...'};
      return {texto:'Para onde você quer ir? '+opcoesTexto()};
    }
    // Informacao.
    if(algum(t,['cv','comando de voz'])&&algum(t,['cg','gestos','comando de gesto']))
      return {texto:'CV é o Comando de Voz, da K-ONVERSA: falar com a IA e comandar por voz. CG são os comandos por gestos e câmera, do K-O.R, no botao CG da página.'};
    if(tem(t,'interna')&&tem(t,'externa'))
      return {texto:'Estrutura Externa mostra a parte de fora da torre real ao clicar num andar. Estrutura Interna é tudo dentro da Torre K: elevador até o andar, recepção interna, ambiente e sala em animação 3D. Pede "estrutura interna" ou "estrutura externa" que eu abro.'};
    if(algum(t,['ambientes','salas','ambiente','sala'])||pergunta){
      var setor=tem(t,'central','terreo')?'central':tem(t,'sistema k','sistemak')?'sistemak':tem(t,'k tp','ktp')?'ktp':tem(t,'k afortunado','kafortunado')?'kafortunado':tem(t,'k alma','kalma')?'kalma':null;
      if(setor&&algum(t,['ambientes','salas','o que tem','quais'])) return {texto:AMBIENTES[setor]};
    }
    if(algum(t,['andares','quantos andares','lista de andares','todos os andares']))
      return {texto:ANDARES_TEXTO};
    if(tem(t,'estrutuarios')||algum(t,['abaixo do laboratorio','andares negativos']))
      return {texto:'Abaixo do -1, os estrutuários descem assim: -2 Alfa, -3 S.O.K. (salas de cada IA e sub-IAs), -4 Kai, -5 K-B.D, -6 K-O.R (sala do K-EDITOR dentro) e -7 Forja (sala da Ômega dentro). Acesso só do dono.'};
    if(destino&&destino.info) return {texto:destino.info};
    // Intencoes de servico: aponta a IA/setor dono, sem inventar preco ou horario.
    if(algum(t,['treinar','treino','musculacao','emagrecer','hipertrofia','exercicio']))
      return {texto:'Treino é com o K-TP, no 2: Treinamento Personalizado e Projeto Transformação. Pede "vai pro K-TP" que eu abro.'};
    if(algum(t,['dinheiro','salario','investir','investimento','lucro','conta','pagamento','pix']))
      return {texto:'Dinheiro é com o K-AFORTUNADO, no 3: Empreendedorismo e Finanças, com consultoria. Preço, valor e pagamento eu não invento aqui: confirma na página dele. Pede "vai pro K-AFORTUNADO" que eu abro.'};
    if(algum(t,['comida','fome','almoco','janta','lanche','restaurante']))
      return {texto:'Comida é com a K-OMFOME, o delivery do KORVIL. Pede "vai pra K-OMFOME" que eu abro.'};
    if(algum(t,['comprar','compra','produto','loja','oferta','preco']))
      return {texto:'Compra e produto é com a K.L, a loja do KORVIL. Preço eu não invento aqui: vê na loja. Pede "vai pra K.L" que eu abro.'};
    if(algum(t,['video','criativo','flyer','anuncio criativo','editar']))
      return {texto:'Criativo e vídeo é com o K-EDITOR, na sala dentro do Estrutuário K-O.R, andar -6. Pede "vai pro K-EDITOR" que eu abro.'};
    if(algum(t,['automatizar','automacao','rotina','controlar aparelho','controlador']))
      return {texto:'Automação é com a S.O.K., o sistema operacional do KORVIL, andar -3. Pede "vai pra S.O.K." que eu abro.'};
    if(algum(t,['clonar','clone','recriar site','copiar site']))
      return {texto:'Recriar site ou app sem plágio é com o K-LONE. Pede "vai pro K-LONE" que eu abro.'};
    return {texto:'Isso eu não sei responder certo aqui: meu chat é um motor local, sem IA externa, e eu não vou inventar. '+(FUNCOES[ia]||'')+' '+opcoesTexto()};
  }
  window.KORVIL_CHAT_RESPONDER=function(texto){return responder(texto).texto;};

  // Navegacao de verdade: acha botao/link VISIVEL cujo texto casa com o
  // destino e clica. Tambem dispara 'korvil-ia-navegar' para a página
  // (Mapa/Torre) navegar por dentro; o ouvinte pode marcar detail.ok=true.
  function rotuloEl(el){
    var partes=[];
    try{
      partes.push(el.innerText||el.textContent||'');
      if(el.getAttribute){
        partes.push(el.getAttribute('aria-label')||'');
        partes.push(el.getAttribute('title')||'');
        partes.push(el.getAttribute('data-navegar')||'');
        partes.push(el.getAttribute('data-destino')||'');
        partes.push(el.getAttribute('data-andar')||'');
        partes.push(el.getAttribute('data-sala')||'');
      }
      if(el.value) partes.push(el.value);
    }catch(e){}
    return partes.join(' ').replace(/\s+/g,' ').trim();
  }
  function visivel(el){
    try{
      var r=el.getBoundingClientRect();
      if(!r||r.width<4||r.height<4) return false;
      var cs=window.getComputedStyle?getComputedStyle(el):null;
      if(cs&&(cs.display==='none'||cs.visibility==='hidden'||cs.opacity==='0')) return false;
      return true;
    }catch(e){return false;}
  }
  function pontuar(rotuloNorm,variantes){
    var melhor=0;
    for(var i=0;i<variantes.length;i++){
      var v=' '+variantes[i]+' ';
      if(rotuloNorm===v){melhor=Math.max(melhor,100);continue;}
      if(rotuloNorm.indexOf(v)>=0){melhor=Math.max(melhor,82-Math.min(20,rotuloNorm.length-v.length));continue;}
      var palavrasV=variantes[i].split(' '),tokens=rotuloNorm.trim().split(' '),todas=palavrasV.length>1;
      for(var j=0;j<palavrasV.length;j++){if(tokens.indexOf(palavrasV[j])<0){todas=false;break;}}
      if(todas) melhor=Math.max(melhor,64-Math.min(12,tokens.length-palavrasV.length));
    }
    return melhor;
  }
  function acharBotao(variantes){
    if(!variantes||!variantes.length) return null;
    var els;
    try{els=document.querySelectorAll('button,a,[role="button"],input[type="button"],input[type="submit"],[onclick],[data-navegar],[data-destino]');}
    catch(e){return null;}
    var melhor=null,melhorPontos=54; // abaixo disso nao clica: nao chuta destino
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.disabled) continue;
      if(el.id==='korvil-voz-icone'||el.id==='korvil-chat') continue;
      if(el.closest&&el.closest('#korvil-chat')) continue;
      var rotulo=rotuloEl(el);
      if(!rotulo||rotulo.length>120) continue;
      var rn=norm(rotulo);
      if(rn.indexOf(' k lone ')>=0&&variantes.join(' ').indexOf('lone')<0) continue;
      var pontos=pontuar(rn,variantes);
      if(pontos<55) continue;
      if(!visivel(el)) continue;
      if(el.tagName==='BUTTON'||(el.getAttribute&&el.getAttribute('role')==='button')) pontos+=4;
      if(el.tagName==='A'){
        var href=el.getAttribute?el.getAttribute('href')||'':'';
        if(href.charAt(0)==='#') pontos+=3;
        else if(href&&href.indexOf(location.pathname)<0) pontos-=8; // prefere navegar dentro da página
      }
      if(el.closest&&el.closest('nav,aside,[class*="menu"],[id*="menu"]')) pontos+=3;
      if(pontos>melhorPontos){melhorPontos=pontos;melhor={el:el,rotulo:rotulo};}
    }
    return melhor;
  }
  var pendentes=[];
  function origemOk(origem){
    return !origem||origem==='null'||!location.origin||origem===location.origin;
  }
  if(window.addEventListener) window.addEventListener('message',function(e){
    var d=e&&e.data;
    if(!d||typeof d!=='object'||!origemOk(e.origin)) return;
    if(d.tipo==='korvil-navegar'&&d.termo){
      // Pagina dentro do iframe: o topo pediu, procura e clica aqui dentro.
      var detalhe={termo:d.termo,texto:d.texto||'',ok:false};
      try{document.dispatchEvent(new CustomEvent('korvil-ia-navegar',{detail:detalhe}));}catch(err){}
      var achado=acharBotao(d.variantes||[d.termo]);
      if(achado){try{achado.el.click();}catch(err2){}}
      var ok=!!achado||detalhe.ok;
      try{(e.source||window.parent).postMessage({tipo:'korvil-navegou',termo:d.termo,ok:ok,rotulo:achado?achado.rotulo:(ok?d.termo:null)},(e.origin&&e.origin!=='null')?e.origin:'*');}catch(err3){}
    }else if(d.tipo==='korvil-navegou'){
      for(var i=pendentes.length-1;i>=0;i--){
        if(pendentes[i].termo===d.termo){
          var p=pendentes.splice(i,1)[0];
          clearTimeout(p.timer); p.cb(!!d.ok,d.rotulo);
        }
      }
    }
  });
  function navegar(termo,variantes,texto,cb){
    var detalhe={termo:termo,texto:texto,ok:false};
    try{document.dispatchEvent(new CustomEvent('korvil-ia-navegar',{detail:detalhe}));}catch(e){}
    var achado=acharBotao(variantes);
    if(achado){try{achado.el.click();}catch(e2){}cb(true,achado.rotulo);return;}
    if(detalhe.ok){cb(true,termo);return;}
    var frames=[];
    try{frames=document.querySelectorAll('iframe');}catch(e3){}
    var enviados=0;
    for(var i=0;i<frames.length;i++){
      var f=frames[i];
      if(!f.contentWindow) continue;
      var destino='*';
      try{if(f.src) destino=new URL(f.src,location.href).origin;}catch(e4){}
      try{f.contentWindow.postMessage({tipo:'korvil-navegar',termo:termo,variantes:variantes,texto:texto},destino);enviados++;}catch(e5){}
    }
    if(!enviados){cb(false,null);return;}
    var pendente={termo:termo,cb:cb,timer:null};
    pendente.timer=setTimeout(function(){
      var idx=pendentes.indexOf(pendente);
      if(idx>=0){pendentes.splice(idx,1);cb(false,null);}
    },900);
    pendentes.push(pendente);
  }

  // Dentro de iframe (ex.: Torre K dentro do Mapa K) NAO cria icone/chat
  // nem carrega o CG: o topo ja tem os dois, duplicar bagunca a tela.
  // Aqui dentro so expoe a voz e obedece ao pedido de navegacao do topo.
  if(emIframe){
    window.KORVIL_CHAT=function(){return false;};
    return;
  }
  // A fala que a página ja tinha passa a sair com a voz certa desta IA.
  if(window.speechSynthesis&&!speechSynthesis.__korvilVozes){
    var original=speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak=function(u){
      try{
        if(u&&(!u.lang||/^pt/i.test(u.lang))){
          var p=PERFIS[ia];
          if(p.modo==='so-texto') return; // dono configurou: so texto, nao fala
          var aj=ajustesDe(p);
          u.lang=p.idioma||'pt-BR'; u.pitch=aj.pitch; u.rate=aj.rate; u.volume=aj.volume;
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
  // tocar nele abre o chat dela na propria página e fala a frase dela.
  // Se a página ja tem lancador flutuante proprio de chat (ex.: K.L), nao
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
    bolha(p.frase+' Me escreve ou fala aqui que eu respondo com a minha voz.'+(ehTorre?' Pergunta dos andares e salas, ou pede: "vai pro K-TP", "abre a sala do dentista", "mostra o Estrutuário Alfa".':' Escreve "ajuda" para ver o que eu sei responder.'));
    function enviar(){
      var i=painel.querySelector('#korvil-chat-txt');
      var texto=i.value.trim();
      if(!texto)return;
      bolha(texto,true); i.value='';
      setTimeout(function(){
        var r=responder(texto);
        if(r.termo){
          bolha(r.texto); falar(ia,r.texto);
          navegar(r.termo,r.variantes||[r.termo],texto,function(ok,rotulo){
            if(ok){bolha('Pronto: abri '+(r.rotulo||rotulo||r.termo)+'.');}
            else{
              var resp='Não achei botão nem link visível de '+(r.rotulo||r.termo)+' nesta página, então não abri nada. '+opcoesTexto();
              bolha(resp); falar(ia,resp);
            }
          });
        }else{
          bolha(r.texto); falar(ia,r.texto);
        }
      },250);
    }
    painel.querySelector('#korvil-chat-enviar').onclick=enviar;
    painel.querySelector('#korvil-chat-txt').addEventListener('keydown',function(e){if(e.key==='Enter')enviar();});
    painel.querySelector('#korvil-chat-anexo').onchange=function(ev){Array.prototype.forEach.call(ev.target.files,function(f){bolha('📎 '+f.name+' ('+Math.round(f.size/1024)+' KB)',true);});var r='Arquivo recebido aqui no chat. Neste chat local eu não leio o conteúdo dele; me escreve o que você quer fazer com ele.';bolha(r);falar(ia,r);};
    painel.querySelector('#korvil-chat-mic').onclick=function(){
      var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
      if(!SR){var m='Microfone de voz não disponível neste navegador, então não consigo te ouvir por aqui. Escreve a mensagem que eu respondo do mesmo jeito. (Chrome e Edge costumam ter reconhecimento de voz.)';bolha(m);falar(ia,m);return;}
      try{
        var rec=new SR();rec.lang='pt-BR';rec.interimResults=false;
        bolha('🎙 Ouvindo... fala agora.');
        rec.onresult=function(ev){painel.querySelector('#korvil-chat-txt').value=ev.results[0][0].transcript;enviar();};
        rec.onerror=function(ev){bolha('Não consegui ouvir ('+((ev&&ev.error)||'erro')+'). Confere a permissão do microfone e tenta de novo, ou escreve aqui.');};
        rec.onnomatch=function(){bolha('Não entendi o que você falou. Tenta de novo ou escreve aqui.');};
        rec.start();
      }catch(e){bolha('Não consegui abrir o microfone neste navegador. Escreve aqui que eu respondo.');}
    };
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
    // Icone/logo da IA que a página ja mostra também abre o chat dela.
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
(function(){try{if(window.top!==window)return;var st=document.createElement('style');st.id='korvil-sem-klone-topo';st.textContent='#korvil-faixa a[href*="/klone/"],nav a.opcional[href*="/klone/"]{display:none!important}';(document.head||document.documentElement).appendChild(st);}catch(e){}})();
