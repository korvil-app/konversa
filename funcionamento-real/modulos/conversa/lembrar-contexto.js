import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="lembrar-contexto",categoria="conversa",dona="K-ONVERSA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("konversa:conversa:lembrar-contexto",[]);h.push(registro);salvar("konversa:conversa:lembrar-contexto",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"lembrar contexto: "+(texto||"pronto"),registro}}
export function historico(){return ler("konversa:conversa:lembrar-contexto",[])}
