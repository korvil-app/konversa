import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="preparar-ligacao",categoria="comunicacao",dona="K-ONVERSA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("konversa:comunicacao:preparar-ligacao",[]);h.push(registro);salvar("konversa:comunicacao:preparar-ligacao",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"preparar ligacao: "+(texto||"pronto"),registro}}
export function historico(){return ler("konversa:comunicacao:preparar-ligacao",[])}
