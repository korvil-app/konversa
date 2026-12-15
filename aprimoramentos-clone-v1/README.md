# K-ONVERSA — Modos de conversa por voz (aprimoramentos-clone-v1)

Pacote local de staging, versão 1. Nada aqui foi postado em repositório.

## De onde veio
Ideias conferidas nas páginas oficiais em `fontes.json`: modo de voz do **ChatGPT** (conversar sem as mãos, escolher a voz), conversa ao vivo do **Gemini**, voz do **Grok** (interromper, trocar de idioma, praticar idioma, várias vozes) e transmissão em tempo real do **Google AI Studio**. Tudo recriado com código nosso, usando as APIs de fala do próprio navegador.

## O que faz
- **Escuta e fala em português brasileiro**, com escolha de **voz** e **velocidade**.
- **Modos**: live, tradução, entrevista, estudo e especialista, cada um com resposta local própria.
- **Transcrição** na tela do que a pessoa falou e do que ela respondeu.
- **Eventos**: emite `korvil:voz-transcricao`, `korvil:voz-falando`, `korvil:voz-ouvindo` e `korvil:voz-comando`.
- **Escuta `korvil:video-captura`** do K-O.R e **fala a descrição** da cena.
- Pronúncia falada sem dizer os sinais dos nomes escritos.

## Regra do dono
Voz mora só aqui, na K-ONVERSA. Este pacote **não tem código de câmera**: quem vê é o K-O.R, no pacote dele; a combinação acontece pelos eventos.

## Limites honestos
- Reconhecimento de fala depende do navegador (funciona melhor em Chrome/Edge) e da permissão do microfone; em alguns navegadores a transcrição passa pelo serviço do próprio navegador.
- As respostas locais são regras simples por modo, não um modelo de linguagem. Pergunta de especialista é encaminhada ao KAI por evento; tradução local usa um dicionário pequeno e avisa quando é parcial — tradução inteira pede serviço conectado.
- As vozes disponíveis são as do aparelho/navegador da pessoa.

## Arquivos
- `index.html` — demo dark neon funcionando.
- `modulo.js` — modos, respostas locais, escuta e fala; funções puras exportáveis para teste em Node.
- `fontes.json` — fontes oficiais conferidas.
- `interligacao.json` — as 16 IAs, donas por nicho, eventos e evolução compartilhada.
