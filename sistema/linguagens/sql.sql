-- K-ONVERSA em SQL — memória e registros do foco: voz, conversa e mensagens de todas as IAs
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'K-ONVERSA',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do K-ONVERSA');
SELECT * FROM registros WHERE ia = 'K-ONVERSA';
