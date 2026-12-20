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
      <button id="resetBtn" class="btn">Reset</button>
    </div>
  </div>

  <!-- Onglets de navigation -->
  <div style="position:fixed;top:56px;left:12px;z-index:22;display:flex;gap:6px;flex-wrap:wrap;">
    <button class="tab active" data-focus="all">Tableau de bord</button>
    <button class="tab" data-focus="house">Maison</button>
    <button class="tab" data-focus="armory">Armurerie</button>
    <button class="tab" data-focus="plots">Potager</button>
  </div>

  <!-- Panneau droit style Chat / Journal -->
  <div id="rightPanel" style="position:fixed;top:56px;right:12px;bottom:72px;width:230px;z-index:20;background:rgba(16,22,17,.88);border:1px solid #4d5943;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:8px;font-size:11px;backdrop-filter:blur(4px);">
    <div style="font-weight:800;color:#f2be5c;border-bottom:1px solid #3c4635;padding-bottom:6px;">Journal du camp [Vigilants]</div>
    <div id="campLog" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;color:#d6dccb;"></div>
  </div>

  <!-- Inspecteur en bas à gauche -->
  <div id="inspector" style="position:fixed;left:12px;bottom:12px;z-index:22;background:rgba(16,22,17,.92);border:1px solid #59664d;border-radius:10px;padding:10px 12px;min-width:270px;max-width:360px;font-size:12px;">
    <div id="inspTitle" style="font-weight:800;color:#f2be5c;margin-bottom:3px;">Homestead</div>
    <div id="inspDesc" style="color:#d4dac9;margin-bottom:6px;">Clique sur la Maison, l'Armurerie, une Tourelle, une Parcelle ou un Zombie.</div>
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
addLog('Léa_Botaniste', 'Surveillez les parcelles de maïs et citrouilles.');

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
const defaultState = () => ({
  gold: 250, food: 4, scrap: 25, hp: 100, def: 150,
  wave: 1, houseLv: 1, turretLv: 1, gunLv: 1,
  plots: Array.from({ length: 6 }, (_, i) => ({ state: i < 2 ? 'growing' : 'empty', progress: i < 2 ? 0.45 : 0 }))
});

let S;
try {
  S = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null') || defaultState();
  if (!Array.isArray(S.plots) || S.plots.length !== 6) S = defaultState();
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
// Grand sol extérieur
const outerGround = new THREE.Mesh(
  new THREE.PlaneGeometry(140, 140),
  new THREE.MeshStandardMaterial({ color: 0x293326, roughness: 0.96 })
);
outerGround.rotation.x = -Math.PI / 2;
outerGround.position.y = -0.05;
outerGround.receiveShadow = true;
scene.add(outerGround);

// Intérieur du camp (rectangle)
const campGround = new THREE.Mesh(
  new THREE.BoxGeometry(24, 0.16, 20),
  new THREE.MeshStandardMaterial({ color: 0x3f4e34, roughness: 0.92 })
);
campGround.position.y = -0.04;
campGround.receiveShadow = true;
scene.add(campGround);

// Route en terre devant le portail + allée vers la maison
const roadMat = new THREE.MeshStandardMaterial({ color: 0x62503b, roughness: 0.94 });
const frontRoad = new THREE.Mesh(new THREE.BoxGeometry(50, 0.08, 6.5), roadMat);
frontRoad.position.set(0, 0.01, 14.5);
frontRoad.receiveShadow = true;
scene.add(frontRoad);

const campPath = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.09, 13), roadMat);
campPath.position.set(1.2, 0.02, 5.2);
campPath.receiveShadow = true;
scene.add(campPath);

// Enceinte rectangulaire (poteaux + barrières + portail)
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

// Nord, Ouest, Est, Sud (avec ouverture portail)
addWallSegment(0, -10, 24, 0);
addWallSegment(-12, 0, 20, Math.PI / 2);
addWallSegment(12, 0, 20, Math.PI / 2);
addWallSegment(-6.5, 10, 11, 0);
addWallSegment(7.5, 10, 9, 0);

// Piliers de portail & lumière d'entrée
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

// 4 Tours de guet aux coins + projecteurs chauds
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

// Arbres & rochers autour du camp
const treeMat = new THREE.MeshStandardMaterial({ color: 0x263d24, roughness: 0.9 });
const rockMat = new THREE.MeshStandardMaterial({ color: 0x565b53, roughness: 0.94 });
for (let i = 0; i < 22; i++) {
  const a = (i / 22) * Math.PI * 2;
  const rx = Math.cos(a) * (20 + (i % 3) * 4);
  const rz = Math.sin(a) * (17 + (i % 3) * 4);
  if (rz > 9 && Math.abs(rx) < 16) continue;
  if (i % 3 === 0) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9 + (i % 2) * 0.6, 0), rockMat);
    rock.position.set(rx, 0.5, rz); rock.castShadow = true;
    scene.add(rock);
  } else {
    const tree = new THREE.Mesh(new THREE.ConeGeometry(1.4 + (i % 2) * 0.4, 4.0 + (i % 3), 6), treeMat);
    tree.position.set(rx, 2.0, rz); tree.castShadow = true;
    scene.add(tree);
  }
}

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
// Maison principale (zone Nord-Ouest)
const houseGroup = new THREE.
