import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="agenda-contato",categoria="comunicacao",dona="K-ONVERSA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("konversa:comunicacao:agenda-contato",[]);h.push(registro);salvar("konversa:comunicacao:agenda-contato",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"agenda contato: "+(texto||"pronto"),registro}}
export function historico(){return ler("konversa:comunicacao:agenda-contato",[])}
