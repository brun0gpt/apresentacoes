# Aprendizados (a skill melhora a cada deck)

Este arquivo é a memória da skill. **Leia antes de começar um deck. Acrescente ao terminar.** Cada entrada é curta e prática. Ela diz o que funcionou, o que falhou e a regra que fica. Quando uma regra se repete 2 ou 3 vezes, promova-a para o arquivo de referência certo (`roteiro.md`, `design.md`, `cenas-3d.md`) e apague a entrada daqui.

Quando uma cena 3D nova ficar boa e puder servir a outros temas, salve-a em `assets/cenas/<nome>.js` e cite-a na tabela de receitas de `cenas-3d.md`. Esse arquivo é a biblioteca que cresce.

Não registre nada pessoal: nome de cliente, dado sigiloso ou caminho de máquina. Registre só o que serve para qualquer deck.

## Como registrar

```
## AAAA-MM-DD · tipo de deck · tema em 3 palavras
- Funcionou: ...
- Falhou: ...
- Regra: ...
```

## Regras já aprendidas

- **Placeholder dentro de `.num` vaza do slide.** Use `{{N}}` curto e ponha a descrição nas notas. (teste de curso)
- **`.vs`: o lado que você defende vai sempre no 2º cartão** (o destacado). (teste de curso)
- **Aula ao vivo com webcam: a largura útil cai para cerca de 900px.** Use uma coluna só e h2 de até 56px. (teste de aula)
- **TCC sem dados: o título não afirma o achado.** Use uma pergunta e deixe `{{PREENCHER}}` só no dado. (teste de TCC)
- **Texto em linhas empilhadas (`.linhas` e `.lin`) lê melhor que cartões lado a lado** quando cada item tem rótulo e uma frase. Foi pedido do usuário. (TCC coluna cervical)
- **Desenho em SVG plano pareceu genérico em tema físico.** Cena 3D com mecanismo animado resolveu. (TCC coluna cervical)
- **Rótulo 3D sem afastamento tapa a peça.** Sempre confira no PNG e use `dx`/`dy`. (TCC coluna cervical)
- **Cadeia hierárquica de grupos dá movimento crível** a estruturas articuladas (coluna, braço, corrente). (TCC coluna cervical)

## Registro

## 2026-12-04 · TCC · coluna cervical 3D
- Funcionou: as cenas mostram o mecanismo (atlas girando sobre o dente, cabeça avançando com o músculo mudando de cor). A barra "ilustrativo, sem valor medido" evitou inventar dado.
- Falhou: a primeira versão dos ossos tinha pontas redondas demais ("massinha"). Ficou melhor com material fosco e pontas achatadas. A seta curva grande saía do quadro.
- Regra: confira o quadro do `?still` de cada cena e escolha o momento que mais explica.
