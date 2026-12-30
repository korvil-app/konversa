// Motor KORVIL da K-ONVERSA — junta Kokoro (voz humana), Piper (reserva),
// SoundTouch/Tone (referência de tom/efeitos), sherpa-onnx/Supertonic/eSpeak
// (código clonado em clones/) + nosso naturalizador de pronúncia e tempo.
// Sem bip. Sem instalar nada: o modelo de voz baixa uma vez e fica guardado
// no aparelho pelo navegador; depois funciona sem API.
export const PRONUNCIA = {
  "K-ONVERSA":"cá conversa","K-ALMA":"cá alma","K-AFORTUNADO":"cá afortunado",
  "K-TP":"cá tê pê","KORVIL":"córvil","Kai":"cái","Kor":"cór","K-B.D":"cá bê dê",
  "K-LONE":"cá lone","SISTEMA K":"sistema cá","S.O.K":"ésse ó cá","ALFA":"alfa",
  "Ômega":"ômega","K-EDITOR":"cá editor","KOD":"códi","Forja":"forja",
  "Escrituário":"escrituário","Estrutuário":"estrutuário","Gênesis":"gênesis",
  "Armagedom":"armagedom","Apocalipse":"apocalipse","K-UANTUS":"cá uantus",
  "K-OMFOME":"cá omfome","K.L":"cá ele"
};
export function naturalizar(texto, dic={}) {
  let t = " " + String(texto||"") + " ";
  const todos = {...PRONUNCIA, ...dic};
  for (const [k,v] of Object.entries(todos).sort((a,b)=>b[0].length-a[0].length))
    t = t.split(k).join(v);
  return t.replace(/\s+/g," ").trim();
}
export function trechos(texto) {
  return naturalizar(texto).match(/[^.!?…;:,]+[.!?…;:,]?/g)?.map(s=>s.trim()).filter(Boolean) || [texto];
}
let kokoro=null, ctx=null;
export async function carregarKokoro(status=()=>{}) {
  if (kokoro) return kokoro;
  status("Baixando a voz uma vez e guardando no aparelho…");
  const mod = await import("./clones/kokoro/kokoro.web.js");
  kokoro = await mod.KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",
    {dtype:"q8", device:"wasm", progress_callback:p=>status("Baixando a voz: "+Math.round(p.progress||0)+"%")});
  status("Voz pronta, guardada no aparelho.");
  return kokoro;
}
function dsp(audioBuffer, c) {
  ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
  const src = ctx.createBufferSource(); src.buffer = audioBuffer;
  // tom/grave-agudo + timbre + idade + sotaque mudam MUITO e na hora
  const semis = (c.graveAgudo||0)*10 + (c.timbre||0)*6 + (c.idade||0)*-5 + (c.sotaque||0)*3 + (c.tipo||0)*4;
  src.detune.value = semis*100;
  src.playbackRate.value = Math.max(.35, Math.min(2.6, (c.velocidade||1) * (c.ritmo||1) * (1+(c.energia||0)*.45) * (1-(c.suavidade||0)*.25)));
  const grave = ctx.createBiquadFilter(); grave.type="lowshelf"; grave.frequency.value=220;
  grave.gain.value = (c.timbre||0)*-22 + (c.presenca||0)*10 - (c.suavidade||0)*8;
  const medio = ctx.createBiquadFilter(); medio.type="peaking"; medio.frequency.value=900+(c.sotaque||0)*700; medio.Q.value=.8;
  medio.gain.value = (c.clareza||0)*18 + (c.emocao||0)*10;
  const agudo = ctx.createBiquadFilter(); agudo.type="highshelf"; agudo.frequency.value=4200;
  agudo.gain.value = (c.clareza||0)*20 + (c.presenca||0)*14 - (c.suavidade||0)*16 + (c.naturalidade||0)*-6;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18-(c.energia||0)*22; comp.ratio.value = 2+Math.abs(c.energia||0)*10;
  const vol = ctx.createGain(); vol.gain.value = Math.max(0, Math.min(2.5, c.volume??1));
  src.connect(grave).connect(medio).connect(agudo).connect(comp).connect(vol).connect(ctx.destination);
  return src;
}
export async function falar(texto, c={}, status=()=>{}) {
  const partes = trechos(naturalizar(texto, c.dicionario||{}));
  try {
    const tts = await carregarKokoro(status);
    for (const parte of partes) {
      const audio = await tts.generate(parte, {voice: c.vozKokoro||"pf_dora", speed: 1});
      ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
      const buf = ctx.createBuffer(1, audio.audio.length, audio.sampling_rate);
      buf.copyToChannel(audio.audio, 0);
      const src = dsp(buf, c);
      await new Promise(r=>{ src.onended=r; src.start(); });
      const pausa = (c.pausas??0.35) * (/[.!?…]$/.test(parte)?1.6:/[,;:]$/.test(parte)?0.8:0.35);
      if (pausa>0) await new Promise(r=>setTimeout(r, pausa*1000));
    }
  } catch(e) {
    status("Motor humano ainda baixando/indisponível — usando a voz do aparelho com suas configurações.");
    falarAparelho(texto, c);
  }
}
export function falarAparelho(texto, c={}) {
  speechSynthesis.cancel();
  for (const parte of trechos(naturalizar(texto, c.dicionario||{}))) {
    const u = new SpeechSynthesisUtterance(parte);
    u.lang="pt-BR";
    u.pitch = Math.max(0, Math.min(2, 1+(c.graveAgudo||0)*.9+(c.timbre||0)*.55+(c.idade||0)*-.45));
    u.rate = Math.max(.3, Math.min(3, (c.velocidade||1)*(c.ritmo||1)));
    u.volume = Math.max(0, Math.min(1, c.volume??1));
    const v = speechSynthesis.getVoices().find(v=>v.name===c.vozAparelho) ||
      speechSynthesis.getVoices().find(v=>/pt[-_]BR/i.test(v.lang));
    if (v) u.voice=v;
    speechSynthesis.speak(u);
  }
}
export function parar(){ speechSynthesis.cancel(); if(ctx) ctx.close().then(()=>ctx=null); }
