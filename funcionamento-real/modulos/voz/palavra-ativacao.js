import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="palavra-ativacao",categoria="voz",dona="K-ONVERSA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("konversa:voz:palavra-ativacao",[]);h.push(registro);salvar("konversa:voz:palavra-ativacao",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"palavra ativacao: "+(texto||"pronto"),registro}}
export function historico(){return ler("konversa:voz:palavra-ativacao",[])}
