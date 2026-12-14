// Executor do K-ONVERSA: transforma comando em ação no foco (voz, conversa e mensagens de todas as IAs)
const TAREFAS = ["falar", "transcrever áudio", "traduzir"];
async function executar(comando, dados = {}){
  if (!TAREFAS.includes(comando)) return {ok:false, motivo:'comando fora do foco; chamar a IA dona'};
  return {ok:true, comando, dados, quando:new Date().toISOString()};
}
if (typeof module !== 'undefined') module.exports = {executar, TAREFAS};
