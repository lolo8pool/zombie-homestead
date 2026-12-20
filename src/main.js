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

const camera = new THREE.PerspectiveCamera(42, innerWidth
