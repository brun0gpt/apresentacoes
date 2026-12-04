# Biblioteca de cenas 3D

Cenas reutilizáveis feitas com `../motor-3d.js`. Cada arquivo registra uma ou mais cenas com `cena('nome', c => {...})` e pode ser concatenado num deck novo (motor + cena + `iniciar3d()`).

Ao criar uma cena boa num deck, traga para cá uma versão genérica (sem dado do cliente), com um comentário no topo dizendo o que ela mostra, quais rótulos usa e o que trocar.

| Arquivo | Mostra | Origem |
|---|---|---|
| `../../exemplos/tcc-coluna-cervical/cenas.js` | coluna cervical (C1 a C7), atlas girando sobre o áxis, postura com cabeça anteriorizada | exemplo TCC |
