import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const BASE = import.meta.env.BASE_URL || '/';
const SAVE_KEY = 'zh_vite_3d_v2';

const ART = [
  { key: 'homestead', label: 'Homestead', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20.jpeg` },
  { key: 'map', label: 'Carte', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20 (1).jpeg` },
  { key: 'armory', label: 'Armurerie', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20 (2).jpeg` },
  { key: 'missions', label: 'Missions', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20 (3).jpeg` }
];

// ================= UI STYLE HOMESTEAD =================
const app = document.getElementById('app');
app.style.cssText = 'position:fixed;inset:0;overflow:hidden;background:#0c110d;color:#f2eee4;font-family:system-ui,sans-serif;';

app.innerHTML = `
  <div id="canvasWrap" style="position:fixed;inset:0;"></div>

  <!-- Barre supérieure -->
  <div id="topBar" style="position:fixed;top:0;left:0;right:0;z-index:25;background:linear-gradient(180deg,rgba(16,22,17,.96),rgba(16,22,17,.86));border-bottom:1px solid #4d5943;padding:8px 12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
      <div style="font-weight:900;font-size:15px;letter-spacing:.6px;color:#d97b38;line-height:1;">
        ZOMBIE<br><span style="color:#d6d0c0;font-size:12px;">HOMESTEAD</span>
      </div>
      <div class="pill">🪙 <span id="gold">250</span></div>
      <div class="pill">🥕 <span id="food">4</span></div>
      <div class="pill">⚙️ <span id="scrap">25</span></div>
      <div class="pill">❤️ <span id="hp">100</span>/100</div>
      <div class="pill">🛡️ <span id="def">150</span></div>
      <div class="pill" style="color:#ff9b9b;border-color:#7d3a3a;">🧟 Vague <span id="wave">1</span> (<span id="zCount">0</span>)</div>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      <button id="waveBtn" class="btn btn-r">⚠ Lancer vague</button>
      <button id="eatBtn" class="btn btn-g">Manger (-1🥕 → +25❤️)</button>
      <button id="repairBtn" class="btn">Réparer (-25🪙 → +50🛡️)</button>
      <button id="resetBtn" class="btn">Reset</button>
    </div>
  </div>

  <!-- Onglets de navigation -->
  <div style="position:fixed;top:56px;left:12px;z-index:22;display:flex;gap:6px;flex-wrap:wrap;">
    <button class="tab active" data-focus="all">Tableau de bord</button>
    <button class="tab" data-focus="house">Maison</button>
    <button class="tab" data-focus="armory">Armurerie</button>
    <button class="tab" data-focus="plots">Potager</button>
    <button class="tab" data-focus="farm">Élevage</button>
  </div>

  <!-- Panneau droit style Chat / Journal -->
  <div id="rightPanel" style="position:fixed;top:56px;right:12px;bottom:72px;width:230px;z-index:20;background:rgba(16,22,17,.88);border:1px solid #4d5943;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:8px;font-size:11px;backdrop-filter:blur(4px);">
    <div style="font-weight:800;color:#f2be5c;border-bottom:1px solid #3c4635;padding-bottom:6px;">Journal du camp [Vigilants]</div>
    <div id="campLog" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;color:#d6dccb;"></div>
  </div>

  <!-- Inspecteur en bas à gauche -->
  <div id="inspector" style="position:fixed;left:12px;bottom:12px;z-index:22;background:rgba(16,22,17,.92);border:1px solid #59664d;border-radius:10px;padding:10px 12px;min-width:270px;max-width:360px;font-size:12px;">
    <div id="inspTitle" style="font-weight:800;color:#f2be5c;margin-bottom:3px;">Homestead</div>
    <div id="inspDesc" style="color:#d4dac9;margin-bottom:6px;">Clique sur la Maison, l'Armurerie, une Tourelle, une Parcelle, l'Élevage ou un Zombie.</div>
    <div id="inspActions" style="display:flex;flex-wrap:wrap;gap:6px;"></div>
    <div id="artGallery" style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:8px;"></div>
  </div>

  <!-- Modale illustrations -->
  <div id="artModal" style="position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.8);padding:20px;">
    <div style="background:#171e17;border:1px solid #7d8b6f;border-radius:12px;padding:14px;max-width:820px;width:100%;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong id="modalTitle" style="color:#f2be5c;"></strong>
        <button id="modalClose" class="btn">Fermer</button>
      </div>
      <img id="modalImg" style="width:100%;max-height:65vh;object-fit:contain;border-radius:8px;display:block;" />
    </div>
  </div>

  <style>
    .pill{background:rgba(28,36,28,.95);border:1px solid #55614a;border-radius:7px;padding:5px 9px;font-size:12px;font-weight:700;}
    .btn{background:#d9822b;color:#14110b;border:none;border-radius:7px;padding:6px 11px;font-size:12px;font-weight:800;cursor:pointer;}
    .btn-g{background:#4d8b31;color:#fff;}
    .btn-r{background:#b83232;color:#fff;}
    .tab{background:rgba(20,27,21,.88);color:#cbd1c0;border:1px solid #4c5742;border-radius:7px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer;}
    .tab.active{background:#3a4732;color:#f2be5c;border-color:#d9822b;}
    .log-item{background:rgba(30,38,30,.9);border:1px solid #3f4a37;border-radius:6px;padding:6px;}
    @media (max-width: 900px){ #rightPanel{ display:none; } }
  </style>
`;

const campLog = document.getElementById('campLog');
function addLog(author, text) {
  const div = document.createElement('div');
  div.className = 'log-item';
  div.innerHTML = `<strong style="color:#f2be5c;">${author}</strong><br>${text}`;
  campLog.prepend(div);
  while (campLog.children.length > 10) campLog.lastChild.remove();
}
addLog('Alex_Gardien', 'Ravitaillez les tourelles avant la prochaine vague !');
addLog('Marc_Surv', 'Les véhicules sont garés le long de la route.');
addLog('Léa_Botaniste', 'Surveillez les parcelles et l’enclos d’élevage.');

// Galerie des 4 illustrations de référence
const gallery = document.getElementById('artGallery');
const modal = document.getElementById('artModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
document.getElementById('modalClose').onclick = () => { modal.style.display = 'none'; };

gallery.innerHTML = ART.map(a => `
  <button data-art="${a.key}" style="padding:0;border:1px solid #5c6951;border-radius:6px;overflow:hidden;background:#1b221b;cursor:pointer;">
    <img src="${encodeURI(a.file)}" alt="${a.label}" style="width:100%;height:38px;object-fit:cover;display:block;" onerror="this.style.opacity='0.2'">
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

// ================= ÉTAT PERSISTANT =================
const defaultFarm = () => ({ level: 1, sheep: 2, pigs: 1, cows: 0, horses: 0, progress: 0 });
const defaultState = () => ({
  gold: 250, food: 4, scrap: 25, hp: 100, def: 150,
  wave: 1, houseLv: 1, turretLv: 1, gunLv: 1,
  plots: Array.from({ length: 6 }, (_, i) => ({ state: i < 2 ? 'growing' : 'empty', progress: i < 2 ? 0.45 : 0 })),
  farm: defaultFarm()
});

let S;
try {
  S = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null') || defaultState();
  if (!Array.isArray(S.plots) || S.plots.length !== 6) S = defaultState();
  if (!S.farm) S.farm = defaultFarm();
  else S.farm = { ...defaultFarm(), ...S.farm };
} catch {
  S = defaultState();
}
const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch {} };

// ================= SCÈNE THREE.JS =================
const wrap = document.getElementById('canvasWrap');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1b2628);
scene.fog = new THREE.FogExp2(0x1b2628, 0.013);

const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 240);
camera.position.set(22, 18, 24);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
wrap.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1.2, 0);
controls.maxPolarAngle = Math.PI / 2.2;
controls.minDistance = 9;
controls.maxDistance = 46;

// Lumières (nuit / crépuscule avec projecteurs chauds)
scene.add(new THREE.HemisphereLight(0x88a8c4, 0x263122, 0.95));
const moon = new THREE.DirectionalLight(0xd9e8ff, 1.2);
moon.position.set(-18, 28, -14);
moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048);
moon.shadow.camera.left = -28;
moon.shadow.camera.right = 28;
moon.shadow.camera.top = 28;
moon.shadow.camera.bottom = -28;
scene.add(moon);

const warmGlow = new THREE.PointLight(0xffcb80, 2.2, 22);
warmGlow.position.set(-4, 5, -3);
scene.add(warmGlow);

// ================= DÉCOR DU CAMP FORTIFIÉ =================
const outerGround = new THREE.Mesh(
  new THREE.PlaneGeometry(140, 140),
  new THREE.MeshStandardMaterial({ color: 0x293326, roughness: 0.96 })
);
outerGround.rotation.x = -Math.PI / 2;
outerGround.position.y = -0.05;
outerGround.receiveShadow = true;
scene.add(outerGround);

const campGround = new THREE.Mesh(
  new THREE.BoxGeometry(24, 0.16, 20),
  new THREE.MeshStandardMaterial({ color: 0x3f4e34, roughness: 0.92 })
);
campGround.position.y = -0.04;
campGround.receiveShadow = true;
scene.add(campGround);

const roadMat = new THREE.MeshStandardMaterial({ color: 0x62503b, roughness: 0.94 });
const frontRoad = new THREE.Mesh(new THREE.BoxGeometry(50, 0.08, 6.5), roadMat);
frontRoad.position.set(0, 0.01, 14.5);
frontRoad.receiveShadow = true;
scene.add(frontRoad);

const campPath = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.09, 13), roadMat);
campPath.position.set(1.2, 0.02, 5.2);
campPath.receiveShadow = true;
scene.add(campPath);

const postMat = new THREE.MeshStandardMaterial({ color: 0x4b463e, roughness: 0.85, metalness: 0.35 });
const wireMat = new THREE.MeshStandardMaterial({ color: 0x6d746a, roughness: 0.6, metalness: 0.6, transparent: true, opacity: 0.68 });

function addWallSegment(x, z, len, rotY) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  const panel = new THREE.Mesh(new THREE.BoxGeometry(len, 2.1, 0.14), wireMat);
  panel.position.y = 1.05; panel.castShadow = true; panel.receiveShadow = true;
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.16, 0.22), postMat);
  topRail.position.y = 2.1;
  const botRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.28, 0.26), postMat);
  botRail.position.y = 0.14;
  g.add(panel, topRail, botRail);
  const count = Math.max(2, Math.floor(len / 3));
  for (let i = 0; i <= count; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.4, 0.26), postMat);
    p.position.set(-len / 2 + (i / count) * len, 1.2, 0);
    p.castShadow = true;
    g.add(p);
  }
  scene.add(g);
}

addWallSegment(0, -10, 24, 0);
addWallSegment(-12, 0, 20, Math.PI / 2);
addWallSegment(12, 0, 20, Math.PI / 2);
addWallSegment(-6.5, 10, 11, 0);
addWallSegment(7.5, 10, 9, 0);

[-1, 3].forEach((gx) => {
  const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.0, 0.65), postMat);
  pillar.position.set(gx, 1.5, 10);
  pillar.castShadow = true;
  scene.add(pillar);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.2, 0.35), new THREE.MeshBasicMaterial({ color: 0xffe49c }));
  lamp.position.set(gx, 3.1, 10);
  scene.add(lamp);
});
const gateLight = new THREE.PointLight(0xffd28a, 1.8, 16);
gateLight.position.set(1, 3.2, 10.5);
scene.add(gateLight);

function addWatchtower(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const wood = new THREE.MeshStandardMaterial({ color: 0x624933, roughness: 0.88 });
  [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.4, 0.24), wood);
    leg.position.set(lx, 2.2, lz); leg.castShadow = true;
    g.add(leg);
  });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.25, 2.5), wood);
  deck.position.y = 3.2; deck.castShadow = true;
  const rail = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.65, 2.5), new THREE.MeshStandardMaterial({ color: 0x4f3b29, wireframe: true }));
  rail.position.y = 3.65;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.1, 4), new THREE.MeshStandardMaterial({ color: 0x3b3d37 }));
  roof.position.y = 5.0; roof.rotation.y = Math.PI / 4; roof.castShadow = true;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffe8a6 }));
  bulb.position.y = 4.25;
  g.add(deck, rail, roof, bulb);
  const pl = new THREE.PointLight(0xffcf7a, 1.3, 14);
  pl.position.set(0, 4.2, 0);
  g.add(pl);
  scene.add(g);
}
addWatchtower(-11.2, -9.2);
addWatchtower(11.2, -9.2);
addWatchtower(-11.2, 9.2);
addWatchtower(11.2, 9.2);

// ================= OUTILS GLB (TOUS CONSERVÉS) =================
const pickables = [];
const tag = (obj, kind, extra = {}) => {
  obj.traverse(c => { c.userData = { kind, ...extra }; });
  pickables.push(obj);
};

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

// ================= NATURE GLB (APRÈS gltfLoader & fitModel) =================
const NATURE_DIR = `${BASE}assets/nature/`;

const NATURE_TREES = [`${NATURE_DIR}Dead Tree.glb`];
const NATURE_BUSHES = [
  `${NATURE_DIR}Bush.glb`,
  `${NATURE_DIR}Bush with Flowers.glb`,
  `${NATURE_DIR}Fern.glb`,
];
const NATURE_ROCKS = [
  `${NATURE_DIR}Pebble Round.glb`,
  `${NATURE_DIR}Pebble Square.glb`,
];
const NATURE_GRASS = [
  `${NATURE_DIR}Grass.glb`,
  `${NATURE_DIR}Grass Wispy.glb`,
  `${NATURE_DIR}Clover.glb`,
];

const treeMat = new THREE.MeshStandardMaterial({ color: 0x263d24, roughness: 0.9 });
const rockMat = new THREE.MeshStandardMaterial({ color: 0x565b53, roughness: 0.94 });

function placeNatureGlb(url, x, z, size, rotY, fallback) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  if (fallback) g.add(fallback);
  scene.add(g);

  gltfLoader.load(
    encodeURI(url),
    (gltf) => {
      if (fallback) g.remove(fallback);
      const model = gltf.scene;
      model.traverse((c) => {
        if (c.isMesh) {
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      fitModel(model, size, 0, 0);
      g.add(model);
    },
    undefined,
    () => {}
  );
}

for (let i = 0; i < 20; i++) {
  const a = (i / 20) * Math.PI * 2;
  const rx = Math.cos(a) * (20 + (i % 3) * 3.5);
  const rz = Math.sin(a) * (17 + (i % 3) * 3.5);
  if (rz > 9 && Math.abs(rx) < 16) continue;

  if (i % 3 === 0) {
    const fb = new THREE.Mesh(new THREE.DodecahedronGeometry(1.0, 0), rockMat);
    fb.position.y = 0.5;
    placeNatureGlb(NATURE_ROCKS[i % NATURE_ROCKS.length], rx, rz, 1.8, a, fb);
  } else {
    const fb = new THREE.Mesh(new THREE.ConeGeometry(1.4, 4.2, 6), treeMat);
    fb.position.y = 2.1;
    placeNatureGlb(NATURE_TREES[i % NATURE_TREES.length], rx, rz, 5.2, a, fb);
  }
}

for (let i = 0; i < 14; i++) {
  const a = (i / 14) * Math.PI * 2;
  const gx = Math.cos(a) * 14.2;
  const gz = Math.sin(a) * 12.2;
  if (gz > 10.5 && Math.abs(gx) < 8) continue;
  const pool = i % 2 === 0 ? NATURE_GRASS : NATURE_BUSHES;
  placeNatureGlb(pool[i % pool.length], gx, gz, i % 2 === 0 ? 1.3 : 1.7, a, null);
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
const SURVIVOR_MODELS = [
  `${BASE}assets/man_1.glb`, `${BASE}assets/man_2.glb`, `${BASE}assets/man_3.glb`, `${BASE}assets/man_4.glb`,
  `${BASE}assets/woman_1.glb`, `${BASE}assets/woman_2.glb`,
];

function getVariantChain(models, level) {
  const idx = Math.max(0, Math.min(models.length - 1, (level || 1) - 1));
  return models.slice(0, idx + 1).reverse();
}

function setUpgradeModel(parent, urls, targetSize, yOffset, rotY) {
  const list = Array.isArray(urls) ? urls : [urls];
  const tryNext = (index) => {
    if (index >= list.length) return;
    gltfLoader.load(list[index], (gltf) => {
      const model = gltf.scene;
      model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
      fitModel(model, targetSize, yOffset, rotY);
      const old = parent.userData._glbModel;
      if (old) parent.remove(old);
      parent.userData._glbModel = model;
      parent.add(model);
      tag(parent, parent.userData.kind, parent.userData.extra);
    }, undefined, () => tryNext(index + 1));
  };
  tryNext(0);
}

// ================= BÂTIMENTS DU CAMP =================
const houseGroup = new THREE.Group();
houseGroup.position.set(-5.0, 0, -3.5);
houseGroup.userData = { kind: 'house' };
const houseFallback = new THREE.Group();
const hBody = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.6, 3.8), new THREE.MeshStandardMaterial({ color: 0x7c5a3c, roughness: 0.85 }));
hBody.position.y = 1.3; hBody.castShadow = true;
const hRoof = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.9, 4), new THREE.MeshStandardMaterial({ color: 0x5c3624 }));
hRoof.position.y = 3.4; hRoof.rotation.y = Math.PI / 4; hRoof.castShadow = true;
houseFallback.add(hBody, hRoof);
tryLoadGlb(`${BASE}assets/house.glb`, houseGroup, houseFallback, 7.2, 0, 0);
scene.add(houseGroup);
tag(houseGroup, 'house');

const armoryGroup = new THREE.Group();
armoryGroup.position.set(5.4, 0, -5.2);
armoryGroup.userData = { kind: 'armory' };
const armoryStand = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.25, 2.8), new THREE.MeshStandardMaterial({ color: 0x2f352a, roughness: 0.9 }));
armoryStand.position.y = 0.12; armoryStand.receiveShadow = true;
armoryGroup.add(armoryStand);
const armoryFallback = new THREE.Group();
const aBase = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.4, 2.0), new THREE.MeshStandardMaterial({ color: 0x4f5946, metalness: 0.4 }));
aBase.position.y = 0.7; aBase.castShadow = true;
armoryFallback.add(aBase);
tryLoadGlb(`${BASE}assets/armory.glb`, armoryGroup, armoryFallback, 2.3, 0.25, Math.PI / 2);
scene.add(armoryGroup);
tag(armoryGroup, 'armory');

const turrets = [];
[[-8.4, 5.2], [8.4, 5.2]].forEach(([x, z], idx) => {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.userData = { kind: 'turret', extra: { idx } };
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 0.3, 12), postMat);
  pad.position.y = 0.15; pad.receiveShadow = true;
  g.add(pad);
  const fb = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 1.2, 8), new THREE.MeshStandardMaterial({ color: 0x525b49, metalness: 0.4 }));
  base.position.y = 0.75; base.castShadow = true;
  fb.add(base);
  tryLoadGlb(`${BASE}assets/turret.glb`, g, fb, 2.1, 0.3, 0);
  scene.add(g);
  tag(g, 'turret', { idx });
  turrets.push({ g, cooldown: 0 });
});

const joe = new THREE.Group();
joe.position.set(1.2, 0, 2.2);
scene.add(joe);
let joeCd = 0;
gltfLoader.load(`${BASE}assets/man_1.glb`, (gltf) => {
  const model = gltf.scene;
  model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
  fitModel(model, 2.1, 0, 0);
  joe.add(model);
}, undefined, () => {});

const survivorSpots = [
  { url: SURVIVOR_MODELS[1], x: -8.2, z: 3.4, rot: 0.5 },
  { url: SURVIVOR_MODELS[2], x: 5.5, z: -2.8, rot: -0.6 },
  { url: SURVIVOR_MODELS[3], x: 7.4, z: 3.8, rot: -1.1 },
  { url: SURVIVOR_MODELS[4], x: -3.2, z: 3.2, rot: 0.8 },
  { url: SURVIVOR_MODELS[5], x: 2.8, z: -1.5, rot: -0.4 },
];
survivorSpots.forEach(s => {
  const sg = new THREE.Group();
  sg.position.set(s.x, 0, s.z);
  sg.rotation.y = s.rot;
  scene.add(sg);
  gltfLoader.load(s.url, (gltf) => {
    const model = gltf.scene;
    model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
    fitModel(model, 2.0, 0, 0);
    sg.add(model);
  }, undefined, () => {});
});

const vehicleSpots = [
  { x: 6.5, z: 14.5, rot: -0.35 },
  { x: 12.0, z: 14.8, rot: -0.15 },
  { x: -6.5, z: 14.5, rot: 0.3 },
  { x: -12.5, z: 14.6, rot: 0.1 },
  { x: 16.5, z: 5.5, rot: Math.PI / 2 + 0.1 },
  { x: 16.5, z: -1.5, rot: Math.PI / 2 - 0.1 },
  { x: -16.5, z: 3.0, rot: -Math.PI / 2 },
  { x: -16.5, z: -4.0, rot: -Math.PI / 2 + 0.1 },
];
VEHICLE_MODELS.forEach((url, i) => {
  const sp = vehicleSpots[i] || { x: -10 + i * 3, z: 15, rot: 0 };
  const vGroup = new THREE.Group();
  vGroup.position.set(sp.x, 0, sp.z);
  vGroup.rotation.y = sp.rot;
  scene.add(vGroup);
  gltfLoader.load(url, (gltf) => {
    const model = gltf.scene;
    model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
    fitModel(model, 3.6, 0, 0);
    vGroup.add(model);
  }, undefined, () => {});
});

function applyVisualUpgrades(state) {
  if (!state) return;
  const houseLv = Math.max(1, Math.min(8, state.houseLv || 1));
  const armoryLv = Math.max(1, Math.min(6, state.gunLv || 1));
  const turretLv = Math.max(1, Math.min(4, state.turretLv || 1));

  if (houseGroup.userData._appliedLv !== houseLv) {
    houseGroup.userData._appliedLv = houseLv;
    setUpgradeModel(houseGroup, getVariantChain(HOUSE_MODELS, houseLv), 7.2 + (houseLv - 1) * 0.25, 0, 0);
  }
  if (armoryGroup.userData._appliedLv !== armoryLv) {
    armoryGroup.userData._appliedLv = armoryLv;
    setUpgradeModel(armoryGroup, getVariantChain(ARMORY_MODELS, armoryLv), 2.3 + (armoryLv - 1) * 0.12, 0.25, Math.PI / 2);
  }
  turrets.forEach((t) => {
    const g = t.g;
    if (g && g.userData._appliedLv !== turretLv) {
      g.userData._appliedLv = turretLv;
      setUpgradeModel(g, getVariantChain(TURRET_MODELS, turretLv), 2.1 + (turretLv - 1) * 0.15, 0.3, 0);
    }
  });
}

// Parcelles (potager devant la maison)
const plotMeshes = [];
S.plots.forEach((p, i) => {
  const col = i % 3, row = Math.floor(i / 3);
  const g = new THREE.Group();
  g.position.set(-5.6 + col * 2.1, 0, 2.2 + row * 2.3);
  const soil = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 1.85), new THREE.MeshStandardMaterial({ color: 0x4b3523 }));
  soil.position.y = 0.12; soil.receiveShadow = true;
  const plant = new THREE.Mesh(new THREE.SphereGeometry(0.45, 7, 6), new THREE.MeshStandardMaterial({ color: 0x6ab04c }));
  plant.position.y = 0.48; plant.scale.set(0.01, 0.01, 0.01);
  g.add(soil, plant);
  scene.add(g);
  tag(g, 'plot', { idx: i });
  plotMeshes.push({ plant });
});

// ================= ÉLEVAGE (FARM ANIMAL PACK-GLB) =================
const ANIMAL_DIR = `${BASE}assets/Farm Animal Pack-glb/`;
const ANIMAL_FILES = {
  sheep: `${ANIMAL_DIR}Sheep.glb`,
  pig: `${ANIMAL_DIR}Pig.glb`,
  cow: `${ANIMAL_DIR}Cow.glb`,
  horse: `${ANIMAL_DIR}Horse.glb`,
};

const farmGroup = new THREE.Group();
farmGroup.position.set(6.2, 0, 2.5);
farmGroup.userData = { kind: 'farm' };

const penFloor = new THREE.Mesh(
  new THREE.BoxGeometry(5.6, 0.14, 4.4),
  new THREE.MeshStandardMaterial({ color: 0x4a422c, roughness: 0.95 })
);
penFloor.position.y = 0.07;
penFloor.receiveShadow = true;
farmGroup.add(penFloor);

const fenceMat = new THREE.MeshStandardMaterial({ color: 0x6e5136, roughness: 0.88 });
const fenceParts = [
  [0, -2.15, 5.6, 0.18, 0],
  [0, 2.15, 5.6, 0.18, 0],
  [-2.75, 0, 4.3, 0.18, Math.PI / 2],
  [2.75, 0, 4.3, 0.18, Math.PI / 2],
];
fenceParts.forEach(([x, z, len, thick, rot]) => {
  const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.65, thick), fenceMat);
  rail.position.set(x, 0.45, z);
  rail.rotation.y = rot;
  rail.castShadow = true;
  farmGroup.add(rail);
});

const animalsMeshGroup = new THREE.Group();
farmGroup.add(animalsMeshGroup);
scene.add(farmGroup);
tag(farmGroup, 'farm');

function rebuildAnimalsVisual() {
  animalsMeshGroup.clear();
  const f = S.farm;
  const items = [
    ...Array.from({ length: Math.min(5, f.sheep) }, (_, i) => ({ url: ANIMAL_FILES.sheep, color: 0xe8e4d8, size: 1.05, x: -1.8 + (i % 3) * 0.9, z: -1.1 + Math.floor(i / 3) * 0.9 })),
    ...Array.from({ length: Math.min(4, f.pigs) }, (_, i) => ({ url: ANIMAL_FILES.pig, color: 0xd99188, size: 1.15, x: 0.8 + (i % 2) * 1.1, z: -1.0 + Math.floor(i / 2) * 1.0 })),
    ...Array.from({ length: Math.min(3, f.cows) }, (_, i) => ({ url: ANIMAL_FILES.cow, color: 0xd6d2c4, size: 1.55, x: -1.4 + i * 1.4, z: 1.15 })),
    ...Array.from({ length: Math.min(2, f.horses) }, (_, i) => ({ url: ANIMAL_FILES.horse, color: 0x8b6243, size: 1.65, x: -0.7 + i * 1.5, z: -0.1 })),
  ];

  items.forEach((sp, idx) => {
    const holder = new THREE.Group();
    holder.position.set(sp.x, 0.14, sp.z);
    holder.rotation.y = idx * 0.85;

    const fallback = new THREE.Mesh(
      new THREE.BoxGeometry(sp.size * 0.7, sp.size * 0.5, sp.size * 0.45),
      new THREE.MeshStandardMaterial({ color: sp.color, roughness: 0.85 })
    );
    fallback.position.y = sp.size * 0.25;
    fallback.castShadow = true;
    holder.add(fallback);

    gltfLoader.load(
      encodeURI(sp.url),
      (gltf) => {
        holder.remove(fallback);
        const model = gltf.scene;
        model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
        fitModel(model, sp.size, 0, 0);
        holder.add(model);
      },
      undefined,
      () => {}
    );
    animalsMeshGroup.add(holder);
  });
}
rebuildAnimalsVisual();

// ================= ZOMBIES & COMBAT =================
const zombies = [];
const tracers = [];
let spawnQueue = 0, spawnTimer = 0;

function spawnZombie() {
  if (zombies.length >= 28) return;
  const angle = Math.random() * Math.PI * 2;
  const dist = 20 + Math.random() * 5;
  const m = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.5, 0.55), new THREE.MeshStandardMaterial({ color: 0x5c7c52 }));
  body.position.y = 0.75; body.castShadow = true;
  m.add(body);
  m.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
  scene.add(m);

  const zUrl = ZOMBIE_MODELS[Math.floor(Math.random() * ZOMBIE_MODELS.length)];
  gltfLoader.load(zUrl, (gltf) => {
    const model = gltf.scene;
    model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
    fitModel(model, 2.1, 0, 0);
    m.remove(body);
    m.add(model);
  }, undefined, () => {});

  zombies.push({ mesh: m, hp: 35 + S.wave * 15, speed: 1.5 + Math.min(2.2, S.wave * 0.12), atkCd: 0, phase: Math.random() * 6 });
}

function queueWave() {
  spawnQueue = Math.min(24, 4 + S.wave * 3);
  spawnTimer = 0;
  addLog('Système', `Vague ${S.wave} lancée (${spawnQueue} zombies).`);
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
    const z = zombies.find(item => item.mesh === hit || item.mesh.children.includes(hit) || hit.parent === item.mesh);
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
    if (p.state === 'ready') acts.appendChild(mkBtn('Récolter (+45🪙 +2🥕)', () => { S.gold += 45; S.food += 2; p.state = 'empty'; p.progress = 0; save(); addLog('Potager', 'Récolte terminée (+45🪙, +2🥕).'); }, 'btn-g'));
  } else if (d.kind === 'farm') {
    const f = S.farm;
    title.textContent = `Élevage • Cycle ${Math.round(f.progress * 100)}%`;
    desc.textContent = `🐑 ${f.sheep} • 🐷 ${f.pigs} • 🐄 ${f.cows} • 🐎 ${f.horses}`;
    acts.appendChild(mkBtn('+ Mouton (30🪙)', () => { if (S.gold < 30) return; S.gold -= 30; f.sheep++; save(); rebuildAnimalsVisual(); openInspector(d); }));
    acts.appendChild(mkBtn('+ Cochon (55🪙)', () => { if (S.gold < 55) return; S.gold -= 55; f.pigs++; save(); rebuildAnimalsVisual(); openInspector(d); }));
    acts.appendChild(mkBtn('+ Vache (95🪙, 5⚙️)', () => { if (S.gold < 95 || S.scrap < 5) return; S.gold -= 95; S.scrap -= 5; f.cows++; save(); rebuildAnimalsVisual(); openInspector(d); }));
    acts.appendChild(mkBtn('+ Cheval (120🪙, 8⚙️)', () => { if (S.gold < 120 || S.scrap < 8) return; S.gold -= 120; S.scrap -= 8; f.horses++; save(); rebuildAnimalsVisual(); openInspector(d); }));
  } else if (d.kind === 'house') {
    title.textContent = `Maison Niv.${S.houseLv}`;
    desc.textContent = 'Renforce la défense et fait évoluer le bâtiment.';
    acts.appendChild(mkBtn(`Améliorer (${S.houseLv * 80}🪙, 10⚙️)`, () => {
      if (S.gold < S.houseLv * 80 || S.scrap < 10) return;
      S.gold -= S.houseLv * 80; S.scrap -= 10; S.houseLv++; S.def = Math.min(350, S.def + 45); save(); openInspector(d);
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

document.querySelectorAll('.tab').forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const f = tab.dataset.focus;
    if (f === 'house') { controls.target.set(-5, 1.5, -3.5); camera.position.set(6, 9, 8); }
    else if (f === 'armory') { controls.target.set(5.4, 1.2, -5.2); camera.position.set(14, 8, 5); }
    else if (f === 'plots') { controls.target.set(-3.5, 0.5, 3.3); camera.position.set(4, 10, 14); }
    else if (f === 'farm') { controls.target.set(6.2, 0.8, 2.5); camera.position.set(14, 8, 11); }
    else { controls.target.set(0, 1.2, 0); camera.position.set(22, 18, 24); }
  };
});

function syncHud() {
  document.getElementById('gold').textContent = S.gold;
  document.getElementById('food').textContent = S.food;
  document.getElementById('scrap').textContent = S.scrap;
  document.getElementById('hp').textContent = Math.round(S.hp);
  document.getElementById('def').textContent = Math.round(S.def);
  document.getElementById('wave').textContent = S.wave;
  document.getElementById('zCount').textContent = zombies.length;

  S.plots.forEach((p, i) => {
    const pl = plotMeshes[i].plant;
    if (p.state === 'empty') pl.scale.set(0.01, 0.01, 0.01);
    else {
      const s = 0.45 + p.progress * 0.9;
      pl.scale.set(s, s * 0.8, s);
      pl.material.color.setHex(p.state === 'ready' ? 0xe6952e : 0x5da83c);
    }
  });
}

document.getElementById('waveBtn').onclick = queueWave;
document.getElementById('eatBtn').onclick = () => {
  if (S.food < 1) return;
  S.food--;
  S.hp = Math.min(100, S.hp + 25);
  if (S.hp > 0) window._gameOverLogged = false;
  save();
};
document.getElementById('repairBtn').onclick = () => {
  if (S.gold < 25 || S.def >= 150) return;
  S.gold -= 25;
  S.def = Math.min(150, S.def + 50);
  save();
};
document.getElementById('resetBtn').onclick = () => {
  localStorage.removeItem(SAVE_KEY);
  S = defaultState();
  window._gameOverLogged = false;
  save();
  applyVisualUpgrades(S);
  rebuildAnimalsVisual();
  addLog('Système', 'Partie réinitialisée.');
};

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

  const f = S.farm;
  const farmRate = 0.03 + f.sheep * 0.015 + f.pigs * 0.02 + f.cows * 0.03 + f.horses * 0.025;
  f.progress += dt * farmRate;
  if (f.progress >= 1) {
    f.progress = 0;
    const foodGain = 1 + Math.floor(f.sheep * 0.5) + f.cows;
    const goldGain = f.pigs * 12 + f.cows * 18 + f.horses * 24;
    const scrapGain = (f.cows + f.horses) >= 2 ? 2 : 0;
    S.food += foodGain;
    S.gold += goldGain;
    S.scrap += scrapGain;
    addLog('Élevage', `Récolte : +${foodGain}🥕, +${goldGain}🪙${scrapGain ? `, +${scrapGain}⚙️` : ''}.`);
  }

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
      fireTracer(t.g.position.clone().add(new THREE.Vector3(0, 1.6, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0)));
    }
  });

  for (let i = zombies.length - 1; i >= 0; i--) {
    const z = zombies[i];
    if (z.hp <= 0) { scene.remove(z.mesh); zombies.splice(i, 1); S.gold += 18; S.scrap += 3; continue; }
    const v = center.clone().sub(z.mesh.position), d = v.length();
    if (d > 5.0) { v.normalize(); z.mesh.position.addScaledVector(v, z.speed * dt); z.mesh.lookAt(0, 0, 0); z.phase += dt * 7; z.mesh.position.y = Math.abs(Math.sin(z.phase)) * 0.12; }
    else { z.atkCd -= dt; if (z.atkCd <= 0) { z.atkCd = 1.2; if (S.def > 0) S.def = Math.max(0, S.def - 4); else S.hp = Math.max(0, S.hp - 5); } }
  }

  if (S.hp <= 0) {
    S.hp = 0;
    if (!window._gameOverLogged) {
      window._gameOverLogged = true;
      addLog('Alerte', 'Le camp est tombé ! Clique sur Reset ou soigne-toi.');
    }
  }

  if (zombies.length > 0 || spawnQueue > 0) hadZ = true;
  else if (hadZ) { hadZ = false; S.wave++; S.gold += 60; save(); addLog('Système', `Vague repoussée ! +60🪙 (Vague ${S.wave}).`); }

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

applyVisualUpgrades(S);
syncHud();
queueWave();
requestAnimationFrame(loop);
