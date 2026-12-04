# Cenas 3D (Three.js)

Ilustração 3D animada, feita em código, para qualquer tema: anatomia, produto, processo, dado, lugar, conceito. Ela substitui foto de banco e desenho genérico. Uma cena boa **mostra o mecanismo** de que o slide fala. Uma cena ruim é só um objeto girando.

O exemplo completo está em `exemplos/tcc-coluna-cervical/`: coluna C1 a C7, atlas girando sobre o dente do áxis e cabeça avançando com a musculatura mudando de cor.

## 1. Quando usar (e quando não usar)

Use quando o slide fala de algo **físico, espacial ou em movimento**:
- estrutura: órgão, peça, máquina, prédio, molécula, planta;
- mecanismo: rotação, encaixe, fluxo, carga, antes e depois;
- comparação de tamanho ou de forma;
- um processo que se entende melhor andando no tempo.

Não use para número, frase, lista ou citação: esses slides ficam mais fortes sem 3D. Use **no máximo 1 cena a cada 3 ou 4 slides**, mais a capa. Em TCC e relatório, a cena ilustra e não prova; diga isso no slide quando houver risco de confusão ("modelo ilustrativo").

## 2. Como planejar uma cena (antes do código)

Para cada cena, escreva uma linha no roteiro com quatro campos:

| Campo | Pergunta | Exemplo (postura) |
|---|---|---|
| **O quê** | qual objeto ou sistema | cabeça, coluna cervical, ombro |
| **Mecanismo** | o que se move ou muda, e por quê | a cabeça avança, a parte baixa do pescoço flexiona, o músculo de trás se tensiona |
| **Câmera** | de onde se vê melhor | de lado (perfil), com uma linha de prumo |
| **Rótulos** | 2 a 4 nomes presos às peças | orelha, ombro, prumo |

Se você não consegue preencher o **mecanismo**, a cena é decorativa. Troque por um número ou um diagrama.

## 3. Como montar

1. No slide: `<div class="tres" data-cena="nome" style="width:700px;height:600px"></div>`. Reserve o lado do slide: texto à esquerda e cena à direita, ou cena de fundo na capa (`.tres.hero`).
2. Num arquivo `cenas.js` do deck, para cada cena: `cena('nome', c => { ... })`. No fim do arquivo, chame `iniciar3d();`.
3. O construtor do deck junta tudo num único `<script type="module">`, nesta ordem: o importmap do Three.js, depois o `assets/motor-3d.js`, depois o `cenas.js`. Veja `exemplos/tcc-coluna-cervical/construir.py`.
4. Copie o CSS de `.tres`, `.lbl3d` e `.tres.hero` do exemplo.
5. Rode o verificador. Ele espera as cenas ficarem prontas e fotografa um quadro fixo (`?still`).

### O que o motor já dá (`assets/motor-3d.js`)

- **`c.scene`, `c.cam`, `c.chao`:** luz de estúdio, sombra suave, reflexo de ambiente e fundo transparente.
- **`c.update = t => {}`:** a animação, com `t` em segundos. Em `?still`, use valores fixos (`STILL ? valor : animação`), escolhendo o quadro que **mais explica**.
- **`c.rotulo(obj, 'texto', 'acc', dx, dy)`:** rótulo HTML preso a um ponto 3D, com afastamento em px.
- **`c.centralizar(obj)`:** põe o objeto no centro e o chão embaixo.
- **`c.arrasto`:** o quanto a pessoa arrastou. Some esse valor ao `rotation.y` para ela poder girar.
- **Peças:**
  - `cilindroRedondo` e `caixa`: discos, moedas, blocos, telas, produtos;
  - `bolha`: volumes orgânicos;
  - `tubo`: galhos, cabos, processos, fluxos;
  - `anel`;
  - `tracejado`: prumo, eixo, trajetória;
  - `setaCurva`: rotação ou ciclo;
  - `ancora`: um ponto preso a uma peça.
- **Materiais (`MAT`):**
  - `base`: fosco neutro;
  - `destaque` e `destaque2`: as cores do deck;
  - `quente`: alerta, tensão;
  - `vidro`: contorno fantasma;
  - `malha`: wireframe técnico;
  - `metal`.
- **Cores (`COR`):** `COR.acc`, `COR.acc2` e `COR.ok` vêm dos tokens do deck. Trocar o tema troca o 3D junto.
- **Animação:** `suave(x)` e `vai_e_volta(t)` (0 → 1 → 0, com pausas).

### Montagem hierárquica (o truque das cenas boas)

Para peças que se movem juntas, monte uma **cadeia de grupos** em que cada peça é filha da anterior. Girar uma peça move tudo o que vem depois. Foi assim que a coluna dobrou de verdade no exemplo. Serve para dedos, braço robótico, corrente, cadeia de processos e galho.

## 4. Receitas por tipo de tema

| Tema | Cena que explica | Peças |
|---|---|---|
| Anatomia (osso, articulação, órgão) | a estrutura com a parte-chave em destaque e o movimento que ela permite | bolha, tubo, cilindroRedondo, cadeia hierárquica |
| Produto ou ferramenta | o produto explodido em camadas que se afastam e voltam | caixa, cilindroRedondo, metal e vidro |
| Processo ou funil | blocos em sequência e partículas (esferas pequenas) andando entre eles | caixa, tubo, bolhas em movimento |
| Dado e comparação | barras ou colunas 3D que crescem, com a maior em destaque | caixa com escala animada em y |
| Arquitetura, casa, ambiente | planta baixa extrudada vista de cima e girando | caixa para paredes, tracejado para fluxo |
| Química, biologia | moléculas de bolhas e tubos, célula em vidro com organelas | bolha, tubo, vidro |
| Finanças | moedas empilhadas que sobem e descem com o cenário | cilindroRedondo, metal |
| Conceito abstrato (rede, equipe, sistema) | nós ligados por tubos, com o que muda acendendo em destaque | bolha, tubo, cor animada |

## 5. Regras de qualidade

- **Honestidade:** modelo procedural é ilustração. Não invente medida, ângulo nem dado com o 3D. A barra de esforço do exemplo diz "ilustrativo, sem valor medido".
- **Uma ideia por cena:** um mecanismo, uma cor de destaque e de 2 a 4 rótulos.
- **Rótulos legíveis:** 24px ou mais e sem tapar a peça (use `dx` e `dy`). Confira no PNG.
- **Movimento lento:** um ciclo de 6 a 10 s, com pausa nos extremos. Nada que gire rápido.
- **Câmera fixa e enquadrada:** a pessoa pode arrastar, mas o quadro inicial já precisa explicar.
- **Desempenho:** o motor só renderiza a cena do slide visível. Mantenha as geometrias em até cerca de 200 peças por cena e as sombras em 1024.
- **Internet:** o Three.js vem do CDN jsDelivr, com a versão fixada. Sem internet, a cena não aparece e o resto do deck funciona. Para apresentar offline, baixe `three.module.js` e o `RoomEnvironment.js` para uma pasta `vendor/` ao lado do deck e troque o importmap.

## 6. Conferir

- O verificador (`scripts/verificar.cjs`) já liga o WebGL em modo sem tela e espera `window.__deck3d.pronto`.
- Leia o PNG de **toda** cena 3D: o verificador não vê rótulo tapando peça, objeto cortado nem cena vazia.
- Erro de página no verificador costuma ser nome errado de função de cena. Confira se cada `data-cena` tem um `cena('...')`.
