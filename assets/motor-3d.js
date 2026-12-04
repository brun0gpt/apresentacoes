// =====================================================================
// MOTOR 3D DO DECK (Three.js) · parte genérica, igual em todo deck.
// Uso: o construtor do deck concatena  motor-3d.js + cenas-do-deck.js
// num único <script type="module"> (depois do importmap). Ver references/cenas-3d.md.
//
// No slide:   <div class="tres" data-cena="nome" style="width:700px;height:600px"></div>
// Nas cenas:  cena('nome', c => { ...monta c.scene, c.cam, c.update = t => {...} });
// No fim:     iniciar3d();
// =====================================================================
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const STILL = /[?&]still/.test(location.search);           // ?still = quadro fixo, para conferir e imprimir
window.__deck3d = { pronto: false };                        // o verificador espera isto virar true
const cssv = n => getComputedStyle(document.body).getPropertyValue(n).trim();
// cores vêm dos tokens do deck: trocar a identidade troca o 3D junto
const COR = {
  acc: new THREE.Color(cssv('--acc') || '#2f5bff'),
  acc2: new THREE.Color(cssv('--acc2') || '#00b3a4'),
  ok: new THREE.Color(cssv('--ok') || '#0f9d58'),
  ink: new THREE.Color(cssv('--ink') || '#14161a'),
  alerta: new THREE.Color('#ff5c33'),
};

// ---------- materiais prontos (use, clone ou crie os seus) ----------
const MAT = {
  // "matéria" neutra fosca: osso, argila, gesso, papel, produto
  base: new THREE.MeshPhysicalMaterial({ color: 0xeee3cf, roughness: .62, clearcoat: .12, clearcoatRoughness: .6, sheen: .5, sheenRoughness: .8, sheenColor: new THREE.Color(0xfff1dc) }),
  destaque: new THREE.MeshPhysicalMaterial({ color: COR.acc.clone().lerp(new THREE.Color(0xffffff), .3), roughness: .5, clearcoat: .3, emissive: COR.acc.clone().multiplyScalar(.12) }),
  destaque2: new THREE.MeshPhysicalMaterial({ color: COR.acc2, roughness: .22, clearcoat: .9, transparent: true, opacity: .92, emissive: COR.acc2.clone().multiplyScalar(.18) }),
  quente: new THREE.MeshPhysicalMaterial({ color: 0xff7a45, roughness: .35, clearcoat: .5, emissive: 0x3a1206 }),
  vidro: new THREE.MeshPhysicalMaterial({ color: 0xaebfff, roughness: .1, transparent: true, opacity: .11, depthWrite: false, side: THREE.DoubleSide }),
  malha: new THREE.MeshBasicMaterial({ color: COR.acc, wireframe: true, transparent: true, opacity: .09, depthWrite: false }),
  metal: new THREE.MeshPhysicalMaterial({ color: 0xd9dde6, metalness: 1, roughness: .25 }),
};

// ---------- geometria ----------
const SPH = new THREE.SphereGeometry(1, 36, 24);
function mesh(geo, mat) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; }
// cilindro de bordas arredondadas (discos, moedas, botões, pratos, corpos)
function cilindroRedondo(R, H, rho = .18, seg = 56) {
  const p = [new THREE.Vector2(0, -H / 2)];
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; p.push(new THREE.Vector2(R - rho + rho * Math.cos(a), -H / 2 + rho + rho * Math.sin(a))); }
  for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; p.push(new THREE.Vector2(R - rho + rho * Math.cos(a), H / 2 - rho + rho * Math.sin(a))); }
  p.push(new THREE.Vector2(0, H / 2));
  return new THREE.LatheGeometry(p, seg);
}
// esfera escalada (volumes orgânicos)
function bolha(g, pos, esc, mat) { const m = mesh(SPH, mat); m.position.set(...pos); m.scale.set(...(Array.isArray(esc) ? esc : [esc, esc, esc])); g.add(m); return m; }
// tubo por pontos (galhos, cabos, processos, setas curvas, fluxos)
function tubo(g, pts, r, mat, pontas = true) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
  const m = mesh(new THREE.TubeGeometry(c, 64, r, 20, false), mat); g.add(m);
  if (pontas) { bolha(g, pts[0], r, mat); bolha(g, pts[pts.length - 1], r, mat); }
  return m;
}
function anel(g, pos, R, r, mat) { const m = mesh(new THREE.TorusGeometry(R, r, 14, 40), mat); m.position.set(...pos); m.rotation.x = Math.PI / 2; g.add(m); return m; }
// caixa arredondada (cartões, telas, blocos de diagrama, produtos)
function caixa(w, h, d, r = .12) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: r * .6, bevelSize: r * .6, bevelSegments: 4, curveSegments: 8 });
  g.translate(0, 0, -d / 2); return g;
}
// linha tracejada por pontos (prumo, trajetória, curva, eixo)
function tracejado(pts, cor = COR.acc, dash = .25, gap = .18) {
  const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(p => p.isVector3 ? p : new THREE.Vector3(...p))), new THREE.LineDashedMaterial({ color: cor, dashSize: dash, gapSize: gap }));
  l.computeLineDistances(); return l;
}
// seta curva (rotação, ciclo, fluxo): arco no plano XZ, com ponta
function setaCurva(raio, arco, inicio = 0, cor = COR.acc) {
  const g = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: .55 });
  const t = new THREE.Mesh(new THREE.TorusGeometry(raio, .045, 8, 120, arco), mat); t.rotation.x = Math.PI / 2; t.rotation.z = inicio; g.add(t);
  const a = inicio + arco, p = new THREE.Mesh(new THREE.ConeGeometry(.17, .46, 20), mat);
  p.position.set(raio * Math.cos(a), 0, raio * Math.sin(a));
  p.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-Math.sin(a), 0, Math.cos(a))); g.add(p);
  return g;
}
function ancora(pai, pos) { const a = new THREE.Object3D(); a.position.set(...pos); pai.add(a); return a; }
const suave = x => x * x * (3 - 2 * x);
const vai_e_volta = (t, vel = .7) => suave(Math.min(1, Math.max(0, .5 - .62 * Math.cos(t * vel)))); // 0→1→0 com pausas

// ---------- a cena ----------
const CENAS = {}, ativas = [];
function cena(nome, montar) { CENAS[nome] = montar; }
class Cena {
  constructor(el) {
    this.el = el; this.slide = el.closest('.slide');
    const r = this.r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(r.domElement);
    this.scene = new THREE.Scene();
    this.scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture;
    this.cam = new THREE.PerspectiveCamera(28, 1, .1, 300);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x3a4a78, .55));
    const key = this.luz = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(9, 16, 12); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 }); key.shadow.bias = -.0004;
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0xb8c6ff, 1.1); rim.position.set(-12, 7, -12); this.scene.add(rim);
    this.chao = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: .09 }));
    this.chao.rotation.x = -Math.PI / 2; this.chao.receiveShadow = true; this.scene.add(this.chao);
    this.rotulos = []; this.arrasto = 0; this.w = 0; this.h = 0; this.sw = 0;
    let x0 = null;                                         // arrastar gira (some ao this.arrasto)
    el.addEventListener('pointerdown', e => { x0 = e.clientX; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (x0 !== null) { this.arrasto += (e.clientX - x0) * .01; x0 = e.clientX; } });
    el.addEventListener('pointerup', () => x0 = null);
    ativas.push(this);
  }
  // rótulo HTML preso a um ponto 3D (dx, dy em px para afastar do objeto)
  rotulo(obj, html, cls = '', dx = 0, dy = 0) { const d = document.createElement('div'); d.className = 'lbl3d ' + cls; d.innerHTML = html; this.el.appendChild(d); this.rotulos.push({ obj, d, dx, dy }); return d; }
  // centraliza um objeto na origem e põe o chão embaixo dele
  centralizar(obj, dy = 0) { const b = new THREE.Box3().setFromObject(obj); obj.position.sub(b.getCenter(new THREE.Vector3())); obj.position.y += dy; this.scene.updateMatrixWorld(true); this.chao.position.y = new THREE.Box3().setFromObject(obj).min.y - .05; }
  quadro(t) {
    const w = this.el.clientWidth, h = this.el.clientHeight, sw = this.el.getBoundingClientRect().width;
    if (w !== this.w || h !== this.h || sw !== this.sw) {
      this.w = w; this.h = h; this.sw = sw;
      this.r.setPixelRatio(Math.min(2.5, Math.max(1, sw / w * devicePixelRatio))); this.r.setSize(w, h, false);
      this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    }
    this.update && this.update(t);
    this.r.render(this.scene, this.cam);
    const v = new THREE.Vector3();
    for (const { obj, d, dx, dy } of this.rotulos) {
      obj.getWorldPosition(v).project(this.cam);
      d.style.left = ((v.x * .5 + .5) * w + dx) + 'px'; d.style.top = ((-v.y * .5 + .5) * h + dy) + 'px';
    }
  }
}
// só renderiza a cena do slide visível (economiza GPU com muitas cenas)
function iniciar3d() {
  document.querySelectorAll('[data-cena]').forEach(el => {
    const f = CENAS[el.dataset.cena];
    if (!f) { console.error('cena 3D não registrada: ' + el.dataset.cena); return; }
    f(new Cena(el));
  });
  const t0 = performance.now(); let n = 0;
  (function loop() {
    const t = (performance.now() - t0) / 1000;
    for (const c of ativas) if (c.slide.classList.contains('on')) c.quadro(t);
    if (++n === 3) window.__deck3d.pronto = true;
    requestAnimationFrame(loop);
  })();
}
// ===================== fim do motor; cenas do deck abaixo =====================
