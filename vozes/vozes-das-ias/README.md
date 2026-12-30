# Vozes das IAs — K-ONVERSA

Função de configuração da K-ONVERSA para escolher a voz de cada uma das
26 IAs: **masculina ou feminina**, sempre tentando igualar metade/metade
(**13 masculinas e 13 femininas**). O dono escolhe aos poucos; quem ainda
não foi escolhido fica **a escolher**, sem gênero atribuído por conta
própria.

Escolhas já feitas pelo dono em 2026-12-29:

- Masculina: K-A.I (Kai), K-O.R (Kor), K-B.D, OMEGA
- Feminina: ALFA (ele disse "pode ser que seja feminino" — entra feminina
  e pode ser trocada na tela)
- Todas as outras: a escolher

## Arquivos

- `index.html` — a tela: lista das 26 IAs na ordem do menu do KORVIL APP,
  botões Masculina / Feminina / A escolher, placar 13/13 com aviso se
  passar da metade, prévia de voz e exportar/importar JSON.
- `vozes-das-ias.js` — a lógica: presets, contagem metade/metade, salvar
  no aparelho (`localStorage`, chave `korvil.vozesDasIas.v1`), prévia com
  `speechSynthesis` e o JSON da ponte.

## Como abre nas configurações

O botão **"Vozes das IAs"** nas configurações do aplicativo
KORVIL/K-ONVERSA abre esta tela
(`https://korvil-app.github.io/konversa/vozes/vozes-das-ias/`). A escolha
fica salva no aparelho e pode ser exportada em JSON
(`vozes-das-ias.json`) para a ponte do app nativo ler a mesma
configuração; importar o JSON traz a escolha de volta.

## Limite real

Esta página mora no repositório da K-ONVERSA e **não muda sozinha as
configurações nativas do Android** — quem abre a tela e aplica a escolha
no aparelho é o aplicativo, pela ponte. A prévia usa a voz pt-BR
feminina/masculina do próprio aparelho quando ela existe; quando não
existe, usa a voz disponível com o tom ajustado, avisando na tela.

A Central de Vozes continua sendo `vozes/vozes.js` + `vozes/vozes.json`
(perfil de cada IA); esta função não altera esses arquivos, só mostra o
gênero atual do perfil quando ele existe.
