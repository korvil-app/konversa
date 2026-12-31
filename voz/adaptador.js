// Adaptador original KORVIL — konversa/voz (v2 frente1, offline principal)
// Base opcional online: Kokoro (Apache-2.0). Biblioteca nao copiada.
const CDN = 'https://cdn.jsdelivr.net/npm/kokoro-js@1/+esm';
export function status(){ return {ia:'konversa',funcao:'voz',offlinePrincipal:true,
  exigeDownload:'Kokoro: CDN + pesos do modelo (dezenas a centenas de MB) na 1a vez. Depois cache.',
  semDownload:'falar usa voz nativa do aparelho; dividirFrases/estimarDuracao sempre executam.'}; }
export async function carregar(){ try{ const m=await import(CDN); return {ok:true,fonte:'cdn',modulo:m}; }
  catch(e){ return {ok:false,motivo:String(e),fallback:'falar (voz nativa)'}; } }
export function dividirFrases(texto){ return String(texto||'').split(/(?<=[.!?;:])\s+/)
  .map(f=>f.trim()).filter(Boolean); }
export function estimarDuracaoSegundos(texto,palavrasPorMinuto=150){
  const palavras=String(texto||'').trim().split(/\s+/).filter(Boolean).length;
  return +(palavras/palavrasPorMinuto*60).toFixed(1); }
export function listarVozes(){ if(!globalThis.speechSynthesis) return [];
  return speechSynthesis.getVoices().map(v=>({nome:v.name,idioma:v.lang,local:v.localService})); }
export function falar(texto,idioma='pt-BR'){ const frases=dividirFrases(texto);
  if(!globalThis.speechSynthesis||!globalThis.SpeechSynthesisUtterance)
    return {ok:false,motivo:'voz nativa indisponivel neste ambiente',frases,
      duracaoEstimadaSegundos:estimarDuracaoSegundos(texto)};
  for(const f of frases){ const u=new SpeechSynthesisUtterance(f); u.lang=idioma; speechSynthesis.speak(u); }
  return {ok:true,fonte:'voz-nativa-do-aparelho',frases}; }
export function testeOffline(){ const f=dividirFrases('Ola, Criador! Tudo pronto? Vamos la.');
  const d=estimarDuracaoSegundos('uma duas tres quatro cinco seis sete oito nove dez');
  return {ok:f.length===3 && d===4,detalhe:{frases:f,duracao10PalavrasSegundos:d,
    vozNativaNesteAmbiente:!!globalThis.speechSynthesis}}; }
