# Vozes das IAs — K-ONVERSA

Tela que só abre dentro de **Configurações especiais > Vozes das IAs**
do aplicativo. Função de configuração da K-ONVERSA para escolher a voz
de cada uma das 26 IAs: **masculina ou feminina**, sempre tentando
igualar metade/metade (**13 masculinas e 13 femininas**). O dono escolhe
aos poucos; quem ainda não foi escolhido fica **a escolher**, sem gênero
atribuído por conta própria.

Cada IA tem um **painelzinho de voz editável**, salvo automaticamente ao
mexer: nome, nome do modelo de voz, personalidade (sugestão coerente com
a função primária já preenchida, editável), gênero, timbre, grave/agudo
(pitch), velocidade e volume. A prévia "Ouvir" usa esses ajustes de
verdade no `speechSynthesis` do aparelho.

Escolhas já ditadas pelo dono em 2026-12-29 (entram salvas como preset,
tudo trocável na tela):

- Masculina (7): K-A.I (Kai), K-O.R (Kor), K-B.D, OMEGA, K-LONE,
  SISTEMA K (menino nerd), K-TP (homem treinador/personal)
- Feminina (2): ALFA ("pode ser que seja feminino"), K-ALMA
  (doutora/medicina)
- Todas as outras (17): a escolher — faltam 6 masculinas e 11 femininas
  para fechar 13/13

## Arquivos

- `index.html` — a tela: lista das 26 IAs na ordem do menu do KORVIL APP,
  botões Masculina / Feminina / A escolher, painel de voz por IA, placar
  13/13 com aviso se passar da metade, prévia e exportar/importar JSON.
- `vozes-das-ias.js` — a lógica: presets, contagem metade/metade, salvar
  no aparelho (`localStorage`, chave `korvil.vozesDasIas.v1`), prévia e
  o JSON da ponte.

## Ponte com o motor (a configuração salva é a fonte)

A configuração salva nesta tela é a fonte que o motor da Central,
`vozes/vozes.js`, lê ao falar: ele lê a mesma chave
(`korvil.vozesDasIas.v1`) do aparelho e aplica gênero, modelo, tom
(pitch), velocidade e volume configurados sobre o perfil da IA. Assim,
personalizou aqui, as páginas que carregam `vozes.js` na mesma origem
falam conforme configurado. Tudo fica **só dentro da K-ONVERSA**
(repositório `konversa`); as outras IAs só usam as vozes configuradas
aqui, pela ponte — nada é colocado dentro dos outros repositórios.

Exportar/importar JSON (`vozes-das-ias.json`) continua valendo para a
ponte do app nativo ler a mesma configuração.

## Limite real

Esta página mora no repositório da K-ONVERSA e **não muda sozinha as
configurações nativas do Android** — quem abre a tela (Configurações
especiais > Vozes das IAs) e aplica a escolha no aparelho é o
aplicativo, pela ponte. Se o aplicativo instalado falar por um motor
nativo próprio sem carregar `vozes.js` nem ler o JSON exportado, ele
precisa de uma atualização dele para ler esta configuração; a ponte
(chave + JSON) já fica pronta e documentada aqui. A prévia usa a voz
pt-BR feminina/masculina do próprio aparelho quando ela existe; quando
não existe, usa a voz disponível com os ajustes do painel, avisando na
tela.
