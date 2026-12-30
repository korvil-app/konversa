# Motor KORVIL — Vozes da K-ONVERSA

Um só motor personalizado para a K-ONVERSA, juntando os códigos clonados em `clones/`:

- **Kokoro** (`clones/kokoro/`, Apache-2.0) — voz humana principal, vozes brasileiras pf_dora, pm_alex, pm_santa.
- **Piper TTS Web** (`clones/piper/`, MIT) — reserva leve, vozes pt-BR baixadas uma vez.
- **SoundTouchJS** (`clones/soundtouch/`, MPL-2.0) — tom e tempo de verdade no áudio.
- **Tone.js** (`clones/tone/`, MIT) — efeitos, presença, suavidade, energia.
- **sherpa-onnx** (`clones/sherpa-onnx/`, Apache-2.0) — motor para o app nativo depois.
- **Supertonic** (`clones/supertonic/`, código MIT) — código web clonado; modelo ~400 MB não entra no repo.
- **eSpeak NG** — só pronúncia/fonemas por dentro do Kokoro; nunca é a voz ouvida. O clone direto falhou (repositório não abriu), por isso não há pasta dele aqui.

Por cima, nosso código (`motor.js`): naturalizador de pronúncia dos nomes do KORVIL,
pausas e tempo de fala humanos, e cada configuração mudando muito e na hora.
Sem bip. Salva automático sozinho no aparelho.

## Verdade sobre os arquivos gigantes
Modelo de voz não cabe em repositório comum (Kokoro leve ~90 MB, Supertonic ~400 MB,
vozes Piper 21–63 MB). Aqui entra todo o código e o carregador: na primeira vez a voz
baixa uma vez e fica guardada no aparelho; depois funciona sem API e sem instalar nada.
