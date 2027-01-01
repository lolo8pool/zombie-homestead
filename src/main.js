import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const BASE = import.meta.env.BASE_URL || '/';
const SAVE_KEY = 'zh_vite_3d_v6';

const ART = [
  { key: 'homestead', label: 'Homestead', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20.jpeg` },
  { key: 'map', label: 'Carte', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20 (1).jpeg` },
  { key: 'armory', label: 'Armurerie', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20 (2).jpeg` },
  { key: 'missions', label: 'Missions', file: `${BASE}Gemini_Generated_Image_9b8fc136f69aea20 (3).jpeg` }
];

const BUILD_COSTS = {
  plot:   { gold: 45,  scrap: 0,  label: 'Parcelle',     refundGold: 20, refundScrap: 0 },
  farm:   { gold: 110, scrap: 10, label: 'Enclos',       refundGold: 50, refundScrap: 4 },
  turret: { gold: 90,  scrap: 15, label: 'Mitrailleuse', refundGold: 40, refundScrap: 6 },
  market: { gold: 120, scrap: 20, label: 'Marché',       refundGold: 60, refundScrap: 8 },
  bakery: { gold: 140, scrap: 25, label: 'Boulangerie',  refundGold: 70, refundScrap: 10 },
};

const ROLE_LABELS = {
  garden: '🌱 Jardinier',
  farm:   '🐄 Éleveur',
  guard:  '🛡️ Garde',
};

// ================= GRENIER, CULTURES & PRODUITS (Étape 2) =================
const CROPS = {
  salades:  { label: 'Salades',         icon: '🥬', grow: 30,  yield: 6, price: 4,  food: 1 },
  carottes: { label: 'Carottes',        icon: '🥕', grow: 45,  yield: 5, price: 5,  food: 1 },
  tomates:  { label: 'Tomates',         icon: '🍅', grow: 60,  yield: 5, price: 11, food: 1 },
  pdt:      { label: 'Pommes de terre', icon: '🥔', grow: 75,  yield: 6, price: 6,  food: 1 },
  mais:     { label: 'Maïs',            icon: '🌽', grow: 60,  yield: 6, price: 7,  food: 1 },
  ble:      { label: 'Blé',             icon: '🌾', grow: 90,  yield: 8, price: 5,  food: 0 },
  orge:     { label: 'Orge',            icon: '🌾', grow: 75,  yield: 7, price: 5,  food: 0 },
  courges:  { label: 'Courges',         icon: '🎃', grow: 100, yield: 5, price: 9,  food: 2 },
};
const PRODUCTS = {
  oeufs:   { label: 'Œufs',    icon: '🥚', price: 6,  food: 1 },
  laine:   { label: 'Laine',   icon: '🧶', price: 14, food: 0 },
  lait:    { label: 'Lait',    icon: '🥛', price: 8,  food: 1 },
  viande:  { label: 'Viande',  icon: '🍖', price: 16, food: 3 },
  pain:    { label: 'Pain',    icon: '🍞', price: 9,  food: 2 },
  fumier:  { label: 'Fumier',  icon: '💩', price: 3,  food: 0 },
  poisson: { label: 'Poisson', icon: '🐟', price: 12, food: 2 },
};
const ITEM_DEFS = {
  ...Object.fromEntries(Object.entries(CROPS).map(([k, v]) => [k, { label: v.label, icon: v.icon, price: v.price, food: v.food }])),
  ...PRODUCTS,
};
const defaultStock = () => ({ salades: 0, carottes: 4, tomates: 0, pdt: 0, mais: 2, ble: 0, orge: 0, courges: 0, oeufs: 0, laine: 0, lait: 0, viande: 0, pain: 0, fumier: 0, poisson: 0 });
const defaultSeeds = () => ({ salades: 99, carottes: 2, tomates: 2, pdt: 2, mais: 2, ble: 3, orge: 3, courges: 1 });

function foodPoints() {
  return Object.entries(S.stock || {}).reduce((t, [k, q]) => t + (ITEM_DEFS[k]?.food || 0) * q, 0);
}
function consumeFoodPoint() {
  const order = ['salades', 'carottes', 'tomates', 'pdt', 'mais', 'oeufs', 'lait', 'courges', 'poisson', 'pain', 'viande'];
  for (const k of order) { if ((S.stock[k] || 0) > 0) { S.stock[k]--; return k; } }
  return null;
}
function hasMarket() { return S.customBuildings.some(b => b.kind === 'market'); }
function sellPrice(k) {
  const base = ITEM_DEFS[k]?.price || 0;
  return hasMarket() ? base : Math.max(1, Math.floor(base * 0.7));
}

// ================= UI =================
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
      <div class="pill">🪙 <span id="gold">160</span></div>
      <div class="pill">🥕 <span id="food">3</span></div>
      <div class="pill">⚙️ <span id="scrap">15</span></div>
      <div class="pill">❤️ <span id="hp">100</span>/100</div>
      <div class="pill">🛡️ <span id="def">100</span></div>
      <div class="pill">📅 Jour <span id="day">1</span></div>
      <div class="pill" style="color:#ffd28a;border-color:#7d5a2e;">⏳ Attaque 19h00 — dans <span id="countdown">--:--:--</span></div>
      <div class="pill" style="color:#ff9b9b;border-color:#7d3a3a;">🧟 Vague <span id="wave">1</span> (<span id="zCount">0</span>)</div>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      <button id="buildToggleBtn" class="btn btn-b">🏗 Mode Création</button>
      <button id="waveBtn" class="btn btn-r">🧟 Attaque test</button>
      <button id="eatBtn" class="btn btn-g">Manger (Grenier → +25❤️)</button>
      <button id="repairBtn" class="btn">Réparer (-25🪙 → +50🛡️)</button>
      <button id="resetBtn" class="btn">Reset</button>
    </div>
  </div>

  <!-- Onglets -->
  <div style="position:fixed;top:56px;left:12px;z-index:22;display:flex;gap:6px;flex-wrap:wrap;">
    <button class="tab active" data-focus="all">Tableau de bord</button>
    <button class="tab" data-focus="house">Maison</button>
    <button class="tab" data-focus="armory">Armurerie</button>
    <button class="tab" data-focus="plots">Potager</button>
    <button class="tab" data-focus="farm">Élevage</button>
    <button class="tab" data-focus="grenier">🧺 Grenier</button>
    <button class="tab" data-focus="team">👥 Habitants</button>
  </div>

  <!-- Palette Mode Création -->
  <div id="buildBar" style="position:fixed;top:94px;left:12px;z-index:24;display:none;gap:6px;flex-wrap:wrap;align-items:center;background:rgba(18,26,20,.94);border:1px solid #6382a6;border-radius:10px;padding:7px 10px;">
    <button class="build-item active" data-build="plot">🌱 Parcelle (45🪙)</button>
    <button class="build-item" data-build="farm">🐄 Enclos (110🪙, 10⚙️)</button>
    <button class="build-item" data-build="turret">🔫 Mitrailleuse (90🪙, 15⚙️)</button>
    <button class="build-item" data-build="market">🏪 Marché (120🪙, 20⚙️)</button>
    <button class="build-item" data-build="bakery">🍞 Boulangerie (140🪙, 25⚙️)</button>
    <button id="rotateBuildBtn" class="btn" style="padding:5px 9px;font-size:11px;">↻ Pivoter (R)</button>
    <span style="font-size:11px;color:#b8cde0;">Clic sur le camp pour poser • Échap pour quitter</span>
  </div>

  <!-- Journal -->
  <div id="rightPanel" style="position:fixed;top:56px;right:12px;bottom:72px;width:230px;z-index:20;background:rgba(16,22,17,.88);border:1px solid #4d5943;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:8px;font-size:11px;backdrop-filter:blur(4px);">
    <div style="font-weight:800;color:#f2be5c;border-bottom:1px solid #3c4635;padding-bottom:6px;">Journal du camp [Vigilants]</div>
    <div id="campLog" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;color:#d6dccb;"></div>
  </div>

  <!-- Inspecteur -->
  <div id="inspector" style="position:fixed;left:12px;bottom:12px;z-index:22;background:rgba(16,22,17,.94);border:1px solid #59664d;border-radius:10px;padding:10px 12px;min-width:270px;max-width:390px;font-size:12px;">
    <div id="inspTitle" style="font-weight:800;color:#f2be5c;margin-bottom:3px;">Homestead</div>
    <div id="inspDesc" style="color:#d4dac9;margin-bottom:6px;">Clique sur un bâtiment, une parcelle, un enclos, un habitant ou l'onglet Habitants.</div>
    <div id="inspActions" style="display:flex;flex-wrap:wrap;gap:6px;max-height:220px;overflow-y:auto;padding-right:2px;"></div>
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
    .btn-b{background:#3c6e9c;color:#fff;}
    .tab{background:rgba(20,27,21,.88);color:#cbd1c0;border:1px solid #4c5742;border-radius:7px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer;}
    .tab.active{background:#3a4732;color:#f2be5c;border-color:#d9822b;}
    .build-item{background:rgba(24,33,27,.95);color:#dce5de;border:1px solid #4e6658;border-radius:7px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;}
    .build-item.active{background:#2d5a43;color:#fff;border-color:#74e0a3;}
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
addLog('Alex_Gardien', 'Camp prêt : tes habitants travaillent selon leur rôle.');
addLog('Léa_Botaniste', 'Clique sur un habitant ou l’onglet Habitants pour changer son métier.');

// Galerie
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
const defaultFarm = () => ({ level: 1, penLv: 1, sheep: 1, pigs: 0, cows: 0, horses: 0, chickens: 0, progress: 0, prod: { poule: 0, mouton: 0, cochon: 0, vache: 0, cheval: 0 }, alert: '' });
const defaultPlots = () => ([
  { state: 'growing', progress: 0.35, sizeLv: 1, unlocked: true,  crop: 'carottes', fertilized: false },
  { state: 'empty',   progress: 0,    sizeLv: 1, unlocked: false, crop: 'carottes', fertilized: false },
  { state: 'empty',   progress: 0,    sizeLv: 1, unlocked: false, crop: 'carottes', fertilized: false },
  { state: 'empty',   progress: 0,    sizeLv: 1, unlocked: false, crop: 'carottes', fertilized: false },
]);
const defaultSurvivors = () => ([
  { id: 'joe',   name: 'Joe',   role: 'guard',  modelIdx: 0 },
  { id: 'lea',   name: 'Léa',   role: 'garden', modelIdx: 4 },
  { id: 'marc',  name: 'Marc',  role: 'farm',   modelIdx: 1 },
  { id: 'alex',  name: 'Alex',  role: 'guard',  modelIdx: 2 },
  { id: 'sara',  name: 'Sara',  role: 'guard',  modelIdx: 5 },
  { id: 'tom',   name: 'Tom',   role: 'guard',  modelIdx: 3 },
]);
const defaultState = () => ({
  gold: 160, food: 3, scrap: 15, hp: 100, def: 100,
  wave: 1, campLv: 1, houseLv: 1, turretLv: 1, gunLv: 1,
  day: 1, lastAttack: null, pendingDaily: null,
  plots: defaultPlots(),
  farm: defaultFarm(),
  stock: defaultStock(),
  seeds: defaultSeeds(),
  survivors: defaultSurvivors(),
  customBuildings: []
});

let S;
try {
  S = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null') || defaultState();
  if (!Array.isArray(S.plots) || S.plots.length !== 4) S.plots = defaultPlots();
  if (!S.farm) S.farm = defaultFarm();
  else S.farm = { ...defaultFarm(), ...S.farm };
  if (!S.campLv) S.campLv = 1;
  if (!Array.isArray(S.survivors) || !S.survivors.length) S.survivors = defaultSurvivors();
  if (!Array.isArray(S.customBuildings)) S.customBuildings = [];
  if (!S.day) S.day = 1;
  if (S.lastAttack === undefined) S.lastAttack = null;
  if (S.pendingDaily === undefined) S.pendingDaily = null;
  if (!S.stock) S.stock = defaultStock(); else S.stock = { ...defaultStock(), ...S.stock };
  if (!S.seeds) S.seeds = defaultSeeds(); else S.seeds = { ...defaultSeeds(), ...S.seeds };
  if (S.food > 0) { S.stock.carottes += S.food; S.food = 0; }
  S.plots.forEach(p => { if (!p.crop) p.crop = 'carottes'; if (p.fertilized === undefined) p.fertilized = false; });
  S.customBuildings.forEach(b => { if (b.kind === 'plot' && !b.crop) b.crop = 'salades'; });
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

// ================= DÉCOR =================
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

const buildGround = new THREE.Mesh(
  new THREE.PlaneGeometry(34, 28),
  new THREE.MeshBasicMaterial({ visible: false })
);
buildGround.rotation.x = -Math.PI / 2;
buildGround.position.y = 0.05;
scene.add(buildGround);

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

// ================= GLB + CACHE =================
const pickables = [];
const tag = (obj, kind, extra = {}) => {
  obj.traverse(c => { c.userData = { kind, ...extra }; });
  if (!pickables.includes(obj)) pickables.push(obj);
};

const gltfLoader = new GLTFLoader();
const glbCache = new Map();

function loadCachedGlb(url, onReady) {
  const key = encodeURI(url);
  if (glbCache.has(key)) {
    const cached = glbCache.get(key);
    if (cached === 'loading') return;
    onReady(cached.clone(true));
    return;
  }
  glbCache.set(key, 'loading');
  gltfLoader.load(
    key,
    (gltf) => {
      const root = gltf.scene;
      root.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
      glbCache.set(key, root);
      onReady(root.clone(true));
    },
    undefined,
    () => { glbCache.delete(key); }
  );
}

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
  loadCachedGlb(url, (model) => {
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    box.getSize(size);
    const ratio = Math.max(size.x, size.z) / Math.max(0.01, size.y);
    if (ratio > 6.5) return; // garde-fou contre modèles écrasés/bunkers
    parent.remove(fallbackMesh);
    fitModel(model, targetSize, yOffset, rotY);
    parent.add(model);
    tag(parent, parent.userData.kind, parent.userData.extra);
  });
}

// ================= NATURE =================
const NATURE_DIR = `${BASE}assets/nature/`;
const NATURE_TREES = [`${NATURE_DIR}Dead Tree.glb`];
const NATURE_BUSHES = [`${NATURE_DIR}Bush.glb`, `${NATURE_DIR}Bush with Flowers.glb`, `${NATURE_DIR}Fern.glb`];
const NATURE_ROCKS = [`${NATURE_DIR}Pebble Round.glb`, `${NATURE_DIR}Pebble Square.glb`];
const NATURE_GRASS = [`${NATURE_DIR}Grass.glb`, `${NATURE_DIR}Grass Wispy.glb`, `${NATURE_DIR}Clover.glb`];

const treeMat = new THREE.MeshStandardMaterial({ color: 0x263d24, roughness: 0.9 });
const rockMat = new THREE.MeshStandardMaterial({ color: 0x565b53, roughness: 0.94 });

function placeNatureGlb(url, x, z, size, rotY, fallback) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  if (fallback) g.add(fallback);
  scene.add(g);
  loadCachedGlb(url, (model) => {
    if (fallback) g.remove(fallback);
    fitModel(model, size, 0, 0);
    g.add(model);
  });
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

function setUpgradeModel(parent, urls, targetSize, yOffset, rotY, maxAspect = 3.2) {
  const list = Array.isArray(urls) ? urls : [urls];
  const tryNext = (index) => {
    if (index >= list.length) return;
    const url = encodeURI(list[index]);
    gltfLoader.load(url, (gltf) => {
      const model = gltf.scene;
      model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
      fitModel(model, targetSize, yOffset, rotY);
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      box.getSize(size);
      const aspect = Math.max(size.x, size.z) / Math.max(0.01, size.y);
      if (aspect > maxAspect) return tryNext(index + 1);
      const old = parent.userData._glbModel;
      if (old) parent.remove(old);
      parent.userData._glbModel = model;
      parent.add(model);
      tag(parent, parent.userData.kind, parent.userData.extra);
    }, undefined, () => tryNext(index + 1));
  };
  tryNext(0);
}

// ================= BÂTIMENTS =================
const houseGroup = new THREE.Group();
houseGroup.position.set(-5.0, 0, -3.5);
houseGroup.userData = { kind: 'house' };
const houseFallback = new THREE.Group();
const hBody = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.4, 3.4), new THREE.MeshStandardMaterial({ color: 0x7c5a3c, roughness: 0.85 }));
hBody.position.y = 1.2; hBody.castShadow = true;
const hRoof = new THREE.Mesh(new THREE.ConeGeometry(3.3, 1.7, 4), new THREE.MeshStandardMaterial({ color: 0x5c3624 }));
hRoof.position.y = 3.2; hRoof.rotation.y = Math.PI / 4; hRoof.castShadow = true;
houseFallback.add(hBody, hRoof);
tryLoadGlb(`${BASE}assets/house.glb`, houseGroup, houseFallback, 5.4, 0, 0);
scene.add(houseGroup);
tag(houseGroup, 'house');

const armoryGroup = new THREE.Group();
armoryGroup.position.set(5.4, 0, -5.2);
armoryGroup.userData = { kind: 'armory' };
const armoryStand = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.25, 2.6), new THREE.MeshStandardMaterial({ color: 0x2f352a, roughness: 0.9 }));
armoryStand.position.y = 0.12; armoryStand.receiveShadow = true;
armoryGroup.add(armoryStand);
const armoryFallback = new THREE.Group();
const aBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.3, 1.8), new THREE.MeshStandardMaterial({ color: 0x4f5946, metalness: 0.4 }));
aBase.position.y = 0.65; aBase.castShadow = true;
armoryFallback.add(aBase);
tryLoadGlb(`${BASE}assets/armory.glb`, armoryGroup, armoryFallback, 2.2, 0.25, Math.PI / 2);
scene.add(armoryGroup);
tag(armoryGroup, 'armory');

const turrets = [];
[[-8.4, 5.2]].forEach(([x, z], idx) => {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.userData = { kind: 'turret', extra: { idx } };
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.5, 0.3, 12), postMat);
  pad.position.y = 0.15; pad.receiveShadow = true;
  g.add(pad);
  const fb = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 1.1, 8), new THREE.MeshStandardMaterial({ color: 0x525b49, metalness: 0.4 }));
  base.position.y = 0.7; base.castShadow = true;
  fb.add(base);
  tryLoadGlb(`${BASE}assets/turret.glb`, g, fb, 2.0, 0.3, 0);
  scene.add(g);
  tag(g, 'turret', { idx });
  turrets.push({ g, cooldown: 0 });
});

// ================= HABITANTS AUTONOMES =================
const survivorAgents = [];

function createRoleColor(role) {
  if (role === 'garden') return 0x67d96f;
  if (role === 'farm') return 0xf2c14e;
  return 0x5da9ff;
}

function buildSurvivors() {
  survivorAgents.forEach(a => scene.remove(a.group));
  survivorAgents.length = 0;

  S.survivors.forEach((data, i) => {
    const g = new THREE.Group();
    const angle = (i / S.survivors.length) * Math.PI * 2;
    g.position.set(1.2 + Math.cos(angle) * 2.4, 0, 5.2 + Math.sin(angle) * 2.0);
    g.userData = { kind: 'survivor', extra: { id: data.id } };

    const badge = new THREE.Mesh(
      new THREE.RingGeometry(0.38, 0.52, 16),
      new THREE.MeshBasicMaterial({ color: createRoleColor(data.role), side: THREE.DoubleSide })
    );
    badge.rotation.x = -Math.PI / 2;
    badge.position.y = 0.05;
    g.add(badge);

    const fb = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 1.4, 0.4),
      new THREE.MeshStandardMaterial({ color: createRoleColor(data.role) })
    );
    fb.position.y = 0.7; fb.castShadow = true;
    g.add(fb);

    const url = SURVIVOR_MODELS[data.modelIdx % SURVIVOR_MODELS.length];
    loadCachedGlb(url, (model) => {
      g.remove(fb);
      fitModel(model, 1.95, 0, 0);
      g.add(model);
      tag(g, 'survivor', { id: data.id });
    });

    scene.add(g);
    tag(g, 'survivor', { id: data.id });
    survivorAgents.push({
      data,
      group: g,
      badge,
      cd: Math.random() * 0.6,
      workTimer: 0,
      phase: Math.random() * 6,
      task: null
    });
  });
}
buildSurvivors();

function updateSurvivorBadge(data) {
  const agent = survivorAgents.find(a => a.data.id === data.id);
  if (agent) agent.badge.material.color.setHex(createRoleColor(data.role));
}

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
  loadCachedGlb(url, (model) => { fitModel(model, 3.6, 0, 0); vGroup.add(model); });
});

function applyVisualUpgrades(state) {
  if (!state) return;
  const houseLv = Math.max(1, Math.min(8, state.houseLv || 1));
  const armoryLv = Math.max(1, Math.min(6, state.gunLv || 1));
  const turretLv = Math.max(1, Math.min(4, state.turretLv || 1));

  if (houseGroup.userData._appliedLv !== houseLv) {
    houseGroup.userData._appliedLv = houseLv;
    setUpgradeModel(houseGroup, getVariantChain(HOUSE_MODELS, houseLv), 5.4, 0, 0, 2.6);
  }
  if (armoryGroup.userData._appliedLv !== armoryLv) {
    armoryGroup.userData._appliedLv = armoryLv;
    setUpgradeModel(armoryGroup, getVariantChain(ARMORY_MODELS, armoryLv), 2.2, 0.25, Math.PI / 2, 3.5);
  }
  turrets.forEach((t) => {
    const g = t.g;
    if (g && g.userData._appliedLv !== turretLv) {
      g.userData._appliedLv = turretLv;
      setUpgradeModel(g, getVariantChain(TURRET_MODELS, turretLv), 2.0, 0.3, 0, 3.5);
    }
  });
}

// ================= PARCELLES =================
const plotMeshes = [];
S.plots.forEach((p, i) => {
  const col = i % 2, row = Math.floor(i / 2);
  const g = new THREE.Group();
  g.position.set(-5.8 + col * 2.8, 0, 2.2 + row * 2.8);
  const soilMat = new THREE.MeshStandardMaterial({ color: p.unlocked ? 0x4b3523 : 0x2a3126 });
  const soil = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 1.85), soilMat);
  soil.position.y = 0.12; soil.receiveShadow = true;
  const plant = new THREE.Mesh(new THREE.SphereGeometry(0.45, 7, 6), new THREE.MeshStandardMaterial({ color: 0x6ab04c }));
  plant.position.y = 0.48; plant.scale.set(0.01, 0.01, 0.01);
  g.add(soil, plant);
  scene.add(g);
  tag(g, 'plot', { idx: i });
  plotMeshes.push({ g, soil, plant });
});

function refreshPlotVisuals() {
  S.plots.forEach((p, i) => {
    const pm = plotMeshes[i];
    if (!pm) return;
    const scale = 1 + ((p.sizeLv || 1) - 1) * 0.28;
    pm.soil.scale.set(scale, 1, scale);
    pm.soil.material.color.setHex(p.unlocked ? 0x4b3523 : 0x2a3126);
    pm.soil.material.transparent = !p.unlocked;
    pm.soil.material.opacity = p.unlocked ? 1 : 0.45;
  });
}
refreshPlotVisuals();

// ================= ÉLEVAGE =================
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
  new THREE.BoxGeometry(4.4, 0.14, 3.6),
  new THREE.MeshStandardMaterial({ color: 0x4a422c, roughness: 0.95 })
);
penFloor.position.y = 0.07; penFloor.receiveShadow = true;
farmGroup.add(penFloor);

const fenceMat = new THREE.MeshStandardMaterial({ color: 0x6e5136, roughness: 0.88 });
const penFences = new THREE.Group();
[
  [0, -1.75, 4.4, 0.18, 0],
  [0, 1.75, 4.4, 0.18, 0],
  [-2.15, 0, 3.5, 0.18, Math.PI / 2],
  [2.15, 0, 3.5, 0.18, Math.PI / 2],
].forEach(([x, z, len, thick, rot]) => {
  const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.65, thick), fenceMat);
  rail.position.set(x, 0.45, z); rail.rotation.y = rot; rail.castShadow = true;
  penFences.add(rail);
});
farmGroup.add(penFences);

const animalsMeshGroup = new THREE.Group();
farmGroup.add(animalsMeshGroup);
scene.add(farmGroup);
tag(farmGroup, 'farm');

function updatePenScale() {
  const sc = 1 + ((S.farm.penLv || 1) - 1) * 0.22;
  penFloor.scale.set(sc, 1, sc);
  penFences.scale.set(sc, 1, sc);
}

function rebuildAnimalsVisual() {
  updatePenScale();
  animalsMeshGroup.clear();
  const f = S.farm;
  const maxS = 2 + (f.penLv - 1) * 2;
  const maxP = 1 + (f.penLv - 1) * 2;
  const maxC = (f.penLv - 1) * 2;
  const maxH = (f.penLv - 1) * 1;
  const items = [
    ...Array.from({ length: Math.min(maxS, f.sheep) }, (_, i) => ({ url: ANIMAL_FILES.sheep, color: 0xe8e4d8, size: 1.05, x: -1.3 + (i % 3) * 0.85, z: -0.9 + Math.floor(i / 3) * 0.85 })),
    ...Array.from({ length: Math.min(maxP, f.pigs) }, (_, i) => ({ url: ANIMAL_FILES.pig, color: 0xd99188, size: 1.15, x: 0.7 + (i % 2) * 0.9, z: -0.8 + Math.floor(i / 2) * 0.9 })),
    ...Array.from({ length: Math.min(maxC, f.cows) }, (_, i) => ({ url: ANIMAL_FILES.cow, color: 0xd6d2c4, size: 1.5, x: -1.1 + i * 1.2, z: 0.95 })),
    ...Array.from({ length: Math.min(maxH, f.horses) }, (_, i) => ({ url: ANIMAL_FILES.horse, color: 0x8b6243, size: 1.6, x: -0.4 + i * 1.2, z: -0.1 })),
  ];

  items.forEach((sp, idx) => {
    const holder = new THREE.Group();
    holder.position.set(sp.x, 0.14, sp.z);
    holder.rotation.y = idx * 0.85;
    const fallback = new THREE.Mesh(
      new THREE.BoxGeometry(sp.size * 0.7, sp.size * 0.5, sp.size * 0.45),
      new THREE.MeshStandardMaterial({ color: sp.color, roughness: 0.85 })
    );
    fallback.position.y = sp.size * 0.25; fallback.castShadow = true;
    holder.add(fallback);
    loadCachedGlb(sp.url, (model) => {
      holder.remove(fallback);
      fitModel(model, sp.size, 0, 0);
      holder.add(model);
    });
    animalsMeshGroup.add(holder);
  });
}
rebuildAnimalsVisual();

// ================= STRUCTURES PERSONNALISÉES =================
const customRuntime = new Map();

function removePickableTree(obj) {
  const idx = pickables.indexOf(obj);
  if (idx !== -1) pickables.splice(idx, 1);
}

function buildCustomVisual(data) {
  const g = new THREE.Group();
  g.position.set(data.x, 0, data.z);
  g.rotation.y = data.rotY || 0;
  let plant = null;

  if (data.kind === 'plot') {
    const soil = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 1.85), new THREE.MeshStandardMaterial({ color: 0x4b3523 }));
    soil.position.y = 0.12; soil.receiveShadow = true;
    plant = new THREE.Mesh(new THREE.SphereGeometry(0.45, 7, 6), new THREE.MeshStandardMaterial({ color: 0x6ab04c }));
    plant.position.y = 0.48; plant.scale.set(0.01, 0.01, 0.01);
    g.add(soil, plant);
  } else if (data.kind === 'farm') {
    const floor = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 3.2), new THREE.MeshStandardMaterial({ color: 0x4a422c, roughness: 0.95 }));
    floor.position.y = 0.07; floor.receiveShadow = true;
    g.add(floor);
    [
      [0, -1.55, 3.8, 0.16, 0],
      [0, 1.55, 3.8, 0.16, 0],
      [-1.85, 0, 3.1, 0.16, Math.PI / 2],
      [1.85, 0, 3.1, 0.16, Math.PI / 2],
    ].forEach(([x, z, len, thick, rot]) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.55, thick), fenceMat);
      rail.position.set(x, 0.4, z); rail.rotation.y = rot; rail.castShadow = true;
      g.add(rail);
    });
    const fb = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.65, 0.8), new THREE.MeshStandardMaterial({ color: 0xe8e4d8 }));
    fb.position.set(-0.6, 0.45, 0); fb.castShadow = true;
    g.add(fb);
    loadCachedGlb(ANIMAL_FILES.sheep, (m) => { g.remove(fb); fitModel(m, 1.15, 0.14, 0); g.add(m); tag(g, 'custom', { id: data.id }); });
  } else if (data.kind === 'turret') {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 0.28, 12), postMat);
    pad.position.y = 0.14; pad.receiveShadow = true;
    g.add(pad);
    const fb = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.8, 1.1, 8), new THREE.MeshStandardMaterial({ color: 0x525b49, metalness: 0.4 }));
    fb.position.y = 0.7; fb.castShadow = true;
    g.add(fb);
    loadCachedGlb(`${BASE}assets/turret.glb`, (m) => { g.remove(fb); fitModel(m, 2.0, 0.28, 0); g.add(m); tag(g, 'custom', { id: data.id }); });
  } else if (data.kind === 'market') {
    const stall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, 1.6), new THREE.MeshStandardMaterial({ color: 0x8a6844, roughness: 0.9 }));
    stall.position.y = 0.55; stall.castShadow = true;
    const awning = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 2.1), new THREE.MeshStandardMaterial({ color: 0xb8452e, roughness: 0.8 }));
    awning.position.y = 1.75; awning.rotation.z = 0.08; awning.castShadow = true;
    const post1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.12), postMat); post1.position.set(-1.25, 0.9, 0.9);
    const post2 = post1.clone(); post2.position.x = 1.25;
    g.add(stall, awning, post1, post2);
  } else if (data.kind === 'bakery') {
    const bodyB = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.7, 2.0), new THREE.MeshStandardMaterial({ color: 0x9c7a54, roughness: 0.9 }));
    bodyB.position.y = 0.85; bodyB.castShadow = true;
    const roofB = new THREE.Mesh(new THREE.ConeGeometry(2.0, 0.9, 4), new THREE.MeshStandardMaterial({ color: 0x6e4630 }));
    roofB.position.y = 2.15; roofB.rotation.y = Math.PI / 4; roofB.castShadow = true;
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.0, 0.4), new THREE.MeshStandardMaterial({ color: 0x5c5650 }));
    chimney.position.set(0.7, 2.4, 0.4); chimney.castShadow = true;
    g.add(bodyB, roofB, chimney);
  }

  scene.add(g);
  tag(g, 'custom', { id: data.id });
  customRuntime.set(data.id, { data, group: g, plant, cooldown: 0 });
}

function rebuildCustomBuildings() {
  customRuntime.forEach(({ group }) => {
    scene.remove(group);
    removePickableTree(group);
  });
  customRuntime.clear();
  S.customBuildings.forEach(buildCustomVisual);
}
rebuildCustomBuildings();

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
  loadCachedGlb(zUrl, (model) => {
    fitModel(model, 2.1, 0, 0);
    m.remove(body);
    m.add(model);
  });

  zombies.push({ mesh: m, hp: 30 + S.wave * 14, speed: 1.4 + Math.min(2.2, S.wave * 0.12), atkCd: 0, phase: Math.random() * 6 });
}

function queueWave() {
  spawnQueue = Math.min(24, 2 + S.wave * 2);
  spawnTimer = 0;
  addLog('Système', `Vague ${S.wave} lancée (${spawnQueue} zombies).`);
}

function fireTracer(from, to, color = 0xffd166) {
  if (tracers.length > 40) return;
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([from, to]), new THREE.LineBasicMaterial({ color }));
  scene.add(line);
  tracers.push({ line, life: 0.12 });
}

// ================= ATTAQUE QUOTIDIENNE 19H00 (Étape 1) =================
const ATTACK_HOUR = 19;
let dailyAttackInProgress = false;
let dailyAttackDate = null;

function dayStr(d) {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function nextAttackMoment() {
  const now = new Date();
  const today19 = new Date(now);
  today19.setHours(ATTACK_HOUR, 0, 0, 0);
  if (now < today19) return today19;
  if (S.lastAttack !== dayStr(now)) return today19; // attaque du jour pas encore faite : imminente
  const t = new Date(today19);
  t.setDate(t.getDate() + 1);
  return t;
}

function checkDailyAttack() {
  const now = new Date();
  const today19 = new Date(now);
  today19.setHours(ATTACK_HOUR, 0, 0, 0);
  if (now >= today19 && S.lastAttack !== dayStr(now) && !dailyAttackInProgress && zombies.length === 0 && spawnQueue === 0) {
    dailyAttackInProgress = true;
    dailyAttackDate = dayStr(now);
    S.pendingDaily = dailyAttackDate;
    save();
    addLog('Système', `🧟 19h00 ! L'attaque du Jour ${S.day} commence !`);
    queueWave();
  }
}
setInterval(checkDailyAttack, 1000);

function simulateMissedAttack() {
  // Une attaque subie pendant l'absence : jamais de game over, le camp garde au moins 25 PV (règle Lovable validée).
  const dmg = 12 + S.wave * 2;
  if (S.def >= dmg) {
    S.def -= dmg;
    S.gold += 40;
    S.scrap += 4;
    return 'repelled';
  }
  const over = dmg - S.def;
  S.def = 0;
  S.hp -= over;
  if (S.hp <= 0) {
    S.hp = 25;
    S.gold -= Math.floor(S.gold * 0.2);
    S.food -= Math.floor(S.food * 0.2);
    return 'pillaged';
  }
  return 'repelled';
}

function initDailySystem() {
  // Attaque interrompue par une fermeture de page : elle est comptée comme tenue.
  if (S.pendingDaily && S.lastAttack !== S.pendingDaily) {
    S.lastAttack = S.pendingDaily;
    S.pendingDaily = null;
    S.day++;
    save();
    addLog('Système', 'Le camp a tenu pendant ton absence (attaque interrompue comptée).');
  }
  // Dernier jour d'attaque échu : aujourd'hui si 19h est passé, sinon hier.
  const now = new Date();
  const due = new Date(now);
  if (now.getHours() < ATTACK_HOUR) due.setDate(due.getDate() - 1);
  if (S.lastAttack === null) {
    // Première partie : on ne rattrape rien, la première attaque sera celle du prochain 19h00.
    const start = new Date(due);
    start.setDate(start.getDate() - 1);
    S.lastAttack = (now.getHours() >= ATTACK_HOUR) ? dayStr(start) : dayStr(due);
    save();
  } else {
    const owedTotal = Math.round((Date.parse(dayStr(due)) - Date.parse(S.lastAttack)) / 86400000);
    if (owedTotal > 0) {
      const owed = Math.min(7, owedTotal);
      let repelled = 0, pillaged = 0;
      for (let i = 0; i < owed; i++) {
        const r = simulateMissedAttack();
        if (r === 'pillaged') pillaged++; else repelled++;
        S.wave++;
      }
      S.day += owed;
      S.lastAttack = dayStr(due);
      save();
      addLog('Système', `Pendant ton absence : ${owed} attaque(s) du soir — ${repelled} repoussée(s), ${pillaged} avec pillage. Le camp tient toujours.`);
    }
  }
  checkDailyAttack();
}

// ================= MODE CRÉATION =================
let buildMode = false;
let buildKind = 'plot';
let buildRotY = 0;
let buildGhostPos = null;
let buildValid = false;

const ghostMat = new THREE.MeshBasicMaterial({ color: 0x4dff88, wireframe: true, transparent: true, opacity: 0.9 });
const ghostMesh = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.3, 2.2), ghostMat);
ghostMesh.visible = false;
scene.add(ghostMesh);

function snapVal(v) { return Math.round(v / 1.5) * 1.5; }

function canPlaceAt(x, z, kind) {
  const maxX = 9.8 + (S.campLv - 1) * 2.5;
  const maxZ = 8.2 + (S.campLv - 1) * 2.0;
  if (Math.abs(x) > maxX || Math.abs(z) > maxZ) return false;
  if (Math.abs(x - 1.2) < 2.0 && z > -1 && z < 9.5) return false;
  const minDist = kind === 'farm' ? 3.8 : 2.0;
  const fixed = [
    houseGroup.position,
    armoryGroup.position,
    farmGroup.position,
    ...turrets.map(t => t.g.position),
    ...S.customBuildings.map(b => new THREE.Vector3(b.x, 0, b.z)),
  ];
  return fixed.every(p => Math.hypot(p.x - x, p.z - z) >= minDist);
}

function setBuildMode(active) {
  buildMode = active;
  document.getElementById('buildBar').style.display = active ? 'flex' : 'none';
  document.getElementById('buildToggleBtn').classList.toggle('active', active);
  ghostMesh.visible = active;
  if (!active) buildGhostPos = null;
}

document.getElementById('buildToggleBtn').onclick = () => setBuildMode(!buildMode);
document.getElementById('rotateBuildBtn').onclick = () => {
  buildRotY = (buildRotY + Math.PI / 2) % (Math.PI * 2);
  ghostMesh.rotation.y = buildRotY;
};
document.querySelectorAll('.build-item').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.build-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buildKind = btn.dataset.build;
    const s = buildKind === 'farm' ? 3.6 : 2.1;
    ghostMesh.scale.set(s / 2.2, 1, s / 2.2);
  };
});

window.addEventListener('keydown', (e) => {
  if (!buildMode) return;
  if (e.key === 'Escape') setBuildMode(false);
  if (e.key.toLowerCase() === 'r') {
    buildRotY = (buildRotY + Math.PI / 2) % (Math.PI * 2);
    ghostMesh.rotation.y = buildRotY;
  }
});

// ================= RAYCASTING =================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let down = { x: 0, y: 0 };

renderer.domElement.addEventListener('pointermove', (e) => {
  if (!buildMode) return;
  const r = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObject(buildGround)[0];
  if (!hit) { ghostMesh.visible = false; buildGhostPos = null; return; }
  const x = snapVal(hit.point.x);
  const z = snapVal(hit.point.z);
  buildGhostPos = { x, z };
  buildValid = canPlaceAt(x, z, buildKind);
  ghostMesh.position.set(x, 0.7, z);
  ghostMesh.rotation.y = buildRotY;
  ghostMat.color.setHex(buildValid ? 0x4dff88 : 0xff4d4d);
  ghostMesh.visible = true;
});

renderer.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
renderer.domElement.addEventListener('pointerup', e => {
  if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
  const r = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  if (buildMode) {
    if (!buildGhostPos || !buildValid) {
      addLog('Création', 'Emplacement invalide ou hors du camp.');
      return;
    }
    const cost = BUILD_COSTS[buildKind];
    if (S.gold < cost.gold || S.scrap < cost.scrap) {
      addLog('Création', `Ressources insuffisantes (${cost.gold}🪙, ${cost.scrap}⚙️).`);
      return;
    }
    S.gold -= cost.gold;
    S.scrap -= cost.scrap;
    const item = {
      id: `${buildKind}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      kind: buildKind,
      x: buildGhostPos.x,
      z: buildGhostPos.z,
      rotY: buildRotY,
      state: buildKind === 'plot' ? 'growing' : 'active',
      progress: 0.1,
      crop: 'salades',
    };
    S.customBuildings.push(item);
    buildCustomVisual(item);
    save();
    addLog('Création', `${cost.label} posé (-${cost.gold}🪙${cost.scrap ? `, -${cost.scrap}⚙️` : ''}).`);
    return;
  }

  const zHits = raycaster.intersectObjects(zombies.map(z => z.mesh), true);
  if (zHits.length) {
    const hit = zHits[0].object;
    const z = zombies.find(item => item.mesh === hit || item.mesh.children.includes(hit) || hit.parent === item.mesh);
    if (z) {
      const shooter = survivorAgents[0]?.group || houseGroup;
      z.hp -= 18 + S.gunLv * 12;
      fireTracer(shooter.position.clone().add(new THREE.Vector3(0, 1.3, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xff6b6b);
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

function openGrenierInspector() {
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  title.textContent = '🧺 Grenier du village';
  desc.textContent = `Nourriture totale : ${foodPoints()} points • ${hasMarket() ? 'Marché construit : vente au plein prix.' : 'Vente directe à -30 % (construis un Marché pour le plein prix).'}`;
  acts.innerHTML = '';

  Object.keys(ITEM_DEFS).forEach(k => {
    const q = S.stock[k] || 0;
    if (q <= 0) return;
    const def = ITEM_DEFS[k];
    const row = document.createElement('div');
    row.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);padding:4px 6px;border-radius:6px;';
    const name = document.createElement('span');
    name.textContent = `${def.icon} ${def.label} × ${q}${def.food ? ` (${def.food}🍽)` : ''} — ${sellPrice(k)}🪙/u`;
    name.style.fontSize = '11px';
    row.appendChild(name);
    const btns = document.createElement('div');
    btns.style.cssText = 'display:flex;gap:4px;';
    const sell = (n) => {
      const qty = Math.min(n, S.stock[k] || 0);
      if (qty <= 0) return;
      S.stock[k] -= qty;
      S.gold += qty * sellPrice(k);
      save();
      addLog('Grenier', `Vente : ${qty} × ${def.label} (+${qty * sellPrice(k)}🪙)`);
      openGrenierInspector();
    };
    const b1 = document.createElement('button');
    b1.className = 'btn'; b1.style.cssText = 'padding:3px 6px;font-size:10px;'; b1.textContent = 'Vendre 1';
    b1.onclick = () => sell(1);
    const bAll = document.createElement('button');
    bAll.className = 'btn btn-g'; bAll.style.cssText = 'padding:3px 6px;font-size:10px;'; bAll.textContent = 'Tout';
    bAll.onclick = () => sell(S.stock[k] || 0);
    btns.appendChild(b1); btns.appendChild(bAll);
    row.appendChild(btns);
    acts.appendChild(row);
  });

  const seedRow = document.createElement('div');
  seedRow.style.cssText = 'width:100%;font-size:11px;color:#b8cde0;padding:4px 2px;';
  seedRow.textContent = '🌱 Graines : ' + Object.entries(CROPS).map(([k, c]) => `${c.icon} ${k === 'salades' ? '∞' : (S.seeds[k] || 0)}`).join(' • ');
  acts.appendChild(seedRow);
}

function openTeamInspector() {
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  title.textContent = '👥 Gestion des habitants';
  desc.textContent = 'Assigne chaque habitant au Jardin, à l’Élevage ou à la Défense.';
  acts.innerHTML = '';

  S.survivors.forEach(sv => {
    const row = document.createElement('div');
    row.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);padding:4px 6px;border-radius:6px;';
    const name = document.createElement('span');
    name.textContent = sv.name;
    name.style.fontWeight = '700';
    row.appendChild(name);

    const btns = document.createElement('div');
    btns.style.cssText = 'display:flex;gap:4px;';
    ['garden', 'farm', 'guard'].forEach(role => {
      const b = document.createElement('button');
      b.className = `btn ${sv.role === role ? (role === 'garden' ? 'btn-g' : role === 'guard' ? 'btn-b' : '') : ''}`;
      b.style.cssText = `padding:3px 6px;font-size:10px;opacity:${sv.role === role ? '1' : '0.55'};`;
      b.textContent = role === 'garden' ? '🌱' : role === 'farm' ? '🐄' : '🛡️';
      b.title = ROLE_LABELS[role];
      b.onclick = () => {
        sv.role = role;
        updateSurvivorBadge(sv);
        save();
        addLog('Équipe', `${sv.name} → ${ROLE_LABELS[role]}`);
        openTeamInspector();
      };
      btns.appendChild(b);
    });
    row.appendChild(btns);
    acts.appendChild(row);
  });
}

function openInspector(d) {
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  acts.innerHTML = '';

  if (d.kind === 'survivor') {
    const sv = S.survivors.find(x => x.id === d.id);
    if (!sv) return;
    title.textContent = `Habitant : ${sv.name}`;
    desc.textContent = `Rôle actuel : ${ROLE_LABELS[sv.role]}`;
    ['garden', 'farm', 'guard'].forEach(role => {
      acts.appendChild(mkBtn(ROLE_LABELS[role], () => {
        sv.role = role;
        updateSurvivorBadge(sv);
        save();
        addLog('Équipe', `${sv.name} assigné : ${ROLE_LABELS[role]}`);
        openInspector(d);
      }, sv.role === role ? 'btn-g' : ''));
    });
  } else if (d.kind === 'custom') {
    const b = S.customBuildings.find(x => x.id === d.id);
    if (!b) return;
    const cost = BUILD_COSTS[b.kind];
    title.textContent = `${cost.label} (ajouté)`;
    if (b.kind === 'plot') {
      const c = CROPS[b.crop] || CROPS.salades;
      desc.textContent = b.state === 'ready' ? `${c.icon} ${c.label} mûre(s) !` : `${c.icon} ${c.label} — Croissance ${Math.round((b.progress || 0) * 100)}%`;
      if (b.state === 'ready') {
        acts.appendChild(mkBtn(`Récolter (+${c.yield} ${c.icon} au Grenier)`, () => {
          S.stock[b.crop] = (S.stock[b.crop] || 0) + c.yield;
          S.seeds[b.crop] = (S.seeds[b.crop] || 0) + 1;
          let crop = b.crop;
          if ((S.seeds[crop] || 0) > 0) S.seeds[crop]--; else { crop = 'salades'; b.crop = crop; if ((S.seeds.salades || 0) > 0) S.seeds.salades--; }
          b.state = 'growing'; b.progress = 0.02; save(); openInspector(d);
        }, 'btn-g'));
      }
    } else if (b.kind === 'farm') {
      desc.textContent = `Production annexe • Cycle ${Math.round((b.progress || 0) * 100)}% (donne des 🥚 Œufs)`;
    } else if (b.kind === 'market') {
      desc.textContent = 'Ton étal de marché : les ventes du Grenier se font au plein prix, et le Marchand (métier) ajoutera +25 %.';
      acts.appendChild(mkBtn('🧺 Ouvrir le Grenier (vendre)', () => { openGrenierInspector(); }, 'btn-g'));
    } else if (b.kind === 'bakery') {
      desc.textContent = `Four en marche : 3 🌾 Blé → 2 🍞 Pain. Stock de blé : ${S.stock.ble || 0} • Pains au Grenier : ${S.stock.pain || 0}`;
    } else {
      desc.textContent = `Tourelle Niv.${S.turretLv} • Tire automatiquement.`;
    }
    acts.appendChild(mkBtn(`Retirer (+${cost.refundGold}🪙${cost.refundScrap ? ` +${cost.refundScrap}⚙️` : ''})`, () => {
      S.gold += cost.refundGold;
      S.scrap += cost.refundScrap;
      S.customBuildings = S.customBuildings.filter(x => x.id !== b.id);
      rebuildCustomBuildings();
      save();
      title.textContent = 'Homestead';
      desc.textContent = 'Structure retirée.';
      acts.innerHTML = '';
    }, 'btn-r'));
  } else if (d.kind === 'plot') {
    const p = S.plots[d.idx];
    const sz = p.sizeLv || 1;
    if (!p.unlocked) {
      title.textContent = `Parcelle #${d.idx + 1} (verrouillée)`;
      desc.textContent = 'Achète cette parcelle pour agrandir ton potager.';
      acts.appendChild(mkBtn('Débloquer (50🪙)', () => {
        if (S.gold < 50) return;
        S.gold -= 50; p.unlocked = true; refreshPlotVisuals(); save(); openInspector(d);
        addLog('Potager', `Parcelle #${d.idx + 1} débloquée !`);
      }, 'btn-b'));
      return;
    }
    title.textContent = `Parcelle #${d.idx + 1} (Taille Niv.${sz})`;
    const cropDef = CROPS[p.crop] || CROPS.carottes;
    desc.textContent = p.state === 'empty' ? 'Vide : choisis une culture (le Jardinier replante tout seul).' : p.state === 'ready' ? `${cropDef.icon} ${cropDef.label} mûre(s) !` : `${cropDef.icon} ${cropDef.label} — Croissance ${Math.round(p.progress * 100)}%${p.fertilized ? ' (engrais fumier : +50 %)' : ''}`;
    if (p.state === 'empty') {
      Object.entries(CROPS).forEach(([k, c]) => {
        acts.appendChild(mkBtn(`${c.icon} ${c.label} (${c.grow}s, +${c.yield * sz}) 🌱×${k === 'salades' ? '∞' : (S.seeds[k] || 0)}`, () => {
          if (plantBasePlot(p, k)) { addLog('Potager', `Planté : ${c.icon} ${c.label} sur la parcelle #${d.idx + 1}`); openInspector(d); }
        }, 'btn-g'));
      });
    }
    if (p.state === 'ready') {
      acts.appendChild(mkBtn(`Récolter (+${cropDef.yield * sz} ${cropDef.icon} au Grenier)`, () => {
        harvestBasePlot(p, sz, 'Potager');
        openInspector(d);
      }, 'btn-g'));
    }
    if (sz < 3) {
      const upGold = 65 * sz, upScrap = 5 * sz;
      acts.appendChild(mkBtn(`Agrandir (${upGold}🪙, ${upScrap}⚙️)`, () => {
        if (S.gold < upGold || S.scrap < upScrap) return;
        S.gold -= upGold; S.scrap -= upScrap; p.sizeLv = sz + 1;
        refreshPlotVisuals(); save(); openInspector(d);
        addLog('Potager', `Parcelle #${d.idx + 1} agrandie (Niv.${p.sizeLv}) !`);
      }, 'btn-b'));
    }
  } else if (d.kind === 'farm') {
    const f = S.farm;
    const penLv = f.penLv || 1;
    title.textContent = `Élevage (Enclos Niv.${penLv})`;
    desc.textContent = `🐔 ${f.chickens || 0} (🥚 Œufs, mange blé/maïs) • 🐑 ${f.sheep} (🧶 Laine + 🥛 Lait, mange orge) • 🐷 ${f.pigs} (🍖 Viande, mange carottes/pdt) • 🐄 ${f.cows} (🥛 Lait, mange orge) • 🐎 ${f.horses} (💩 Fumier, mange orge)${f.alert ? ` • ⚠️ Il manque ${f.alert}` : ''}`;
    acts.appendChild(mkBtn('+ Poule (25🪙)', () => { if (S.gold < 25) return; S.gold -= 25; f.chickens = (f.chickens || 0) + 1; save(); openInspector(d); addLog('Élevage', 'Une poule rejoint l\'enclos : des œufs en vue !'); }));
    acts.appendChild(mkBtn('+ Mouton (30🪙)', () => { if (S.gold < 30) return; S.gold -= 30; f.sheep++; save(); rebuildAnimalsVisual(); openInspector(d); }));
    acts.appendChild(mkBtn('+ Cochon (55🪙)', () => { if (S.gold < 55) return; S.gold -= 55; f.pigs++; save(); rebuildAnimalsVisual(); openInspector(d); }));
    if (penLv >= 2) {
      acts.appendChild(mkBtn('+ Vache (95🪙, 5⚙️)', () => { if (S.gold < 95 || S.scrap < 5) return; S.gold -= 95; S.scrap -= 5; f.cows++; save(); rebuildAnimalsVisual(); openInspector(d); }));
    }
    if (penLv >= 3) {
      acts.appendChild(mkBtn('+ Cheval (120🪙, 8⚙️)', () => { if (S.gold < 120 || S.scrap < 8) return; S.gold -= 120; S.scrap -= 8; f.horses++; save(); rebuildAnimalsVisual(); openInspector(d); }));
    }
    if (penLv < 3) {
      const pGold = 90 * penLv, pScrap = 10 * penLv;
      acts.appendChild(mkBtn(`Agrandir enclos (${pGold}🪙, ${pScrap}⚙️)`, () => {
        if (S.gold < pGold || S.scrap < pScrap) return;
        S.gold -= pGold; S.scrap -= pScrap; f.penLv = penLv + 1;
        save(); rebuildAnimalsVisual(); openInspector(d);
        addLog('Élevage', `Enclos agrandi au niveau ${f.penLv} !`);
      }, 'btn-b'));
    }
  } else if (d.kind === 'house') {
    title.textContent = `Maison Niv.${S.houseLv} • Camp Niv.${S.campLv}`;
    desc.textContent = 'Améliore la défense ou agrandis la zone de construction.';
    acts.appendChild(mkBtn(`Améliorer (${S.houseLv * 80}🪙, 10⚙️)`, () => {
      if (S.gold < S.houseLv * 80 || S.scrap < 10) return;
      S.gold -= S.houseLv * 80; S.scrap -= 10; S.houseLv++; S.def = Math.min(350, S.def + 45); save(); openInspector(d);
    }));
    if (S.campLv < 3) {
      const cGold = 120 * S.campLv, cScrap = 15 * S.campLv;
      acts.appendChild(mkBtn(`Agrandir le camp (${cGold}🪙, ${cScrap}⚙️)`, () => {
        if (S.gold < cGold || S.scrap < cScrap) return;
        S.gold -= cGold; S.scrap -= cScrap; S.campLv++; save(); openInspector(d);
        addLog('Camp', `Zone de construction agrandie (Niv.${S.campLv}) !`);
      }, 'btn-b'));
    }
  } else if (d.kind === 'turret') {
    title.textContent = `Tourelle #${d.idx + 1} Niv.${S.turretLv}`;
    desc.textContent = 'Cadence et dégâts accrus.';
    acts.appendChild(mkBtn(`Améliorer (${S.turretLv * 70}🪙, 12⚙️)`, () => {
      if (S.gold < S.turretLv * 70 || S.scrap < 12) return;
      S.gold -= S.turretLv * 70; S.scrap -= 12; S.turretLv++; save(); openInspector(d);
    }));
  } else if (d.kind === 'armory') {
    title.textContent = `Armurerie • Fusil Niv.${S.gunLv}`;
    desc.textContent = 'Augmente les dégâts de tes gardes et tes clics.';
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
    if (f === 'team') { openTeamInspector(); return; }
    if (f === 'grenier') { openGrenierInspector(); return; }
    if (f === 'house') { controls.target.set(-5, 1.5, -3.5); camera.position.set(6, 9, 8); }
    else if (f === 'armory') { controls.target.set(5.4, 1.2, -5.2); camera.position.set(14, 8, 5); }
    else if (f === 'plots') { controls.target.set(-4.4, 0.5, 3.6); camera.position.set(4, 10, 14); }
    else if (f === 'farm') { controls.target.set(6.2, 0.8, 2.5); camera.position.set(14, 8, 11); }
    else { controls.target.set(0, 1.2, 0); camera.position.set(22, 18, 24); }
  };
});

function syncHud() {
  document.getElementById('gold').textContent = S.gold;
  document.getElementById('food').textContent = foodPoints();
  document.getElementById('scrap').textContent = S.scrap;
  document.getElementById('hp').textContent = Math.round(S.hp);
  document.getElementById('def').textContent = Math.round(S.def);
  document.getElementById('wave').textContent = S.wave;
  document.getElementById('zCount').textContent = zombies.length;
  const dayEl = document.getElementById('day');
  if (dayEl) dayEl.textContent = S.day;
  const cdEl = document.getElementById('countdown');
  if (cdEl) {
    const ms = Math.max(0, nextAttackMoment() - new Date());
    const s = Math.floor(ms / 1000);
    const hh = String(Math.floor(s / 3600)).padStart(2, '0');
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    cdEl.textContent = `${hh}:${mm}:${ss}`;
  }

  S.plots.forEach((p, i) => {
    const pl = plotMeshes[i]?.plant;
    if (!pl) return;
    if (!p.unlocked || p.state === 'empty') pl.scale.set(0.01, 0.01, 0.01);
    else {
      const s = (0.45 + p.progress * 0.9) * (1 + ((p.sizeLv || 1) - 1) * 0.18);
      pl.scale.set(s, s * 0.8, s);
      pl.material.color.setHex(p.state === 'ready' ? 0xe6952e : 0x5da83c);
    }
  });
}

document.getElementById('waveBtn').onclick = queueWave;
document.getElementById('eatBtn').onclick = () => {
  const k = consumeFoodPoint();
  if (!k) { addLog('Camp', 'Le Grenier est vide : rien à manger !'); return; }
  S.hp = Math.min(100, S.hp + 25);
  if (S.hp > 0) window._gameOverLogged = false;
  save();
  addLog('Camp', `Repas pris au Grenier (${ITEM_DEFS[k].icon} ${ITEM_DEFS[k].label}) : +25❤️`);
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
  setBuildMode(false);
  save();
  applyVisualUpgrades(S);
  refreshPlotVisuals();
  rebuildAnimalsVisual();
  rebuildCustomBuildings();
  buildSurvivors();
  addLog('Système', 'Partie réinitialisée (Départ Niveau 1).');
};

// ================= IA + COLLISIONS HABITANTS =================
const OBSTACLES = [
  { x: houseGroup.position.x, z: houseGroup.position.z, r: 4.1 },
  { x: armoryGroup.position.x, z: armoryGroup.position.z, r: 2.3 },
  { x: farmGroup.position.x, z: farmGroup.position.z, r: 2.8 },
];

function applyAgentCollisions(pos) {
  pos.x = Math.max(-10.2, Math.min(10.2, pos.x));
  pos.z = Math.max(-8.2, Math.min(8.2, pos.z));
  for (const ob of OBSTACLES) {
    const dx = pos.x - ob.x;
    const dz = pos.z - ob.z;
    const d = Math.hypot(dx, dz);
    if (d < ob.r) {
      const nx = d > 0.001 ? dx / d : 1;
      const nz = d > 0.001 ? dz / d : 0;
      pos.x = ob.x + nx * ob.r;
      pos.z = ob.z + nz * ob.r;
    }
  }
}

function moveAgentToward(agent, tx, tz, speed, dt) {
  const dx = tx - agent.group.position.x;
  const dz = tz - agent.group.position.z;
  const d = Math.hypot(dx, dz);
  if (d > 0.25) {
    agent.group.position.x += (dx / d) * Math.min(d, speed * dt);
    agent.group.position.z += (dz / d) * Math.min(d, speed * dt);
    applyAgentCollisions(agent.group.position);
    agent.group.lookAt(tx, 0, tz);
    agent.phase += dt * 8;
    agent.group.position.y = Math.abs(Math.sin(agent.phase)) * 0.08;
    return false;
  }
  applyAgentCollisions(agent.group.position);
  agent.group.position.y = 0;
  return true;
}

function findGardenTask() {
  for (let i = 0; i < S.plots.length; i++) {
    const p = S.plots[i];
    if (p.unlocked && p.state === 'ready') {
      return { type: 'base', idx: i, action: 'harvest', pos: plotMeshes[i].g.position };
    }
  }
  for (const rt of customRuntime.values()) {
    if (rt.data.kind === 'plot' && rt.data.state === 'ready') {
      return { type: 'custom', id: rt.data.id, action: 'harvest', pos: rt.group.position };
    }
  }
  for (let i = 0; i < S.plots.length; i++) {
    const p = S.plots[i];
    if (p.unlocked && p.state === 'empty') {
      return { type: 'base', idx: i, action: 'plant', pos: plotMeshes[i].g.position };
    }
  }
  return null;
}

function harvestBasePlot(p, sz, authorName) {
  const c = CROPS[p.crop] || CROPS.carottes;
  let gain = c.yield * (sz || 1);
  if (p.fertilized) { gain = Math.round(gain * 1.5); p.fertilized = false; }
  S.stock[p.crop] = (S.stock[p.crop] || 0) + gain;
  S.seeds[p.crop] = (S.seeds[p.crop] || 0) + 1;
  p.state = 'empty'; p.progress = 0;
  save();
  addLog(authorName || 'Potager', `Récolte : +${gain} ${c.icon} ${c.label} au Grenier (+1 graine)`);
}
function plantBasePlot(p, cropKey) {
  let crop = cropKey || p.crop || 'carottes';
  if ((S.seeds[crop] || 0) <= 0) crop = 'salades';
  if ((S.seeds[crop] || 0) <= 0) return false;
  S.seeds[crop]--;
  p.crop = crop;
  p.state = 'growing'; p.progress = 0.02;
  if ((S.stock.fumier || 0) > 0) { S.stock.fumier--; p.fertilized = true; }
  save();
  return true;
}

function updateSurvivorsAI(dt) {
  let activeFarmers = 0;

  survivorAgents.forEach((agent, idx) => {
    const role = agent.data.role;
    agent.cd -= dt;

    if (role === 'garden') {
      if (!agent.task || (agent.task.type === 'base' && S.plots[agent.task.idx]?.state !== (agent.task.action === 'harvest' ? 'ready' : 'empty'))) {
        agent.task = findGardenTask();
      }
      if (agent.task) {
        const arrived = moveAgentToward(agent, agent.task.pos.x + 1.1, agent.task.pos.z + 1.1, 3.0, dt);
        if (arrived) {
          agent.workTimer += dt;
          if (agent.workTimer >= 0.7) {
            agent.workTimer = 0;
            if (agent.task.type === 'base') {
              const p = S.plots[agent.task.idx];
              if (agent.task.action === 'harvest' && p.state === 'ready') {
                harvestBasePlot(p, p.sizeLv || 1, agent.data.name);
              } else if (agent.task.action === 'plant' && p.state === 'empty') {
                if (plantBasePlot(p)) addLog(agent.data.name, `Plante auto #${agent.task.idx + 1} (${(CROPS[p.crop] || {}).icon || ''} ${p.crop})`);
              }
            } else if (agent.task.type === 'custom') {
              const b = S.customBuildings.find(x => x.id === agent.task.id);
              if (b && b.state === 'ready') {
                const c = CROPS[b.crop] || CROPS.salades;
                S.stock[b.crop] = (S.stock[b.crop] || 0) + c.yield;
                S.seeds[b.crop] = (S.seeds[b.crop] || 0) + 1;
                let crop = b.crop;
                if ((S.seeds[crop] || 0) > 0) { S.seeds[crop]--; } else { crop = 'salades'; b.crop = crop; if ((S.seeds.salades || 0) > 0) S.seeds.salades--; }
                b.state = 'growing'; b.progress = 0.02;
                save();
                addLog(agent.data.name, `Récolte auto (parcelle ajoutée) : +${c.yield} ${c.icon} au Grenier, replanté en ${crop}`);
              }
            }
            agent.task = null;
          }
        }
      } else {
        const px = -4.2 + Math.cos(performance.now() * 0.0007 + idx) * 2.1;
        const pz = 4.6 + Math.sin(performance.now() * 0.0007 + idx) * 1.4;
        moveAgentToward(agent, px, pz, 1.8, dt);
      }
    } else if (role === 'farm') {
      activeFarmers++;
      const t = performance.now() * 0.0009 + idx * 1.7;
      const fx = farmGroup.position.x + Math.cos(t) * 3.1;
      const fz = farmGroup.position.z + Math.sin(t) * 2.5;
      moveAgentToward(agent, fx, fz, 2.2, dt);
    } else {
      const gx = -1.5 + (idx % 3) * 2.5 + Math.sin(performance.now() * 0.0008 + idx) * 1.2;
      const gz = 6.2 + Math.cos(performance.now() * 0.0007 + idx) * 1.0;
      if (zombies.length) {
        const z = zombies[0];
        agent.group.lookAt(z.mesh.position.x, 0, z.mesh.position.z);
        if (agent.cd <= 0) {
          agent.cd = Math.max(0.42, 1.05 - S.gunLv * 0.1);
          z.hp -= 8 + S.gunLv * 5;
          fireTracer(agent.group.position.clone().add(new THREE.Vector3(0, 1.3, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffa94d);
        }
      } else {
        moveAgentToward(agent, gx, gz, 2.1, dt);
      }
    }
  });

  return activeFarmers;
}

// ================= BOUCLE PRINCIPALE =================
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
    if (spawnTimer <= 0) { spawnTimer = 0.4; spawnQueue--; spawnZombie(); }
  }

  S.plots.forEach(p => {
    if (p.unlocked && p.state === 'growing') {
      p.progress += dt / (CROPS[p.crop]?.grow || 45);
      if (p.progress >= 1) { p.progress = 1; p.state = 'ready'; }
    }
  });

  const activeFarmers = updateSurvivorsAI(dt);
  const farmBonus = 1 + activeFarmers * 0.35;

  // Élevage réel : chaque animal produit SA ressource au Grenier et mange une vraie ressource.
  const f = S.farm;
  if (!f.prod) f.prod = { poule: 0, mouton: 0, cochon: 0, vache: 0, cheval: 0 };
  const tryFeed = (options) => {
    for (const opt of options) {
      if (opt.every(([k, q]) => (S.stock[k] || 0) >= q)) {
        opt.forEach(([k, q]) => { S.stock[k] -= q; });
        return true;
      }
    }
    return false;
  };
  const prodTick = (key, count, periodSec, feedOptions, feedLabel, produce) => {
    if (count <= 0) return;
    f.prod[key] = (f.prod[key] || 0) + (dt * count * farmBonus) / periodSec;
    if (f.prod[key] >= 1) {
      f.prod[key] = 0;
      if (tryFeed(feedOptions)) {
        if (f.alert) { f.alert = ''; }
        produce();
        save();
      } else if (f.alert !== feedLabel) {
        f.alert = feedLabel;
        addLog('Élevage', `⚠️ Production en pause : il manque ${feedLabel} pour nourrir les animaux`);
      }
    }
  };
  prodTick('poule', f.chickens, 45, [[['ble', 1]], [['mais', 1]]], 'du blé ou du maïs', () => { S.stock.oeufs = (S.stock.oeufs || 0) + 1; });
  prodTick('mouton', f.sheep, 60, [[['orge', 1]]], "de l'orge", () => {
    S.stock.laine = (S.stock.laine || 0) + 1;
    f.prod.moutonEvents = (f.prod.moutonEvents || 0) + 1;
    if (f.prod.moutonEvents % 2 === 0) S.stock.lait = (S.stock.lait || 0) + 1;
  });
  prodTick('cochon', f.pigs, 90, [[['carottes', 1]], [['pdt', 1]]], 'des carottes ou des pommes de terre', () => { S.stock.viande = (S.stock.viande || 0) + 1; });
  prodTick('vache', f.cows, 90, [[['orge', 2]]], "de l'orge", () => { S.stock.lait = (S.stock.lait || 0) + 2; });
  prodTick('cheval', f.horses, 120, [[['orge', 1]]], "de l'orge", () => { S.stock.fumier = (S.stock.fumier || 0) + 1; });

  customRuntime.forEach((rt) => {
    const { data, group, plant } = rt;
    if (data.kind === 'plot') {
      if (data.state === 'growing') {
        data.progress = Math.min(1, (data.progress || 0) + dt / (CROPS[data.crop]?.grow || 45));
        if (data.progress >= 1) data.state = 'ready';
      }
      if (plant) {
        const s = 0.45 + (data.progress || 0) * 0.9;
        plant.scale.set(s, s * 0.8, s);
        plant.material.color.setHex(data.state === 'ready' ? 0xe6952e : 0x5da83c);
      }
    } else if (data.kind === 'farm') {
      data.progress = (data.progress || 0) + dt * 0.04 * farmBonus;
      if (data.progress >= 1) {
        data.progress = 0;
        S.stock.oeufs = (S.stock.oeufs || 0) + 1;
        save();
      }
    } else if (data.kind === 'bakery') {
      if ((S.stock.ble || 0) >= 3) {
        data.progress = (data.progress || 0) + dt / 20;
        if (data.progress >= 1) {
          data.progress = 0;
          S.stock.ble -= 3;
          S.stock.pain = (S.stock.pain || 0) + 2;
          save();
          addLog('Boulangerie', 'Fournée terminée : 3 🌾 Blé → 2 🍞 Pain au Grenier');
        }
      } else {
        data.progress = 0;
      }
    } else if (data.kind === 'turret') {
      rt.cooldown -= dt;
      if (zombies.length && rt.cooldown <= 0) {
        const z = zombies[0];
        group.lookAt(z.mesh.position.x, group.position.y, z.mesh.position.z);
        rt.cooldown = Math.max(0.32, 1.15 - S.turretLv * 0.15);
        z.hp -= 10 + S.turretLv * 8;
        fireTracer(group.position.clone().add(new THREE.Vector3(0, 1.5, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0)));
      }
    }
  });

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
  else if (hadZ) { hadZ = false; S.wave++; S.gold += 60; if (dailyAttackInProgress) { dailyAttackInProgress = false; S.lastAttack = dailyAttackDate; S.pendingDaily = null; S.day++; addLog('Système', `Attaque du soir repoussée ! +60🪙 — le Jour ${S.day} commence, les zombies reviendront à 19h00.`); } else { addLog('Système', `Vague repoussée ! +60🪙 (Vague ${S.wave}).`); } save(); }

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
initDailySystem();
requestAnimationFrame(loop);
