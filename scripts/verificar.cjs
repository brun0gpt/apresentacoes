// Verificador de deck: abre o index.html em 1600x900, passa por todos os slides com ?still,
// tira um PNG de cada um e acusa: erro de página, texto estourando o slide, texto pequeno demais,
// placeholder {{...}} esquecido, slide sem título.
// Uso: node verificar.cjs <caminho/index.html> [pasta-de-saida] [--permitir-pendencias]
// --permitir-pendencias: {{PREENCHER}} deliberado (dado que a pessoa ainda não deu) não reprova; segue listado.
const path = require('path');
const fs = require('fs');
const os = require('os');
const CANDS = [process.env.PLAYWRIGHT_PATH, 'playwright'].filter(Boolean); // PLAYWRIGHT_PATH = pasta do pacote, se não estiver no node_modules
let pw;
for (const c of CANDS) { try { pw = require(c); break; } catch (e) {} }
if (!pw) { console.error('Playwright não encontrado. npm i playwright (ou use o caminho do runtime).'); process.exit(2); }

const file = path.resolve(process.argv.slice(2).filter(a=>!a.startsWith('--'))[0] || 'index.html');
const out = path.resolve(process.argv.slice(2).filter(a=>!a.startsWith('--'))[1] || path.join(path.dirname(file), 'prev'));
fs.mkdirSync(out, { recursive: true });
const PERMITE = process.argv.includes('--permitir-pendencias'); // {{PREENCHER}} legítimo não reprova
const PROIBIDAS = /incr[ií]vel|transformador|jornada|f[óo]rmula|segredo|hack|desbloqueie|revolucion[áa]rio|mindset|—/i;
const MIN_FONT = 24; // px no canvas 1600x900; abaixo disso não lê de longe

(async () => {
  const launch = { headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }; // WebGL (Three.js) no modo sem tela
  let temChromium = false; try { temChromium = fs.existsSync(pw.chromium.executablePath()); } catch (e) {}
  if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
  else if (!temChromium) {
    const base = path.join(os.homedir(), 'AppData/Local/ms-playwright'); // fallback (Windows): qualquer chromium instalado
    try { for (const d of fs.readdirSync(base).filter(d => /^chromium-\d+$/.test(d)).sort().reverse()) { const x = base + '/' + d + '/chrome-win64/chrome.exe'; if (fs.existsSync(x)) { launch.executablePath = x; break; } } } catch (e2) {}
  }
  const browser = await pw.chromium.launch(launch);
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const erros = [];
  page.on('pageerror', e => erros.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') erros.push('console: ' + m.text()); });
  const url = 'file:///' + file.replace(/\\/g, '/') + '?still';
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  // deck com 3D: espera as cenas ficarem prontas (até 20 s)
  await page.waitForFunction(() => !window.__deck3d || window.__deck3d.pronto, null, { timeout: 20000 }).catch(() => erros.push('cenas 3D não ficaram prontas em 20 s'));
  const tem3d = await page.evaluate(() => !!window.__deck3d);
  const total = await page.evaluate(() => window.__deck && window.__deck.total);
  if (!total) { console.error('window.__deck ausente: o motor do deck não carregou.'); await browser.close(); process.exit(1); }
  let problemas = 0;
  console.log('Slides:', total);
  for (let i = 1; i <= total; i++) {
    await page.goto(url + '#' + i, { waitUntil: 'load' });
    await page.evaluate(n => window.__deck.go(n - 1), i);
    if (tem3d) await page.waitForFunction(() => window.__deck3d && window.__deck3d.pronto, null, { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(tem3d ? 1400 : 500);
    const r = await page.evaluate((PROIB_STR) => {
      const sl = document.querySelector('.slide.on');
      const cv = document.getElementById('canvas').getBoundingClientRect();
      const sc = cv.width / 1600;
      const PROIBIDAS_SRC = new RegExp(PROIB_STR, 'i');
      const res = { notas: 0, nome: sl.dataset.nome || '', titulo: '', estoura: [], pequeno: [], placeholder: false, palavras: 0 };
      const h = sl.querySelector('h1') || sl.querySelector('h2') || sl.querySelector('.cita') || sl.querySelector('.num');
      const cam = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cam')) || 0; // faixa da webcam
      res.titulo = h ? h.textContent.trim().slice(0, 70) : '';
      const sr = sl.getBoundingClientRect();
      const txt = sl.cloneNode(true); txt.querySelectorAll('aside.notes').forEach(n => n.remove());
      res.placeholder = /\{\{/.test(txt.textContent); res.proibida = (txt.textContent.match(PROIBIDAS_SRC) || [null])[0];
      const nt = sl.querySelector('aside.notes'); res.notas = nt ? (nt.textContent.match(/\S+/g) || []).length : 0;
      res.palavras = (txt.textContent.match(/\S+/g) || []).length;
      // conteúdo que passa do limite do slide (com margem de segurança de 40px)
      sl.querySelectorAll('*').forEach(el => {
        if (el.closest('aside.notes') || el.tagName === 'STYLE') return;
        const rg = document.createRange(); rg.selectNodeContents(el);
        const b = rg.getBoundingClientRect(); // caixa do TEXTO, não do elemento (pega texto que vaza de caixa larga)
        if (!b.width || !b.height) return;
        const dentro = (el.childNodes.length && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
        if (!dentro) return;
        if (b.right > sr.right - (40 + cam) * sc || b.bottom > sr.bottom - 40 * sc || b.left < sr.left + 20 * sc || b.top < sr.top + 20 * sc)
          res.estoura.push((el.className || el.tagName) + ': ' + el.textContent.trim().slice(0, 40));
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs < 24 && !/fonte|pill|eyebrow/.test(el.className)) res.pequeno.push(Math.round(fs) + 'px ' + el.textContent.trim().slice(0, 30));
      });
      return res;
    }, PROIBIDAS.source);
    await page.screenshot({ path: path.join(out, String(i).padStart(2, '0') + '.png') });
    const flags = [];
    if (!r.titulo) flags.push('sem título');
    if (r.placeholder) flags.push(PERMITE ? 'pendência {{}} (permitida)' : 'placeholder {{}} esquecido');
    if (r.proibida) flags.push('palavra proibida/travessão: ' + r.proibida);
    if (r.estoura.length) flags.push('estoura: ' + r.estoura.slice(0, 2).join(' | '));
    if (r.pequeno.length) flags.push('texto pequeno: ' + r.pequeno.slice(0, 2).join(' | '));
    if (r.notas < 8) flags.push('sem notas de fala (' + r.notas + ' palavras)');
    if (r.palavras > 60) flags.push('muito texto (' + r.palavras + ' palavras)');
    if (flags.filter(f => !f.startsWith('pendência')).length) problemas++;
    console.log(String(i).padStart(2, '0'), '|', r.nome, '|', r.titulo, '|', r.palavras + 'p', flags.length ? '  !! ' + flags.join(' ; ') : '  ok');
  }
  if (erros.length) { problemas++; console.log('Erros de página:\n' + [...new Set(erros)].join('\n')); }
  console.log(problemas ? ('\nPROBLEMAS EM ' + problemas + ' ITEM(NS). PNGs em ' + out) : ('\nTudo certo. PNGs em ' + out));
  await browser.close();
  process.exit(problemas ? 1 : 0);
})();
