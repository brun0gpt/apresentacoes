# Design: escolher e aplicar a identidade visual

O design não decora; **organiza a atenção**. Primeiro o que o slide quer que a pessoa veja, depois a forma.

## 1. Escolha pelo contexto

1. **Há identidade da pessoa?** (documento de marca, guia de estilo, cores, tipografia, logotipo). Use-a: troque só os tokens do `:root` do template. A identidade vence qualquer preset.
2. **Não há?** Escolha o preset pelo tipo e público (tabela). Diga qual escolheu em uma linha.

| Contexto | Preset (`data-tema`) | Sensação | Fonte de título |
|---|---|---|---|
| Aula/curso de tecnologia, IA, marketing, ao vivo | `escuro` (laranja) | produto, foco, projeção | Bricolage Grotesque |
| Curso para público amplo, criativo, energia | `papel` (creme + cores vivas) | acolhedor, ilustrado | Bricolage Grotesque |
| TCC, defesa, relatório, institucional | `claro` | sóbrio, legível, impresso | uma sans neutra forte |
| Dados, finanças, SaaS, consultoria | `tinta` (azul-marinho) | confiança, precisão | Bricolage ou similar |
| Nicho com marca forte (saúde, gastronomia, moda, esoterismo) | preset mais próximo + **troque as duas cores de destaque** pelas da marca | coerência com o que a pessoa já usa | a da marca |

Evite repetir sempre o mesmo preset para pessoas diferentes: a escolha é dada pelo público, não pelo hábito.

## 2. Tokens (o que se muda no `:root`)

`--bg`, `--bg2` (painéis), `--ink` (texto), `--mute` (apoio), `--acc` e `--acc2` (destaques), `--ok`, `--line`, `--f-tit`, `--f-txt`, `--f-mono`.

Regras:
- **Contraste:** texto principal contra fundo no mínimo 7:1; apoio no mínimo 4.5:1. Projetor desbota: prefira mais contraste.
- **Uma cor de destaque principal** por slide. A segunda só para marcar a diferença (antes/depois, alerta).
- **Tipografia:** no máximo 2 famílias (títulos + texto) e 1 mono para rótulos. As do template carregam do Google Fonts; sem internet caem para fontes do sistema, e o layout continua legível.
- Tamanhos no canvas 1600×900: h1 100px, h2 64-70px, corpo 34px, apoio 28-30px, fonte/rodapé 22px. **Piso: 24px.**

**Como sobrescrever:** para mudar só o destaque de um preset, adicione depois do bloco de presets `body[data-tema="claro"]{--acc:#1f8a4c}` (vence o preset, mantém o resto). Para identidade totalmente nova, edite o `:root`. O brilho decorativo de fundo se apaga com `--glow:0` (o preset `claro` já vem sem).

## 3. Composição

- **Margens:** 110px laterais, 90px em cima, 110px embaixo. Nada de texto na faixa inferior (barra de progresso e HUD).
- **Alinhar à esquerda.** Centralizar só capa, divisor e número grande.
- **Respiro:** o espaço vazio é parte do slide. Um slide com 60% de vazio costuma ser melhor que um cheio.
- **Hierarquia em 3 níveis:** eyebrow (pequeno, cor de destaque) → título (grande) → apoio (médio, cor `mute`).
- **Grid:** 1, 2 ou 3 colunas. Nunca 4+.
- **Ao vivo com webcam:** `--cam: 480px` (ou 32vw) reserva a faixa direita; nada importante nela.

## 4. Imagens e ilustração

- **Sem banco de imagens, sem clip-art, sem emoji como ícone.**
- Ilustre com: cenas 3D em código (`cenas-3d.md`), número grande, formas geométricas, diagramas em SVG, linha do tempo, comparação lado a lado, capturas de tela reais que a pessoa fornecer, gráficos simples em SVG/CSS com título que afirma.
- Capturas de tela: moldura arredondada, sombra suave, recorte só no que importa, com um destaque (caixa ou seta) na parte relevante.
- Tema físico, espacial ou em movimento: use **cena 3D** (`cenas-3d.md`) em vez de desenho plano. Desenho em SVG plano tende a parecer genérico.
- Decks ilustrados em 2D: SVG próprio, formas simples, 3 a 4 cores, personalidade. Use quando o público é amplo e criativo e o assunto não é físico.

## 5. Animação (por passo)

- Cada `.step` entra com fade + deslize de 16px, 0,45s. É o suficiente.
- Anime **para controlar o ritmo da fala**: revele a ideia seguinte quando a pessoa chega nela. Não anime por efeito.
- Contadores e digitação (`data-count`, `data-type` no deck da Máquina) só quando o número ou o comando **é** a ideia do slide.
- Sem transição de slide além do fade; sem som; sem movimento contínuo que distraia.

## 6. O que evita cara de "feito por IA"

Gradiente roxo→azul, glassmorphism em tudo, ícones fofos em círculos, bordas de 1px em tudo, cartões idênticos repetidos em todos os slides, título "Visão Geral", "Nossos Valores", três colunas com ícone. Prefira **um número grande**, **uma frase forte**, **um diagrama específico do assunto**.

## 7. Variações por tipo

- **TCC/relatório:** tema `claro`, mais respiro, figuras do trabalho, fonte em cada dado, numeração de slide visível.
- **Palestra:** poucos elementos enormes; paleta de 2 cores; ritmo.
- **Pitch:** número grande + prova; deck limpo com 1 cor de destaque.
- **Aula ao vivo:** `escuro`, `--cam`, passos controlando a fala, slides de prática com cronômetro visual (número grande com o tempo).
- **Proposta para ler:** tema `claro` ou `papel`, mais texto permitido, ainda com título-afirmação.
