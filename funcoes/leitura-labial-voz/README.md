# Leitura Labial em Voz (K-ONVERSA)

Parte de voz do comando de leitura labial. A câmera que entende a boca
fica no KOR (`korvil-app/kor` → `CG/CLL/`); aqui só reproduz em voz o
texto reconhecido lá.

- Abrir com `?texto=frase` mostra a frase; tocar em Falar reproduz.
- Ponte por mensagem: `postMessage({tipo:'leitura-labial', texto:'...'})`
  fala na hora.
- Voz do aparelho em pt-BR (speechSynthesis), sem chave nem servidor.
