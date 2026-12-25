// K-ONVERSA V138: um detector so de voz para todas as IAs.
// Celular (KonversaVoz.java) e PC usam esta mesma logica/nomes.
const NOMES = require('./nomes-ias.json');
function normalizar(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();}
function detectar(frase){
  const tok=normalizar(frase).split(' ').filter(Boolean);
  let melhor=null;
  for(const ia of NOMES.ias) for(const forma of ia.fala){
    const ft=normalizar(forma).split(' ');
    for(let i=0;i+ft.length<=tok.length;i++){
      if(!ft.every((t,j)=>tok[i+j]===t)) continue;
      const inicio=i===0||(i<=2&&['ei','oi','ola','hey','alo'].includes(tok[i-1]));
      const fraca=['calma','clone','editor','conversa','cai','cor'].includes(forma); const forte=!fraca&&(forma.length>=5||ft.length>1||['kai','alfa','forja','omega','sok','kor','kod'].includes(forma));
      if(!inicio&&!(forte&&i<=4)) continue;
      if(!melhor||i<melhor.pos||(i===melhor.pos&&ft.length>melhor.tam))
        melhor={nome:ia.nome,repo:ia.repo,resto:tok.slice(i+ft.length).join(' '),pos:i,tam:ft.length};
    }
  }
  return melhor;
}
if(typeof module!=='undefined') module.exports={detectar,normalizar,NOMES};
