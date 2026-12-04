# Exemplo: gera index.html (TCC, tema claro, cenas 3D) a partir do template e do motor 3D da skill.
# Rodar: python construir.py  ·  Conferir: node ../../scripts/verificar.cjs index.html prev --permitir-pendencias
import math, re, pathlib
AQUI = pathlib.Path(__file__).resolve().parent
ASSETS = AQUI.parents[1] / "assets"   # pasta assets da skill
SK = ASSETS / "template-deck.html"
OUT = AQUI / "index.html"
t = SK.read_text(encoding="utf-8")

# ---------- slides ----------
slides = []
def S(nome, corpo, notas, cls=""):
    c = ("slide " + cls).strip()
    slides.append(f'<section class="{c}" data-nome="{nome}">\n{corpo}\n<aside class="notes">{notas}</aside>\n</section>')

S("Capa", '''  <div class="tres hero" data-cena="hero"></div>
  <div class="eyebrow step">Trabalho de Conclusão de Curso · Fisioterapia</div>
  <h1 class="step" style="font-size:80px;max-width:860px">Coluna cervical: como ela sustenta a cabeça e onde ela falha</h1>
  
  <div class="linhas" style="gap:0;max-width:860px"><div class="lin step"><h3>Aluno(a)</h3><p>{{PREENCHER: nome}}</p></div><div class="lin step"><h3>Orientador(a)</h3><p>{{PREENCHER: nome}}</p></div><div class="lin step"><h3>Instituição</h3><p>{{PREENCHER: instituição · data}}</p></div></div>''',
  "Bom dia à banca. Vou apresentar em quinze minutos o que estudei sobre a coluna cervical: como ela é feita, por que a postura a sobrecarrega e o que a fisioterapia propõe. Agradeço ao orientador e começo pela pergunta que guiou o trabalho.", "capa")

S("Pergunta central", '''  <div class="eyebrow">A pergunta do trabalho</div>
  <h2 class="step" style="max-width:1150px">Como uma estrutura de sete ossos sustenta a cabeça o dia inteiro e por que tanta gente sente dor nela?</h2>
  <div class="linhas" style="gap:0"><div class="lin step"><p>Primeiro, a estrutura.</p></div><div class="lin step"><p>Depois, a postura.</p></div><div class="lin step"><p>Por fim, o que a fisioterapia propõe.</p></div></div>''',
  "Esta é a pergunta que organiza tudo. Primeiro a estrutura, depois a postura, depois a intervenção. Reforço que a conclusão responde exatamente a esta pergunta.")

S("Sete vértebras", """  <div class="row" style="align-items:center">
    <div class="col" style="flex:1">
      <div class="eyebrow">Anatomia</div>
      <div class="num step">7<small>vértebras</small></div>
      <div class="linhas">
        <div class="lin step"><p>De C1 a C7, entre o crânio e o tórax.</p></div>
        <div class="lin step"><p>As mais leves e as mais móveis da coluna.</p></div>
        <div class="lin step"><p>Juntas, desenham uma curva: a lordose.</p></div>
      </div>
    </div>
    <div class="tres" data-cena="coluna" style="width:700px;height:760px;flex:none"></div>
  </div>""",
  "A coluna cervical tem sete vértebras, de C1 a C7. No modelo, em azul, as duas primeiras, que são diferentes das demais. Os discos, em verde, ficam entre elas. Repare na linha tracejada: a curva aponta para a frente, e é essa lordose que ajuda a distribuir a carga da cabeça. Dá para girar o modelo arrastando.")

S("Atlas e áxis", """  <div class="eyebrow">As duas primeiras são especiais</div>
  <h2>A rotação da cabeça nasce entre C1 e C2</h2>
  <div class="row" style="align-items:center">
    <div class="linhas" style="flex:1">
      <div class="lin step"><h3>Atlas · C1</h3><p>Um anel, sem corpo vertebral.</p></div>
      <div class="lin step"><h3 class="acc">Dente · C2</h3><p>O pino em torno do qual o atlas gira.</p></div>
      <div class="lin step"><h3 style="color:#ff7a45">Ligamento</h3><p>Segura o dente no lugar.</p></div>
    </div>
    <div class="tres" data-cena="atlas" style="width:680px;height:540px;flex:none"></div>
  </div>
  <div class="fonte step">Boa parte da rotação cervical ocorre nessa articulação · {{PREENCHER: autor, ano}}</div>""",
  "O atlas, C1, é um anel sem corpo vertebral. O áxis, C2, tem o dente, em azul, que funciona como pino: o atlas gira em volta dele, como no modelo. O ligamento transverso, em laranja, prende o dente contra o arco anterior. Quando você diz não com a cabeça, o movimento acontece principalmente aqui.")

S("Discos e nervos", '''  <div class="eyebrow">Três estruturas que sofrem</div>
  <h2>O que fica entre uma vértebra e outra</h2>
  <div class="linhas">
    <div class="lin step"><h3>Discos</h3><p>Amortecem e permitem o movimento entre as vértebras.</p></div>
    <div class="lin step"><h3>Nervos</h3><p>Saem pelos forames e vão ao pescoço, ombro e braço.</p></div>
    <div class="lin step"><h3>Músculos</h3><p>Seguram a cabeça e trabalham mais quando ela sai do eixo.</p></div>
  </div>''',
  "Três estruturas explicam a maior parte dos sintomas. Discos amortecem, os nervos saem entre as vértebras e levam a sensibilidade e a força ao pescoço e ao braço, e os músculos seguram a cabeça. Quando uma delas é sobrecarregada, o quadro doloroso aparece.")

S("Postura", """  <div class="eyebrow">Postura</div>
  <h2>Cabeça à frente exige mais do pescoço</h2>
  <div class="row" style="align-items:center">
    <div class="col" style="flex:1">
      <div class="linhas">
        <div class="lin step"><h3 class="ok">Alinhada</h3><p>Orelha sobre o ombro.</p></div>
        <div class="lin step"><h3 class="acc2" style="color:#ff5c33">Anteriorizada</h3><p>Cabeça à frente da linha do ombro.</p></div>
        <div class="lin step"><h3>O que muda</h3><p>A musculatura de trás trabalha mais.</p></div>
      </div>
      <div class="medidor step"><div class="mono">esforço da musculatura posterior · <b id="estado">Alinhada</b></div><div id="medidor"><i></i></div><div class="fonte">ilustrativo, sem valor medido · carga e ângulos: {{PREENCHER: autor, ano}}</div></div>
    </div>
    <div class="tres" data-cena="postura" style="width:600px;height:600px;flex:none"></div>
  </div>
""",
  "A linha tracejada é o prumo, passando pelo ombro. Na posição alinhada, a orelha fica sobre ele. Quando a cabeça avança, como ao olhar o celular, a parte baixa do pescoço flexiona, a parte alta estende para manter o olhar, e a musculatura posterior, que muda de cor no modelo, precisa trabalhar mais. Não apresento números de carga porque preciso citar a fonte exata.")

S("Objetivos", '''  <div class="eyebrow">Objetivos</div>
  <h2>O que este trabalho quis responder</h2>
  <ol class="passos">
    <li class="step"><span><b>Geral:</b> {{PREENCHER: objetivo geral}}</span></li>
    <li class="step">{{PREENCHER: objetivo específico 1}}</li>
    <li class="step">{{PREENCHER: objetivo específico 2}}</li>
  </ol>''',
  "Aqui entram os objetivos exatamente como estão no trabalho escrito. O geral responde à pergunta do início e os específicos são as etapas para chegar nele. Preencher com o texto do TCC.")

S("Método", '''  <div class="eyebrow">Método</div>
  <h2>Como o estudo foi feito</h2>
  <div class="linhas">
    <div class="lin step"><h3>Tipo</h3><p>{{PREENCHER: revisão ou estudo de campo}}</p></div>
    <div class="lin step"><h3>Amostra ou fontes</h3><p>{{PREENCHER: n ou bases}}</p></div>
    <div class="lin step"><h3>Análise</h3><p>{{PREENCHER: instrumento}}</p></div>
  </div>
  <div class="fonte step">Comitê de ética, se aplicável: {{PREENCHER: parecer}}</div>''',
  "Descrever o tipo de estudo, de onde vieram os dados e como foram analisados. Se houve participantes, o número de parecer do comitê de ética precisa aparecer. Preencher com os dados reais do trabalho.")

S("Resultado", '''  <div class="eyebrow">Resultado principal</div>
  <div class="num step">{{N}}<small>{{unidade}}</small></div>
  <p class="lead step">{{PREENCHER: o achado principal em uma frase}}</p>
  <div class="fonte step">{{PREENCHER: tabela ou figura, p, fonte}}</div>''',
  "Este é o slide do achado principal: um número, uma frase e a fonte. Não coloquei nenhum resultado porque ainda não recebi os dados do trabalho. Ao preencher, o título passa a afirmar o achado.")

S("Discussão", '''  <div class="eyebrow">Discussão</div>
  <h2>O que isso significa diante da literatura</h2>
  <div class="linhas">
    <div class="lin step"><h3 class="mute">A literatura diz</h3><p>{{PREENCHER: autor, ano}}</p></div>
    <div class="lin step"><h3 class="acc">Nosso resultado</h3><p>{{PREENCHER: comparação}}</p></div>
  </div>
  <p class="mute step">Limitações: {{PREENCHER}}</p>''',
  "Aqui comparo o resultado com o que os autores encontraram e assumo as limitações do estudo com honestidade. A banca costuma perguntar sobre isto, então vale ensaiar.")

S("Conclusão", '''  <div class="eyebrow">Conclusão</div>
  <h2 class="step">{{PREENCHER: resposta direta à pergunta do slide 2}}</h2>
  <ul style="list-style:none;display:flex;flex-direction:column;gap:16px">
    <li class="step"><span class="acc">→</span> {{PREENCHER: contribuição}}</li>
    <li class="step"><span class="acc">→</span> {{PREENCHER: trabalho futuro}}</li>
  </ul>''',
  "A conclusão responde à pergunta do segundo slide, sem trazer assunto novo. Depois, a contribuição do trabalho e o que pode ser feito a seguir.", "fim")

S("Obrigado", '''  <h1 class="step">Obrigado.</h1>
  <p class="lead mute step">Estou à disposição da banca para as perguntas.</p>
  <div class="fonte step">Referências: {{PREENCHER: lista na norma da instituição}}</div>''',
  "Agradeço à banca, ao orientador e à instituição, e abro para perguntas. As referências completas ficam neste slide ou no trabalho escrito.", "fim")

body = "\n\n".join(slides)
CSS = """
.linhas{display:flex;flex-direction:column}
.lin{display:flex;gap:40px;align-items:baseline;padding:20px 0;border-bottom:1.5px solid var(--line)}
.lin:last-child{border-bottom:0}
.lin h3{flex:none;width:300px;font-size:32px}
.lin p{font-size:34px;color:var(--ink);line-height:1.3}
.slide.capa .lin h3{width:260px;color:var(--mute);font-size:28px;font-weight:600}
.slide.capa .lin p{font-size:30px}
.tres{position:relative;cursor:grab}
.tres canvas{width:100%;height:100%;display:block}
.tres.hero{position:absolute;right:20px;top:0;width:700px;height:900px}
.lbl3d{position:absolute;transform:translate(-50%,-50%);font:600 24px var(--f-mono);color:var(--ink);background:color-mix(in srgb,var(--bg) 82%,transparent);padding:2px 10px;border-radius:8px;white-space:nowrap;pointer-events:none}
.lbl3d.acc{color:var(--acc)} .lbl3d.warn{color:#e2622c} .lbl3d.mute{color:var(--mute)} .lbl3d.tag{color:var(--acc);font-style:italic}
.medidor{margin-top:28px;display:flex;flex-direction:column;gap:10px}
.medidor .mono{font-size:24px;color:var(--mute)}
#medidor{height:16px;border-radius:99px;background:var(--line);overflow:hidden}
#medidor i{display:block;height:100%;width:10%;border-radius:99px;background:var(--ok)}
.slide.capa .lin{padding:12px 0}
.slide.capa{gap:22px;padding-bottom:90px}
"""
a = t.index("<!-- ======================= SLIDES")
b = t.index("</div></div>\n\n<div id=\"hud\">")
t = t[:a] + body + "\n\n" + t[b:]
t = t.replace('<body data-tema="escuro">', '<body data-tema="claro">')
t = t.replace("</style>", CSS + "</style>", 1)
t = t.replace("{{TITULO DA APRESENTAÇÃO}}", "TCC · Coluna cervical")
JS = (ASSETS / "motor-3d.js").read_text(encoding="utf-8") + "\n" + (AQUI / "cenas.js").read_text(encoding="utf-8")
IMP = '<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}</script>'
t = t.replace("</body>", IMP + '\n<script type="module">\n' + JS + '\n</script>\n</body>')
OUT.write_text(t, encoding="utf-8")
print("ok", OUT)
