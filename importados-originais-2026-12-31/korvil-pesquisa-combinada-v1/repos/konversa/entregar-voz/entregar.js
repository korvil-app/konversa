// K-ONVERSA — dona da voz/comunicação. Nenhuma outra IA duplica voz.
export function falar(texto) {
  if (typeof speechSynthesis === 'undefined') return { ok: false, motivo: 'voz não disponível neste aparelho' };
  speechSynthesis.cancel();
  const fala = new SpeechSynthesisUtterance(String(texto || ''));
  fala.lang = 'pt-BR';
  speechSynthesis.speak(fala);
  return { ok: true };
}
export function pararFala() { if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel(); }
