/* K-ONVERSA V148 - motor de voz rapido/instantaneo.
   Estrutura padrao (wake-word -> bip imediato -> ASR parcial ->
   comando), reescrita propria, sem modelo/codigo de terceiros,
   gratis, sem baixar nada. Quem reconhece no aparelho e o
   reconhecedor do proprio sistema; aqui fica a logica leve:
   parcial ja acorda, bip na hora, silencio curto (1,2s), religa
   sozinho sem travar nenhuma IA. K-ONVERTOR comprime tudo em
   binario em camadas p/ K-O.D e cerebro ALFA (combinacoes
   infinitas, acompanhamento em tempo real). */
(function(g){
"use strict";
var SILENCIO_MS=1400, BIP_MS=90;
function bip(){try{var C=g.AudioContext||g.webkitAudioContext;if(!C)return;
 var ctx=bip._c||(bip._c=new C()),o=ctx.createOscillator(),v=ctx.createGain();
 o.frequency.value=1568;v.gain.value=.12;o.connect(v);v.connect(ctx.destination);
 o.start();o.stop(ctx.currentTime+BIP_MS/1000);}catch(e){}}
function detector(nomes,aoChamar){
 var ultimo=0;
 return function(parcial){
  var t=String(parcial||"").toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"").trim();
  for(var nome in nomes){var formas=nomes[nome];
   for(var i=0;i<formas.length;i++){
    if(t===formas[i]||t.indexOf(formas[i]+" ")===0){
     var agora=Date.now();if(agora-ultimo<2000)return null;
     ultimo=agora;bip();
     var resto=t.slice(formas[i].length).trim();
     if(aoChamar)aoChamar(nome,resto);
     return {ia:nome,resto:resto};}}}
  return null;};}
g.KonversaMotorRapido={bip:bip,detector:detector,SILENCIO_MS:SILENCIO_MS};
})(typeof window!=="undefined"?window:globalThis);

/* V148: stand by leve, bip imediato no parcial, sem frase
   generica, Wi-Fi primeiro (rede nunca usa dados moveis),
   camera fechada em stand by, tile desligado desativa tudo. */
