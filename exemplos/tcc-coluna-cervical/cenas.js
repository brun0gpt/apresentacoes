// Cenas 3D do exemplo: TCC sobre coluna cervical. Usa o motor-3d.js (concatenado antes).
// Modelos procedurais e estilizados: ilustram a anatomia, não substituem atlas médico.

// vértebra típica (C2 a C7). Eixos: y para cima, z para a frente (anterior), x lateral.
function vertebra(level, mat, o = {}) {
  const g = new THREE.Group();
  const H = level === 2 ? .8 : .62;
  const body = mesh(cilindroRedondo(1, H, .22), mat); body.scale.set(1.28, 1, .9); g.add(body);
  for (const s of [-1, 1]) {
    bolha(g, [s * 1.12, H / 2 - .02, -.05], [.2, .17, .42], mat);                       // processo unciforme
    tubo(g, [[s * .78, 0, -.55], [s * 1.1, .02, -1.05], [s * 1.05, 0, -1.75], [s * .62, -.04, -2.25], [0, -.08, -2.45]], .19, mat, false); // pedículo + lâmina
    const pil = bolha(g, [s * 1.28, 0, -1.3], [.4, .6, .46], mat); pil.rotation.x = .55;   // pilar articular
    tubo(g, [[s * 1.15, 0, -.72], [s * 1.62, -.03, -.58], [s * 2.02, -.12, -.6]], .15, mat, false); // processo transverso
    anel(g, [s * 1.55, -.02, -.62], .22, .075, mat);                                      // forame transverso
    bolha(g, [s * 2.04, -.14, -.4], [.14, .12, .13], mat); bolha(g, [s * 2.04, -.14, -.82], [.14, .12, .13], mat); // tubérculos
  }
  const L = level === 7 ? 2.3 : level === 2 ? 1.75 : 1.35;
  tubo(g, [[0, -.08, -2.4], [0, -.32, -2.4 - L * .5], [0, -.58, -2.4 - L]], level === 2 ? .27 : .18, mat, false);
  if (level < 7) { bolha(g, [.2, -.6, -2.42 - L], [.17, .14, .2], mat); bolha(g, [-.2, -.6, -2.42 - L], [.17, .14, .2], mat); } // bífido
  else bolha(g, [0, -.6, -2.45 - L], [.24, .2, .26], mat);                                                                 // proeminente
  if (level === 2) {
    const dens = mesh(new THREE.CapsuleGeometry(.34, .8, 10, 28), o.densMat || mat);
    dens.position.set(0, H / 2 + .62, .05); g.add(dens); g.userData.dens = dens;
  }
  g.userData.H = H; return g;
}
// atlas (C1): anel sem corpo
function atlas(mat, o = {}) {
  const g = new THREE.Group();
  tubo(g, [[-1.05, 0, -.35], [-.75, 0, .38], [0, 0, .8], [.75, 0, .38], [1.05, 0, -.35]], .19, mat, false); // arco anterior
  bolha(g, [0, 0, .93], [.25, .25, .18], mat);                                                               // tubérculo anterior
  tubo(g, [[1.15, 0, -1.25], [.95, .02, -2.05], [.45, .05, -2.55], [0, .05, -2.66], [-.45, .05, -2.55], [-.95, .02, -2.05], [-1.15, 0, -1.25]], .16, mat, false);
  bolha(g, [0, .03, -2.82], [.2, .24, .2], mat);
  for (const s of [-1, 1]) {
    bolha(g, [s * 1.2, 0, -.78], [.56, .5, .78], mat);                                   // massa lateral
    tubo(g, [[s * 1.6, 0, -.78], [s * 2.2, -.05, -.82]], .15, mat, false);
    anel(g, [s * 1.9, 0, -.8], .2, .07, mat);
    bolha(g, [s * 2.25, -.05, -.82], [.2, .17, .2], mat);
  }
  if (o.lig) { g.userData.lig = tubo(g, [[-.8, 0, -.62], [0, 0, -.42], [.8, 0, -.62]], .11, MAT.quente); }
  g.userData.H = .5; return g;
}

// coluna em cadeia, de C7 (base) até C1: dobrar um nó move tudo acima dele
const BASE = [.22, -.085, -.085, -.085, -.085, -.085, -.085];
function spine(o = {}) {
  const levels = [7, 6, 5, 4, 3, 2, 1], root = new THREE.Group(), nodes = [];
  let parent = root, prevH = 0;
  levels.forEach((lv, i) => {
    const node = new THREE.Group();
    const mat = o.hi && lv <= 2 ? MAT.destaque : MAT.base;
    const v = lv === 1 ? atlas(mat, { lig: o.lig }) : vertebra(lv, mat, { densMat: o.hi ? MAT.destaque : null });
    const H = v.userData.H;
    if (i > 0) node.position.y = prevH / 2 + (lv === 1 ? .22 : .3) + H / 2;
    node.rotation.x = BASE[i]; node.userData.base = BASE[i];
    node.add(v);
    if (lv >= 2) { const d = mesh(cilindroRedondo(.96, .26, .1), MAT.destaque2); d.scale.set(1.24, 1, .86); d.position.y = -(H / 2 + .15); d.rotation.x = -(BASE[i]) / 2; node.add(d); }
    parent.add(node); parent = node; prevH = H; nodes.push(node); node.userData.v = v;
  });
  return { root, nodes };
}

// ---------- capa ----------
function hero(c) {
  const { root } = spine({ hi: true, lig: true });
  const pivot = new THREE.Group(); pivot.add(root); c.scene.add(pivot); c.centralizar(root);
  const halo = new THREE.Mesh(new THREE.RingGeometry(3.4, 3.48, 96), new THREE.MeshBasicMaterial({ color: COR.acc, transparent: true, opacity: .35 }));
  halo.rotation.x = -Math.PI / 2; halo.position.y = c.chao.position.y + .02; c.scene.add(halo);
  c.cam.position.set(0, .8, 21); c.cam.lookAt(0, .3, 0); pivot.rotation.x = .08;
  c.update = t => { pivot.rotation.y = (STILL ? .9 : t * .32) + c.arrasto; pivot.position.y = STILL ? 0 : Math.sin(t * .9) * .12; };
}
// ---------- coluna lateral ----------
function coluna(c) {
  const { root, nodes } = spine({ hi: true });
  const pivot = new THREE.Group(); pivot.add(root); c.scene.add(pivot); c.centralizar(root, -.3);
  const pts = nodes.map(n => root.worldToLocal(n.localToWorld(new THREE.Vector3(0, 0, 1.25))));
  const curve = new THREE.CatmullRomCurve3(pts);
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(80)), new THREE.LineDashedMaterial({ color: COR.acc, dashSize: .25, gapSize: .18 }));
  line.computeLineDistances(); root.add(line);
  ['C7', 'C6', 'C5', 'C4', 'C3', 'C2', 'C1'].forEach((t, i) => c.rotulo(ancora(nodes[i], [0, 0, 2.1]), t, i >= 5 ? 'acc' : ''));
  c.cam.position.set(21, 2.4, 6); c.cam.lookAt(0, 0, 0);
  c.update = t => { pivot.rotation.y = (STILL ? .12 : Math.sin(t * .45) * .38) + c.arrasto; };
}
// ---------- atlas e áxis ----------
function atlasCena(c) {
  const g = new THREE.Group(); c.scene.add(g);
  const ax = vertebra(2, MAT.base, { densMat: MAT.destaque }); g.add(ax);
  const c3 = vertebra(3, MAT.base); c3.position.y = -(.4 + .3 + .31); g.add(c3);
  const disc = mesh(cilindroRedondo(.96, .26, .1), MAT.destaque2); disc.scale.set(1.24, 1, .86); disc.position.y = -.55; g.add(disc);
  const piv = new THREE.Group(); piv.position.set(0, .4 + .22 + .25, .05); g.add(piv);
  const at = atlas(MAT.base, { lig: true }); at.position.z = -.05; piv.add(at);
  const seta = setaCurva(2.9, Math.PI * 1.1, Math.PI * .95); seta.position.y = piv.position.y; g.add(seta);
  c.centralizar(g, .2);
  c.rotulo(ancora(at, [-1.2, .5, -.78]), 'atlas · C1', '', -120, -30);
  c.rotulo(ancora(ax.userData.dens, [0, .7, 0]), 'dente do áxis', 'acc', 0, -78);
  c.rotulo(ancora(at, [.6, .1, -.55]), 'ligamento transverso', 'warn', 210, -40);
  c.rotulo(ancora(ax, [0, -.3, .9]), 'áxis · C2', 'mute', 150, 30);
  c.cam.position.set(5.2, 6.4, 8.2); c.cam.lookAt(0, .1, -.6);
  c.update = t => { piv.rotation.y = (STILL ? .45 : Math.sin(t * .9) * .62) + c.arrasto; };
}
// ---------- postura ----------
function postura(c) {
  const ui = { fill: document.querySelector('#medidor i'), estado: document.querySelector('#estado') };
  const { root, nodes } = spine({});
  const pivot = new THREE.Group(); pivot.add(root); c.scene.add(pivot);
  const head = new THREE.Group(); head.position.set(0, 3.7, 1.3); nodes[6].add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(4, 48, 36), MAT.vidro); skull.scale.set(.86, 1, 1.08); head.add(skull);
  const sw = new THREE.Mesh(new THREE.IcosahedronGeometry(4.02, 3), MAT.malha); sw.scale.copy(skull.scale); head.add(sw);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(.55, 1.3, 24), MAT.vidro); nose.rotation.x = Math.PI / 2; nose.position.set(0, -.4, 4.55); head.add(nose);
  const ear = bolha(head, [3.45, -.2, -.2], .32, MAT.destaque);
  const occ = ancora(head, [0, -2.4, -2.7]);
  const sh = new THREE.Mesh(new THREE.CapsuleGeometry(1.7, 11, 12, 32), MAT.vidro); sh.rotation.z = Math.PI / 2; sh.position.set(0, -1.4, -.6); root.add(sh);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(3.6, 3, 12, 32), MAT.vidro.clone()); torso.material.opacity = .16; torso.scale.set(1.9, 1, .9); torso.position.set(0, -6.2, -.6); root.add(torso);
  const shoulder = bolha(root, [7.3, -1.4, -.6], .36, MAT.destaque);
  const c7tip = ancora(nodes[0], [0, -.62, -4.75]);
  const plumbG = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(7.3, -4.5, -.6), new THREE.Vector3(7.3, 17, -.6)]);
  const plumb = new THREE.Line(plumbG, new THREE.LineDashedMaterial({ color: 0x8a90a0, dashSize: .35, gapSize: .25 })); plumb.computeLineDistances(); root.add(plumb);
  const mus = new THREE.MeshPhysicalMaterial({ color: COR.acc2.clone(), roughness: .35, clearcoat: .5, transparent: true, opacity: .88, emissive: COR.acc2.clone().multiplyScalar(.2) });
  const bands = [-1, 1].map(s => { const m = mesh(new THREE.BufferGeometry(), mus); m.userData.s = s; root.add(m); return m; });
  root.position.y = -2.5; root.scale.setScalar(.82);
  c.scene.updateMatrixWorld(true); c.chao.position.y = -12;
  c.rotulo(ear, 'orelha', 'acc');
  c.rotulo(shoulder, 'ombro', 'acc');
  const tag = c.rotulo(ancora(root, [7.3, 17.6, -.6]), 'prumo', 'mute');
  c.cam.position.set(46, 4.5, 2); c.cam.lookAt(0, 2.6, 0);
  const BEND = [.17, .14, .11, .08, .02, -.11, -.22];
  const ease = x => x * x * (3 - 2 * x);
  const A = new THREE.Vector3(), B = new THREE.Vector3();
  c.update = t => {
    let f = STILL ? 1 : ease(Math.min(1, Math.max(0, .5 - .62 * Math.cos(t * .7))));
    nodes.forEach((n, i) => n.rotation.x = n.userData.base + f * BEND[i]);
    head.rotation.x = -f * .12;
    pivot.rotation.y = c.arrasto;
    c.scene.updateMatrixWorld(true);
    root.worldToLocal(occ.getWorldPosition(A)); root.worldToLocal(c7tip.getWorldPosition(B));
    for (const b of bands) {
      const s = b.userData.s * .75, mid = A.clone().lerp(B, .5).add(new THREE.Vector3(0, 0, -1.1 - f * .5));
      const cur = new THREE.CatmullRomCurve3([A.clone().add(new THREE.Vector3(s, 0, 0)), mid.add(new THREE.Vector3(s, 0, 0)), B.clone().add(new THREE.Vector3(s, 0, 0))]);
      b.geometry.dispose(); b.geometry = new THREE.TubeGeometry(cur, 40, .34 - f * .06, 14, false);
    }
    mus.color.copy(COR.acc2).lerp(COR.alerta, f); mus.emissive.copy(mus.color).multiplyScalar(.2 + f * .25);
    if (ui) { ui.fill.style.width = (8 + f * 92) + '%'; ui.fill.style.background = '#' + mus.color.getHexString(); ui.estado.textContent = f > .5 ? 'Anteriorizada' : 'Alinhada'; ui.estado.style.color = f > .5 ? '#ff5c33' : 'var(--ok)'; }
  };
}


cena('hero', hero);
cena('coluna', coluna);
cena('atlas', atlasCena);
cena('postura', postura);
iniciar3d();
