# Botão/menu de API — lugar certo

Versão original/interna, só do KORVIL. É aqui que fica o botão/menu de ativação de APIs pelo Cloudflare/konector.

Sem duplicar código: ponte para o menu do konector no repo kod (`konector/menu-ias-api.js`), ativado pelo Worker do konector. Chave só em segredo/cofre Cloudflare, nunca no código/repo.

Nunca colocar esse botão na rede social K-R-S externa dos clientes.
