import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="aviso-prioritario",categoria="comunicacao",dona="K-ONVERSA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("konversa:comunicacao:aviso-prioritario",[]);h.push(registro);salvar("konversa:comunicacao:aviso-prioritario",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"aviso prioritario: "+(texto||"pronto"),registro}}
export function historico(){return ler("konversa:comunicacao:aviso-prioritario",[])}
