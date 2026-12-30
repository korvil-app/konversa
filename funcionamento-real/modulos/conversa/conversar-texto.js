import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="conversar-texto",categoria="conversa",dona="K-ONVERSA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("konversa:conversa:conversar-texto",[]);h.push(registro);salvar("konversa:conversa:conversar-texto",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"conversar texto: "+(texto||"pronto"),registro}}
export function historico(){return ler("konversa:conversa:conversar-texto",[])}
