# K-ONVERSA — Voz com vídeo combinado (só voz)

- `voz.js`: só código de voz da K-ONVERSA (`window.KONVERSA_VOZ`): ouvir em pt-BR, falar escolhendo voz/velocidade, interromper, transcrição ao vivo e eventos `korvil:voz-transcricao`, `korvil:voz-falando`, `korvil:voz-ouvindo`, `korvil:voz-comando`.
- `index.html`: demo combinada. Carrega `voz.js` local e o `video.js` do repo kor (`https://korvil-app.github.io/kor/voz-video-combinado/video.js`). Se o vídeo não carregar, a voz funciona sozinha e avisa.
- `interligacao.json`: as 16 IAs, donas, protocolo de eventos e regra de evolução compartilhada.

Regra do dono: cada coisa no repo da IA dona, mesmo combinada. Nenhum código de câmera neste pacote — câmera é do K-O.R. Pronúncia falada sem dizer ponto/traço. Baixar/copiar na demo.
