# voz — konversa (v2 frente1, offline principal)

Base de codigo aberto: Kokoro (Apache-2.0) e voz nativa do navegador. Credito/licenca em `CREDITOS-E-LICENCAS.md`; biblioteca nao copiada.

## Executa offline agora (sem internet, sem API)
voz nativa do aparelho (speechSynthesis) quando existe + divisao de frases e estimativa de duracao — sem API.

## O que exige download/internet/modelo
Kokoro: download da biblioteca (CDN) + pesos do modelo de voz na 1a vez (internet; dezenas a centenas de MB conforme quantizacao). Depois cache. Sem download, usa a voz nativa do aparelho (qualidade/idiomas dependem das vozes instaladas); fora do navegador, so frases/duracao executam.

## Testar de verdade
- Terminal nesta pasta: `node teste-offline.mjs` (sai 0 = passou).
- Navegador: servir a pasta (`python3 -m http.server`) e abrir `index.html`; botao offline nao usa internet. Modulo JS nao abre direito por `file://` em todo navegador.

API externa, se um dia entrar, so agrega por cima — o principal e este offline. Nenhuma chave/segredo neste pacote.
