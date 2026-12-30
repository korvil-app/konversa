import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="proteger-nomes-korvil",categoria="correcao",dona="K-ONVERSA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("konversa:correcao:proteger-nomes-korvil",[]);h.push(registro);salvar("konversa:correcao:proteger-nomes-korvil",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"proteger nomes korvil: "+(texto||"pronto"),registro}}
export function historico(){return ler("konversa:correcao:proteger-nomes-korvil",[])}
