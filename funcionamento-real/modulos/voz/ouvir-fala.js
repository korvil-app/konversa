import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="ouvir-fala",categoria="voz",dona="K-ONVERSA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("konversa:voz:ouvir-fala",[]);h.push(registro);salvar("konversa:voz:ouvir-fala",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"ouvir fala: "+(texto||"pronto"),registro}}
export function historico(){return ler("konversa:voz:ouvir-fala",[])}
