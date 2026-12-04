# Motor do deck (HTML autocontido)

`assets/template-deck.html` é o motor + 9 slides-modelo. Copie-o para `Apresentacoes/AAAA-MM-DD - Tema/index.html` e edite. **Um arquivo, sem build, sem servidor, abre com duplo clique.**

## 1. Como funciona

- **Canvas fixo 1600×900** (`#canvas`) escalado por JS para caber em qualquer janela (`s = min(largura/1600, altura/900)`). Você posiciona em px sem pensar em responsividade.
- **Slides** são `<section class="slide" data-nome="...">`, empilhados; só o `.on` aparece.
- **Passos:** elementos com `class="step"` entram um a um a cada seta. `data-step="n"` força a ordem; sem ele vale a ordem do HTML. Voltar desfaz o passo.
- **Notas:** `<aside class="notes">` dentro do slide; tecla `N` mostra.
- **Visão geral:** tecla `O`.
- **Barra de progresso** em segmentos no rodapé, contador no HUD.

## 2. Atalhos (diga à pessoa na entrega)

| Tecla | Faz |
|---|---|
| → / Espaço / PageDown / Enter | próximo passo ou slide |
| ← / PageUp / Backspace | volta |
| Home / End | primeiro / último |
| F | tela cheia |
| N | notas do apresentador |
| O | visão geral |
| `#7` na URL | abre o slide 7 |
| `?still` na URL | mostra todos os passos (para conferir e imprimir) |
| Deslizar (celular) | próximo / anterior |

## 3. Componentes prontos (classes)

`.eyebrow`, `h1`, `h2`, `h3`, `.lead`, `.mute`, `.acc`, `.acc2`, `.ok`, `.mono`, `.row` + `.col`, `.card`, `.num` (+ `<small>`), `.pill`, `ol.passos`, `.cita`, `.fonte`, `.vs` (antes/depois), `.code`, `.linha` + `.ponto` (linha do tempo), `.capa`, `.fim`, `.divisor`.

Para algo que o template não cobre (diagrama, gráfico, captura): escreva HTML/SVG dentro do slide com as variáveis de cor (`var(--acc)`, etc.), mantendo margem de 110px e fonte mínima de 24px. Se precisar de CSS próprio, use um `<style>` escopado pelo id do slide (`#s5 .meu{...}`) para não vazar.

## 4. Modo ao vivo com webcam

No `:root`, `--cam: 480px;` (ou `clamp(300px,32vw,520px)` do deck original). O padding direito de cada slide aumenta e nada cai atrás da câmera. **Largura útil cai para ~900px**: h2 até 56px, no máximo 2 colunas, `.vs` e `.row` de 3 cartões viram coluna (use `.col` empilhado), linha do tempo vertical. O verificador reprova texto dentro da faixa `--cam`. Em tela estreita (<1080px) coloque `--cam:0px`.

## 5. Para ler / imprimir

`?still` mostra todos os passos. Para PDF: abra com `?still`, imprima pelo navegador (Ctrl+P, paisagem, sem margens, gráficos de fundo ligados). Se a pessoa quiser PDF pronto, gere com Playwright (`page.pdf({width:'1600px',height:'900px',printBackground:true})` com `?still`), mas só se pedir.

## 6. Decks grandes ou em série: gerar por script

Acima de ~15 slides, ou quando a pessoa quer variar a identidade, gere o `index.html` com um script (Python ou JS): uma função `slide(tipo, **campos)` por tipo, uma lista de slides em dados, e o motor + CSS lidos do template. Vantagens: trocar o tema reescreve tudo; o roteiro vira dado; o verificador roda em seguida. Mantenha o script ao lado do deck (`construir.py`).

## 7. Verificar

```
node scripts/verificar.cjs "<caminho>/index.html" "<caminho>/prev"
```

Flag `--permitir-pendencias`: use quando houver `{{PREENCHER}}` **deliberado** (dado que a pessoa ainda não deu). Os `{{}}` continuam listados como pendência mas não reprovam; qualquer outro alerta ainda reprova. Sem a flag, `{{` sempre reprova (é o modo da entrega final sem pendência).

Saída: uma linha por slide (nome, título, nº de palavras, alertas) e um PNG por slide. Alertas: sem título; `{{` esquecido; conteúdo estourando a área segura; texto abaixo de 24px; mais de 60 palavras; erro de página. Código de saída 1 se houver problema.

Depois do script, **abra o PNG** de: capa, o slide mais denso, um slide de dado e o último. O verificador não enxerga "feio", só erro mecânico.

Se o Playwright não estiver instalado: `npm i playwright` e `npx playwright install chromium`. Se o Playwright estiver em outro lugar, aponte com a variável de ambiente `PLAYWRIGHT_PATH` (pasta do pacote) e, se precisar, `CHROMIUM_PATH` (executável).

## 8. Armadilhas conhecidas

- `.vs` (antes/depois): o 1º cartão é o apagado, o 2º é o destacado. Ponha o lado que você defende sempre no 2º.
- `.num` com texto longo (ex.: um `{{PREENCHER}}`) vaza para fora do slide; o verificador agora mede o texto, mas prefira número curto.
- Fontes do Google não carregam offline: o layout cai para fontes do sistema (testado: segue legível). Para apresentar sem internet, baixe as fontes e use `@font-face` local.
- `html,body{overflow:hidden}` é intencional; se embutir o deck em outra página, use `iframe`.
- `color-mix()` exige navegador de 2023+. Em computador muito antigo, troque pelos valores fixos.
- Não aninhe `.step` dentro de `.step`: o passo interno nunca revela.
