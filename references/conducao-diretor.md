# Condução: como um agente orquestrador usa esta skill

Esta página é para quem **comanda** a skill: um agente diretor, um orquestrador ou um sistema de vários agentes. Também serve à pessoa que chama a skill direto. A skill é a mesma em qualquer sistema. Muda só **de onde vem a identidade** e **quem aprova**.

> **Chamada direta pela pessoa:** pule o pacote de entrada formal, a aprovação do roteiro (a não ser que ela peça) e o registro na memória do sistema. Faça o briefing mínimo do `SKILL.md` e entregue.
>
> **Instalação com sistemas próprios:** se existir `local/ecossistemas.md`, ele diz quais agentes e documentos de identidade existem nesta máquina. Ele tem prioridade sobre a seção 2.

## 1. Quando acionar

Acione quando o pedido for suporte visual para **alguém que vai falar** ou **um deck para ler**: apresentação, slides, deck, material de aula, curso, módulo ou workshop, apresentação de TCC ou defesa, pitch, proposta em slides, relatório visual ou treinamento.

Não acione para:
- carrossel de rede social;
- roteiro de vídeo;
- landing page;
- documento corrido;
- planilha.

Se o pedido mistura peças, a apresentação é uma delas. O orquestrador ordena as outras.

## 2. O que reunir antes

| Insumo | De onde vem |
|---|---|
| **Quem é a pessoa e como fala** | documento de identidade ou de marca, amostras de texto, falas anteriores |
| **Para quem** | descrição do público, dúvidas e palavras que o público usa |
| **Identidade visual** | guia de marca (cores, tipografia). Sem guia, um preset de `design.md` |
| **Conteúdo-fonte** | o que a pessoa trouxe: material, dados, trabalho, resultados |

Use cada documento de identidade como ele é. Não misture documentos de sistemas diferentes.

## 3. O pacote de entrada

Antes de executar, escreva até 10 linhas:

```
Tipo: [curso | aula | TCC | palestra | pitch | proposta | relatório | treinamento]
Para quem: [quem vê e o que já sabe]
Ao final a pessoa deve: [entender / decidir / fazer, em uma frase]
Tempo: [minutos] → slides: [n]
Modo: [ao vivo | ao vivo com webcam | gravada | para ler]
Identidade: [tokens ou "preset X", e de onde vieram]
Cenas 3D: [quais slides, e qual mecanismo cada uma mostra]
Fonte do conteúdo: [o que a pessoa trouxe; o que falta]
Aprovação: [roteiro antes do visual? sim/não]
```

## 4. O que decidir sozinho e o que perguntar

**O condutor decide sozinho:**
- tipo e arco;
- número de slides;
- preset visual (quando não há identidade);
- ordem e títulos;
- onde vale cena 3D.

**Pergunta uma vez, junto, com no máximo 3 itens:**
- quem vê e o que deve acontecer no final;
- quanto tempo há;
- que dado real deve entrar.

Se a pessoa não responde, assuma, escreva o que assumiu e marque `{{PREENCHER}}`.

**Nunca inventa:** número, resultado, fonte, citação, depoimento, referência ou medida. Também não usa o 3D para sugerir um dado que não existe.

## 5. Passos, em ordem

1. Ler esta página, o `SKILL.md` e `aprendizados.md`. Reunir a identidade e escrever o pacote de entrada.
2. Seguir o fluxo da skill até o roteiro em tabela.
3. Se a aprovação é "sim", mostrar o roteiro e parar.
4. Construir o deck e as cenas 3D.
5. Rodar o `verificar.cjs`, ler os PNGs (todas as cenas 3D) e corrigir até limpar.
6. Passar o `quality-gate.md`.
7. Entregar e **registrar** em `aprendizados.md` (e na memória do sistema, se houver): o que funcionou, o que a pessoa mudou e o que ela rejeitou.

## 6. O que a entrega contém

- `index.html`, um arquivo que abre com duplo clique, na pasta que a pessoa indicar ou em `Apresentacoes/AAAA-MM-DD - Tema/`.
- `prev/`, com um PNG por slide.
- `roteiro.md`, com a tabela e as falas.
- Uma mensagem curta com:
  - **o que é** e **como usar** (setas, `N` notas, `O` visão geral, `F` tela cheia, arrastar gira o 3D);
  - **o que foi verificado e o que não foi**;
  - as **pendências**;
  - **uma pergunta**: "o que você mudaria?".

## 7. Aula ao vivo com webcam

- Ponha `--cam: 460px` no `:root` e use fundo escuro. Use ainda menos texto do que o normal.
- Um slide por ideia **de fala**. Os passos (`.step`) controlam o ritmo.
- Reserve slides de "agora você" com o exercício e o tempo.

## 8. Como revisar o trabalho de outro agente

Rode o verificador e leia os PNGs.

**Reprove se houver:**
- `{{` sem a flag de pendência;
- número ou fonte que o material não tem;
- slide com mais de 60 palavras;
- título que só rotula;
- cena 3D sem mecanismo, ou com rótulo tapando a peça;
- estouro de texto apontado pelo verificador.
