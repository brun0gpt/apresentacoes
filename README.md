# apresentacoes

Uma skill para agentes de IA (Claude Code, Codex e outros que leem `SKILL.md`) que cria **apresentações em HTML** para qualquer assunto: curso, aula, palestra, TCC, pitch, proposta, relatório e treinamento. As ilustrações são **cenas 3D animadas em Three.js**, feitas em código.

| Capa | Anatomia em 3D | Mecanismo animado | Postura |
|---|---|---|---|
| ![capa](exemplos/tcc-coluna-cervical/prev/01.png) | ![coluna](exemplos/tcc-coluna-cervical/prev/03.png) | ![atlas](exemplos/tcc-coluna-cervical/prev/04.png) | ![postura](exemplos/tcc-coluna-cervical/prev/06.png) |

## O que ela faz

- **Roteiro antes do visual.** Cada slide tem uma ideia, um título que afirma algo e pouco texto na tela. A fala vai nas notas do apresentador.
- **Um arquivo só.** O `index.html` abre com duplo clique. O canvas de 1600×900 se ajusta a qualquer tela. Tem revelação por passo, notas (`N`), visão geral (`O`) e tela cheia (`F`).
- **Cenas 3D que explicam.** A cena mostra o mecanismo do assunto (o que gira, encaixa, flui ou muda) e tem rótulos presos às peças. Dá para girar arrastando. As cores seguem a identidade do deck.
- **Honestidade.** A skill não inventa número, fonte, citação nem resultado. O que falta vira `{{PREENCHER}}` e entra na lista de pendências.
- **Verificação visual.** Um script abre o deck, fotografa cada slide e acusa texto estourando, fonte pequena, excesso de texto, slide sem notas e erro de página.
- **Melhora com o uso.** A cada deck, o agente registra o que aprendeu em `references/aprendizados.md` e guarda as cenas boas em `assets/cenas/`.

## Instalar

Copie a pasta para o diretório de skills do seu agente. No Claude Code:

```bash
git clone https://github.com/<seu-usuario>/apresentacoes.git ~/.claude/skills/apresentacoes
```

Depois peça, por exemplo: *"monta a apresentação da minha aula sobre X, 30 minutos, para iniciantes"*.

## Requisitos

- Um navegador moderno para apresentar. As cenas 3D carregam o Three.js do CDN jsDelivr, com a versão fixada; sem internet, o deck funciona e as cenas ficam vazias.
- Para verificar: Node.js e Playwright (`npm i playwright && npx playwright install chromium`). Se o pacote estiver em outro lugar, use a variável `PLAYWRIGHT_PATH`.
- Para gerar decks por script (opcional): Python 3.

```bash
node scripts/verificar.cjs caminho/index.html caminho/prev --permitir-pendencias
```

## Estrutura

```
SKILL.md                  fluxo, regras e mapa de arquivos (o agente começa aqui)
references/               tipos de apresentação, roteiro, design, cenas 3D, motor, revisão, aprendizados
assets/template-deck.html deck base com o motor de slides
assets/motor-3d.js        motor 3D genérico (cena, luz, rótulos, peças, materiais)
assets/cenas/             biblioteca de cenas 3D reutilizáveis
exemplos/                 decks completos (TCC sobre coluna cervical com 4 cenas 3D)
scripts/verificar.cjs     verificador visual (Playwright)
```

Cada instalação pode ter um `local/ecossistemas.md` (ignorado pelo git) com os agentes e documentos de identidade daquela máquina.

## Exemplo

`exemplos/tcc-coluna-cervical/` é um deck de TCC com 12 slides. Os modelos 3D são estilizados e ilustrativos, não substituem atlas anatômico. As partes do trabalho do aluno (método, resultados, referências) estão como `{{PREENCHER}}` de propósito.

```bash
cd exemplos/tcc-coluna-cervical && python construir.py
```

## Licença

MIT. Veja `LICENSE`.
