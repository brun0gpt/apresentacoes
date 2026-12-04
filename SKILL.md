---
name: apresentacoes
description: "Cria apresentações em HTML (slides em tela cheia, um arquivo só, com animação por passo, notas do apresentador, cenas 3D animadas em Three.js e verificação visual) para qualquer nicho e ocasião: curso, aula, workshop, palestra, TCC e defesa acadêmica, pitch, proposta comercial, relatório e treinamento. Parte de quem vai ver, do que essa pessoa precisa entender ou decidir ao final e do tempo disponível. Escreve o roteiro slide a slide (uma ideia por slide, título que afirma, pouco texto, fala nas notas), escolhe a identidade visual pelo contexto, cria cenas 3D que mostram o mecanismo do assunto e entrega um deck que abre no navegador, com cada slide conferido em imagem. Melhora a cada uso, registrando aprendizados e guardando cenas reutilizáveis. Use quando pedirem apresentação, slides, deck, aula, material de curso, apresentação de TCC, pitch ou 'monta os slides disso'. Funciona sozinha ou conduzida por um agente orquestrador."
metadata:
  version: "1.1.0"
---

# Apresentações

Uma apresentação boa é uma conversa guiada, não um documento projetado. O deck serve a quem fala. Cada slide dá ao público **uma coisa para ver** enquanto a pessoa **diz o resto**. Esta skill produz o roteiro, o design, as cenas 3D e o arquivo HTML final, e confere que ele funciona.

O formato:
- canvas fixo de 1600×900, escalado para qualquer tela;
- um arquivo autocontido;
- revelação por passo;
- visual com identidade, e não template de PowerPoint;
- ilustração em 3D feita em código, em vez de foto de banco.

## Como esta skill é usada (leia antes de tudo)

| Quem chama | O que traz | Onde está o detalhe |
|---|---|---|
| **A pessoa, direto** ("faz os slides da minha aula de X") | o pedido | siga o fluxo abaixo |
| **Um agente orquestrador ou diretor** | o pedido, a identidade da pessoa ou da marca e, às vezes, um brief | `references/conducao-diretor.md`: quando acionar, o que passar, como revisar e o que devolver |
| **Aula ao vivo com webcam** | o contexto da aula | modo ao vivo (variável CSS `--cam`) em `references/motor-deck.md` |

Se existir `local/ecossistemas.md` (arquivo da instalação, fora do repositório), leia: ele diz quais agentes e documentos de identidade existem nesta máquina.

## Antes de começar e ao terminar: aprender

1. **Antes:** leia `references/aprendizados.md`. São regras que vieram de decks anteriores.
2. **Ao terminar:** acrescente lá uma entrada curta (o que funcionou, o que falhou e a regra). Se criou uma cena 3D reutilizável, salve em `assets/cenas/`. Nada pessoal no registro.

## Fluxo (oito passos, nesta ordem)

1. **Briefing mínimo.** Tire quatro respostas do pedido ou da identidade antes de perguntar:
   - **quem vai ver** (o nível dessa pessoa e o que ela já sabe);
   - **o que essa pessoa deve entender, decidir ou fazer ao final**, em uma frase;
   - **quanto tempo** há para apresentar (isso define o número de slides);
   - **como será apresentada** (ao vivo, gravada, enviada para ler ou com webcam).

   Se falta algo que muda o resultado, faça **uma** pergunta curta, com até 3 itens. Se a pessoa mandar seguir, assuma e diga o que assumiu.
2. **Tipo e arco.** Escolha o tipo em `references/tipos.md` e use o arco narrativo dele.
3. **Matéria-prima real.** **Nenhum número, citação, fonte, resultado ou depoimento inventado.** O dado que falta vira `{{PREENCHER: o que}}` e entra na lista de pendências.
4. **Roteiro em tabela (antes do código).** Uma linha por slide: título-afirmação, o que aparece na tela, a fala, a duração e, se houver, a **cena 3D** (o quê, o mecanismo, a câmera e os rótulos). Veja `references/roteiro.md`. Se a pessoa quer aprovar o roteiro, pare aqui.
5. **Identidade visual.** Escolha pelo contexto, seguindo `references/design.md`. A identidade da pessoa vence qualquer preset.
6. **Cenas 3D.** Para os slides sobre algo físico, espacial ou em movimento, crie a cena com `assets/motor-3d.js`, como explica `references/cenas-3d.md`. A cena precisa mostrar o mecanismo do slide. Antes de escrever do zero, procure uma cena parecida em `assets/cenas/` e em `exemplos/`.
7. **Construir.** Parta de `assets/template-deck.html`. Para deck com 3D ou com mais de ~15 slides, gere o HTML por script, como em `exemplos/tcc-coluna-cervical/construir.py`. Detalhes em `references/motor-deck.md`.
8. **Verificar e entregar.** Rode `node scripts/verificar.cjs <index.html> [prev] [--permitir-pendencias]`.
   - O verificador abre o deck em 1600×900, espera as cenas 3D, tira um PNG por slide e acusa texto que estoura, fonte pequena, excesso de texto, slide sem notas, placeholder esquecido, palavra proibida e erro de página.
   - **Leia o PNG** da capa, do slide mais denso, de **toda cena 3D** e do último. Corrija e rode de novo.
   - Entregue o `index.html`, a pasta `prev/`, o roteiro e as pendências, na pasta que a pessoa indicar ou em `Apresentacoes/AAAA-MM-DD - Tema/`.
   - Diga o que foi verificado e o que não foi.

## Regras que não se negociam

- **Uma ideia por slide.** Se o título precisa de "e", são dois slides.
- **O título é a afirmação**, não o rótulo.
- **Pouco texto na tela, o resto nas notas.** Até ~35 palavras por slide. O verificador avisa acima de 60.
- **Mínimo legível:** corpo de 30px ou mais, nada abaixo de 24px.
- **O visual carrega significado.** Cada cena, animação e cor aponta para a ideia do slide. Sem imagem de banco, sem clip-art e sem enfeite.
- **Honestidade acima de efeito.** O 3D ilustra e não inventa medida. Nada de estatística sem fonte nem de promessa de resultado.
- **Voz da pessoa.** Palavras proibidas: incrível, transformador, jornada, fórmula, segredo, hack, desbloqueie, revolucionário, mindset. Sem travessão, sem antítese decorativa ("não é X, é Y") e sem aforismo de fechamento.

## O que esta skill não faz

- Não gera .pptx nem Google Slides.
- Não cria imagem por IA nem usa foto de banco. Ilustra com cenas 3D em código, diagramas, números e capturas que a pessoa fornecer.
- Não escreve roteiro de vídeo. Cria o suporte visual de quem fala.

## Referências

| Arquivo | Para quê |
|---|---|
| `references/aprendizados.md` | Memória da skill: regras de decks anteriores. Ler antes, registrar depois |
| `references/conducao-diretor.md` | Como um agente orquestrador aciona, alimenta, revisa e entrega |
| `references/tipos.md` | Curso, aula, TCC, palestra, pitch, proposta e relatório: arco, slides por minuto, armadilhas |
| `references/roteiro.md` | Anatomia do slide, tabela de roteiro, densidade, notas |
| `references/design.md` | Identidade visual, tokens, tipografia, composição |
| `references/cenas-3d.md` | Planejar e montar cenas 3D em Three.js para qualquer tema |
| `references/motor-deck.md` | O motor HTML, componentes, atalhos, modo ao vivo, verificação |
| `references/quality-gate.md` | Revisão final antes de entregar |
| `assets/template-deck.html` | Deck base (9 slides-modelo) |
| `assets/motor-3d.js` | Motor 3D genérico (cena, luz, rótulos, peças, materiais) |
| `assets/cenas/` | Biblioteca de cenas 3D reutilizáveis, que cresce com o uso |
| `exemplos/tcc-coluna-cervical/` | Deck completo de exemplo, com 4 cenas 3D |
| `scripts/verificar.cjs` | Verificador visual e estrutural (Playwright) |
