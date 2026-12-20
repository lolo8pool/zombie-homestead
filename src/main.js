import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const BASE = import.meta.env.BASE_URL || '/';
const SAVE_KEY = 'zh_vite_3d_v1';

const ART = [
  { key: 'homestead', label: 'Homestead', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20.jpeg` },
  { key: 'map', label: 'Carte', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20 (1).jpeg` },
  { key: 'armory', label: 'Armurerie', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20 (2).jpeg` },
  { key: 'missions', label: 'Missions', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20 (3).jpeg` }
];

// UI minimaliste mais propre
const app = document.getElementById('app');
app.style.cssText = 'position:fixed;inset:0;overflow:hidden;background:#0f1410;color:#f2eee4;font-family:system-ui,sans-serif;';

app.innerHTML = `
  <div id="canvasWrap" style="position:fixed;inset:0;"></div>
  <div style="position:fixed;top:12px;left:12px;right:12px;z-index:20;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;pointer-events:none;">
    <div style="display:flex;flex-wrap:wrap;gap:6px;pointer-events:auto;">
      <div class="pill" style="color:#f2be5c">ZOMBIE HOMESTEAD</div>
      <div class="pill">🪙 <span id="gold">250</span></div>
      <div class="pill">🥕 <span id="food">4</span></div>
      <div class="pill">⚙️ <span id="scrap">25</span></div>
      <div class="pill">❤️ <span id="hp">100</span></div>
      <div class="pill">🛡️ <span id="def">100</span></div>
      <div class="pill" style="color:#ff8f8f">🧟 Vague <span id="wave">1</span> (<span id="zCount">0</span>)</div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;pointer-events:auto;">
      <button id="waveBtn" class="btn btn-r">Lancer vague</button>
      <button id="eatBtn" class="btn btn-g">Manger (-1🥕 → +25❤️)</button>
      <button id="resetBtn" class="btn">Reset</button>
    </div>
  </div>
  <div id="inspector" style="position:fixed;left:12px;bottom:12px;z-index:20;background:rgba(18,24,18,.94);border:1px solid #68755c;border-radius:10px;padding:12px;min-width:280px;max-width:390px;font-size:12px;">
    <div id="inspTitle" style="font-weight:800;color:#f2be5c;margin-bottom:4px;">Homestead</div>
    <div id="inspDesc" style="color:#d4dac9;margin-bottom:8px;">Clique sur la Maison, l'Armurerie, une Tourelle, une Parcelle ou un Zombie.</div>
    <div id="inspActions" style="display:flex;flex-wrap:wrap;gap:6px;"></div>
    <div id="artGallery" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px;"></div>
  </div>
  <div id="artModal" style="position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.78);padding:20px;">
    <div style="background:#171e17;border:1px solid #7d8b6f;border-radius:12px;padding:14px;max-width:780px;width:100%;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong id="modalTitle" style="color:#f2be5c;"></strong>
        <button id="modalClose" class="btn">Fermer</button>
      </div>
      <img id="modalImg" style="width:100%;max-height:65vh;object-fit:contain;border-radius:8px;display:block;" />
    </div>
  </div>
  <style>
    .pill{background:rgba(18,24,18,.92);border:1px solid #606d55;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:700;}
    .btn{background:#d9822b;color:#14110b;border:none;border-radius:7px;padding:6px 11px;font-size:12px;font-weight:800;cursor:pointer;}
    .btn-g{background:#4d8b31;color:#fff;}
    .btn-r{background:#b83232;color:#fff;}
  </style>
`;

// Galerie des 4 illustrations de référence
const gallery = document.getElementById('artGallery');
const modal = document.getElementById('artModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
document.getElementById('modalClose').onclick = () => { modal.style.display = 'none'; };

gallery.innerHTML = ART.map(a => `
  <button data-art="${a.key}" style="padding:0;border:1px solid #5c6951;border-radius:6px;overflow:hidden;background:#1b221b;cursor:pointer;">
    <img src="${encodeURI(a.file)}" alt="${a.label}" style="width:100%;height:42px;object-fit:cover;display:block;" onerror="this.style.opacity='0.2'">
  </button>
`).join('');

gallery.querySelectorAll('button').forEach(btn => {
  btn.onclick = () => {
    const item = ART.find(x => x.key === btn.dataset.art);
    if (!item) return;
    modalTitle.textContent = item.label;
    modalImg.src = encodeURI(item.file);
    modal.style.display = 'flex';
  };
});

// État persistant
const defaultState = () => ({
  gold: 250, food: 4, scrap: 25, hp: 100, def: 100,
  wave: 1, houseLv: 1, turretLv: 1, gunLv: 1,
  plots: Array.from({ length: 6 }, (_, i) => ({ state: i < 2 ? 'growing' : 'empty', progress: i < 2 ? 0.4 : 0 }))
});

let S;
try {
  S = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null') || defaultState();
  if (!Array.isArray(S.plots) || S.plots.length !== 6) S = defaultState();
} catch {
  S = defaultState();
}
const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch {} };

// Scène Three.js
const wrap = document.getElementById('canvasWrap');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x141b16);
scene.fog = new THREE.FogExp2(0x141b16, 0.015);

const camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.1, 220);
camera.position.set(18, 16, 20);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
wrap.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI / 2.25;
controls.minDistance = 8;
controls.maxDistance = 42;

scene.add(new THREE.HemisphereLight(0xb5c9d1, 0x2a3524, 1.15));
const sun = new THREE.DirectionalLight(0xffe6ba, 1.9);
sun.position.set(15, 25, 13);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
scene.add(sun);

// Sol, route de périmètre & clôture
const outerGround = new THREE.Mesh(
  new THREE.CylinderGeometry(34, 36, 1, 48),
  new THREE.MeshStandardMaterial({ color: 0x2a3324, roughness: 0.96 })
);
outerGround.position.y = -0.58;
outerGround.receiveShadow = true;
scene.add(outerGround);

const dirtRing = new THREE.Mesh(
  new THREE.RingGeometry(11.3, 13.6, 48),
  new THREE.MeshStandardMaterial({ color: 0x5c4b36, roughness: 0.94, side: THREE.DoubleSide })
);
dirtRing.rotation.x = -Math.PI / 2;
dirtRing.position.y = 0.02;
dirtRing.receiveShadow = true;
scene.add(dirtRing);

const ground = new THREE.Mesh(
  new THREE.CylinderGeometry(11.4, 11.8, 0.6, 48),
  new THREE.MeshStandardMaterial({ color: 0x455638, roughness: 0.9 })
);
ground.position.y = -0.3;
ground.receiveShadow = true;
scene.add(ground);

const fence = new THREE.Mesh(
  new THREE.TorusGeometry(11.5, 0.18, 8, 48),
  new THREE.MeshStandardMaterial({ color: 0x7b6144, roughness: 0.85 })
);
fence.rotation.x = Math.PI / 2;
fence.position.y = 0.65;
scene.add(fence);

// Petit décor naturel (rochers & arbres simples)
const rockMat = new THREE.MeshStandardMaterial({ color: 0x595e57, roughness: 0.92 });
const treeMat = new THREE.MeshStandardMaterial({ color: 0x2f472b, roughness: 0.88 });
for (let i = 0; i < 14; i++) {
  const a = (i / 14) * Math.PI * 2 + 0.2;
  const r = 17.5 + (i % 3) * 2.4;
  if (i % 2 === 0) {
    const tree = new THREE.Mesh(new THREE.ConeGeometry(1.3, 3.6, 6), treeMat);
    tree.position.set(Math.cos(a) * r, 1.8, Math.sin(a) * r);
    tree.castShadow = true;
    scene.add(tree);
  } else {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9 + (i % 2) * 0.5, 0), rockMat);
    rock.position.set(Math.cos(a) * r, 0.5, Math.sin(a) * r);
    rock.castShadow = true;
    scene.add(rock);
  }
}

const pickables = [];
const tag = (obj, kind, extra = {}) => {
  obj.traverse(c => { c.userData = { kind, ...extra }; });
  pickables.push(obj);
};

// Chargement optionnel de modèles GLB si présents dans public/assets/
const gltfLoader = new GLTFLoader();
function fitModel(obj, targetSize, yOffset = 0, rotY = 0) {
  const box = new THREE.Box3().setFromObject(obj);
  const size = new THREE.Vector3();
  box.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  obj.scale.setScalar(targetSize / maxDim);

  box.setFromObject(obj);
  const center = new THREE.Vector3();
  box.getCenter(center);
  obj.position.set(-center.x, -box.min.y + yOffset, -center.z);
  obj.rotation.y = rotY;
}

function tryLoadGlb(url, parent, fallbackMesh, targetSize = 3.5, yOffset = 0, rotY = 0) {
  parent.add(fallbackMesh);
  gltfLoader.load(url, (gltf) => {
    parent.remove(fallbackMesh);
    const model = gltf.scene;
    model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
    fitModel(model, targetSize, yOffset, rotY);
    parent.add(model);
    tag(parent, parent.userData.kind, parent.userData.extra);
  }, undefined, () => {});
}

const HOUSE_MODELS = [
  `${BASE}assets/house.glb`, `${BASE}assets/house_lv2.glb`, `${BASE}assets/house_lv3.glb`, `${BASE}assets/house_lv4.glb`,
  `${BASE}assets/house_lv5.glb`, `${BASE}assets/house_lv6.glb`, `${BASE}assets/house_lv7.glb`, `${BASE}assets/house_lv8.glb`,
];
const ARMORY_MODELS = [
  `${BASE}assets/armory.glb`, `${BASE}assets/armory_lv2.glb`, `${BASE}assets/armory_lv3.glb`,
  `${BASE}assets/armory_lv4.glb`, `${BASE}assets/armory_lv5.glb`, `${BASE}assets/armory_lv6.glb`,
];
const TURRET_MODELS = [
  `${BASE}assets/turret.glb`, `${BASE}assets/turret_lv2.glb`, `${BASE}assets/turret_lv3.glb`, `${BASE}assets/turret_lv4.glb`,
];
const ZOMBIE_MODELS = [
  `${BASE}assets/zombie_1.glb`, `${BASE}assets/zombie_2.glb`, `${BASE}assets/zombie_3.glb`,
  `${BASE}assets/zombie_4.glb`, `${BASE}assets/zombie_5.glb`, `${BASE}assets/zombie_6.glb`,
];
const VEHICLE_MODELS = [
  `${BASE}assets/vehicle_1.glb`, `${BASE}assets/vehicle_2.glb`, `${BASE}assets/vehicle_3.glb`,
  `${BASE}assets/vehicle_4.glb`, `${BASE}assets/vehicle_5.glb`, `${BASE}assets/vehicle_6.glb`,
  `${BASE}assets/vehicle_7.glb`, `${BASE}assets/vehicle_8.glb`,
];

function getVariantChain(models, level) {
  const idx = Math.max(0, Math.min(models.length - 1, (level || 1) - 1));
  return models.slice(0, idx + 1).reverse();
}

function setUpgradeModel(parent, urls, targetSize, yOffset, rotY) {
  const list = Array.isArray(urls) ? urls : [urls];
  const tryNext = (index) => {
    if (index >= list.length) return;
    gltfLoader.load(
      list[index],
      (gltf) => {
        const model = gltf.scene;
        model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
        fitModel(model, targetSize, yOffset, rotY);
        const old = parent.userData._glbModel;
        if (old) parent.remove(old);
        parent.userData._glbModel = model;
        parent.add(model);
        tag(parent, parent.userData.kind, parent.userData.extra);
      },
      undefined,
      () => tryNext(index + 1)
    );
  };
  tryNext(0);
}

// Maison
const houseGroup = new THREE.Group();
houseGroup.position.set(-3.2, 0, -2.5);
houseGroup.userData = { kind: 'house' };
const houseFallback = new THREE.Group();
const hBody = new THREE.Mesh(new THREE.BoxGeometry(4.5, 2.4, 3.5), new THREE.MeshStandardMaterial({ color: 0x7c5a3c, roughness: 0.85 }));
hBody.position.y = 1.2; hBody.castShadow = true;
const hRoof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.8, 4), new THREE.MeshStandardMaterial({ color: 0x5c3624 }));
hRoof.position.y = 3.2; hRoof.rotation.y = Math.PI / 4; hRoof.castShadow = true;
houseFallback.add(hBody, hRoof);
tryLoadGlb(`${BASE}assets/house.glb`, houseGroup, houseFallback, 6.5, 0, 0);
const houseTier = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 2.2), new THREE.MeshStandardMaterial({ color: 0xd9822b }));
houseTier.position.y = 4.1; houseTier.visible = false;
houseGroup.add(houseTier);
scene.add(houseGroup);
tag(houseGroup, 'house');

// Armurerie
const armoryGroup = new THREE.Group();
armoryGroup.position.set(3.8, 0, -3.5);
armoryGroup.userData = { kind: 'armory' };
const armoryFallback = new THREE.Group();
const aBase = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.3, 1.9), new THREE.MeshStandardMaterial({ color: 0x454d3e, metalness: 0.5, roughness: 0.4 }));
aBase.position.y = 0.65; aBase.castShadow = true;
const gunProp = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.28, 0.28), new THREE.MeshStandardMaterial({ color: 0xe6a83a, metalness: 0.7 }));
gunProp.position.y = 1.5;
armoryFallback.add(aBase, gunProp);
tryLoadGlb(`${BASE}assets/armory.glb`, armoryGroup, armoryFallback, 3.2, 0.4, Math.PI / 2);
scene.add(armoryGroup);
tag(armoryGroup, 'armory');

// Tourelles
const turrets = [];
[[-6.8, 4.5], [6.8, 4.5]].forEach(([x, z], idx) => {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.userData = { kind: 'turret', extra: { idx } };
  const fb = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.2, 1.6, 8), new THREE.MeshStandardMaterial({ color: 0x525b49, metalness: 0.4 }));
  base.position.y = 0.8; base.castShadow = true;
  const head = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 1.5), new THREE.MeshStandardMaterial({ color: 0xb86314 }));
  head.position.y = 1.9;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.7, 8), new THREE.MeshStandardMaterial({ color: 0x222620, metalness: 0.8 }));
  barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 1.9, 1.1);
  fb.add(base, head, barrel);
  tryLoadGlb(`${BASE}assets/turret.glb`, g, fb, 2.8, 1.1, 0);
  scene.add(g);
  tag(g, 'turret', { idx });
  turrets.push({ g, cooldown: 0 });
});

// Joe
const joe = new THREE.Group();
joe.position.set(0, 0, 0.4);
const jBody = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 0.5), new THREE.MeshStandardMaterial({ color: 0x4b74a8 }));
jBody.position.y = 1.0; jBody.castShadow = true;
const jHead = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), new THREE.MeshStandardMaterial({ color: 0xe5b899 }));
jHead.position.y = 1.85;
joe.add(jBody, jHead);
scene.add(joe);
let joeCd = 0;

// Charger man_1.glb sur Joe après sa création
gltfLoader.load(`${BASE}assets/man_1.glb`, (gltf) => {
  const model = gltf.scene;
  model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
  fitModel(model, 2.2, 0, 0);
  joe.clear();
  joe.add(model);
}, undefined, () => {});

function applyVisualUpgrades(state) {
  if (!state) return;
  const houseLv = Math.max(1, Math.min(8, state.houseLv || 1));
  const armoryLv = Math.max(1, Math.min(6, state.gunLv || 1));
  const turretLv = Math.max(1, Math.min(4, state.turretLv || 1));

  if (houseGroup.userData._appliedLv !== houseLv) {
    houseGroup.userData._appliedLv = houseLv;
    setUpgradeModel(houseGroup, getVariantChain(HOUSE_MODELS, houseLv), 6.5 + (houseLv - 1) * 0.35, 0, 0);
  }
  if (armoryGroup.userData._appliedLv !== armoryLv) {
    armoryGroup.userData._appliedLv = armoryLv;
    setUpgradeModel(armoryGroup, getVariantChain(ARMORY_MODELS, armoryLv), 3.2 + (armoryLv - 1) * 0.2, 0.4, Math.PI / 2);
  }
  turrets.forEach((t) => {
    const g = t.g;
    if (g && g.userData._appliedLv !== turretLv) {
      g.userData._appliedLv = turretLv;
      setUpgradeModel(g, getVariantChain(TURRET_MODELS, turretLv), 2.8 + (turretLv - 1) * 0.2, 1.1, 0);
    }
  });
}

// Parcelles
const plotMeshes = [];
S.plots.forEach((p, i) => {
  const col = i % 3, row = Math.floor(i / 3);
  const g = new THREE.Group();
  g.position.set(-2.2 + col * 2.2, 0, 2.2 + row * 2.3);
  const soil = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.35, 1.85), new THREE.MeshStandardMaterial({ color: 0x4a3525 }));
  soil.position.y = 0.18; soil.receiveShadow = true;
  const plant = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.2, 6), new THREE.MeshStandardMaterial({ color: 0x6ab04c }));
  plant.position.y = 0.7; plant.scale.set(0.01, 0.01, 0.01);
  g.add(soil, plant);
  scene.add(g);
  tag(g, 'plot', { idx: i });
  plotMeshes.push({ plant });
});

// Zombies & tirs
const zombies = [];
const tracers = [];
let spawnQueue = 0, spawnTimer = 0;

function spawnZombie() {
  if (zombies.length >= 30) return;
  const angle = Math.random() * Math.PI * 2;
  const dist = 16 + Math.random() * 4;
  const m = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.6, 0.65), new THREE.MeshStandardMaterial({ color: 0x5c7c52 }));
  body.position.y = 0.8; body.castShadow = true;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.65), new THREE.MeshStandardMaterial({ color: 0x89a87a }));
  head.position.y = 1.95;
  m.add(body, head);
  m.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
  scene.add(m);

  const zUrl = ZOMBIE_MODELS[Math.floor(Math.random() * ZOMBIE_MODELS.length)];
  gltfLoader.load(zUrl, (gltf) => {
    const model = gltf.scene;
    model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
    fitModel(model, 2.2, 0, 0);
    m.remove(body, head);
    m.add(model);
  }, undefined, () => {});

  zombies.push({ mesh: m, hp: 35 + S.wave * 15, speed: 1.4 + Math.min(2.2, S.wave * 0.12), atkCd: 0, phase: Math.random() * 6 });
}

function queueWave() {
  spawnQueue = Math.min(24, 4 + S.wave * 3);
  spawnTimer = 0;
}

function fireTracer(from, to, color = 0xffd166) {
  if (tracers.length > 40) return;
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([from, to]), new THREE.LineBasicMaterial({ color }));
  scene.add(line);
  tracers.push({ line, life: 0.12 });
}

// Raycasting
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let down = { x: 0, y: 0 };

renderer.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
renderer.domElement.addEventListener('pointerup', e => {
  if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
  const r = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  const zHits = raycaster.intersectObjects(zombies.map(z => z.mesh), true);
  if (zHits.length) {
    const hit = zHits[0].object;
    const z = zombies.find(item => item.mesh === hit || item.mesh.children.includes(hit));
    if (z) {
      z.hp -= 18 + S.gunLv * 12;
      fireTracer(joe.position.clone().add(new THREE.Vector3(0, 1.3, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xff6b6b);
      return;
    }
  }
  const hits = raycaster.intersectObjects(pickables, true);
  if (hits.length) openInspector(hits[0].object.userData);
});

function mkBtn(label, fn, cls = '') {
  const b = document.createElement('button');
  b.className = `btn ${cls}`;
  b.textContent = label;
  b.onclick = fn;
  return b;
}

function openInspector(d) {
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  acts.innerHTML = '';

  if (d.kind === 'plot') {
    const p = S.plots[d.idx];
    title.textContent = `Parcelle #${d.idx + 1}`;
    desc.textContent = p.state === 'empty' ? 'Vide.' : p.state === 'ready' ? 'Mûre !' : `Croissance ${Math.round(p.progress * 100)}%`;
    if (p.state === 'empty') acts.appendChild(mkBtn('Planter (15🪙)', () => { if (S.gold < 15) return; S.gold -= 15; p.state = 'growing'; p.progress = 0.05; save(); }));
    if (p.state === 'ready') acts.appendChild(mkBtn('Récolter (+45🪙 +2🥕)', () => { S.gold += 45; S.food += 2; p.state = 'empty'; p.progress = 0; save(); }, 'btn-g'));
  } else if (d.kind === 'house') {
    title.textContent = `Maison Niv.${S.houseLv}`;
    desc.textContent = 'Renforce la défense et ajoute un étage.';
    acts.appendChild(mkBtn(`Améliorer (${S.houseLv * 80}🪙, 10⚙️)`, () => {
      if (S.gold < S.houseLv * 80 || S.scrap < 10) return;
      S.gold -= S.houseLv * 80; S.scrap -= 10; S.houseLv++; S.def = Math.min(250, S.def + 45); save(); openInspector(d);
    }));
  } else if (d.kind === 'turret') {
    title.textContent = `Tourelle #${d.idx + 1} Niv.${S.turretLv}`;
    desc.textContent = 'Cadence et dégâts accrus.';
    acts.appendChild(mkBtn(`Améliorer (${S.turretLv * 70}🪙, 12⚙️)`, () => {
      if (S.gold < S.turretLv * 70 || S.scrap < 12) return;
      S.gold -= S.turretLv * 70; S.scrap -= 12; S.turretLv++; save(); openInspector(d);
    }));
  } else if (d.kind === 'armory') {
    title.textContent = `Armurerie • Fusil Niv.${S.gunLv}`;
    desc.textContent = 'Augmente les dégâts de Joe et tes clics.';
    acts.appendChild(mkBtn(`Améliorer (${S.gunLv * 60}🪙, 8⚙️)`, () => {
      if (S.gold < S.gunLv * 60 || S.scrap < 8) return;
      S.gold -= S.gunLv * 60; S.scrap -= 8; S.gunLv++; save(); openInspector(d);
    }));
  }
}

function syncHud() {
  document.getElementById('gold').textContent = S.gold;
  document.getElementById('food').textContent = S.food;
  document.getElementById('scrap').textContent = S.scrap;
  document.getElementById('hp').textContent = Math.round(S.hp);
  document.getElementById('def').textContent = Math.round(S.def);
  document.getElementById('wave').textContent = S.wave;
  document.getElementById('zCount').textContent = zombies.length;

  const hs = 1 + (S.houseLv - 1) * 0.14;
  houseGroup.scale.set(hs, hs, hs);
  houseTier.visible = S.houseLv >= 2;
  const ts = 1 + (S.turretLv - 1) * 0.18;
  turrets.forEach(t => t.g.scale.set(ts, ts, ts));
  const gs = 1 + (S.gunLv - 1) * 0.2;
  gunProp.scale.set(gs, gs, gs);

  S.plots.forEach((p, i) => {
    const pl = plotMeshes[i].plant;
    if (p.state === 'empty') pl.scale.set(0.01, 0.01, 0.01);
    else {
      const s = 0.25 + p.progress * 1.15;
      pl.scale.set(s, s, s);
      pl.material.color.setHex(p.state === 'ready' ? 0xf2be5c : 0x5da83c);
    }
  });
}

document.getElementById('waveBtn').onclick = queueWave;
document.getElementById('eatBtn').onclick = () => { if (S.food < 1) return; S.food--; S.hp = Math.min(100, S.hp + 25); save(); };
document.getElementById('resetBtn').onclick = () => { localStorage.removeItem(SAVE_KEY); S = defaultState(); save(); applyVisualUpgrades(S); };

const center = new THREE.Vector3(0, 0, 0);
let last = performance.now(), hadZ = false, hudAcc = 0, upgradeAcc = 0;

function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;

  upgradeAcc += dt;
  if (upgradeAcc >= 1) { upgradeAcc = 0; applyVisualUpgrades(S); }

  if (spawnQueue > 0) {
    spawnTimer -= dt;
    if (spawnTimer <= 0) { spawnTimer = 0.35; spawnQueue--; spawnZombie(); }
  }

  S.plots.forEach(p => { if (p.state === 'growing') { p.progress += dt * 0.12; if (p.progress >= 1) { p.progress = 1; p.state = 'ready'; } } });

  joeCd -= dt;
  if (zombies.length && joeCd <= 0) {
    const z = zombies[0];
    joe.lookAt(z.mesh.position.x, 0, z.mesh.position.z);
    joeCd = Math.max(0.32, 0.85 - S.gunLv * 0.1);
    z.hp -= 10 + S.gunLv * 7;
    fireTracer(joe.position.clone().add(new THREE.Vector3(0, 1.3, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffa94d);
  }

  turrets.forEach(t => {
    t.cooldown -= dt;
    if (!zombies.length) return;
    const z = zombies[0];
    t.g.lookAt(z.mesh.position.x, t.g.position.y, z.mesh.position.z);
    if (t.cooldown <= 0) {
      t.cooldown = Math.max(0.28, 1.1 - S.turretLv * 0.15);
      z.hp -= 12 + S.turretLv * 9;
      fireTracer(t.g.position.clone().add(new THREE.Vector3(0, 2, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0)));
    }
  });

  for (let i = zombies.length - 1; i >= 0; i--) {
    const z = zombies[i];
    if (z.hp <= 0) { scene.remove(z.mesh); zombies.splice(i, 1); S.gold += 18; S.scrap += 3; continue; }
    const v = center.clone().sub(z.mesh.position), d = v.length();
    if (d > 4.6) { v.normalize(); z.mesh.position.addScaledVector(v, z.speed * dt); z.mesh.lookAt(0, 0, 0); z.phase += dt * 7; z.mesh.position.y = Math.abs(Math.sin(z.phase)) * 0.12; }
    else { z.atkCd -= dt; if (z.atkCd <= 0) { z.atkCd = 1.2; if (S.def > 0) S.def = Math.max(0, S.def - 4); else S.hp = Math.max(0, S.hp - 5); } }
  }

  if (zombies.length > 0 || spawnQueue > 0) hadZ = true;
  else if (hadZ) { hadZ = false; S.wave++; S.gold += 60; save(); }

  for (let i = tracers.length - 1; i >= 0; i--) {
    tracers[i].life -= dt;
    if (tracers[i].life <= 0) { scene.remove(tracers[i].line); tracers[i].line.geometry.dispose(); tracers[i].line.material.dispose(); tracers.splice(i, 1); }
  }

  controls.update();
  renderer.render(scene, camera);

  hudAcc += dt;
  if (hudAcc >= 0.15) { hudAcc = 0; syncHud(); }
}

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

VEHICLE_MODELS.forEach((url, i) => {
  const angle = (i / VEHICLE_MODELS.length) * Math.PI * 2;
  const radius = 12.6;
  const vGroup = new THREE.Group();
  vGroup.position.set(Math.cos(angle) * radius, 0.05, Math.sin(angle) * radius);
  vGroup.rotation.y = -angle - Math.PI / 2;
  scene.add(vGroup);
  gltfLoader.load(url, (gltf) => {
    const model = gltf.scene;
    model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
    fitModel(model, 3.4, 0, 0);
    vGroup.add(model);
  }, undefined, () => {});
});

applyVisualUpgrades(S);
syncHud();
queueWave();
requestAnimationFrame(loop);
