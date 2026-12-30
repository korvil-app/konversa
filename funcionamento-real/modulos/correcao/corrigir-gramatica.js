import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="corrigir-gramatica",categoria="correcao",dona="K-ONVERSA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("konversa:correcao:corrigir-gramatica",[]);h.push(registro);salvar("konversa:correcao:corrigir-gramatica",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"corrigir gramatica: "+(texto||"pronto"),registro}}
export function historico(){return ler("konversa:correcao:corrigir-gramatica",[])}
