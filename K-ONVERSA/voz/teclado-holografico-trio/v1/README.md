# Trio de voz do Teclado Holográfico — K-ONVERSA

Versão: v1 (2026-12-31) · Marcador: `konversa-trio-teclado v1 postagem 2026-12-31`

Interligação apenas — **não recria** o funcionamento de voz da K-ONVERSA. Reutiliza a base existente deste repositório (`K-ONVERSA/index.html`) e liga o trio ao teclado:

- **Microfonezinho** (ouvido): reconhecimento real de voz, ativar/desativar quando quiser.
- **Alto-falante** (K-ONVERSA fala): resposta falada, ele ouve e entende na hora.
- **Telefonezinho ao vivo**: conversa direta, tudo ao mesmo tempo, junto com o acompanhamento de tela do K-O.R.

Teclado: Sistema K v4 (`korvil-app/sistemak`, `tecnologia/acessibilidade/teclado-holografico/v4/`). Ativação/acompanhamento: K-O.R v2. Trava/pareamento: ARMAGEDOM v2. Um dono por função, sem duplicar código grande, sem apagar nada.

Honesto: neste arquivo estático o pareamento fica ativo só na sessão; sincronização permanente para sempre entre aparelhos, com reconexão automática, precisa do servidor/sistema KORVIL — ainda NÃO está permanente. Teste no moto g15 + aparelho conectado pendente. Sem segredos nem dados pessoais.
