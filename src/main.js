import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signOut, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';

const BASE = import.meta.env.BASE_URL || '/';
const SAVE_KEY = 'zh_vite_3d_v6';

const BUILD_COSTS = {
  plot:   { gold: 45,  scrap: 0,  label: 'Parcelle',     refundGold: 20, refundScrap: 0 },
  farm:   { gold: 110, scrap: 10, label: 'Enclos',       refundGold: 50, refundScrap: 4 },
  champ:  { gold: 180, scrap: 15, wood: 20, label: 'Grand Champ', icon: '🐴', refundGold: 90, refundScrap: 6, refundWood: 8 },
  turret: { gold: 90,  scrap: 15, label: 'Mitrailleuse', refundGold: 40, refundScrap: 6 },
  market: { gold: 120, scrap: 20, label: 'Marché',       refundGold: 60, refundScrap: 8 },
  bakery: { gold: 140, scrap: 25, label: 'Boulangerie',  refundGold: 70, refundScrap: 10 },
  cuisine:    { gold: 160, scrap: 0, label: 'Cuisine',    refundGold: 80, refundScrap: 0 },
  infirmary:  { gold: 170, scrap: 0, label: 'Infirmerie', refundGold: 85, refundScrap: 0 },
  chenil:     { gold: 150, scrap: 20, wood: 15, label: 'Chenil',      refundGold: 75, refundScrap: 8, refundWood: 6 },
  watchtower: { gold: 130, scrap: 25, wood: 30, label: 'Tour de guet', refundGold: 65, refundScrap: 10, refundWood: 12 },
  traps:      { gold: 40,  scrap: 8,  wood: 6,  label: 'Pièges',       refundGold: 20, refundScrap: 3, refundWood: 2 },
  spotlight:  { gold: 110, scrap: 20, wood: 5,  label: 'Projecteur',   refundGold: 55, refundScrap: 8, refundWood: 2 },
  reservoir:    { gold: 90,  scrap: 10, wood: 0,  label: 'Réservoir d\'eau', refundGold: 45, refundScrap: 4 },
  purificateur: { gold: 120, scrap: 15, wood: 0,  label: 'Purificateur',    refundGold: 60, refundScrap: 6 },
  recuperateur: { gold: 60,  scrap: 5,  wood: 5,  label: 'Récupérateur de pluie', refundGold: 30, refundScrap: 2, refundWood: 2 },
  solaire:      { gold: 100, scrap: 15, wood: 0,  label: 'Panneau solaire', refundGold: 50, refundScrap: 6 },
  eolienne:     { gold: 140, scrap: 20, wood: 10, label: 'Éolienne',        refundGold: 70, refundScrap: 8, refundWood: 4 },
  batterie:     { gold: 80,  scrap: 20, wood: 0,  label: 'Batterie',        refundGold: 40, refundScrap: 8 },
  road:         { gold: 10,  scrap: 0,  wood: 2,  label: 'Route',           refundGold: 4,  refundScrap: 0, refundWood: 1 },
  cabane:       { gold: 100, scrap: 5,  wood: 25, label: 'Cabane', icon: '🏠', refundGold: 50, refundScrap: 2, refundWood: 10 },
  scierie:      { gold: 150, scrap: 20, wood: 30, label: 'Scierie', icon: '🪚', refundGold: 75, refundScrap: 8, refundWood: 12 },
  atelier:      { gold: 130, scrap: 15, wood: 15, label: 'Atelier de pierre', icon: '🧱', refundGold: 65, refundScrap: 6, refundWood: 6 },
  entrepot:     { gold: 160, scrap: 20, wood: 40, label: 'Entrepôt', icon: '📦', refundGold: 80, refundScrap: 8, refundWood: 16 },
  campmil:      { gold: 200, scrap: 30, wood: 30, stone: 20, label: 'Camp militaire', icon: '🎖️', refundGold: 100, refundScrap: 12, refundWood: 12, refundStone: 8 },
  ecole:        { gold: 140, scrap: 15, wood: 25, label: 'École', icon: '📚', refundGold: 70, refundScrap: 6, refundWood: 10 },
  chasse:       { gold: 130, scrap: 10, wood: 30, label: 'Cabane de chasse', icon: '🏹', refundGold: 65, refundScrap: 4, refundWood: 12 },
  fumoir:       { gold: 120, scrap: 15, wood: 20, label: 'Fumoir', icon: '🍢', refundGold: 60, refundScrap: 6, refundWood: 8 },
  moulin:       { gold: 140, scrap: 15, wood: 25, label: 'Moulin', icon: '🌾', refundGold: 70, refundScrap: 6, refundWood: 10 },
  couture:      { gold: 150, scrap: 15, wood: 25, label: 'Atelier de couture', icon: '🧵', refundGold: 75, refundScrap: 6, refundWood: 10 },
  taverne:      { gold: 170, scrap: 20, wood: 30, label: 'Taverne', icon: '🍺', refundGold: 85, refundScrap: 8, refundWood: 12 },
  puits:        { gold: 70,  scrap: 8,  wood: 0, stone: 10, label: 'Puits', icon: '🪣', refundGold: 35, refundScrap: 3, refundWood: 0, refundStone: 4 },
  radio:        { gold: 180, scrap: 25, wood: 10, label: 'Tour radio', icon: '📻', refundGold: 90, refundScrap: 10, refundWood: 4 },
  grange:       { gold: 160, scrap: 15, wood: 35, label: 'Grange fermée', icon: '🏚️', refundGold: 80, refundScrap: 6, refundWood: 14 },
  cloture:      { gold: 120, scrap: 20, wood: 10, label: 'Clôture électrique', icon: '⚡', refundGold: 60, refundScrap: 8, refundWood: 4 },
  epouvantail:  { gold: 40,  scrap: 2,  wood: 8,  label: 'Épouvantail sonore', icon: '🔔', refundGold: 20, refundScrap: 1, refundWood: 3 },
  citerne:      { gold: 130, scrap: 15, wood: 10, stone: 15, label: 'Grande Citerne', icon: '🛢️', refundGold: 65, refundScrap: 6, refundWood: 4, refundStone: 6 },
  sniper:       { gold: 220, scrap: 30, wood: 20, label: 'Tour de sniper', icon: '🎯', refundGold: 110, refundScrap: 12, refundWood: 8 },
  grenade:      { gold: 200, scrap: 35, wood: 10, label: 'Tourelle lance-grenades', icon: '💥', refundGold: 100, refundScrap: 14, refundWood: 4 },
  barbeles:     { gold: 60,  scrap: 15, wood: 0,  label: 'Barbelés', icon: '🌀', refundGold: 30, refundScrap: 6, refundWood: 0 },
  fosse:        { gold: 80,  scrap: 5,  wood: 15, label: 'Fossé à pieux', icon: '⚠️', refundGold: 40, refundScrap: 2, refundWood: 6 },
  sirene:       { gold: 150, scrap: 25, wood: 10, label: 'Sirène d’alerte', icon: '🚨', refundGold: 75, refundScrap: 10, refundWood: 4 },
  poulailler:   { gold: 90,  scrap: 10, wood: 15, label: 'Poulailler', icon: '🐔', refundGold: 45, refundScrap: 4, refundWood: 6 },
  canard:       { gold: 110, scrap: 10, wood: 15, label: 'Enclos à canards', icon: '🦆', refundGold: 55, refundScrap: 4, refundWood: 6 },
  oies:         { gold: 120, scrap: 10, wood: 20, label: 'Enclos à oies', icon: '🪿', refundGold: 60, refundScrap: 4, refundWood: 8 },
  clapier:      { gold: 80,  scrap: 5,  wood: 15, label: 'Clapier à lapins', icon: '🐰', refundGold: 40, refundScrap: 2, refundWood: 6 },
  pigeonnier:   { gold: 130, scrap: 15, wood: 10, label: 'Pigeonnier', icon: '🕊️', refundGold: 65, refundScrap: 6, refundWood: 4 },
  chevrerie:    { gold: 150, scrap: 15, wood: 25, label: 'Chèvrerie', icon: '🐐', refundGold: 75, refundScrap: 6, refundWood: 10 },
  chemin:       { gold: 10,  scrap: 0,  wood: 0,  label: 'Chemin de terre', icon: '🟫', refundGold: 5, refundScrap: 0, refundWood: 0 },
  dalle:        { gold: 25,  scrap: 0,  wood: 0, stone: 1, label: 'Allée de pierres', icon: '🪨', refundGold: 12, refundScrap: 0, refundWood: 0, refundStone: 0 },
};

// Durée de chantier d'un bâtiment neuf (secondes) : court pour les petits, plus long pour les gros.
function buildDurationNew(cost) { return Math.round(10 + (cost.gold || 0) * 0.22); }
// Durée d'un chantier d'amélioration vers le niveau N : petit temps au début, de plus en plus long.
function buildDurationUpgrade(targetLv) { return 12 + targetLv * targetLv * 6; }

const ROLE_LABELS = {
  garden:    '🌱 Fermier',
  farm:      '🐄 Éleveur',
  guard:     '⚔️ Guerrier',
  baker:     '🍞 Boulanger',
  builder:   '🔨 Constructeur',
  architect: '📐 Architecte',
  cook:      '👨‍🍳 Cuisinier',
  smith:     '⚒️ Forgeron',
  merchant:  '💰 Marchand',
  healer:    '⛑️ Soigneur',
  trainer:   '🐕 Dresseur',
  lumberjack:'🪓 Bûcheron',
  scavenger: '🎒 Ferrailleur',
  carrier:   '⛏️ Carrier',
  scieur:    '🪚 Scieur',
  macon:     '🧱 Maçon',
  logisticien: '📦 Logisticien',
  teacher:   '🎓 Enseignant',
  hunter:    '🏹 Chasseur',
  fisher:    '🎣 Pêcheur',
  gatherer:  '🧺 Cueilleur',
  herbalist: '🌿 Herboriste',
  tailor:    '🧵 Couturier',
};
const ROLES = Object.keys(ROLE_LABELS);
const ROLE_ICONS = { garden: '🌱', farm: '🐄', guard: '⚔️', baker: '🍞', builder: '🔨', architect: '📐', cook: '👨‍🍳', smith: '⚒️', merchant: '💰', healer: '⛑️', trainer: '🐕', lumberjack: '🪓', scavenger: '🎒', carrier: '⛏️', scieur: '🪚', macon: '🧱', logisticien: '📦', teacher: '🎓', hunter: '🏹', fisher: '🎣', gatherer: '🧺', herbalist: '🌿', tailor: '🧵' };

function xpNext(sv) { return (sv.level || 1) * 40; }
function gainXP(sv, amt) {
  if (!sv || (sv.stage && sv.stage !== 'adulte')) return;
  if (S.village?.ecole) amt = Math.round(amt * 1.5); // 📚 École du village : +50 % d'XP pour tout le monde
  sv.xp = (sv.xp || 0) + amt;
  while ((sv.level || 1) < 10 && sv.xp >= xpNext(sv)) {
    sv.xp -= xpNext(sv);
    sv.level = (sv.level || 1) + 1;
    addLog('Équipe', `⭐ ${sv.name} passe niveau ${sv.level} en tant que ${ROLE_LABELS[sv.role]} !`);
  }
}
function bedCapacity() {
  // Maison principale : 4 + 2/niveau. Chaque Cabane construite : 2 lits + 1 par niveau supplémentaire.
  const cabanes = S.customBuildings.filter(b => b.kind === 'cabane' && b.state !== 'building').reduce((t, b) => t + 2 + ((b.level || 1) - 1), 0);
  return 4 + S.houseLv * 2 + cabanes;
}
function hasBuilding(kind) { return S.customBuildings.some(b => b.kind === kind && b.state !== 'building'); }
function avgMorale() {
  if (!S.survivors.length) return 0;
  return S.survivors.reduce((t, sv) => t + (sv.morale ?? 75), 0) / S.survivors.length;
}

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
  repas:   { label: 'Repas cuisiné', icon: '🍲', price: 20, food: 5 },
  planches:{ label: 'Planches', icon: '🪵', price: 9,  food: 0 },
  blocs:   { label: 'Blocs de pierre', icon: '🧱', price: 12, food: 0 },
  cuir:    { label: 'Cuir',    icon: '🧥', price: 15, food: 0 },
  baies:   { label: 'Baies',   icon: '🫐', price: 7,  food: 1 },
  champignons: { label: 'Champignons', icon: '🍄', price: 9, food: 1 },
  farine:  { label: 'Farine',  icon: '🫙', price: 8,  food: 0 },
  fume:    { label: 'Fumé maison', icon: '🍢', price: 26, food: 3 },
  vetements: { label: 'Vêtements', icon: '👕', price: 24, food: 0 },
};
const ITEM_DEFS = {
  ...Object.fromEntries(Object.entries(CROPS).map(([k, v]) => [k, { label: v.label, icon: v.icon, price: v.price, food: v.food }])),
  ...PRODUCTS,
};
const defaultStock = () => ({ salades: 0, carottes: 4, tomates: 0, pdt: 0, mais: 2, ble: 0, orge: 0, courges: 0, oeufs: 0, laine: 0, lait: 0, viande: 0, pain: 0, fumier: 0, poisson: 0, repas: 0, planches: 0, blocs: 0, cuir: 0, baies: 0, champignons: 0, farine: 0, fume: 0, vetements: 0 });
const defaultSeeds = () => ({ salades: 99, carottes: 2, tomates: 2, pdt: 2, mais: 2, ble: 3, orge: 3, courges: 1 });

function foodPoints() {
  return Object.entries(S.stock || {}).reduce((t, [k, q]) => t + (ITEM_DEFS[k]?.food || 0) * q, 0);
}
function consumeFoodPoint() {
  const order = ['repas', 'salades', 'carottes', 'tomates', 'pdt', 'mais', 'oeufs', 'lait', 'courges', 'poisson', 'pain', 'viande', 'baies', 'champignons'];
  for (const k of order) { if ((S.stock[k] || 0) > 0) { S.stock[k]--; return k; } }
  return null;
}
function hasMarket() { return S.customBuildings.some(b => b.kind === 'market'); }
function sellPrice(k) {
  const base = ITEM_DEFS[k]?.price || 0;
  let p = hasMarket() ? base : Math.floor(base * 0.7);
  if (hasMarket()) p = Math.floor(p * (1 + 0.05 * Math.max(0, bestLevel('market') - 1)));
  if (S.village?.grenier) p = Math.floor(p * 1.1);
  if (hasBuilding('entrepot')) p = Math.floor(p * 1.1); // 📦 Entrepôt : la logistique vend mieux, +10 % sur tous les prix
  if (S.village?.comptoir && hasMarket()) p = Math.floor(p * 1.15);
  if (S.survivors?.some(sv => sv.role === 'merchant' && (!sv.stage || sv.stage === 'adulte'))) p = Math.floor(p * 1.25);
  return Math.max(1, p);
}

// ============ MARCHAND AUTOMATIQUE ============
// Le Marchand vend les SURPLUS du Grenier tout seul, mais il est prudent (demande de
// Laurent : « intelligent, qu'il fasse les bonnes choses et pas ruiner le camp ») :
// il garde TOUJOURS les réserves — nourriture du village (plancher global), nourriture
// des animaux, ingrédients de la Boulangerie et de la Cuisine, et les 4 derniers
// exemplaires de chaque aliment. Il vend par petites quantités, au meilleur prix.
function merchantReserve(k) {
  const f = S.farm || {};
  let keep = 0;
  if (k === 'ble') keep = (f.chickens || 0) * 2 + (hasBuilding('bakery') ? 6 : 0);
  else if (k === 'mais') keep = (f.chickens || 0) * 2;
  else if (k === 'orge') keep = ((f.sheep || 0) + (f.cows || 0) + (f.horses || 0)) * 2;
  else if (k === 'carottes') keep = (f.pigs || 0) * 2 + (hasBuilding('cuisine') ? 3 : 0);
  else if (k === 'pdt') keep = (f.pigs || 0) * 2 + (hasBuilding('cuisine') ? 3 : 0);
  else if (k === 'tomates') keep = hasBuilding('cuisine') ? 3 : 0;
  if ((ITEM_DEFS[k]?.food || 0) > 0) keep = Math.max(keep, 4);
  return Math.max(keep, 2);
}
let merchantAcc = 0;
function tickMerchant(dt) {
  merchantAcc += dt;
  const hasLogisticien = S.survivors.some(sv => sv.role === 'logisticien' && (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
  if (merchantAcc < (hasLogisticien ? 8 : 15)) return; // 📦 un Logisticien double le rythme des ventes
  merchantAcc = 0;
  const m = S.survivors.find(sv => sv.role === 'merchant' && (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
  if (!m) return;
  const foodFloor = S.survivors.length * 5 + 12; // plancher de nourriture intouchable
  let best = null, bestSurplus = 0;
  for (const [k, q] of Object.entries(S.stock)) {
    if (!ITEM_DEFS[k] || (ITEM_DEFS[k].price || 0) <= 0) continue;
    let surplus = q - merchantReserve(k);
    if ((ITEM_DEFS[k].food || 0) > 0) {
      if (foodPoints() <= foodFloor) surplus = 0;
      else surplus = Math.min(surplus, Math.floor((foodPoints() - foodFloor) / ITEM_DEFS[k].food));
    }
    if (surplus > bestSurplus) { bestSurplus = surplus; best = k; }
  }
  if (!best || bestSurplus <= 0) return;
  const qty = Math.min(hasBuilding('entrepot') ? 9 : 4, bestSurplus); // 📦 Entrepôt : le Marchand écoule de plus grosses quantités
  const gain = qty * sellPrice(best);
  S.stock[best] -= qty;
  S.gold += gain;
  questProgress('sellGold', gain);
  gainXP(m, 2);
  addLog('Marchand', `💰 ${m.name} a vendu ${qty} × ${ITEM_DEFS[best].icon} ${ITEM_DEFS[best].label} (+${gain}🪙) — réserves du camp préservées.`);
  save();
}

// ============ ARCHITECTE AUTOMATIQUE ============
// Nouveau métier (demande de Laurent : « un géomètre ou architecte qui lancerait les
// améliorations intelligemment, pour que le camp soit autonome »). Toutes les ~20 s,
// l'Architecte évalue UNE amélioration à lancer, par priorité : les lits s'il ne reste
// presque plus de place, la palissade, puis le bâtiment utile le moins avancé, puis la
// Maison. RÈGLE D'OR : il garde toujours les réserves du camp (150 or, 15 ferraille,
// 20 bois) — il ne mettra jamais le camp en danger pour une amélioration. Un seul
// chantier d'amélioration à la fois ; le Constructeur fait ensuite le travail.
let architectAcc = 0;
function tickArchitect(dt) {
  architectAcc += dt;
  if (architectAcc < 20) return;
  architectAcc = 0;
  const a = S.survivors.find(sv => sv.role === 'architect' && (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
  if (!a) return;
  if (S.houseUp || S.customBuildings.some(b => b.upgrading)) return;
  const RES = { gold: 150, scrap: 15, wood: 20, stone: 10 };
  const canAfford = (g, s, w, st) => S.gold - g >= RES.gold && S.scrap - s >= RES.scrap && (S.wood || 0) - w >= RES.wood && (S.stone || 0) - (st || 0) >= (RES.stone || 0);
  const launchCustom = (b) => {
    const cost = BUILD_COSTS[b.kind];
    if (!cost) return false;
    const lv = b.level || 1;
    const uGold = Math.round(cost.gold * 0.8 * lv), uScrap = Math.round(cost.scrap * 0.8 * lv), uWood = Math.round((cost.wood || 0) * 0.8 * lv), uStone = Math.round((cost.stone || 0) * 0.8 * lv);
    if (!canAfford(uGold, uScrap, uWood, uStone)) return false;
    S.gold -= uGold; S.scrap -= uScrap; S.wood -= uWood; S.stone = (S.stone || 0) - uStone;
    b.upgrading = lv + 1; b.buildP = 0; b.buildDur = buildDurationUpgrade(lv + 1);
    addLog('Architecte', `📐 ${a.name} lance l'amélioration : ${cost.label} → niveau ${lv + 1} (réserves du camp préservées)`);
    gainXP(a, 4);
    save();
    return true;
  };
  const launchHouse = () => {
    if (S.houseLv >= 8 || !canAfford(S.houseLv * 80, 10, 0)) return false;
    S.gold -= S.houseLv * 80; S.scrap -= 10;
    S.houseUp = { p: 0, dur: 15 + (S.houseLv + 1) * 20 };
    addLog('Architecte', `📐 ${a.name} lance l'amélioration : Maison → niveau ${S.houseLv + 1} (+2 🛏️ lits)`);
    gainXP(a, 4);
    save();
    return true;
  };
  // Priorité 1 : les lits — presque plus de place pour accueillir des habitants.
  if (bedCapacity() - S.survivors.length <= 1) {
    const cab = S.customBuildings.filter(b => b.kind === 'cabane' && b.state === 'active' && (b.level || 1) < 5).sort((x, y) => (x.level || 1) - (y.level || 1))[0];
    if (cab && launchCustom(cab)) return;
    if (launchHouse()) return;
  }
  // Priorité 2 : la palissade (seulement si le camp est riche : réserve d'or renforcée).
  const palLv = S.palissade?.level || 1;
  if (palLv < 3) {
    const up = PALISSADE_UPGRADES[palLv];
    if (up && S.gold - up.gold >= 250 && S.scrap - up.scrap >= RES.scrap) {
      S.gold -= up.gold; S.scrap -= up.scrap;
      if (!S.palissade) S.palissade = { level: 1 };
      S.palissade.level = palLv + 1;
      S.def = maxDef();
      buildPalissade();
      addLog('Architecte', `📐 ${a.name} a fait passer la palissade en ${up.label} !`);
      gainXP(a, 4);
      save();
      return;
    }
  }
  // Priorité 3 : le bâtiment utile le moins avancé (production, puis défense, puis énergie).
  const PRIO = ['bakery', 'market', 'cuisine', 'infirmary', 'cabane', 'ecole', 'chasse', 'moulin', 'fumoir', 'couture', 'taverne', 'radio', 'scierie', 'atelier', 'entrepot', 'campmil', 'turret', 'watchtower', 'chenil', 'solaire', 'eolienne', 'batterie', 'purificateur', 'reservoir', 'recuperateur', 'puits', 'spotlight', 'farm', 'champ', 'traps', 'grange', 'citerne', 'cloture', 'sniper', 'grenade', 'sirene', 'poulailler', 'canard', 'oies', 'clapier', 'pigeonnier', 'chevrerie'];
  const candidates = S.customBuildings.filter(b => b.state === 'active' && (b.level || 1) < 5 && PRIO.includes(b.kind))
    .sort((x, y) => (PRIO.indexOf(x.kind) - PRIO.indexOf(y.kind)) || ((x.level || 1) - (y.level || 1)));
  for (const b of candidates) { if (launchCustom(b)) return; }
  // Priorité 4 : la Maison, pour continuer de grandir.
  launchHouse();
}

// ================= UI =================
const app = document.getElementById('app');
app.style.cssText = 'position:fixed;inset:0;overflow:hidden;background:#0c110d;color:#f2eee4;font-family:system-ui,sans-serif;';

app.innerHTML = `
  <div id="canvasWrap" style="position:fixed;inset:0;"></div>

  <!-- Barre supérieure façon Lovable : ressources complètes, actions, bande Grenier, onglets -->
  <div id="topBar" style="position:fixed;top:0;left:0;right:0;z-index:25;background:linear-gradient(180deg,rgba(250,245,228,.97),rgba(243,235,214,.94));border-bottom:2px solid #c9b98f;padding:7px 12px;display:flex;flex-direction:column;gap:6px;box-shadow:0 2px 10px rgba(60,45,20,.18);">
    <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
      <div style="font-weight:900;font-size:15px;letter-spacing:.6px;color:#d97b38;line-height:1;">
        ZOMBIE<br><span style="color:#6b5b3e;font-size:12px;">HOMESTEAD</span>
      </div>
      <div class="pill"><span class="plabel">Or</span>🪙 <span id="gold">160</span></div>
      <div class="pill"><span class="plabel">Nourriture</span>🥕 <span id="food">3</span></div>
      <div class="pill"><span class="plabel">Bois</span>🪵 <span id="wood">0</span></div>
      <div class="pill"><span class="plabel">Pierre</span>🪨 <span id="stone">0</span></div>
      <div class="pill"><span class="plabel">Eau</span>💧 <span id="waterPot">0</span> <span style="color:#8a7a5c;font-weight:600;">+<span id="waterRaw">0</span> brute</span></div>
      <div class="pill"><span class="plabel">Électricité</span>⚡ <span id="energyFlow">+0 -0</span> • <span id="energy">0</span></div>
      <div class="pill"><span class="plabel">Ferraille</span>⚙️ <span id="scrap">15</span></div>
      <div class="pill"><span class="plabel">PV</span>❤️ <span id="hp">100</span>/100</div>
      <div class="pill"><span class="plabel">Défense</span>🛡️ <span id="defPow">0</span></div>
      <div class="pill"><span class="plabel">Palissade</span>🧱 <span id="def">100</span>/<span id="defMax">150</span></div>
      <div class="pill"><span class="plabel">Village</span>🏡 Niv. <span id="villageLv">1</span></div>
      <div class="pill"><span class="plabel">Habitants</span>👥 <span id="popCount">0</span>/<span id="popBeds">0</span> 🛏️</div>
    </div>
    <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
      <div class="pill">💀 Jour <span id="day">1</span></div>
      <div class="pill" style="color:#a86e14;border-color:#d9a94e;background:#fdf3d3;">🕐 Prochaine attaque à <span id="nextAttackHour">19h00</span> — dans <span id="countdown">--:--:--</span></div>
      <div class="pill" style="color:#b3372c;border-color:#d98a80;background:#fbe9e4;">🧟 Vague <span id="wave">1</span> (<span id="zCount">0</span>)</div>
      <div class="pill"><span id="weatherPill">☀️ Soleil</span></div>
      <div class="pill" id="arrivalPill" style="display:none;color:#1d6b35;border-color:#7fb069;background:#e5f4dd;font-weight:800;">🚶 <span id="arrivalName"></span> veut rejoindre le village ! → onglet 👥 Habitants pour l'accepter</div>
      <div style="flex:1;"></div>
      <button id="buildToggleBtn" class="btn btn-b">🏗 Mode Création</button>
      <button id="moveToggleBtn" class="btn">✥ Déplacer</button>
      <button id="demoToggleBtn" class="btn">🧨 Démolir</button>
      <button id="waveBtn" class="btn btn-r">🧟 Attaque test</button>
      <button id="eatBtn" class="btn btn-g">🍴 Manger (+25❤️)</button>
      <button id="repairBtn" class="btn">🔧 Réparer (-25🪙 → +50🧱)</button>
      <button id="resetBtn" class="btn">Reset</button>
      <button id="tutoBtn" class="btn">❓ Tutoriel</button>
      <button id="cloudBtn" class="btn" style="display:none;background:#4a6fa5;">☁️ Compte Google</button>
    </div>
    <div style="display:flex;align-items:center;gap:6px;background:rgba(255,253,244,.65);border:1px solid #e2d7ba;border-radius:10px;padding:3px 6px;overflow-x:auto;">
      <span style="font-weight:900;color:#a86e14;font-size:11px;white-space:nowrap;">🧺 GRENIER</span>
      <span id="stockItems" style="display:flex;gap:12px;white-space:nowrap;font-size:11.5px;font-weight:700;color:#4a3f2a;"></span>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
      <button class="tab active" data-focus="all">Tableau de bord</button>
      <button class="tab" data-focus="house">Maison</button>
      <button class="tab" data-focus="armory">Armurerie</button>
      <button class="tab" data-focus="plots">Potager</button>
      <button class="tab" data-focus="farm">Élevage</button>
      <button class="tab" data-focus="grenier">🧺 Grenier</button>
      <button class="tab" data-focus="team">👥 Habitants</button>
      <button class="tab" data-focus="village">🏡 Village</button>
      <button class="tab" data-focus="water">💧 Eau & Énergie</button>
      <button class="tab" data-focus="advisor">💡 Conseiller</button>
      <span id="saveStamp" style="margin-left:auto;font-size:10.5px;color:#7a8a5a;font-weight:700;">● Sauvegarde automatique · v01/02-01h45</span>
      <span id="cloudStamp" style="font-size:10.5px;color:#4a6fa5;font-weight:700;"></span>
    </div>
  </div>

  <!-- Minicarte -->
  <div id="minimapWrap" style="position:fixed;left:12px;bottom:12px;width:186px;z-index:23;background:rgba(250,245,228,.95);border:2px solid #c9b98f;border-radius:14px;padding:6px;box-shadow:0 3px 10px rgba(60,45,20,.2);">
    <div style="display:flex;gap:4px;margin-bottom:4px;">
      <button class="btn" id="navCamp" style="padding:3px 7px;font-size:10px;">⌂ Camp</button>
      <button class="btn" id="navRiver" style="padding:3px 7px;font-size:10px;">🌊 Rivière</button>
      <button class="btn" id="navLots" style="padding:3px 7px;font-size:10px;">🗺️ Lots</button>
    </div>
    <canvas id="minimap" width="170" height="130" style="display:block;border-radius:8px;cursor:pointer;"></canvas>
    <div style="font-size:9px;color:#6b6252;margin-top:3px;">Clique la carte pour y aller • ZQSD/flèches • Double-clic = centrer</div>
  </div>

  <!-- Palette Mode Création -->
  <div id="buildBar" style="position:fixed;top:186px;left:12px;z-index:24;display:none;gap:6px;flex-wrap:wrap;align-items:center;background:rgba(250,245,228,.96);border:2px solid #7d9bbd;border-radius:14px;padding:7px 10px;box-shadow:0 3px 10px rgba(60,45,20,.2);max-width:min(860px,92vw);">
    <div id="buildCats">
      <button class="build-catbtn active" data-catbtn="cultures">🌾 Cultures & Élevage</button>
      <button class="build-catbtn" data-catbtn="habitations">🏠 Habitations</button>
      <button class="build-catbtn" data-catbtn="utiles">🍞 Bâtiments utiles</button>
      <button class="build-catbtn" data-catbtn="industrie">🏭 Industrie</button>
      <button class="build-catbtn" data-catbtn="energie">💧⚡ Eau & Énergie</button>
      <button class="build-catbtn" data-catbtn="armee">🪖 Armée</button>
      <button class="build-catbtn" data-catbtn="amenagement">🛣️ Aménagement</button>
    </div>
    <div class="build-group on" data-cat="cultures">
      <button class="build-item active" data-build="plot">🌱 Parcelle (45🪙)</button>
      <button class="build-item" data-build="farm">🐄 Enclos (110🪙, 10⚙️)</button>
      <button class="build-item" data-build="champ">🐴 Grand Champ (180🪙, 15⚙️, 20🪵)</button>
      <button class="build-item" data-build="chasse">🏹 Cabane de chasse (130🪙, 10⚙️, 30🪵)</button>
        <button class="build-item" data-build="cloture">⚡ Clôture électrique (120🪙, 20⚙️, 10🪵)</button>
        <button class="build-item" data-build="poulailler">🐔 Poulailler (90🪙, 10⚙️, 15🪵)</button>
        <button class="build-item" data-build="canard">🦆 Enclos à canards (110🪙, 10⚙️, 15🪵)</button>
        <button class="build-item" data-build="oies">🪿 Enclos à oies (120🪙, 10⚙️, 20🪵)</button>
        <button class="build-item" data-build="clapier">🐰 Clapier à lapins (80🪙, 5⚙️, 15🪵)</button>
        <button class="build-item" data-build="pigeonnier">🕊️ Pigeonnier (130🪙, 15⚙️, 10🪵)</button>
        <button class="build-item" data-build="chevrerie">🐐 Chèvrerie (150🪙, 15⚙️, 25🪵)</button>
    </div>
    <div class="build-group" data-cat="habitations">
      <button class="build-item" data-build="cabane">🏠 Cabane (100🪙, 5⚙️, 25🪵) • +2🛏️ lits</button>
    </div>
    <div class="build-group" data-cat="utiles">
      <button class="build-item" data-build="market">🏪 Marché (120🪙, 20⚙️)</button>
      <button class="build-item" data-build="bakery">🍞 Boulangerie (140🪙, 25⚙️)</button>
      <button class="build-item" data-build="fumoir">🍢 Fumoir (120🪙, 15⚙️, 20🪵)</button>
      <button class="build-item" data-build="cuisine">🍲 Cuisine (160🪙)</button>
      <button class="build-item" data-build="infirmary">⛑️ Infirmerie (170🪙)</button>
      <button class="build-item" data-build="chenil">🐕 Chenil (150🪙, 20⚙️, 15🪵)</button>
      <button class="build-item" data-build="ecole">📚 École (140🪙, 15⚙️, 25🪵)</button>
      <button class="build-item" data-build="taverne">🍺 Taverne (170🪙, 20⚙️, 30🪵)</button>
      <button class="build-item" data-build="radio">📻 Tour radio (180🪙, 25⚙️, 10🪵)</button>
        <button class="build-item" data-build="grange">🏚️ Grange fermée (160🪙, 15⚙️, 35🪵)</button>
        <button class="build-item" data-build="epouvantail">🔔 Épouvantail sonore (40🪙, 2⚙️, 8🪵)</button>
    </div>
    <div class="build-group" data-cat="industrie">
      <button class="build-item" data-build="scierie">🪚 Scierie (150🪙, 20⚙️, 30🪵)</button>
      <button class="build-item" data-build="moulin">🌾 Moulin (140🪙, 15⚙️, 25🪵)</button>
      <button class="build-item" data-build="atelier">🧱 Atelier de pierre (130🪙, 15⚙️, 15🪵)</button>
      <button class="build-item" data-build="couture">🧵 Atelier de couture (150🪙, 15⚙️, 25🪵)</button>
      <button class="build-item" data-build="entrepot">📦 Entrepôt (160🪙, 20⚙️, 40🪵)</button>
    </div>
    <div class="build-group" data-cat="energie">
      <button class="build-item" data-build="reservoir">🛢️ Réservoir d'eau (90🪙, 10⚙️)</button>
      <button class="build-item" data-build="purificateur">💧 Purificateur (120🪙, 15⚙️)</button>
      <button class="build-item" data-build="recuperateur">🌧️ Récupérateur de pluie (60🪙, 5⚙️, 5🪵)</button>
      <button class="build-item" data-build="puits">🪣 Puits (70🪙, 8⚙️, 10🪨)</button>
        <button class="build-item" data-build="citerne">🛢️ Grande Citerne (130🪙, 15⚙️, 10🪵, 15🪨)</button>
      <button class="build-item" data-build="solaire">☀️ Panneau solaire (100🪙, 15⚙️)</button>
      <button class="build-item" data-build="eolienne">🌬️ Éolienne (140🪙, 20⚙️, 10🪵)</button>
      <button class="build-item" data-build="batterie">🔋 Batterie (80🪙, 20⚙️)</button>
    </div>
    <div class="build-group" data-cat="armee">
      <button class="build-item" data-build="turret">🔫 Mitrailleuse (90🪙, 15⚙️)</button>
      <button class="build-item" data-build="watchtower">🗼 Tour de guet (130🪙, 25⚙️, 30🪵)</button>
      <button class="build-item" data-build="traps">🪤 Pièges (40🪙, 8⚙️, 6🪵)</button>
      <button class="build-item" data-build="spotlight">🔦 Projecteur (110🪙, 20⚙️, 5🪵)</button>
      <button class="build-item" data-build="campmil">🎖️ Camp militaire (200🪙, 30⚙️, 30🪵, 20🪨)</button>
        <button class="build-item" data-build="sniper">🎯 Tour de sniper (220🪙, 30⚙️, 20🪵)</button>
        <button class="build-item" data-build="grenade">💥 Lance-grenades (200🪙, 35⚙️, 10🪵)</button>
        <button class="build-item" data-build="barbeles">🌀 Barbelés (60🪙, 15⚙️)</button>
        <button class="build-item" data-build="fosse">⚠️ Fossé à pieux (80🪙, 5⚙️, 15🪵)</button>
        <button class="build-item" data-build="sirene">🚨 Sirène d’alerte (150🪙, 25⚙️, 10🪵)</button>
    </div>
    <div class="build-group" data-cat="amenagement">
      <button class="build-item" data-build="road">🛣️ Route (10🪙, 2🪵)</button>
        <button class="build-item" data-build="chemin">🟫 Chemin de terre (10🪙)</button>
        <button class="build-item" data-build="dalle">🪨 Allée de pierres (25🪙, 1🪨)</button>
    </div>
    <button id="rotateBuildBtn" class="btn" style="padding:5px 9px;font-size:11px;">↻ Pivoter (R)</button>
    <span style="font-size:11px;color:#5a5344;">Clic sur le camp pour poser • Échap pour quitter</span>
  </div>

  <!-- Journal -->
  <div id="rightPanel" style="position:fixed;top:186px;right:12px;bottom:72px;width:230px;z-index:20;background:rgba(250,245,228,.93);border:2px solid #c9b98f;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px;font-size:11px;backdrop-filter:blur(4px);box-shadow:0 3px 10px rgba(60,45,20,.18);">
    <div style="font-weight:800;color:#a86e14;border-bottom:1px solid #ddd2b8;padding-bottom:6px;">Journal du camp [Vigilants]</div>
    <div id="campLog" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;color:#3d3428;"></div>
  </div>

  <!-- Inspecteur : MASQUÉ par défaut (demande de Laurent : la carte vide « Homestead »
       avec ses captures d'écran « ne sert à rien »). Il n'apparaît que lorsqu'on clique
       un bâtiment, une parcelle, un habitant ou un onglet — showInspector() l'affiche. -->
  <div id="inspector" style="display:none;position:fixed;left:208px;bottom:12px;z-index:22;background:rgba(250,245,228,.96);border:2px solid #c9b98f;border-radius:14px;padding:10px 12px;min-width:270px;max-width:390px;font-size:12px;color:#3d3428;box-shadow:0 3px 10px rgba(60,45,20,.2);">
    <button id="inspClose" title="Fermer le panneau (Échap)" style="position:absolute;top:6px;right:8px;background:#e8dfc8;border:1px solid #c9b98f;border-radius:8px;width:24px;height:24px;font-weight:900;color:#8a5a12;cursor:pointer;line-height:1;">✕</button>
    <div id="inspTitle" style="font-weight:800;color:#a86e14;margin-bottom:3px;">Homestead</div>
    <div id="inspDesc" style="color:#4c4436;margin-bottom:6px;">Clique sur un bâtiment, une parcelle, un enclos, un habitant ou l'onglet Habitants.</div>
    <div id="inspActions" style="display:flex;flex-wrap:wrap;gap:6px;max-height:220px;overflow-y:auto;padding-right:2px;"></div>
  </div>

  <style>
    #app{font-family:'Segoe UI',system-ui,-apple-system,Roboto,'Helvetica Neue',sans-serif;}
    #app button{font-family:inherit;}
    .pill{background:#fffdf4;border:1px solid #d8cba6;border-radius:999px;padding:5px 11px;font-size:12px;font-weight:700;color:#4a3f2a;box-shadow:0 1px 3px rgba(60,45,20,.15);}
    .plabel{font-size:9.5px;text-transform:uppercase;letter-spacing:.4px;color:#97865f;font-weight:800;margin-right:3px;}
    .btn{background:#e08a3c;color:#fff;border:none;border-radius:10px;padding:6px 11px;font-size:12px;font-weight:800;cursor:pointer;box-shadow:0 2px 4px rgba(60,45,20,.25);}
    .btn:hover{filter:brightness(1.07);}
    .btn.active{box-shadow:0 0 0 2px #fff8e6,0 0 0 4px #b3541e;filter:brightness(1.12);}
    .btn-g{background:#5da24a;color:#fff;}
    .btn-r{background:#c94f42;color:#fff;}
    .btn-b{background:#5b84ad;color:#fff;}
    .tab{background:rgba(250,245,228,.92);color:#5a4c33;border:1px solid #d8cba6;border-radius:999px;padding:5px 11px;font-size:11px;font-weight:700;cursor:pointer;box-shadow:0 1px 3px rgba(60,45,20,.15);}
    .tab:hover{filter:brightness(1.03);}
    .tab.active{background:#e08a3c;color:#fff;border-color:#c9742a;}
    #buildCats{flex-basis:100%;display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid #ddd2b8;padding-bottom:6px;}
    .build-catbtn{background:#efe7cf;color:#5a4a22;border:1px solid #cfc09a;border-radius:999px;padding:5px 11px;font-size:11px;font-weight:800;cursor:pointer;}
    .build-catbtn.active{background:#a86e14;color:#fff;border-color:#8a5c10;}
    .build-group{display:none;flex-basis:100%;flex-wrap:wrap;gap:6px;align-items:center;}
    .build-group.on{display:flex;}
    .build-item{background:#fffdf4;color:#4a3f2a;border:1px solid #cfc09a;border-radius:10px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;}
    .build-item.active{background:#5da24a;color:#fff;border-color:#4c8a3e;}
    .log-item{background:#fffdf4;border:1px solid #e2d7ba;border-radius:8px;padding:6px;box-shadow:0 1px 2px rgba(60,45,20,.08);}
    @media (max-width: 900px){ #rightPanel{ display:none; } #minimapWrap{ display:none; } #inspector{ left:12px !important; } }
  </style>
`;

const campLog = document.getElementById('campLog');
function addLog(author, text) {
  const div = document.createElement('div');
  div.className = 'log-item';
  div.innerHTML = `<strong style="color:#a86e14;">${author}</strong><br>${text}`;
  campLog.prepend(div);
  while (campLog.children.length > 10) campLog.lastChild.remove();
}
addLog('Alex_Gardien', 'Camp prêt : tes habitants travaillent selon leur rôle.');
addLog('Léa_Botaniste', 'Clique sur un habitant ou l’onglet Habitants pour changer son métier.');

// ================= ÉTAT PERSISTANT =================
const defaultFarm = () => ({ level: 1, penLv: 1, sheep: 1, pigs: 0, cows: 0, horses: 0, chickens: 0, ducks: 0, geese: 0, rabbits: 0, pigeons: 0, goats: 0, progress: 0, prod: { poule: 0, mouton: 0, cochon: 0, vache: 0, cheval: 0 }, alert: '' });
const defaultPlots = () => ([
  { state: 'growing', progress: 0.35, sizeLv: 1, unlocked: true,  crop: 'carottes', fertilized: false },
  { state: 'empty',   progress: 0,    sizeLv: 1, unlocked: false, crop: 'carottes', fertilized: false },
  { state: 'empty',   progress: 0,    sizeLv: 1, unlocked: false, crop: 'carottes', fertilized: false },
  { state: 'empty',   progress: 0,    sizeLv: 1, unlocked: false, crop: 'carottes', fertilized: false },
]);
const freshSurvivorStats = () => ({ hunger: 20, morale: 80, health: 100, level: 1, xp: 0, stage: 'adulte', ageDays: 0 });
const defaultSurvivors = () => ([
  { id: 'joe',   name: 'Joe',   role: 'guard',  modelIdx: 0, ...freshSurvivorStats() },
  { id: 'lea',   name: 'Léa',   role: 'garden', modelIdx: 4, ...freshSurvivorStats() },
  { id: 'marc',  name: 'Marc',  role: 'farm',   modelIdx: 1, ...freshSurvivorStats() },
  { id: 'alex',  name: 'Alex',  role: 'guard',  modelIdx: 2, ...freshSurvivorStats() },
  { id: 'sara',  name: 'Sara',  role: 'guard',  modelIdx: 5, ...freshSurvivorStats() },
  { id: 'tom',   name: 'Tom',   role: 'guard',  modelIdx: 3, ...freshSurvivorStats() },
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
  customBuildings: [],
  pendingArrival: null, lastArrivalDay: 0,
  dogs: [], palissade: { level: 1 }, dogsHungry: false,
  wood: 20, village: {}, quests: null,
  water: { brute: 15, potable: 20 }, energy: { stock: 20 }, energyNet: 0, weather: 'Soleil', weatherDay: 0, thirst: false,
  lots: [], bridge: false, shop: null
});

let S;
try {
  S = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null') || defaultState();
  if (window.__zhSetProgress) window.__zhSetProgress(35, 'Chargement de ta sauvegarde…');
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
  S.survivors.forEach(sv => { const d = freshSurvivorStats(); for (const k of Object.keys(d)) if (sv[k] === undefined) sv[k] = d[k]; if (!ROLE_LABELS[sv.role]) sv.role = 'garden'; });
  if (S.pendingArrival === undefined) S.pendingArrival = null;
  if (!S.lastArrivalDay) S.lastArrivalDay = 0;
  if (!Array.isArray(S.dogs)) S.dogs = [];
  S.dogs.forEach(dg => { if (!dg.stage) dg.stage = 'chiot'; if (dg.ageDays === undefined) dg.ageDays = 0; });
  if (!S.palissade || !S.palissade.level) S.palissade = { level: 1 };
  if (!S.basePos) S.basePos = {};
  if (S.dogsHungry === undefined) S.dogsHungry = false;
  if (S.wood === undefined) S.wood = 20;
  if (S.stone === undefined) S.stone = 0; // 🪨 Pierre : nouvelle ressource (rochers cassés par les Bûcherons/Carriers)
  if (S.stock && S.stock.planches === undefined) S.stock.planches = 0;
  if (S.stock && S.stock.blocs === undefined) S.stock.blocs = 0;
  if (!S.village || typeof S.village !== 'object') S.village = {};
  if (S.quests === undefined) S.quests = null;
  S.customBuildings.forEach(b => { if (!b.level) b.level = 1; });
  if (!S.water || typeof S.water.brute !== 'number') S.water = { brute: 15, potable: 20 };
  if (!S.energy || typeof S.energy.stock !== 'number') S.energy = { stock: 20 };
  if (S.energyNet === undefined) S.energyNet = 0;
  if (!S.weather) S.weather = 'Soleil';
  if (!S.weatherDay) S.weatherDay = 0;
  if (S.thirst === undefined) S.thirst = false;
  if (!Array.isArray(S.lots)) S.lots = [];
  if (S.bridge === undefined) S.bridge = false;
  if (S.shop === undefined) S.shop = null;
  if (S.houseUp === undefined) S.houseUp = null;
  if (S.arrivalsToday === undefined) S.arrivalsToday = 0;
  if (S.hidePaths === undefined) S.hidePaths = false; // option : masquer les chemins de terre décoratifs
  if (S.lastAttackSlot === undefined) S.lastAttackSlot = null;
  if (S.lastDayStr === undefined) S.lastDayStr = null;
} catch {
  S = defaultState();
}
// Repère de version affiché dans la bannière : permet de vérifier d'un coup d'œil
// quelle version tourne réellement (les navigateurs gardent souvent l'ancienne en mémoire).
const BUILD_TAG = 'v01/02-01h45';
// ================= SAUVEGARDE CLOUD — COMPTE GOOGLE (Firebase) =================
// Demande de Laurent (01/01/2027) : lier la sauvegarde automatique à son compte
// Google pour ne jamais perdre sa progression, gratuitement. Firebase (offre
// gratuite Spark), projet « lolo8pool » — le même que pour Belote Score.
// Principe : la sauvegarde LOCALE reste la base du jeu ; quand le joueur est
// connecté, une copie part dans Firestore (doc saves/{uid}) et la plus récente
// des deux gagne. Sans compte ou hors ligne, le jeu est strictement inchangé.
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBTk1olIWZ5C9I8PVqYXBzlGfJd3kG01m8",
  authDomain: "lolo8pool.firebaseapp.com",
  projectId: "lolo8pool",
  storageBucket: "lolo8pool.firebasestorage.app",
  messagingSenderId: "554057654515",
  appId: "1:554057654515:web:5637340fa2c1567bc59786",
  measurementId: "G-5F1DJLNSJ1"
};
let cloudUser = null, cloudDb = null, cloudPushTimer = 0;

function pushCloudSave() {
  if (!cloudUser || !cloudDb) return;
  clearTimeout(cloudPushTimer);
  cloudPushTimer = setTimeout(async () => {
    try {
      const json = localStorage.getItem(SAVE_KEY);
      if (!json) return;
      await setDoc(doc(cloudDb, 'saves', cloudUser.uid), { json, updatedAt: S.savedAt || Date.now(), tag: BUILD_TAG });
      const cs = document.getElementById('cloudStamp');
      if (cs) cs.textContent = `☁️ Cloud synchronisé à ${new Date().toLocaleTimeString('fr-FR')}`;
    } catch (e) { console.warn('pushCloudSave', e); }
  }, 8000);
}

async function syncFromCloud(user) {
  try {
    const snap = await getDoc(doc(cloudDb, 'saves', user.uid));
    if (snap.exists()) {
      const data = snap.data();
      // Partie locale toute neuve (nouvel appareil) : le cloud gagne toujours.
      const localIsFresh = (S.day || 1) <= 1 && (S.wave || 0) <= 1 && (S.gold || 0) < 200;
      if (data.json && (localIsFresh || (data.updatedAt || 0) > (S.savedAt || 0))) {
        localStorage.setItem(SAVE_KEY, data.json);
        addLog('Système', '☁️ Sauvegarde cloud trouvée : chargement de ta partie…');
        setTimeout(() => location.reload(), 800);
        return;
      }
    }
    // La partie locale est la plus récente (ou première connexion) : elle part dans le cloud.
    clearTimeout(cloudPushTimer);
    const json = localStorage.getItem(SAVE_KEY);
    if (json) await setDoc(doc(cloudDb, 'saves', user.uid), { json, updatedAt: S.savedAt || Date.now(), tag: BUILD_TAG });
    const cs = document.getElementById('cloudStamp');
    if (cs) cs.textContent = `☁️ Cloud synchronisé à ${new Date().toLocaleTimeString('fr-FR')}`;
  } catch (e) { console.warn('syncFromCloud', e); }
}

function updateCloudButton() {
  const btn = document.getElementById('cloudBtn');
  if (!btn) return;
  if (!FIREBASE_CONFIG) { btn.style.display = 'none'; return; }
  btn.style.display = '';
  btn.textContent = cloudUser ? `☁️ ${(cloudUser.displayName || 'Compte Google').split(' ')[0]} ✓` : '☁️ Compte Google';
  btn.title = cloudUser ? 'Connecté au cloud — cliquer pour se déconnecter' : 'Connecter ton compte Google pour sauvegarder ta partie dans le cloud';
}

function initCloud() {
  if (!FIREBASE_CONFIG) { updateCloudButton(); return; }
  try {
    const app = initializeApp(FIREBASE_CONFIG);
    cloudDb = getFirestore(app);
    const auth = getAuth(app);
    onAuthStateChanged(auth, (user) => {
      const was = cloudUser;
      cloudUser = user;
      updateCloudButton();
      if (user && !was) { addLog('Système', `☁️ Connecté : ${user.displayName || user.email} — ta partie est sauvegardée dans le cloud.`); syncFromCloud(user); }
      if (!user && was) addLog('Système', '☁️ Déconnecté du compte Google — la sauvegarde locale continue.');
    });
    const btn = document.getElementById('cloudBtn');
    if (btn) btn.onclick = async () => {
      try {
        if (cloudUser) await signOut(auth);
        else {
          const provider = new GoogleAuthProvider();
          try { await signInWithPopup(auth, provider); }
          catch { await signInWithRedirect(auth, provider); }
        }
      } catch (e) { console.warn('cloudBtn', e); addLog('Système', '☁️ La connexion Google a échoué — réessaie.'); }
    };
    document.addEventListener('visibilitychange', () => { if (document.hidden) pushCloudSave(); });
  } catch (e) { console.warn('initCloud', e); }
}

const save = () => {
  S.savedAt = Date.now();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch {}
  const ss = document.getElementById('saveStamp');
  if (ss) ss.textContent = `● Sauvegardé à ${new Date().toLocaleTimeString('fr-FR')} · ${BUILD_TAG}`;
  pushCloudSave();
};

// ================= SCÈNE THREE.JS =================
const wrap = document.getElementById('canvasWrap');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa8c8e8);
scene.fog = new THREE.FogExp2(0xb9c9b4, 0.0052);

const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 600);
camera.position.set(22, 18, 24);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.32;
wrap.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1.2, 0);
controls.maxPolarAngle = Math.PI / 2.2;
controls.minDistance = 9;
controls.maxDistance = 74;

scene.add(new THREE.HemisphereLight(0xe8f4ff, 0x5f7347, 1.3));
const moon = new THREE.DirectionalLight(0xffe9c4, 1.75);
moon.position.set(18, 30, 14);
moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048);
moon.shadow.camera.left = -34;
moon.shadow.camera.right = 34;
moon.shadow.camera.top = 34;
moon.shadow.camera.bottom = -34;
moon.shadow.bias = -0.0004;
moon.shadow.normalBias = 0.03;
scene.add(moon);

const warmGlow = new THREE.PointLight(0xffcb80, 2.2, 22);
warmGlow.position.set(-4, 5, -3);
scene.add(warmGlow);

// ================= TEXTURES PROCÉDURALES (dessinées en canvas : herbe, terre, bois, pierre, eau) =================
function canvasTexture(size, draw, rx = 1, ry = 1) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const speckle = (ctx, size, n, colors, rMin, rMax, alpha = 1) => {
  for (let i = 0; i < n; i++) {
    ctx.globalAlpha = alpha * (0.5 + Math.random() * 0.5);
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    const r = rMin + Math.random() * (rMax - rMin);
    ctx.beginPath();
    ctx.arc(Math.random() * size, Math.random() * size, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};
const grassTex = canvasTexture(256, (ctx, s) => {
  ctx.fillStyle = '#5d7245'; ctx.fillRect(0, 0, s, s);
  speckle(ctx, s, 2400, ['#52663c', '#68804c', '#4c6339', '#718c50', '#5d7245'], 1, 3.2);
  ctx.strokeStyle = 'rgba(46,66,32,0.35)'; ctx.lineWidth = 1;
  for (let i = 0; i < 500; i++) {
    const x = Math.random() * s, y = Math.random() * s;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (Math.random() - 0.5) * 2, y - 2 - Math.random() * 3); ctx.stroke();
  }
}, 30, 30);
const grassTexCamp = grassTex.clone(); grassTexCamp.repeat.set(5, 4); grassTexCamp.needsUpdate = true;
const dirtTex = canvasTexture(256, (ctx, s) => {
  ctx.fillStyle = '#9a8a68'; ctx.fillRect(0, 0, s, s);
  speckle(ctx, s, 1500, ['#8a7a58', '#aa9a74', '#7d6c4c', '#b3a37e'], 1, 3.6);
  speckle(ctx, s, 130, ['#8d8d84', '#76766c', '#9a9a90'], 1.2, 3.0);
}, 2, 2);
const dirtTexRoad = dirtTex.clone(); dirtTexRoad.repeat.set(8, 1); dirtTexRoad.needsUpdate = true;
const woodTex = canvasTexture(256, (ctx, s) => {
  ctx.fillStyle = '#8a6a44'; ctx.fillRect(0, 0, s, s);
  for (let p = 0; p < 4; p++) {
    const x = p * 64;
    ctx.fillStyle = ['#93744c', '#84643e', '#8f6f45', '#7d5f3a'][p];
    ctx.fillRect(x, 0, 64, s);
    ctx.strokeStyle = 'rgba(70,50,26,0.5)';
    for (let i = 0; i < 26; i++) {
      ctx.lineWidth = 0.8 + Math.random();
      ctx.beginPath();
      const gx = x + 6 + Math.random() * 52;
      ctx.moveTo(gx, 0);
      ctx.bezierCurveTo(gx + 3, s * 0.33, gx - 3, s * 0.66, gx + 2, s);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(40,26,12,0.85)';
    ctx.fillRect(x, 0, 2.5, s);
    const kx = x + 14 + Math.random() * 36, ky = Math.random() * s;
    ctx.fillStyle = 'rgba(60,40,20,0.55)';
    ctx.beginPath(); ctx.ellipse(kx, ky, 4.5, 6.5, 0, 0, Math.PI * 2); ctx.fill();
  }
}, 1, 1);
const woodTexPlank = woodTex.clone(); woodTexPlank.repeat.set(0.28, 1); woodTexPlank.needsUpdate = true;
const stoneTex = canvasTexture(256, (ctx, s) => {
  ctx.fillStyle = '#83837c'; ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 42; i++) {
    const x = Math.random() * s, y = Math.random() * s, r = 12 + Math.random() * 26;
    ctx.fillStyle = ['#8f8f88', '#78786f', '#999990', '#6f6f66'][i % 4];
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.78, Math.random(), 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(50,50,44,0.5)'; ctx.lineWidth = 2; ctx.stroke();
  }
  speckle(ctx, s, 500, ['#6a6a62', '#96968e'], 0.8, 2);
}, 1, 1);
const waterTex = canvasTexture(256, (ctx, s) => {
  ctx.fillStyle = '#2e6da4'; ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 60; i++) {
    ctx.strokeStyle = `rgba(190,225,245,${0.05 + Math.random() * 0.10})`;
    ctx.lineWidth = 1 + Math.random() * 2;
    const y = Math.random() * s;
    ctx.beginPath(); ctx.moveTo(0, y);
    for (let x = 0; x <= s; x += 32) ctx.lineTo(x, y + Math.sin(x * 0.05 + i) * 3);
    ctx.stroke();
  }
  speckle(ctx, s, 260, ['#2a6294', '#3577ae', '#2e6da4'], 2, 6, 0.5);
}, 12, 1);

// Ciel en dégradé (dôme) : bleu en haut, horizon chaud et pâle.
const skyDome = new THREE.Mesh(
  new THREE.SphereGeometry(380, 24, 12),
  new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(0x5f97d6) }, mid: { value: new THREE.Color(0xa8c8e8) }, bot: { value: new THREE.Color(0xe9e2c8) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying vec3 vP; void main(){ float h = normalize(vP).y; vec3 c = h > 0.12 ? mix(mid, top, smoothstep(0.12, 0.65, h)) : mix(bot, mid, smoothstep(-0.08, 0.12, h)); gl_FragColor = vec4(c, 1.0); }',
  })
);
scene.add(skyDome);

// ================= DÉCOR =================
// Carte immense (demande de Laurent : « on voit un carré et le vide, ce n'est
// pas réaliste ») : la prairie s'étend à 700 m, la brume fond l'horizon, une
// forêt lointaine et des collines ferment le paysage. Plus aucun bord visible.
const outerTex = grassTex.clone(); outerTex.repeat.set(120, 120); outerTex.needsUpdate = true;
const outerGround = new THREE.Mesh(
  new THREE.PlaneGeometry(700, 700),
  new THREE.MeshStandardMaterial({ map: outerTex, color: 0xb9c4a4, roughness: 0.96 })
);
outerGround.rotation.x = -Math.PI / 2;
outerGround.position.y = -0.05;
outerGround.receiveShadow = true;
scene.add(outerGround);

const campGround = new THREE.Mesh(
  new THREE.BoxGeometry(24, 0.16, 20),
  new THREE.MeshStandardMaterial({ map: grassTexCamp, color: 0xe8eed8, roughness: 0.92 })
);
campGround.position.y = -0.04;
campGround.receiveShadow = true;
scene.add(campGround);

// Forêt autour du camp : les Bûcherons y coupent du bois (Étape 5).
const TREE_SPOTS = [
  { x: -15, z: -8 }, { x: -24.5, z: 9.5 }, { x: -14, z: 11 }, { x: 14, z: -9 }, { x: 23.5, z: -9.5 },
  { x: 15, z: 10 }, { x: -9, z: -12.2 }, { x: 8, z: -12.2 }, { x: 0, z: 17 }, { x: -11, z: 14 },
];
// La rivière derrière le camp (au nord) : source d'eau brute à purifier (Étape 6).
const river = new THREE.Mesh(
  new THREE.PlaneGeometry(700, 5.5),
  new THREE.MeshStandardMaterial({ map: waterTex, color: 0xd6ecff, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.94 })
);
river.rotation.x = -Math.PI / 2;
river.position.set(0, 0.02, -15.5);
scene.add(river);
// Reflets qui défilent sur l'eau pour donner le courant
const riverFlow = [];
const flowMat = new THREE.MeshBasicMaterial({ color: 0xbfe3f2, transparent: true, opacity: 0.32 });
for (let i = 0; i < 7; i++) {
  const f = new THREE.Mesh(new THREE.PlaneGeometry(3 + (i % 3) * 1.6, 0.16), flowMat);
  f.rotation.x = -Math.PI / 2;
  f.position.set(-60 + i * 18, 0.035, -13.6 - (i % 4));
  scene.add(f);
  riverFlow.push(f);
}
const riverBank = new THREE.Mesh(
  new THREE.PlaneGeometry(700, 1.2),
  new THREE.MeshStandardMaterial({ map: dirtTex, color: 0xd8cbb0, roughness: 1 })
);
riverBank.rotation.x = -Math.PI / 2;
riverBank.position.set(0, 0.015, -12.4);
scene.add(riverBank);

function makePineTree(scale = 1, tint = 0) {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.2, 7), new THREE.MeshStandardMaterial({ color: 0x5c4630, roughness: 1 }));
  trunk.position.y = 0.6; trunk.castShadow = true;
  tree.add(trunk);
  const greens = [0x2e5230, 0x38663a, 0x2a4a2e];
  const folMat = new THREE.MeshStandardMaterial({ color: greens[tint % greens.length], roughness: 1 });
  [[1.25, 1.7, 1.35], [0.95, 1.45, 2.25], [0.62, 1.2, 3.05]].forEach(([r, h, y]) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), folMat);
    cone.position.y = y; cone.castShadow = true;
    tree.add(cone);
  });
  tree.scale.setScalar(scale);
  return tree;
}
// Déforme une géométrie de façon organique : chaque position unique reçoit le même décalage (soudures préservées).
function jitterGeo(geo, amt) {
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const h = Math.sin(v.x * 12.9898 + v.y * 78.233 + v.z * 37.719) * 43758.5453;
    const r = h - Math.floor(h);
    const h2 = Math.sin(v.x * 26.651 + v.y * 14.237 + v.z * 51.13) * 28001.8384;
    const r2 = h2 - Math.floor(h2);
    v.x += (r - 0.5) * amt;
    v.y += (r2 - 0.5) * amt * 0.7;
    v.z += ((r + r2) % 1 - 0.5) * amt;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function makeLeafyTree(scale = 1, tint = 0) {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.24, 1.5, 7), new THREE.MeshStandardMaterial({ map: woodTex, color: 0xa8895e, roughness: 1 }));
  trunk.position.y = 0.75; trunk.rotation.z = 0.04; trunk.castShadow = true;
  tree.add(trunk);
  const greens = [0x4a7038, 0x557c3e, 0x3f6531, 0x5d8442];
  const blobs = [[0, 2.6, 0, 1.25], [-0.75, 2.2, 0.25, 0.9], [0.8, 2.3, -0.2, 0.95], [0.15, 3.15, 0.3, 0.8], [-0.3, 2.45, -0.6, 0.75]];
  blobs.forEach(([x, y, z, r], bi) => {
    const mat = new THREE.MeshStandardMaterial({ color: greens[(tint + bi) % greens.length], roughness: 1, flatShading: true });
    const b = new THREE.Mesh(jitterGeo(new THREE.IcosahedronGeometry(r, 1), 0.22), mat);
    b.position.set(x, y, z);
    b.castShadow = true;
    tree.add(b);
  });
  tree.scale.setScalar(scale);
  return tree;
}
// Les arbres des TREE_SPOTS ne sont plus dessinés ici : ils font partie de la FORÊT
// VIVANTE (voir plus bas) — chaque arbre est un objet suivi que le Bûcheron peut couper.

// ================= REFONTE VISUELLE « FAÇON LOVABLE » =================
// Chemins de terre qui relient les bâtiments, lampadaires chauds, forêt dense et rochers.
// Purement décoratifs : Laurent peut les masquer via l'option de l'onglet Village
// (S.hidePaths) — « c'est moche » (01/01/2027). Aucun effet sur le jeu.
const pathMeshes = [];
function applyPathsVisibility() { pathMeshes.forEach(p => { p.visible = !S.hidePaths; }); }
const pathMat = new THREE.MeshStandardMaterial({ map: dirtTex, color: 0xe2d6ba, roughness: 1 });
function addPath(x, z, w, d) {
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), pathMat);
  p.rotation.x = -Math.PI / 2;
  p.position.set(x, 0.055, z);
  p.receiveShadow = true;
  scene.add(p);
  pathMeshes.push(p);
}
// ALLÉES DÉCORATIVES AUTOMATIQUES SUPPRIMÉES (Laurent, 01/01/2027) : « laisse
// moi décider exactement où je mets des routes » — le jeu ne dessine plus
// AUCUNE route tout seul ; seules comptent les routes/chemins/dalles que le
// joueur pose lui-même. La fonction addPath reste en place mais n'est plus
// appelée.

const lampHeads = [];
function addLamp(x, z, withLight) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.6, 7), new THREE.MeshStandardMaterial({ color: 0x3a3f35, roughness: 0.8 }));
  pole.position.y = 1.3; pole.castShadow = true;
  const headMat = new THREE.MeshStandardMaterial({ color: 0xffc46b, emissive: 0xff9d2e, emissiveIntensity: 1.4 });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 8), headMat);
  head.position.y = 2.65;
  g.add(pole, head);
  if (withLight) {
    const l = new THREE.PointLight(0xffb45e, 12, 9, 1.6);
    l.position.y = 2.65;
    g.add(l);
  }
  g.position.set(x, 0, z);
  scene.add(g);
  lampHeads.push(headMat);
}
// LAMPADAIRES DÉCORATIFS SUPPRIMÉS (Laurent, 01/01/2027, capture cerclée de
// rouge : « enlève-moi ça ») — ils bordaient l'ancienne allée automatique ;
// sans elle, ils flottaient au milieu du village, sur le chemin de ses
// routes. La fonction addLamp reste en place mais n'est plus appelée.

// Forêt dense autour du camp (positions fixes pour un décor stable), rochers et buissons.
let seedRand = 42;
const rand = () => { seedRand = (seedRand * 16807) % 2147483647; return seedRand / 2147483647; };
const inRect = (x, z, r, m = 1.5) => x > r.x0 - m && x < r.x1 + m && z > r.z0 - m && z < r.z1 + m;
// Les terrains des lots : AUCUN décor ne doit y pousser (arbres, rochers, buissons,
// fleurs, touffes d'herbe) — un lot acheté doit être propre, prêt à construire.
const LOT_RECTS = [{ x0: 12.5, z0: -6, x1: 20.5, z1: 6 }, { x0: -20.5, z0: -6, x1: -12.5, z1: 6 }, { x0: 21, z0: -6, x1: 29, z1: 6 }, { x0: -29, z0: -6, x1: -21, z1: 6 }, { x0: -8, z0: -24, x1: 8, z1: -19 },
  { x0: 29.5, z0: -6, x1: 37.5, z1: 6 }, { x0: -37.5, z0: -6, x1: -29.5, z1: 6 },
  { x0: -25, z0: -24, x1: -17, z1: -19 }, { x0: -16.5, z0: -24, x1: -8.5, z1: -19 }, { x0: 8.5, z0: -24, x1: 16.5, z1: -19 }, { x0: 17, z0: -24, x1: 25, z1: -19 },
  { x0: -25, z0: -31.5, x1: -17, z1: -24.5 }, { x0: -16.5, z0: -31.5, x1: -8.5, z1: -24.5 }, { x0: -8, z0: -31.5, x1: 8, z1: -24.5 }, { x0: 8.5, z0: -31.5, x1: 16.5, z1: -24.5 }, { x0: 17, z0: -31.5, x1: 25, z1: -24.5 },
  { x0: -23, z0: 10.5, x1: -15, z1: 18.5 }, { x0: -14.5, z0: 10.5, x1: -6.5, z1: 18.5 }, { x0: -6, z0: 10.5, x1: 6, z1: 18.5 }, { x0: 6.5, z0: 10.5, x1: 14.5, z1: 18.5 }, { x0: 15, z0: 10.5, x1: 23, z1: 18.5 },
  { x0: -23, z0: 19, x1: -15, z1: 27 }, { x0: -14.5, z0: 19, x1: -6.5, z1: 27 }, { x0: -6, z0: 19, x1: 6, z1: 27 }, { x0: 6.5, z0: 19, x1: 14.5, z1: 27 }, { x0: 15, z0: 19, x1: 23, z1: 27 },
  { x0: -14.5, z0: 27.5, x1: -6.5, z1: 35.5 }, { x0: -6, z0: 27.5, x1: 6, z1: 35.5 }, { x0: 6.5, z0: 27.5, x1: 14.5, z1: 35.5 },
  // Expansion 2 « Terres Lointaines » (mêmes rects que LOT_DEFS, à garder synchronisés)
  { x0: -25, z0: -40, x1: -17, z1: -32 }, { x0: -16.5, z0: -40, x1: -8.5, z1: -32 }, { x0: -8, z0: -40, x1: 8, z1: -32 }, { x0: 8.5, z0: -40, x1: 16.5, z1: -32 }, { x0: 17, z0: -40, x1: 25, z1: -32 },
  { x0: -37.5, z0: -31.5, x1: -25.5, z1: -19 }, { x0: -37.5, z0: -18.5, x1: -29.5, z1: -6.5 }, { x0: 25.5, z0: -31.5, x1: 37.5, z1: -19 }, { x0: 29.5, z0: -18.5, x1: 37.5, z1: -6.5 },
  { x0: -47, z0: -6, x1: -38, z1: 6 }, { x0: -47, z0: -18.5, x1: -38, z1: -6.5 }, { x0: -47, z0: -31.5, x1: -38, z1: -19 }, { x0: -47, z0: 6.5, x1: -38, z1: 18.5 }, { x0: -47, z0: 19, x1: -38, z1: 27 }, { x0: -47, z0: 27.5, x1: -38, z1: 35.5 },
  { x0: 38, z0: -6, x1: 47, z1: 6 }, { x0: 38, z0: -18.5, x1: 47, z1: -6.5 }, { x0: 38, z0: -31.5, x1: 47, z1: -19 }, { x0: 38, z0: 6.5, x1: 47, z1: 18.5 }, { x0: 38, z0: 19, x1: 47, z1: 27 }, { x0: 38, z0: 27.5, x1: 47, z1: 35.5 },
  { x0: -23, z0: 27.5, x1: -15, z1: 35.5 }, { x0: 15, z0: 27.5, x1: 23, z1: 35.5 },
  { x0: -14.5, z0: 36, x1: -6.5, z1: 43.5 }, { x0: -6, z0: 36, x1: 6, z1: 43.5 }, { x0: 6.5, z0: 36, x1: 14.5, z1: 43.5 }, { x0: -23, z0: 36, x1: -15, z1: 43.5 }, { x0: 15, z0: 36, x1: 23, z1: 43.5 },
  { x0: -37.5, z0: 27.5, x1: -23.5, z1: 35.5 }, { x0: -37.5, z0: 36, x1: -23.5, z1: 43.5 }, { x0: 23.5, z0: 27.5, x1: 37.5, z1: 35.5 }, { x0: 23.5, z0: 36, x1: 37.5, z1: 43.5 },
  { x0: -37.5, z0: -40, x1: -25.5, z1: -32 }, { x0: 25.5, z0: -40, x1: 37.5, z1: -32 },
  { x0: -25, z0: -47.5, x1: -17, z1: -40.5 }, { x0: -16.5, z0: -47.5, x1: -8.5, z1: -40.5 }, { x0: -8, z0: -47.5, x1: 8, z1: -40.5 }, { x0: 8.5, z0: -47.5, x1: 16.5, z1: -40.5 }, { x0: 17, z0: -47.5, x1: 25, z1: -40.5 },
  { x0: -55, z0: -6, x1: -47.5, z1: 6 }, { x0: -55, z0: 6.5, x1: -47.5, z1: 18.5 }, { x0: 47.5, z0: -6, x1: 55, z1: 6 }, { x0: 47.5, z0: 6.5, x1: 55, z1: 18.5 },
  { x0: -14.5, z0: 44, x1: -6.5, z1: 51 }, { x0: -6, z0: 44, x1: 6, z1: 51 }, { x0: 6.5, z0: 44, x1: 14.5, z1: 51 }];
const inLot = (x, z, m = 0.4) => LOT_RECTS.some(r => inRect(x, z, r, m));
// Horizon vivant : au-delà de la forêt exploitable, une ceinture d'arbres
// lointains et des collines ferment le paysage (aucun bord de carte visible).
// Décor pur : non suivi, sans ombres, jamais coupé par les Bûcherons.
(function buildHorizon() {
  const hillMat = new THREE.MeshStandardMaterial({ color: 0x7d9070, roughness: 1 });
  [[-215, -120, 95, 17], [190, -160, 120, 21], [30, -265, 140, 24], [-250, 60, 105, 15], [245, 95, 90, 14], [-90, 250, 130, 19], [150, 235, 100, 16]].forEach(([x, z, r, h]) => {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 12), hillMat);
    hill.scale.y = h / r;
    hill.position.set(x, 0, z);
    scene.add(hill);
  });
  const place = (minR, maxR, count, sMin, sMax) => {
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2;
      const d = minR + rand() * (maxR - minR);
      const x = Math.cos(a) * d, z = Math.sin(a) * d * 0.88;
      if (z > -19.5 && z < -11.5) continue; // jamais dans la bande de la rivière
      const t = rand() < 0.5 ? makeLeafyTree(sMin + rand() * (sMax - sMin), Math.floor(rand() * 9)) : makePineTree(sMin + rand() * (sMax - sMin), Math.floor(rand() * 9));
      t.position.set(x, 0, z);
      t.rotation.y = rand() * Math.PI;
      t.traverse(o => { o.castShadow = false; o.receiveShadow = false; });
      scene.add(t);
    }
  };
  place(58, 82, 34, 1.3, 2.0);   // bosquets intermédiaires
  place(85, 165, 110, 2.1, 3.3); // la grande forêt d'horizon
})();
function scatterPos(minR, maxR) {
  for (let tries = 0; tries < 24; tries++) {
    const a = rand() * Math.PI * 2;
    const d = minR + rand() * (maxR - minR);
    const x = Math.cos(a) * d, z = Math.sin(a) * d * 0.85;
    if (z < -11.8 && z > -19.2) continue;                    // pas dans la rivière
    if (Math.abs(x) < 14 && Math.abs(z) < 12) continue;      // pas dans le camp
    if (inLot(x, z, 2.0)) continue; // pas dans les lots (ni collé à leur bordure)
    if (Math.abs(z - 14.8) < 2.4 && Math.abs(x) < 19) continue; // pas sur les véhicules
    return { x, z };
  }
  return null;
}
// ============ FORÊT VIVANTE (demande de Laurent, 01/01/2027) ============
// Chaque arbre et chaque rocher est un objet SUIVI : le Bûcheron nettoie d'abord les
// abords du camp (cible la plus proche du camp), on voit l'arbre trembler sous la hache,
// tomber et disparaître — puis il va planter un jeune arbre LOIN du camp, qui pousse
// en ~2 min 30. La forêt recule mais ne disparaît jamais. Pareil pour les rochers :
// brisés près du camp (+2⚙️ dans les décombres), ils réapparaissent au loin.
const forestTrees = [];
const forestRocks = [];
function spawnTree(x, z, growth = 1) {
  const base = 0.9 + rand() * 0.7;
  const g = rand() < 0.45 ? makeLeafyTree(base, Math.floor(rand() * 9)) : makePineTree(base, Math.floor(rand() * 9));
  g.position.set(x, 0, z);
  g.rotation.y = rand() * Math.PI;
  g.scale.setScalar(base * (0.25 + 0.75 * growth));
  scene.add(g);
  const t = { x, z, group: g, growth, baseScale: base, state: growth >= 1 ? 'ready' : 'grow', fallT: 0 };
  forestTrees.push(t);
  return t;
}
const scatterRockMat = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xd8d8d0, roughness: 1, flatShading: true });
function spawnRock(x, z) {
  const rock = new THREE.Mesh(jitterGeo(new THREE.DodecahedronGeometry(0.35 + rand() * 0.5, 1), 0.10), scatterRockMat);
  rock.position.set(x, 0.25, z);
  rock.rotation.set(rand() * 3, rand() * 3, rand() * 3);
  rock.castShadow = true;
  scene.add(rock);
  const r = { x, z, group: rock, state: 'idle', fallT: 0 };
  forestRocks.push(r);
  return r;
}
// La cible la plus proche du camp : le Bûcheron nettoie les abords en premier.
// Le rocher cassable le plus proche du camp (la cible prioritaire du Carrier).
function nearestRockTarget() {
  let best = null, bd = Infinity;
  for (const r of forestRocks) {
    if (r.state !== 'idle') continue;
    const d = r.x * r.x + r.z * r.z;
    if (d < bd) { bd = d; best = { type: 'rock', ref: r }; }
  }
  return best;
}
function nearestClearTarget() {
  let best = null, bd = Infinity;
  forestTrees.forEach(t => { if (t.state !== 'ready') return; const d = t.x * t.x + t.z * t.z; if (d < bd) { bd = d; best = { type: 'tree', ref: t }; } });
  forestRocks.forEach(r => { if (r.state !== 'idle') return; const d = r.x * r.x + r.z * r.z; if (d < bd) { bd = d; best = { type: 'rock', ref: r }; } });
  return best;
}
// Un emplacement LOIN du camp pour replanter (la forêt se régénère au loin).
function pickPlantSpot() {
  for (let i = 0; i < 16; i++) {
    const a = rand() * Math.PI * 2;
    const d = 26 + rand() * 26;
    const x = Math.cos(a) * d, z = Math.sin(a) * d * 0.85;
    if (z < -11.8 && z > -19.2) continue; // pas dans la rivière
    if (inLot(x, z, 1.5)) continue;
    if (forestTrees.some(t => Math.hypot(t.x - x, t.z - z) < 2.4)) continue;
    return { x, z };
  }
  return null;
}
TREE_SPOTS.forEach(sp => { if (!inLot(sp.x, sp.z, 0.5)) spawnTree(sp.x, sp.z, 1); }); // jamais d'arbre DANS un lot (deux emplacements tombaient dans les lots du sud)
for (let i = 0; i < 64; i++) { const p = scatterPos(17, 52); if (p) spawnTree(p.x, p.z, 1); }
for (let i = 0; i < 22; i++) { const p = scatterPos(13.5, 48); if (p) spawnRock(p.x, p.z); }
const bushMats = [0x40663a, 0x4a7038, 0x3a5c30].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 1, flatShading: true }));
for (let i = 0; i < 22; i++) {
  const p = scatterPos(13, 30);
  if (!p) continue;
  const bush = new THREE.Mesh(jitterGeo(new THREE.IcosahedronGeometry(0.5 + rand() * 0.45, 1), 0.14), bushMats[i % 3]);
  bush.position.set(p.x, 0.35, p.z);
  bush.scale.y = 0.72;
  bush.castShadow = true;
  scene.add(bush);
}
// Petites fleurs sauvages dans l'herbe du camp et aux abords.
const flowerMats = [0xffffff, 0xffd94d, 0xff9db0, 0xc39bd3].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 }));
const stemMat = new THREE.MeshStandardMaterial({ color: 0x4c7038, roughness: 1 });
for (let i = 0; i < 42; i++) {
  const inCampF = i < 26;
  const x = inCampF ? (rand() * 2 - 1) * 11.2 : (rand() * 2 - 1) * 20;
  const z = inCampF ? (rand() * 2 - 1) * 9.2 : (rand() * 2 - 1) * 16;
  if (!inCampF && Math.abs(x) < 13 && Math.abs(z) < 11) continue;
  if (z < -11.8 && z > -19.2) continue;
  if (inLot(x, z)) continue;
  const fl = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.30, 5), stemMat);
  stem.position.y = 0.15;
  const headF = new THREE.Mesh(new THREE.SphereGeometry(0.068, 7, 6), flowerMats[i % 4]);
  headF.position.y = 0.33; headF.scale.y = 0.75;
  fl.add(stem, headF);
  fl.position.set(x, 0, z);
  scene.add(fl);
}
// Touffes d'herbe et nuances de sol : un sol vivant plutôt qu'un aplat vert
const tuftMats = [0x55763c, 0x648a46, 0x48652f].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 1 }));
for (let i = 0; i < 170; i++) {
  const inCamp = i < 110;
  const x = inCamp ? (rand() * 2 - 1) * 11.4 : (rand() * 2 - 1) * 30;
  const z = inCamp ? (rand() * 2 - 1) * 9.4 : (rand() * 2 - 1) * 24;
  if (!inCamp && Math.abs(x) < 13 && Math.abs(z) < 11) continue;
  if (z < -11.8 && z > -19.2) continue;
  if (inLot(x, z)) continue;
  const t = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.34 + rand() * 0.2, 5), tuftMats[i % 3]);
  t.position.set(x, 0.2, z);
  t.rotation.z = (rand() - 0.5) * 0.35;
  scene.add(t);
}
// RONDS VERTS SUPPRIMÉS (Laurent, 01/01/2027 : « des ronds verts sur le sol, une
// incohérence sur les routes, c'est moche ») : les 12 disques de « nuances de sol »
// posés au hasard dans le camp tombaient aussi sur les chemins de terre et se
// voyaient comme des cercles verts incohérents. La texture d'herbe suffit.

// Nuages qui dérivent lentement dans le ciel.
const clouds = [];
const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x8fa5bd, emissiveIntensity: 0.45, roughness: 1, transparent: true, opacity: 0.95 });
for (let i = 0; i < 7; i++) {
  const cl = new THREE.Group();
  const n = 3 + Math.floor(rand() * 3);
  for (let j = 0; j < n; j++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(1.6 + rand() * 1.8, 10, 8), cloudMat);
    s.position.set(j * 1.9 - n * 0.9, rand() * 0.5, (rand() - 0.5) * 1.6);
    s.scale.y = 0.42;
    cl.add(s);
  }
  cl.position.set(-70 + rand() * 140, 20 + rand() * 5, -38 + rand() * 48);
  cl.userData.speed = 0.25 + rand() * 0.35;
  scene.add(cl);
  clouds.push(cl);
}

// Fumée de la cheminée de la Maison : volutes douces qui montent et se dispersent.
const smokeCanvas = document.createElement('canvas');
smokeCanvas.width = smokeCanvas.height = 64;
const smokeCtx = smokeCanvas.getContext('2d');
const smokeGrad = smokeCtx.createRadialGradient(32, 32, 2, 32, 32, 30);
smokeGrad.addColorStop(0, 'rgba(246,246,246,0.85)');
smokeGrad.addColorStop(0.55, 'rgba(236,236,236,0.32)');
smokeGrad.addColorStop(1, 'rgba(236,236,236,0)');
smokeCtx.fillStyle = smokeGrad;
smokeCtx.fillRect(0, 0, 64, 64);
const smokeTex = new THREE.CanvasTexture(smokeCanvas);
const smokeGroup = new THREE.Group();
scene.add(smokeGroup);
const smokePuffs = [];
for (let i = 0; i < 9; i++) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, opacity: 0, depthWrite: false }));
  sp.userData.off = i / 9;
  smokeGroup.add(sp);
  smokePuffs.push(sp);
}

// Poussière dorée et pollen qui flottent dans l'air du camp.
const motePos = [];
for (let i = 0; i < 90; i++) motePos.push((Math.random() * 2 - 1) * 16, 0.4 + Math.random() * 3.4, (Math.random() * 2 - 1) * 13);
const moteGeo = new THREE.BufferGeometry();
moteGeo.setAttribute('position', new THREE.Float32BufferAttribute(motePos, 3));
const motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({ color: 0xfff0b8, size: 0.07, transparent: true, opacity: 0.5, depthWrite: false }));
scene.add(motes);

const buildGround = new THREE.Mesh(
  new THREE.PlaneGeometry(120, 110),
  new THREE.MeshBasicMaterial({ visible: false })
);
buildGround.rotation.x = -Math.PI / 2;
buildGround.position.y = 0.05;
scene.add(buildGround);

const roadMat = new THREE.MeshStandardMaterial({ map: dirtTexRoad, color: 0xbfae90, roughness: 0.94 });
// ROUTE EXTÉRIEURE AUTOMATIQUE SUPPRIMÉE elle aussi (même demande de Laurent) :
// plus aucune route imposée par le jeu, le joueur trace les siennes.
applyPathsVisibility();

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

// ANCIEN MUR MÉTALLIQUE RETIRÉ (01/01/2027) : le jeu d'origine avait une clôture en
// panneaux grillagés autour du camp, ajoutée directement à la scène. Quand la palissade
// en bois a été construite par-dessus, ce vieux mur est resté — invisible au milieu des
// planches côté camp, mais il barrait toujours le passage vers les lots défrichés
// (c'est lui que Laurent voyait « entre les 2 »). La palissade en bois est désormais
// la seule barrière du camp.
// PILIERS DE PORTE SUPPRIMÉS EUX AUSSI (Laurent, 01/01/2027, capture cerclée
// de rouge : « enlève-moi ça ») — les deux gros piliers sombres à chapeau
// lumineux de l'entrée sud gênaient son tracé de routes. L'entrée reste
// marquée par la palissade elle-même et ses 4 portes.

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

// Pour les modèles ANIMÉS (personnages, animaux, zombies) : la boîte du fichier 3D est fausse
// (pose figée minuscule ou déformée), ce qui donnait un mouton géant et des habitants invisibles.
// On mesure la taille réelle sur le squelette du modèle, puis on met à l'échelle par la HAUTEUR.
function fitSkinnedModel(obj, targetH, yOffset = 0, rotY = 0) {
  const measure = () => {
    obj.updateMatrixWorld(true);
    const box = new THREE.Box3();
    let found = false;
    obj.traverse(o => {
      if (o.isSkinnedMesh && o.skeleton) {
        o.skeleton.update();
        o.computeBoundingBox();
        if (o.boundingBox && !o.boundingBox.isEmpty()) {
          box.union(o.boundingBox.clone().applyMatrix4(o.matrixWorld));
          found = true;
        }
      }
    });
    return found && !box.isEmpty() ? box : null;
  };
  const box = measure();
  if (!box) { fitModel(obj, targetH, yOffset, rotY); return; }
  const size = box.getSize(new THREE.Vector3());
  obj.scale.setScalar(targetH / Math.max(size.y, 0.01));
  const box2 = measure() || box;
  const center = box2.getCenter(new THREE.Vector3());
  obj.position.set(-center.x, -box2.min.y + yOffset, -center.z);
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
  if (Math.abs(rx) < 2.8 && rz < -10.5 && rz > -21.5) continue; // pas SUR le pont ! (l'anneau d'origine y posait un gros rocher en plein passage — Laurent : « il y a un gros caillou sur le pont, pourquoi ? »)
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

// ================= ÉTIQUETTES FLOTTANTES (façon Lovable) =================
function makeLabel(scaleW = 4.4) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 128;
  const tex = new THREE.CanvasTexture(canvas);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(scaleW, scaleW / 4, 1);
  // Propriété directe (pas userData) : la fonction tag() du jeu écrase userData des enfants.
  sp.setText = (text) => {
    if (sp._labelText === text) return;
    sp._labelText = text;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 512, 128);
    ctx.beginPath();
    ctx.roundRect(8, 24, 496, 80, 24);
    ctx.fillStyle = 'rgba(12,18,12,0.78)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.font = 'bold 42px system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 66, 480);
    tex.needsUpdate = true;
  };
  return sp;
}

// ================= BÂTIMENTS (modèles procéduraux façon Lovable) =================
function makeCabin(lv) {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xdcc19c, roughness: 0.9 });
  const woodDark = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xa5855e, roughness: 0.9 });
  const roofMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x96754e, roughness: 0.95 });
  const W = 4.4, D = 3.4, H = 2.3;
  const body = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), wood);
  body.position.y = H / 2; body.castShadow = true; body.receiveShadow = true;
  g.add(body);
  for (let i = 0; i < 4; i++) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(W + 0.14, 0.15, D + 0.14), woodDark);
    band.position.y = 0.45 + i * 0.55;
    g.add(band);
  }
  const roofGeo = new THREE.BoxGeometry(W * 0.64, 0.14, D + 0.8);
  const r1 = new THREE.Mesh(roofGeo, roofMat);
  r1.position.set(-W * 0.26, H + 0.72, 0); r1.rotation.z = 0.72; r1.castShadow = true;
  const r2 = new THREE.Mesh(roofGeo, roofMat);
  r2.position.set(W * 0.26, H + 0.72, 0); r2.rotation.z = -0.72; r2.castShadow = true;
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.17, D + 0.8), woodDark);
  ridge.position.y = H + 1.38;
  g.add(r1, r2, ridge);
  const chim = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.1, 0.45), new THREE.MeshStandardMaterial({ color: 0x8d8d84, roughness: 1 }));
  chim.position.set(W * 0.28, H + 1.1, 0.5); chim.castShadow = true;
  g.add(chim);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.5, 0.08), woodDark);
  door.position.set(-0.7, 0.75, D / 2 + 0.04);
  g.add(door);
  const winMat = new THREE.MeshStandardMaterial({ color: 0xffc46b, emissive: 0xff9d2e, emissiveIntensity: 1.15 });
  [[0.75], [-1.55]].forEach(([wx]) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.6, 0.06), winMat);
    win.position.set(wx, 1.35, D / 2 + 0.04);
    g.add(win);
    const winB = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.6, 0.06), winMat);
    winB.position.set(wx, 1.35, -D / 2 - 0.04);
    g.add(winB);
  });
  if (lv >= 2) {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 1.1), woodDark);
    deck.position.set(-0.2, 0.08, D / 2 + 0.55); deck.castShadow = true;
    const awn = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 1.2), roofMat);
    awn.position.set(-0.2, 2.0, D / 2 + 0.55); awn.rotation.x = 0.25;
    g.add(deck, awn);
    [-1.7, 1.3].forEach(px => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.0, 0.14), woodDark);
      post.position.set(px, 1.0, D / 2 + 1.0);
      g.add(post);
    });
  }
  if (lv >= 4) {
    const annex = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.7, 2.6), wood);
    annex.position.set(W / 2 + 0.9, 0.85, 0); annex.castShadow = true;
    const aRoof = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.12, 3.0), roofMat);
    aRoof.position.set(W / 2 + 0.9, 1.95, 0); aRoof.rotation.z = -0.18; aRoof.castShadow = true;
    g.add(annex, aRoof);
  }
  if (lv >= 6) {
    const dormer = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.9, 1.1), wood);
    dormer.position.set(-0.9, H + 0.95, 0.6); dormer.castShadow = true;
    const dWin = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.06), winMat);
    dWin.position.set(-0.9, H + 0.95, 1.16);
    g.add(dormer, dWin);
  }
  g.scale.setScalar(1 + (lv - 1) * 0.05);
  return g;
}

function makeArmory(lv) {
  const g = new THREE.Group();
  const stand = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.25, 2.8), new THREE.MeshStandardMaterial({ color: 0x5a5c4c, roughness: 0.95 }));
  stand.position.y = 0.12; stand.receiveShadow = true;
  g.add(stand);
  const stone = new THREE.MeshStandardMaterial({ color: 0x7a7d74, roughness: 1 });
  const woodD = new THREE.MeshStandardMaterial({ color: 0x54432a, roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.9, 2.2), stone);
  body.position.y = 1.2; body.castShadow = true;
  g.add(body);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.35, 1.0, 4), new THREE.MeshStandardMaterial({ color: 0x3f4a44, roughness: 0.9 }));
  roof.position.y = 2.65; roof.rotation.y = Math.PI / 4; roof.castShadow = true;
  g.add(roof);
  const doorM = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.4, 0.08), new THREE.MeshStandardMaterial({ color: 0x3c4148, metalness: 0.6, roughness: 0.5 }));
  doorM.position.set(0, 0.95, 1.14);
  g.add(doorM);
  const crateMat = new THREE.MeshStandardMaterial({ color: 0x8a6844, roughness: 0.95 });
  [[-1.15, 1.5, 0.62], [-0.45, 1.55, 0.55], [-0.8, 2.0, 0.5]].forEach(([cx, cz, cs], i) => {
    const crate = new THREE.Mesh(new THREE.BoxGeometry(cs, cs, cs), crateMat);
    crate.position.set(cx, 0.25 + cs / 2 + (i === 2 ? 0.55 : 0), cz);
    crate.castShadow = true;
    g.add(crate);
  });
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.8, 9), new THREE.MeshStandardMaterial({ color: 0x5d6e46, roughness: 0.8 }));
  barrel.position.set(1.25, 0.65, 1.35); barrel.castShadow = true;
  g.add(barrel);
  // Fusil décoratif sur la façade (boîte + canon), bien visible et pas un tank.
  const gunMat = new THREE.MeshStandardMaterial({ color: 0x2e2e2e, metalness: 0.6, roughness: 0.4 });
  const gunBody = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 0.16), gunMat);
  gunBody.position.set(0.55, 1.75, 1.18); gunBody.rotation.z = -0.5;
  const gunBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.8, 6), gunMat);
  gunBarrel.rotation.z = Math.PI / 2 - 0.5; gunBarrel.position.set(1.25, 2.05, 1.18);
  g.add(gunBody, gunBarrel);
  g.scale.setScalar(1 + (lv - 1) * 0.05);
  return g;
}

function makeWatchtower(lv) {
  const g = new THREE.Group();
  const legMat = new THREE.MeshStandardMaterial({ color: 0x6e5136, roughness: 0.9 });
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.5, 0.3, 12), legMat);
  pad.position.y = 0.15; pad.receiveShadow = true;
  g.add(pad);
  [[-0.75, -0.75], [0.75, -0.75], [-0.75, 0.75], [0.75, 0.75]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.6, 0.2), legMat);
    leg.position.set(lx, 1.95, lz); leg.castShadow = true;
    g.add(leg);
  });
  const plat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 2.2), legMat);
  plat.position.y = 3.8; plat.castShadow = true;
  g.add(plat);
  const railMat = new THREE.MeshStandardMaterial({ color: 0x54432a, roughness: 0.9 });
  [[0, -1.02], [0, 1.02]].forEach(([rx, rz]) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 0.1), railMat);
    rail.position.set(rx, 4.15, rz);
    g.add(rail);
  });
  const roofT = new THREE.Mesh(new THREE.ConeGeometry(1.95, 0.85, 4), new THREE.MeshStandardMaterial({ color: 0x4c5a48, roughness: 0.9 }));
  roofT.position.y = 5.1; roofT.rotation.y = Math.PI / 4; roofT.castShadow = true;
  g.add(roofT);
  [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.13, 1.0, 0.13), legMat);
    post.position.set(px, 4.4, pz);
    g.add(post);
  });
  const gunMat = new THREE.MeshStandardMaterial({ color: 0x2b2b2e, metalness: 0.65, roughness: 0.35 });
  const gun = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 1.1), gunMat);
  gun.position.set(0, 4.15, 0.4);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 1.05, 8), gunMat);
  barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 4.2, 1.35);
  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.22, 8), gunMat);
  muzzle.rotation.x = Math.PI / 2; muzzle.position.set(0, 4.2, 1.9);
  const ammoBox = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.28, 0.5), new THREE.MeshStandardMaterial({ color: 0x55613f, metalness: 0.3, roughness: 0.6 }));
  ammoBox.position.set(0.42, 4.05, 0.2);
  const shield = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.55, 0.06), new THREE.MeshStandardMaterial({ color: 0x4a4f45, metalness: 0.55, roughness: 0.45 }));
  shield.position.set(0, 4.05, 0.95); shield.rotation.x = -0.12;
  g.add(gun, barrel, muzzle, ammoBox, shield);
  if (lv >= 3) {
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xa5936e, roughness: 1 });
    [[-0.7, 0.9], [0.7, 0.9], [0, 1.0]].forEach(([sx, sz]) => {
      const bag = new THREE.Mesh(new THREE.SphereGeometry(0.32, 7, 6), sandMat);
      bag.position.set(sx, 3.95, sz); bag.scale.y = 0.55;
      g.add(bag);
    });
  }
  return g;
}

const houseGroup = new THREE.Group();
let houseScaffold = null; // échafaudage visible pendant l'amélioration de la Maison
houseGroup.position.set(-5.0, 0, -3.5);
if (S.basePos?.house) houseGroup.position.set(S.basePos.house.x, 0, S.basePos.house.z);
houseGroup.userData = { kind: 'house' };
houseGroup.add(makeCabin(1));
houseGroup.userData._appliedLv = 1;
const houseLabel = makeLabel(4.6);
houseLabel.position.y = 5.9;
houseGroup.add(houseLabel);
scene.add(houseGroup);
tag(houseGroup, 'house');

const armoryGroup = new THREE.Group();
armoryGroup.position.set(5.4, 0, -5.2);
if (S.basePos?.armory) armoryGroup.position.set(S.basePos.armory.x, 0, S.basePos.armory.z);
armoryGroup.userData = { kind: 'armory' };
armoryGroup.add(makeArmory(1));
armoryGroup.userData._appliedLv = 1;
const armoryLabel = makeLabel(4.2);
armoryLabel.position.y = 4.3;
armoryGroup.add(armoryLabel);
scene.add(armoryGroup);
tag(armoryGroup, 'armory');

const turrets = [];
[[-8.4, 5.2]].forEach(([x, z], idx) => {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const bpT = S.basePos?.['turret' + idx];
  if (bpT) g.position.set(bpT.x, 0, bpT.z);
  g.userData = { kind: 'turret', extra: { idx } };
  g.add(makeWatchtower(1));
  g.userData._appliedLv = 1;
  scene.add(g);
  tag(g, 'turret', { idx });
  turrets.push({ g, cooldown: 0 });
});

// ================= HABITANTS AUTONOMES =================
const survivorAgents = [];

function createRoleColor(role) {
  const colors = {
    garden: 0x67d96f, farm: 0xf2c14e, guard: 0x5da9ff, baker: 0xe8a04c,
    builder: 0xd97b38, architect: 0x4a6fa5, cook: 0xf2f0e6, smith: 0xb8b0a4, merchant: 0xffd94d,
    healer: 0xff6b6b, trainer: 0xa678d8, lumberjack: 0x3f9e57, scavenger: 0x8a9a5b,
    carrier: 0x9a8f7a, scieur: 0xc98a4b, macon: 0xa8a29a, logisticien: 0x4f9da6,
    teacher: 0x7a5fa0, hunter: 0x6b7c3f, fisher: 0x3e7ea6, gatherer: 0xc2a14d, herbalist: 0x4e9e62, tailor: 0xd46a9e,
  };
  return colors[role] ?? 0x5da9ff;
}

// ================= MODÈLES RÉALISTES FABRIQUÉS EN CODE =================
// Les fichiers 3D fournis (personnages, animaux) sont déformés à l'affichage (tailles fausses).
// Laurent veut un jeu réaliste : on fabrique donc les êtres vivants en code, aux bonnes proportions.
const SKIN_TONES = [0xf2c79b, 0xe0ac82, 0xc68863, 0x8d5a3b];
const HAIR_COLORS = [0x2e2018, 0x4a3220, 0x7a5230, 0xb8b0a4, 0x1c1c1c];
const PANTS_COLORS = [0x3a4453, 0x54432a, 0x2e3a2e, 0x5a4632];

// ================= PERSONNAGES ARTICULÉS (arrondis, genoux/coudes, outils par métier) =================
function makeHuman(role, modelIdx = 0, zombie = false) {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: zombie ? 0x7fae56 : SKIN_TONES[modelIdx % SKIN_TONES.length], roughness: 0.65 });
  const shirt = new THREE.MeshStandardMaterial({ color: zombie ? 0x5f7050 : createRoleColor(role), roughness: 0.85 });
  const pants = new THREE.MeshStandardMaterial({ color: zombie ? 0x37332c : PANTS_COLORS[modelIdx % PANTS_COLORS.length], roughness: 0.9 });
  const hairMat = new THREE.MeshStandardMaterial({ color: zombie ? 0x2e2e24 : HAIR_COLORS[modelIdx % HAIR_COLORS.length], roughness: 0.95 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x35302a, roughness: 0.8 });
  const cap = (mat, r, len, x, y, z) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 3, 10), mat); m.position.set(x, y, z); m.castShadow = true; return m; };

  const mkLeg = (side) => {
    const hip = new THREE.Group(); hip.position.set(0.11 * side, 1.02, 0);
    hip.add(cap(pants, 0.082, 0.26, 0, -0.21, 0));
    const knee = new THREE.Group(); knee.position.set(0, -0.46, 0); hip.add(knee);
    knee.add(cap(pants, 0.064, 0.24, 0, -0.20, 0));
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.055, 0.23), darkMat);
    foot.position.set(0, -0.52, 0.05); foot.castShadow = true; knee.add(foot);
    g.add(hip);
    return { hip, knee };
  };
  const legL = mkLeg(-1), legR = mkLeg(1);

  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 9), pants);
  pelvis.scale.set(0.42, 0.24, 0.30); pelvis.position.y = 1.04; pelvis.castShadow = true; g.add(pelvis);

  const torso = new THREE.Group(); torso.position.y = 1.06; g.add(torso);
  const chest = cap(shirt, 0.185, 0.30, 0, 0.30, 0); chest.scale.set(1.12, 1, 0.78); torso.add(chest);
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.215, 0.09, 12), darkMat);
  belt.position.y = 0.05; belt.scale.z = 0.8; torso.add(belt);

  const headP = new THREE.Group(); headP.position.y = 0.58; torso.add(headP);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.10, 8), skin); headP.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), skin);
  head.position.y = 0.12; head.scale.set(0.92, 1.05, 0.98); head.castShadow = true; headP.add(head);
  [-1, 1].forEach(s => { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), darkMat); eye.position.set(0.055 * s, 0.14, 0.138); headP.add(eye); });
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.163, 12, 10), hairMat);
  hair.position.set(0, 0.165, -0.018); hair.scale.set(0.98, 0.82, 1.0); headP.add(hair);
  if (modelIdx >= 4 && !zombie) {
    const lh = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.40, 0.09), hairMat);
    lh.position.set(0, -0.04, -0.135); lh.castShadow = true; headP.add(lh);
  }
  if (!zombie) {
    const hat = new THREE.Group(); hat.position.y = 0.19; headP.add(hat);
    if (role === 'garden' || role === 'farm') {
      const straw = new THREE.MeshStandardMaterial({ color: 0xdcbc72, roughness: 0.9 });
      hat.add(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.27, 0.025, 14), straw));
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), straw); dome.position.y = 0.01; hat.add(dome);
    } else if (role === 'builder' || role === 'smith' || role === 'architect' || role === 'macon' || role === 'carrier') {
      const helmMat = new THREE.MeshStandardMaterial({ color: role === 'builder' ? 0xe8b93b : role === 'architect' ? 0xf5f5f0 : role === 'macon' ? 0xd8d3c8 : role === 'carrier' ? 0xc9a227 : 0x8a8f96, roughness: 0.4, metalness: 0.2 });
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.175, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), helmMat); helm.position.y = 0.02; hat.add(helm);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.02, 14), helmMat); brim.position.y = 0.02; hat.add(brim);
    } else if (role === 'cook' || role === 'baker') {
      const white = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.8 });
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.17, 0.12, 12), white); band.position.y = 0.05; hat.add(band);
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 9), white); top.position.y = 0.16; top.scale.y = 0.75; hat.add(top);
    } else if (role === 'guard') {
      const capM = new THREE.MeshStandardMaterial({ color: 0x44503c, roughness: 0.85 });
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.168, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), capM); dome.position.y = 0.015; hat.add(dome);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.02, 0.13), capM); visor.position.set(0, 0.01, 0.19); hat.add(visor);
    } else if (role === 'healer') {
      const white = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.8 });
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.168, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), white); dome.position.y = 0.015; hat.add(dome);
      const red = new THREE.MeshBasicMaterial({ color: 0xc23b2e });
      const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.022, 0.012), red); c1.position.set(0, 0.10, 0.152); hat.add(c1);
      const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.07, 0.012), red); c2.position.set(0, 0.10, 0.153); hat.add(c2);
    } else if (role === 'lumberjack' || role === 'scieur') {
      const beanie = new THREE.Mesh(new THREE.SphereGeometry(0.168, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: role === 'scieur' ? 0x3f6d9e : 0x9c3d34, roughness: 0.95 }));
      beanie.position.y = 0.02; hat.add(beanie);
    } else if (role === 'logisticien') {
      const capLM = new THREE.MeshStandardMaterial({ color: 0xe07b39, roughness: 0.8 });
      const domeL = new THREE.Mesh(new THREE.SphereGeometry(0.168, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), capLM); domeL.position.y = 0.015; hat.add(domeL);
      const visorL = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.02, 0.13), capLM); visorL.position.set(0, 0.01, 0.19); hat.add(visorL);
    } else if (role === 'teacher') {
      // Chapeau de diplômé : planche noire plate + pompon doré.
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.025, 0.30), new THREE.MeshStandardMaterial({ color: 0x23232a, roughness: 0.7 }));
      board.position.y = 0.10; board.rotation.y = 0.4; hat.add(board);
      const tassel = new THREE.Mesh(new THREE.SphereGeometry(0.035, 7, 6), new THREE.MeshStandardMaterial({ color: 0xe8b93b, roughness: 0.6 }));
      tassel.position.set(0.15, 0.08, 0.15); hat.add(tassel);
    } else if (role === 'hunter') {
      // Capuche verte de chasseur.
      const hood = new THREE.Mesh(new THREE.SphereGeometry(0.175, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.6), new THREE.MeshStandardMaterial({ color: 0x51632f, roughness: 0.95 }));
      hood.position.y = 0.02; hat.add(hood);
    } else if (role === 'fisher') {
      // Chapeau de pluie jaune à large bord.
      const yel = new THREE.MeshStandardMaterial({ color: 0xe8c832, roughness: 0.6 });
      const domeF = new THREE.Mesh(new THREE.SphereGeometry(0.168, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), yel); domeF.position.y = 0.015; hat.add(domeF);
      const brimF = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.02, 14), yel); brimF.position.y = 0.0; hat.add(brimF);
    } else if (role === 'gatherer') {
      // Chapeau de paille du cueilleur.
      const straw = new THREE.MeshStandardMaterial({ color: 0xd9b96a, roughness: 0.95 });
      const domeG = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), straw); domeG.position.y = 0.015; hat.add(domeG);
      const brimG = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.015, 14), straw); brimG.position.y = 0.0; hat.add(brimG);
    } else if (role === 'herbalist') {
      // Bandeau vert de l'herboriste, avec une petite feuille.
      const bandH = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.172, 0.07, 12), new THREE.MeshStandardMaterial({ color: 0x3e7d46, roughness: 0.8 }));
      bandH.position.y = 0.06; hat.add(bandH);
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.045, 7, 6), new THREE.MeshStandardMaterial({ color: 0x69b84c, roughness: 0.7 }));
      leaf.position.set(0.13, 0.12, 0.10); leaf.scale.set(1, 0.45, 1.6); hat.add(leaf);
    }
  } else {
    headP.rotation.z = 0.14; headP.rotation.x = 0.10;
  }

  const mkArm = (side) => {
    const sh = new THREE.Group(); sh.position.set(0.27 * side, 0.50, 0); torso.add(sh);
    sh.add(cap(shirt, 0.062, 0.20, 0, -0.15, 0));
    const el = new THREE.Group(); el.position.set(0, -0.32, 0); sh.add(el);
    el.add(cap(skin, 0.048, 0.18, 0, -0.13, 0));
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 7), skin);
    hand.position.set(0, -0.29, 0); hand.castShadow = true; el.add(hand);
    return { sh, el };
  };
  const armL = mkArm(-1), armR = mkArm(1);

  const tool = new THREE.Group(); tool.position.set(0, -0.30, 0.02); armR.el.add(tool);
  const woodM = new THREE.MeshStandardMaterial({ color: 0x8a6a44, roughness: 0.9 });
  const steelM = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.35, metalness: 0.7 });
  if (!zombie) {
    if (role === 'garden') {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.52, 6), woodM); h.rotation.x = 0.5; tool.add(h);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 0.05), steelM); blade.position.set(0, -0.12, 0.13); blade.rotation.x = 0.5; tool.add(blade);
    } else if (role === 'lumberjack') {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.023, 0.55, 6), woodM); h.rotation.x = 0.25; tool.add(h);
      const hd = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.13, 0.22), steelM); hd.position.set(0, 0.16, 0.06); tool.add(hd);
    } else if (role === 'builder' || role === 'smith') {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.32, 6), woodM); h.rotation.x = 0.3; tool.add(h);
      const hd = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.16), steelM); hd.position.set(0, 0.12, 0.04); tool.add(hd);
    } else if (role === 'architect') {
      // Un plan roulé sous le bras, cerclé de rouge.
      const plan = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 8), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.7 })); plan.rotation.x = 0.3; tool.add(plan);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.05, 8), new THREE.MeshStandardMaterial({ color: 0xc94f42, roughness: 0.6 })); band.rotation.x = 0.3; tool.add(band);
    } else if (role === 'cook') {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.30, 6), steelM); h.rotation.x = 0.4; tool.add(h);
      const cup = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), steelM); cup.position.set(0, -0.10, 0.06); cup.scale.y = 0.6; tool.add(cup);
    } else if (role === 'baker') {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 8), woodM); pin.rotation.z = Math.PI / 2; tool.add(pin);
    } else if (role === 'guard') {
      // Fusil construit LE LONG du bras (axe Y de la main) : porté canon vers le bas au repos, il se retrouve pointé vers l'avant quand le bras se lève pour tirer.
      const gunM = new THREE.MeshStandardMaterial({ color: 0x2b2b2e, metalness: 0.6, roughness: 0.4 });
      const rifle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.85, 0.10), gunM); rifle.position.set(0, -0.28, 0.01); tool.add(rifle);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.32, 6), gunM); barrel.position.set(0, -0.82, 0.01); tool.add(barrel);
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.13), new THREE.MeshStandardMaterial({ color: 0x6e5136, roughness: 0.8 })); stock.position.set(0, 0.10, 0.01); tool.add(stock);
    } else if (role === 'scavenger') {
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.44, 0.18), new THREE.MeshStandardMaterial({ color: 0x7a6248, roughness: 0.95 }));
      pack.position.set(0, 0.30, -0.26); pack.castShadow = true; torso.add(pack);
    } else if (role === 'hunter') {
      // Arc de chasse : demi-tore en bois + corde.
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.016, 6, 14, Math.PI), woodM);
      bow.rotation.z = -Math.PI / 2; bow.rotation.y = 0.3; bow.position.set(0, -0.05, 0.05); tool.add(bow);
      const string = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.60, 4), new THREE.MeshBasicMaterial({ color: 0xdddddd }));
      string.position.set(0.05, -0.05, 0.05); string.rotation.y = 0.3; tool.add(string);
    } else if (role === 'fisher') {
      // Canne à pêche : long manche fin incliné vers l'avant.
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.013, 1.05, 6), woodM);
      rod.rotation.x = 0.9; rod.position.set(0, -0.18, 0.22); tool.add(rod);
    } else if (role === 'gatherer') {
      // Panier de cueillette au bras.
      const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.10, 0.14, 9), new THREE.MeshStandardMaterial({ color: 0xa8814f, roughness: 0.95 }));
      basket.position.set(0, -0.16, 0.06); tool.add(basket);
    } else if (role === 'herbalist') {
      // Petit mortier d'herboriste.
      const mortar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.07, 9), new THREE.MeshStandardMaterial({ color: 0x8a8f96, roughness: 0.5, metalness: 0.3 }));
      mortar.position.set(0, -0.10, 0.05); tool.add(mortar);
    } else if (role === 'healer') {
      const bag = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.10), new THREE.MeshStandardMaterial({ color: 0xf0ede4, roughness: 0.7 }));
      bag.position.set(0, -0.05, 0.05); tool.add(bag);
    }
  }

  const rig = { legL, legR, armL, armR, torso, headP, chest };
  g.rig = rig;
  return { group: g, rig };
}

// ================= ANIMATION DES PERSONNAGES =================
// États : agent.moving (marche), agent.working ('garden' | 'chop' | 'loot' | 'attack'), agent.firing, repos sinon.
function poseHuman(agent, dt, now) {
  const rig = agent.rig;
  if (!rig) return;
  const t = now * 0.001;
  const seed = agent.phase || 0;
  const zombie = !!agent.zombie;
  let hipL = 0, hipR = 0, kneeL = 0, kneeR = 0, shL = 0.05, shR = -0.05, elL = -0.16, elR = -0.16, torsoX = 0, torsoZ = 0, headY = 0, bob = 0;
  if (agent.working === 'chop') {
    const c = Math.sin(t * 2.6 + seed);
    shR = -1.15 + c * 0.95; shL = -0.90 + c * 0.70; elR = -0.25; elL = -0.35;
    torsoX = 0.14 + Math.max(0, c) * 0.22;
    hipL = 0.06; hipR = -0.06; kneeL = 0.10; kneeR = 0.10;
  } else if (agent.working === 'loot') {
    torsoX = 0.52 + Math.sin(t * 1.7 + seed) * 0.08;
    hipL = -0.35; hipR = -0.35; kneeL = 0.55; kneeR = 0.55;
    shL = -0.75 + Math.sin(t * 3.1 + seed) * 0.16; shR = -0.75 + Math.cos(t * 2.7 + seed) * 0.16;
    elL = -0.15; elR = -0.15;
  } else if (agent.working === 'attack') {
    const c = Math.sin(t * 5.2 + seed);
    shL = -1.45 + c * 0.35; shR = -1.45 - c * 0.35; elL = -0.15; elR = -0.15;
    torsoX = 0.34 + Math.abs(c) * 0.08;
  } else if (agent.working) {
    const c = Math.sin(t * 3.4 + seed);
    torsoX = 0.38 + c * 0.20;
    shR = -0.55 + c * 0.50; shL = -0.35 + Math.sin(t * 3.4 + seed + 0.5) * 0.22;
    elR = -0.30; elL = -0.25;
    hipL = 0.05; hipR = -0.05; kneeL = 0.12; kneeR = 0.12;
  } else if (agent.firing) {
    shR = -1.30; shL = -1.05; elR = -0.12; elL = -0.45; torsoX = 0.05;
  } else if (agent.moving) {
    const stride = zombie ? 0.75 : Math.min(1.15, Math.max(0.6, (agent.speedNow || 2) / 2.6));
    const p = agent.phase;
    const A = 0.55 * stride;
    hipL = Math.sin(p) * A; hipR = -Math.sin(p) * A;
    kneeL = Math.max(0, Math.sin(p - Math.PI / 2)) * 0.85 * stride;
    kneeR = Math.max(0, Math.sin(p + Math.PI / 2)) * 0.85 * stride;
    shL = -Math.sin(p) * A * 0.75; shR = Math.sin(p) * A * 0.5;
    elL = -0.30 - Math.max(0, -Math.sin(p)) * 0.25; elR = -0.30 - Math.max(0, Math.sin(p)) * 0.20;
    torsoX = zombie ? 0.30 : 0.07;
    bob = Math.abs(Math.sin(p)) * 0.045;
    if (zombie) {
      hipR *= 0.5; kneeR *= 0.2;
      shL = -1.25 + Math.sin(p * 0.5) * 0.06; shR = -1.15 + Math.cos(p * 0.5) * 0.06;
      elL = -0.10; elR = -0.10; torsoZ = Math.sin(p * 0.5) * 0.05;
    }
  } else {

    shL = 0.05 + Math.sin(t * 1.3 + seed) * 0.03; shR = -0.05 - Math.sin(t * 1.3 + seed) * 0.03;
    headY = Math.sin(t * 0.23 + seed * 2.0) * 0.35;
    torsoZ = Math.sin(t * 0.4 + seed) * 0.02;
    if (zombie) {
      shL = -1.25 + Math.sin(t * 1.1 + seed) * 0.07; shR = -1.15 + Math.cos(t * 0.9 + seed) * 0.07;
      elL = -0.10; elR = -0.10; torsoX = 0.30;
    }
  }
  const k = 1 - Math.exp(-dt * 11);
  const L = (o, v) => { o.rotation.x += (v - o.rotation.x) * k; };
  L(rig.legL.hip, hipL); L(rig.legR.hip, hipR);
  L(rig.legL.knee, kneeL); L(rig.legR.knee, kneeR);
  L(rig.armL.sh, shL); L(rig.armR.sh, shR);
  L(rig.armL.el, elL); L(rig.armR.el, elR);
  L(rig.torso, torsoX);
  rig.torso.rotation.z += (torsoZ - rig.torso.rotation.z) * k;
  rig.headP.rotation.y += (headY - rig.headP.rotation.y) * k;
  if (agent.moving) agent.group.position.y = bob;
  else agent.group.position.y *= 0.8;
  if (rig.chest) rig.chest.scale.y = 1 + Math.sin(t * 1.6 + seed) * 0.018;
}

// ================= ANIMAUX ARTICULÉS =================
const animalAgents = [];
function registerAnimal(group, kind, pen = 'base') {
  if (group && group.rig) animalAgents.push({ group, rig: group.rig, kind, pen, seed: Math.random() * 10 });
}
function clearPenAnimals(tag = 'base') {
  for (let i = animalAgents.length - 1; i >= 0; i--) if (animalAgents[i].pen === tag) animalAgents.splice(i, 1);
}

function makeAnimal(kind) {
  const g = new THREE.Group();
  const M = (c, r = 0.9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const ball = (parent, mat, sx, sy, sz, x, y, z) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10), mat);
    m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = true;
    parent.add(m); return m;
  };
  const mkLeg = (mat, hoofMat, x, z, hipY, upLen, lowLen, r) => {
    const hip = new THREE.Group(); hip.position.set(x, hipY, z); g.add(hip);
    const up = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.02, upLen - r * 1.6), 3, 8), mat);
    up.position.y = -upLen / 2; up.castShadow = true; hip.add(up);
    const knee = new THREE.Group(); knee.position.y = -upLen; hip.add(knee);
    const low = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.78, Math.max(0.02, lowLen - r), 3, 8), mat);
    low.position.y = -lowLen / 2; knee.add(low);
    const hoof = new THREE.Mesh(new THREE.BoxGeometry(r * 2.1, 0.05, r * 2.5), hoofMat);
    hoof.position.set(0, -lowLen + 0.01, 0.015); knee.add(hoof);
    return { hip, knee };
  };
  let legs = [], neck = null, tail = null, smallRig = null;
  const mkBirdLeg = (mat, x, hipY = 0.17, len = 0.17) => { const hip = new THREE.Group(); hip.position.set(x, hipY, 0.01); g.add(hip); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, len, 5), mat); l.position.y = -len / 2; hip.add(l); const foot = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.015, 0.09), mat); foot.position.set(0, -len, 0.02); hip.add(foot); return hip; };

  if (kind === 'sheep') {
    const wool = M(0xeae6db, 1), dark = M(0x3a3632, 0.8);
    legs = [mkLeg(dark, dark, -0.30, 0.24, 0.44, 0.23, 0.21, 0.045), mkLeg(dark, dark, 0.30, 0.24, 0.44, 0.23, 0.21, 0.045), mkLeg(dark, dark, -0.30, -0.24, 0.44, 0.23, 0.21, 0.045), mkLeg(dark, dark, 0.30, -0.24, 0.44, 0.23, 0.21, 0.045)];
    ball(g, wool, 1.18, 0.82, 0.76, 0, 0.68, 0);
    ball(g, wool, 0.62, 0.52, 0.58, -0.26, 0.90, 0); ball(g, wool, 0.58, 0.48, 0.54, 0.28, 0.92, 0.10);
    ball(g, wool, 0.52, 0.44, 0.52, 0.02, 0.94, -0.16); ball(g, wool, 0.5, 0.4, 0.5, -0.05, 0.86, 0.2);
    neck = new THREE.Group(); neck.position.set(0, 0.74, 0.36); g.add(neck);
    ball(neck, dark, 0.32, 0.30, 0.46, 0, 0.02, 0.16);
    ball(neck, wool, 0.30, 0.22, 0.30, 0, 0.16, 0.05);
    [-1, 1].forEach(s => { const ear = ball(neck, dark, 0.20, 0.07, 0.11, 0.17 * s, 0.10, 0.10); ear.rotation.z = 0.3 * s; });
    tail = new THREE.Group(); tail.position.set(0, 0.78, -0.42); g.add(tail);
    ball(tail, wool, 0.17, 0.17, 0.17, 0, -0.05, -0.04);
  } else if (kind === 'cow') {
    const hide = M(0xe6e1d5, 0.85), patch = M(0x4a3826, 0.9), pink = M(0xd9a08e, 0.7), legM = M(0xd8d2c4, 0.9), hoofM = M(0x4c4438, 0.8);
    legs = [mkLeg(legM, hoofM, -0.52, 0.28, 0.64, 0.33, 0.31, 0.07), mkLeg(legM, hoofM, 0.52, 0.28, 0.64, 0.33, 0.31, 0.07), mkLeg(legM, hoofM, -0.52, -0.28, 0.64, 0.33, 0.31, 0.07), mkLeg(legM, hoofM, 0.52, -0.28, 0.64, 0.33, 0.31, 0.07)];
    ball(g, hide, 1.88, 1.08, 0.98, 0, 1.0, 0);
    ball(g, patch, 0.72, 0.62, 1.0, -0.36, 1.08, 0); ball(g, patch, 0.56, 0.52, 0.99, 0.52, 0.95, 0);
    ball(g, pink, 0.44, 0.32, 0.44, -0.08, 0.52, -0.22);
    neck = new THREE.Group(); neck.position.set(0, 1.14, 0.82); g.add(neck);
    ball(neck, hide, 0.54, 0.50, 0.62, 0, 0.0, 0.10);
    ball(neck, pink, 0.42, 0.30, 0.24, 0, -0.12, 0.38);
    const hornMat = M(0xd8cfb8, 0.6);
    [-1, 1].forEach(s => {
      const h = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.26, 6), hornMat);
      h.position.set(0.30 * s, 0.28, 0.02); h.rotation.z = -0.5 * s; neck.add(h);
      const ear = ball(neck, hide, 0.24, 0.08, 0.13, 0.36 * s, 0.14, 0.0); ear.rotation.z = 0.25 * s;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), M(0x1d1a16, 0.4));
      eye.position.set(0.20 * s, 0.08, 0.36); neck.add(eye);
    });
    tail = new THREE.Group(); tail.position.set(0, 1.22, -0.52); g.add(tail);
    const tm = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.02, 0.72, 5), hide);
    tm.position.y = -0.34; tail.add(tm);
    ball(tail, M(0x4a3826, 0.95), 0.13, 0.2, 0.13, 0, -0.72, 0);
  } else if (kind === 'pig') {
    const skinM = M(0xe3a58f, 0.75), hoofM = M(0x8a6a58, 0.8);
    legs = [mkLeg(skinM, hoofM, -0.28, 0.18, 0.36, 0.18, 0.18, 0.055), mkLeg(skinM, hoofM, 0.28, 0.18, 0.36, 0.18, 0.18, 0.055), mkLeg(skinM, hoofM, -0.28, -0.18, 0.36, 0.18, 0.18, 0.055), mkLeg(skinM, hoofM, 0.28, -0.18, 0.36, 0.18, 0.18, 0.055)];
    ball(g, skinM, 1.08, 0.74, 0.70, 0, 0.54, 0);
    neck = new THREE.Group(); neck.position.set(0, 0.58, 0.34); g.add(neck);
    ball(neck, skinM, 0.52, 0.46, 0.48, 0, 0.0, 0.12);
    const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.10, 10), M(0xd18a76, 0.7));
    snout.rotation.x = Math.PI / 2; snout.position.set(0, -0.03, 0.38); neck.add(snout);
    [-1, 1].forEach(s => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.19, 5), skinM);
      ear.position.set(0.16 * s, 0.26, 0.06); ear.rotation.x = -0.3; ear.rotation.z = -0.15 * s; neck.add(ear);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), M(0x1d1a16, 0.4));
      eye.position.set(0.17 * s, 0.08, 0.30); neck.add(eye);
    });
    const ctail = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.018, 5, 10, Math.PI * 1.5), skinM);
    ctail.position.set(0, 0.68, -0.40); ctail.rotation.y = Math.PI / 2; g.add(ctail);
    tail = new THREE.Group(); tail.position.set(0, 0.68, -0.40); g.add(tail); tail.add(ctail); ctail.position.set(0, 0, 0);
  } else if (kind === 'horse') {
    const coat = M(0x8b6243, 0.8), dark = M(0x4a3220, 0.95), hoofM = M(0x3a332a, 0.8);
    legs = [mkLeg(coat, hoofM, -0.60, 0.24, 0.94, 0.49, 0.45, 0.065), mkLeg(coat, hoofM, 0.60, 0.24, 0.94, 0.49, 0.45, 0.065), mkLeg(coat, hoofM, -0.60, -0.24, 0.94, 0.49, 0.45, 0.065), mkLeg(coat, hoofM, 0.60, -0.24, 0.94, 0.49, 0.45, 0.065)];
    ball(g, coat, 1.92, 1.02, 0.84, 0, 1.14, 0);
    neck = new THREE.Group(); neck.position.set(0, 1.32, 0.78); neck.rotation.x = 0.55; g.add(neck);
    const neckM = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, 0.85, 10), coat);
    neckM.position.y = 0.36; neckM.castShadow = true; neck.add(neckM);
    const mane = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.85, 0.20), dark);
    mane.position.set(0, 0.38, -0.20); neck.add(mane);
    const headG = new THREE.Group(); headG.position.y = 0.80; neck.add(headG);
    const skull = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.62, 9), coat);
    skull.rotation.x = Math.PI / 2 - 0.35; skull.position.set(0, -0.05, 0.22); skull.castShadow = true; headG.add(skull);
    [-1, 1].forEach(s => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.20, 5), coat);
      ear.position.set(0.11 * s, 0.14, -0.05); headG.add(ear);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 6), M(0x1d1a16, 0.4));
      eye.position.set(0.115 * s, 0.02, 0.16); headG.add(eye);
    });
    tail = new THREE.Group(); tail.position.set(0, 1.30, -0.95); g.add(tail);
    const tm = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.85, 0.13), dark);
    tm.position.y = -0.40; tm.rotation.x = -0.15; tail.add(tm);
  } else if (kind === 'dog') {
    const coat = M(0xb08b57, 0.85), dark = M(0x6e5136, 0.9), hoofM = M(0x5d4630, 0.85);
    legs = [mkLeg(coat, hoofM, -0.24, 0.15, 0.32, 0.16, 0.16, 0.042), mkLeg(coat, hoofM, 0.24, 0.15, 0.32, 0.16, 0.16, 0.042), mkLeg(coat, hoofM, -0.24, -0.15, 0.32, 0.16, 0.16, 0.042), mkLeg(coat, hoofM, 0.24, -0.15, 0.32, 0.16, 0.16, 0.042)];
    ball(g, coat, 0.88, 0.52, 0.47, 0, 0.44, 0);
    neck = new THREE.Group(); neck.position.set(0, 0.54, 0.36); g.add(neck);
    ball(neck, coat, 0.44, 0.40, 0.42, 0, 0.04, 0.08);
    ball(neck, dark, 0.22, 0.17, 0.20, 0, -0.02, 0.30);
    [-1, 1].forEach(s => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.045), dark);
      ear.position.set(0.19 * s, 0.10, 0.02); ear.rotation.z = 0.28 * s; neck.add(ear);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), M(0x1d1a16, 0.4));
      eye.position.set(0.13 * s, 0.10, 0.24); neck.add(eye);
    });
    tail = new THREE.Group(); tail.position.set(0, 0.56, -0.42); g.add(tail);
    const tm = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.018, 0.36, 5), coat);
    tm.position.y = 0.14; tm.rotation.x = 0.5; tail.add(tm);
    tail.rotation.x = -0.7;
  } else if (kind === 'goat') {
    const coat = M(0xd8d2c4, 0.95), dark = M(0x6b5d4a, 0.9), hoofM = M(0x4c4438, 0.8);
    legs = [mkLeg(coat, hoofM, -0.26, 0.17, 0.52, 0.27, 0.25, 0.05), mkLeg(coat, hoofM, 0.26, 0.17, 0.52, 0.27, 0.25, 0.05), mkLeg(coat, hoofM, -0.26, -0.17, 0.52, 0.27, 0.25, 0.05), mkLeg(coat, hoofM, 0.26, -0.17, 0.52, 0.27, 0.25, 0.05)];
    ball(g, coat, 1.05, 0.72, 0.66, 0, 0.72, 0);
    neck = new THREE.Group(); neck.position.set(0, 0.86, 0.34); neck.rotation.x = 0.25; g.add(neck);
    ball(neck, coat, 0.34, 0.32, 0.46, 0, 0.06, 0.10);
    [-1, 1].forEach(sd => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.26, 5), dark);
      horn.position.set(0.11 * sd, 0.24, -0.02); horn.rotation.x = -0.75; neck.add(horn);
      const ear = ball(neck, coat, 0.22, 0.07, 0.11, 0.20 * sd, 0.12, 0.02); ear.rotation.z = 0.3 * sd;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), M(0x1d1a16, 0.4));
      eye.position.set(0.14 * sd, 0.10, 0.26); neck.add(eye);
    });
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.18, 5), dark);
    beard.position.set(0, -0.14, 0.26); beard.rotation.x = 2.9; neck.add(beard);
    tail = new THREE.Group(); tail.position.set(0, 0.88, -0.36); g.add(tail);
    const tm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.02, 0.22, 5), coat);
    tm.position.y = 0.08; tm.rotation.x = -0.5; tail.add(tm);
  } else if (kind === 'chicken') {
    const feather = M(0xf3ead8, 0.95), red = M(0xc23b2e, 0.7), orange = M(0xe8912d, 0.7);
    ball(g, feather, 0.52, 0.44, 0.62, 0, 0.30, -0.02);
    const tailG = new THREE.Group(); tailG.position.set(0, 0.38, -0.28); g.add(tailG);
    [-0.15, 0, 0.15].forEach(tx => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.26, 5), feather); f.position.set(tx, 0.10, -0.03); f.rotation.x = -0.7; f.rotation.z = tx * 1.3; tailG.add(f); });
    const head = new THREE.Group(); head.position.set(0, 0.44, 0.24); g.add(head);
    ball(head, feather, 0.26, 0.26, 0.26, 0, 0.05, 0.03);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 6), orange); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.03, 0.19); head.add(beak);
    const comb = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.16), red); comb.position.set(0, 0.20, 0.03); head.add(comb);
    const wattle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.09, 0.05), red); wattle.position.set(0, -0.08, 0.13); head.add(wattle);
    [-1, 1].forEach(sd => { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), M(0x1d1a16, 0.4)); eye.position.set(0.10 * sd, 0.08, 0.11); head.add(eye); });
    const wingL = new THREE.Group(); wingL.position.set(-0.24, 0.38, -0.02); g.add(wingL);
    const wm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.20, 0.34), feather); wm.position.set(-0.02, -0.08, 0); wingL.add(wm);
    const wingR = new THREE.Group(); wingR.position.set(0.24, 0.38, -0.02); g.add(wingR);
    const wm2 = wm.clone(); wm2.position.x = 0.02; wingR.add(wm2);
    smallRig = { small: { head, tail: tailG, wingL, wingR, legL: mkBirdLeg(orange, -0.08), legR: mkBirdLeg(orange, 0.08) }, neck: head, tail: tailG };
  } else if (kind === 'duck') {
    const bodyM = M(0xd8d5cc, 0.9), green = M(0x2e7d4f, 0.7), yellow = M(0xf2b234, 0.7), orange = M(0xe8912d, 0.7);
    ball(g, bodyM, 0.56, 0.42, 0.68, 0, 0.27, -0.02);
    const tailG = new THREE.Group(); tailG.position.set(0, 0.33, -0.32); g.add(tailG);
    const tf = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 6), bodyM); tf.rotation.x = -1.9; tailG.add(tf);
    const head = new THREE.Group(); head.position.set(0, 0.42, 0.27); g.add(head);
    ball(head, green, 0.27, 0.27, 0.27, 0, 0.06, 0.02);
    const beak = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.05, 0.19), yellow); beak.position.set(0, 0.02, 0.20); head.add(beak);
    [-1, 1].forEach(sd => { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), M(0x1d1a16, 0.4)); eye.position.set(0.11 * sd, 0.09, 0.10); head.add(eye); });
    const wingL = new THREE.Group(); wingL.position.set(-0.26, 0.36, -0.02); g.add(wingL);
    const wm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.18, 0.36), bodyM); wm.position.set(-0.02, -0.07, 0); wingL.add(wm);
    const wingR = new THREE.Group(); wingR.position.set(0.26, 0.36, -0.02); g.add(wingR);
    const wm2 = wm.clone(); wm2.position.x = 0.02; wingR.add(wm2);
    smallRig = { small: { head, tail: tailG, wingL, wingR, legL: mkBirdLeg(orange, -0.09, 0.15, 0.15), legR: mkBirdLeg(orange, 0.09, 0.15, 0.15) }, neck: head, tail: tailG };
  } else if (kind === 'goose') {
    const bodyM = M(0xf5f2ea, 0.95), orange = M(0xe8912d, 0.7);
    ball(g, bodyM, 0.62, 0.50, 0.80, 0, 0.36, -0.02);
    const tailG = new THREE.Group(); tailG.position.set(0, 0.44, -0.38); g.add(tailG);
    const tf = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.26, 6), bodyM); tf.rotation.x = -1.8; tailG.add(tf);
    const neckM = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.42, 7), bodyM); neckM.position.set(0, 0.58, 0.30); neckM.rotation.x = 0.25; g.add(neckM);
    const head = new THREE.Group(); head.position.set(0, 0.80, 0.36); g.add(head);
    ball(head, bodyM, 0.26, 0.24, 0.30, 0, 0.02, 0.03);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.17, 6), orange); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.0, 0.22); head.add(beak);
    [-1, 1].forEach(sd => { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), M(0x1d1a16, 0.4)); eye.position.set(0.10 * sd, 0.06, 0.13); head.add(eye); });
    const wingL = new THREE.Group(); wingL.position.set(-0.29, 0.44, -0.02); g.add(wingL);
    const wm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.42), bodyM); wm.position.set(-0.02, -0.08, 0); wingL.add(wm);
    const wingR = new THREE.Group(); wingR.position.set(0.29, 0.44, -0.02); g.add(wingR);
    const wm2 = wm.clone(); wm2.position.x = 0.02; wingR.add(wm2);
    smallRig = { small: { head, tail: tailG, wingL, wingR, legL: mkBirdLeg(orange, -0.10, 0.22, 0.22), legR: mkBirdLeg(orange, 0.10, 0.22, 0.22) }, neck: head, tail: tailG };
  } else if (kind === 'rabbit') {
    const fur = M(0x9a8a7a, 0.95), white = M(0xf0ebe2, 0.95), pink = M(0xd98a94, 0.7);
    ball(g, fur, 0.46, 0.38, 0.58, 0, 0.23, -0.03);
    const tailG = new THREE.Group(); tailG.position.set(0, 0.30, -0.30); g.add(tailG);
    ball(tailG, white, 0.16, 0.16, 0.16, 0, 0, 0);
    const head = new THREE.Group(); head.position.set(0, 0.33, 0.25); g.add(head);
    ball(head, fur, 0.30, 0.28, 0.28, 0, 0.02, 0.02);
    const earL = new THREE.Group(); earL.position.set(-0.08, 0.14, 0); head.add(earL);
    const em = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.30, 0.03), fur); em.position.y = 0.15; earL.add(em);
    const inner = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.22, 0.012), pink); inner.position.set(0, 0.15, 0.014); earL.add(inner);
    earL.rotation.x = -0.15; earL.rotation.z = -0.12;
    const earR = new THREE.Group(); earR.position.set(0.08, 0.14, 0); head.add(earR);
    const em2 = em.clone(); earR.add(em2); const inner2 = inner.clone(); earR.add(inner2);
    earR.rotation.x = -0.15; earR.rotation.z = 0.12;
    ball(head, pink, 0.07, 0.05, 0.05, 0, -0.01, 0.16);
    [-1, 1].forEach(sd => { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), M(0x1d1a16, 0.4)); eye.position.set(0.11 * sd, 0.06, 0.11); head.add(eye); });
    const legL = new THREE.Group(); legL.position.set(-0.10, 0.12, 0.16); g.add(legL);
    const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.022, 0.12, 5), fur); fl.position.y = -0.06; legL.add(fl);
    const legR = new THREE.Group(); legR.position.set(0.10, 0.12, 0.16); g.add(legR);
    const fr = fl.clone(); legR.add(fr);
    [-1, 1].forEach(sd => { const back = ball(g, fur, 0.16, 0.14, 0.34, 0.20 * sd, 0.10, -0.16); });
    smallRig = { small: { head, tail: tailG, legL, legR, earL, earR }, neck: head, tail: tailG };
  } else if (kind === 'pigeon') {
    const bodyM = M(0x8d99ae, 0.9), dark = M(0x5d6d7e, 0.9), shine = M(0x43aa8b, 0.6), red = M(0xd43a2a, 0.7);
    ball(g, bodyM, 0.40, 0.36, 0.54, 0, 0.26, -0.02);
    ball(g, shine, 0.26, 0.26, 0.24, 0, 0.34, 0.16);
    const tailG = new THREE.Group(); tailG.position.set(0, 0.28, -0.28); g.add(tailG);
    const tf = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.03, 0.24), dark); tf.position.set(0, 0.02, -0.10); tf.rotation.x = 0.35; tailG.add(tf);
    const head = new THREE.Group(); head.position.set(0, 0.44, 0.22); g.add(head);
    ball(head, bodyM, 0.21, 0.21, 0.21, 0, 0.03, 0.02);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 5), dark); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.02, 0.14); head.add(beak);
    [-1, 1].forEach(sd => { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), red); eye.position.set(0.08 * sd, 0.06, 0.08); head.add(eye); });
    const wingL = new THREE.Group(); wingL.position.set(-0.18, 0.34, -0.02); g.add(wingL);
    const wm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.30), dark); wm.position.set(-0.015, -0.06, 0); wingL.add(wm);
    const wingR = new THREE.Group(); wingR.position.set(0.18, 0.34, -0.02); g.add(wingR);
    const wm2 = wm.clone(); wm2.position.x = 0.015; wingR.add(wm2);
    smallRig = { small: { head, tail: tailG, wingL, wingR, legL: mkBirdLeg(red, -0.06, 0.14, 0.14), legR: mkBirdLeg(red, 0.06, 0.14, 0.14) }, neck: head, tail: tailG };
  }
  if (smallRig) { g.rig = smallRig; return g; }
  const rig = { legs, neck, tail };
  g.rig = rig;
  return g;
}

// Trot diagonal pour un quadrupède qui se déplace (0 = avant-gauche, 1 = avant-droit, 2 = arrière-gauche, 3 = arrière-droit).
function poseQuadrupedWalk(rig, phase, amp = 0.5) {
  if (!rig || !rig.legs) return;
  const s = Math.sin(phase), c = Math.sin(phase + Math.PI);
  rig.legs[0].hip.rotation.x = s * amp; rig.legs[3].hip.rotation.x = s * amp;
  rig.legs[1].hip.rotation.x = c * amp; rig.legs[2].hip.rotation.x = c * amp;
  rig.legs[0].knee.rotation.x = Math.max(0, Math.sin(phase - 1.1)) * amp * 0.7;
  rig.legs[3].knee.rotation.x = Math.max(0, Math.sin(phase - 1.1)) * amp * 0.7;
  rig.legs[1].knee.rotation.x = Math.max(0, Math.sin(phase + Math.PI - 1.1)) * amp * 0.7;
  rig.legs[2].knee.rotation.x = Math.max(0, Math.sin(phase + Math.PI - 1.1)) * amp * 0.7;
}
function poseQuadrupedIdle(rig) {
  if (!rig || !rig.legs) return;
  rig.legs.forEach(l => { l.hip.rotation.x *= 0.85; l.knee.rotation.x *= 0.85; });
}

// Vie des animaux de l'enclos : ils broutent par moments, remuent la queue, regardent autour.
function updateAnimalPoses(dt, now) {
  const t = now * 0.001;
  animalAgents.forEach(e => {
    const rig = e.rig;
    if (!rig) return;
    poseQuadrupedIdle(rig);
    if (rig.neck && e.kind !== 'dog') {
      const graze = Math.sin(t * 0.30 + e.seed * 3.1) > 0.15;
      const target = graze ? (e.kind === 'pig' ? 0.35 : 0.62) : 0.04;
      rig.neck.rotation.x += (target - rig.neck.rotation.x) * Math.min(1, dt * 1.6);
      rig.neck.rotation.y = Math.sin(t * 0.3 + e.seed * 5.0) * (graze ? 0.06 : 0.22);
    }
    if (rig.tail) {
      if (e.kind === 'dog') rig.tail.rotation.y = Math.sin(t * 7.0 + e.seed * 4.0) * 0.45;
      else if (e.kind === 'cow' || e.kind === 'horse') rig.tail.rotation.z = Math.sin(t * 2.0 + e.seed * 4.0) * 0.28;
    }
  });
}

// ============ PETITS ANIMAUX VISIBLES (demande de Laurent, 01/01/2027) ============
// Poules, canards, oies, lapins, pigeons et chèvres vivent dans LEUR bâtiment
// dédié (poulailler, clapier, pigeonnier…) et on les VOIT se promener dans
// leur enclos : promenades, picorages, oreilles qui remuent, pigeons perchés.
const smallAnimalAgents = [];
function spawnSmallAnimal(pen, i) {
  const am = makeAnimal(pen.kind);
  const perched = pen.kind === 'pigeon' && i % 3 === 2;
  const a = { group: am, rig: am.rig, kind: pen.kind, cx: pen.cx, cz: pen.cz, r: pen.r, phase: Math.random() * 6, seed: Math.random() * 10, wait: Math.random() * 3, tx: pen.cx, tz: pen.cz, perched };
  if (perched) {
    const spots = [[-0.55, 2.15, 0.32], [0.45, 2.55, -0.2], [0.05, 2.95, 0.28], [-0.3, 2.5, 0.35]];
    const sp = spots[i % spots.length];
    am.position.set(pen.cx + sp[0], sp[1], pen.cz + sp[2]);
    am.rotation.y = Math.random() * 6.28;
  } else {
    am.position.set(pen.cx + (Math.random() * 2 - 1) * pen.r * 0.7, 0, pen.cz + (Math.random() * 2 - 1) * pen.r * 0.7);
    am.rotation.y = Math.random() * 6.28;
  }
  scene.add(am);
  smallAnimalAgents.push(a);
}
function poseSmallWalk(rig, phase) {
  const sm = rig.small;
  if (!sm) { poseQuadrupedWalk(rig, phase, 0.45); return; }
  if (sm.legL) { sm.legL.rotation.x = Math.sin(phase) * 0.7; sm.legR.rotation.x = Math.sin(phase + Math.PI) * 0.7; }
  if (sm.head) sm.head.rotation.x = Math.sin(phase * 2) * 0.08;
}
function poseSmallIdle(rig, t, a) {
  const sm = rig.small;
  if (!sm) {
    poseQuadrupedIdle(rig);
    if (rig.neck) { const graze = Math.sin(t * 0.3 + a.seed * 3.1) > 0.15; rig.neck.rotation.x += ((graze ? 0.55 : 0.04) - rig.neck.rotation.x) * 0.06; }
    if (rig.tail) rig.tail.rotation.z = Math.sin(t * 2 + a.seed * 4) * 0.25;
    return;
  }
  if (sm.legL) { sm.legL.rotation.x *= 0.8; sm.legR.rotation.x *= 0.8; }
  const peck = Math.sin(t * 0.9 + a.seed * 4.0) > 0.35;
  if (sm.head) { const target = peck ? 0.65 : 0.05; sm.head.rotation.x += (target - sm.head.rotation.x) * 0.12; sm.head.rotation.y = Math.sin(t * 0.5 + a.seed * 6) * 0.3; }
  if (sm.tail) sm.tail.rotation.y = Math.sin(t * 5 + a.seed * 3) * 0.3;
  if (sm.earL) { sm.earL.rotation.x = -0.15 + Math.sin(t * 1.3 + a.seed * 5) * 0.1; sm.earR.rotation.x = -0.15 + Math.cos(t * 1.1 + a.seed * 4) * 0.1; }
  if (sm.wingL) { if (Math.sin(t * 0.23 + a.seed * 7) > 0.965) { sm.wingL.rotation.z = 0.7; sm.wingR.rotation.z = -0.7; } else { sm.wingL.rotation.z *= 0.8; sm.wingR.rotation.z *= 0.8; } }
}
function updateSmallAnimals(dt, now) {
  const t = now * 0.001;
  for (const a of smallAnimalAgents) {
    if (!a.rig) continue;
    if (a.perched) {
      const sm = a.rig.small;
      if (sm && sm.head) sm.head.rotation.y = Math.sin(t * 0.7 + a.seed * 5) * 0.5;
      if (sm && sm.tail) sm.tail.rotation.x = Math.sin(t * 3 + a.seed) * 0.12;
      continue;
    }
    const dx = a.tx - a.group.position.x, dz = a.tz - a.group.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 0.12) {
      const sp = (a.kind === 'rabbit' ? 1.6 : a.kind === 'goat' ? 0.9 : 0.55) * dt;
      a.group.position.x += (dx / dist) * Math.min(sp, dist);
      a.group.position.z += (dz / dist) * Math.min(sp, dist);
      a.group.position.y = a.kind === 'rabbit' ? Math.abs(Math.sin(a.phase)) * 0.09 : 0;
      a.group.rotation.y = Math.atan2(dx, dz);
      a.phase += dt * (a.kind === 'rabbit' ? 15 : 9);
      poseSmallWalk(a.rig, a.phase);
    } else {
      a.group.position.y = 0;
      a.wait -= dt;
      poseSmallIdle(a.rig, t, a);
      if (a.wait <= 0) { const ang = Math.random() * Math.PI * 2, rr = Math.random() * a.r; a.tx = a.cx + Math.cos(ang) * rr; a.tz = a.cz + Math.sin(ang) * rr; a.wait = 1.5 + Math.random() * 4; }
    }
  }
}

// ================= PLANTATIONS RÉALISTES (une forme par culture) =================
function makeCropVisual(cropKey) {
  const g = new THREE.Group();
  g.userData.cropKey = cropKey;
  const M = (c, r = 0.9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const leaf = M(0x4e7d32), leafLight = M(0x63913f), stem = M(0x5d8a3c);
  const spots = [[-0.45, -0.4], [0.45, -0.4], [-0.45, 0.4], [0.45, 0.4], [0, 0]];
  const ballAt = (mat, s, x, y, z, sy = 0.75) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(s, 8, 7), mat);
    m.position.set(x, y, z); m.scale.y = sy; m.castShadow = true;
    g.add(m); return m;
  };
  if (cropKey === 'ble' || cropKey === 'orge') {
    const stalkM = M(cropKey === 'ble' ? 0xd9a83c : 0xb9ac4e, 0.85);
    const earM = M(cropKey === 'ble' ? 0xe3b84e : 0xcabd60, 0.85);
    for (let i = 0; i < 9; i++) {
      const x = -0.6 + (i % 3) * 0.6, z = -0.5 + Math.floor(i / 3) * 0.5;
      for (let k = 0; k < 3; k++) {
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 1.05, 5), stalkM);
        st.position.set(x + (k - 1) * 0.07, 0.52, z + (k % 2) * 0.06);
        st.rotation.z = (k - 1) * 0.06;
        g.add(st);
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 8), earM);
        ear.scale.y = 2.4;
        ear.position.set(x + (k - 1) * 0.1, 1.12, z + (k % 2) * 0.06);
        g.add(ear);
      }
    }
  } else if (cropKey === 'mais') {
    spots.forEach(([x, z]) => {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1.7, 6), stem);
      st.position.set(x, 0.85, z); st.castShadow = true;
      g.add(st);
      for (let k = 0; k < 4; k++) {
        const lf = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.5, 0.02), leaf);
        lf.position.set(x + Math.sin(k * 1.7) * 0.16, 0.6 + k * 0.3, z + Math.cos(k * 1.7) * 0.16);
        lf.rotation.set(0.7, k * 1.7, 0);
        g.add(lf);
      }
      const cob = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 0.3, 7), M(0xf2c93c, 0.8));
      cob.position.set(x + 0.13, 1.05, z); cob.rotation.z = 0.5;
      g.add(cob);
    });
  } else if (cropKey === 'tomates') {
    const fruitM = M(0xd63c2a, 0.5);
    spots.slice(0, 4).forEach(([x, z]) => {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.8, 6), stem);
      st.position.set(x, 0.4, z);
      g.add(st);
      ballAt(leaf, 0.34, x, 0.72, z);
      ballAt(leafLight, 0.26, x + 0.14, 0.9, z + 0.08);
      [[0.2, 0.62, 0.14], [-0.18, 0.55, 0.1], [0.05, 0.8, -0.18]].forEach(([fx, fy, fz]) => ballAt(fruitM, 0.085, x + fx, fy, z + fz, 1));
    });
  } else if (cropKey === 'carottes') {
    const carrotM = M(0xe07b2a, 0.7);
    spots.forEach(([x, z]) => {
      ballAt(M(0x6b4a2c, 1), 0.3, x, 0.06, z, 0.45);
      for (let k = 0; k < 4; k++) {
        const top = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.42, 5), leafLight);
        top.position.set(x + (k - 1.5) * 0.06, 0.3, z + ((k % 2) - 0.5) * 0.08);
        top.rotation.z = (k - 1.5) * 0.18;
        g.add(top);
      }
      ballAt(carrotM, 0.07, x, 0.14, z, 0.8);
    });
  } else if (cropKey === 'pdt') {
    spots.forEach(([x, z]) => {
      ballAt(M(0x6b4a2c, 1), 0.34, x, 0.05, z, 0.4);
      ballAt(leaf, 0.3, x, 0.34, z);
      ballAt(leafLight, 0.22, x + 0.15, 0.46, z + 0.1);
    });
  } else if (cropKey === 'courges') {
    spots.slice(0, 3).forEach(([x, z], i) => {
      ballAt(leaf, 0.42, x, 0.2, z, 0.4);
      ballAt(leafLight, 0.34, x + 0.2, 0.24, z + 0.15, 0.4);
      if (i < 2) ballAt(M(0xe07b2a, 0.65), 0.21, x + 0.25, 0.14, z - 0.15, 0.85);
    });
  } else {
    spots.forEach(([x, z]) => {
      ballAt(leafLight, 0.24, x, 0.14, z, 0.6);
      ballAt(M(0x8fbf5a, 0.85), 0.17, x + 0.05, 0.2, z + 0.04, 0.65);
    });
  }
  return g;
}

function swapCropVisual(parentGroup, oldPlant, cropKey) {
  if (oldPlant) parentGroup.remove(oldPlant);
  const np = makeCropVisual(cropKey);
  np.position.y = 0.24;
  np.scale.set(0.01, 0.01, 0.01);
  parentGroup.add(np);
  return np;
}

function buildSurvivors() {
  survivorAgents.forEach(a => scene.remove(a.group));
  survivorAgents.length = 0;

  S.survivors.forEach((data, i) => {
    const g = new THREE.Group();
    const angle = (i / S.survivors.length) * Math.PI * 2;
    g.position.set(1.2 + Math.cos(angle) * 2.4, 0, 5.2 + Math.sin(angle) * 2.0);
    if (data.stage === 'bebe') g.scale.setScalar(0.55);
    else if (data.stage === 'enfant') g.scale.setScalar(0.75);
    g.userData = { kind: 'survivor', extra: { id: data.id } };

    const badge = new THREE.Mesh(
      new THREE.RingGeometry(0.38, 0.52, 16),
      new THREE.MeshBasicMaterial({ color: createRoleColor(data.role), side: THREE.DoubleSide })
    );
    badge.rotation.x = -Math.PI / 2;
    badge.position.y = 0.05;
    g.add(badge);

    const human = makeHuman(data.role, data.modelIdx || 0, false);
    if (data.stage === 'bebe') human.group.scale.setScalar(0.55);
    else if (data.stage === 'enfant') human.group.scale.setScalar(0.78);
    g.add(human.group);

    scene.add(g);
    tag(g, 'survivor', { id: data.id });
    survivorAgents.push({
      data,
      group: g,
      rig: human.rig,
      badge,
      cd: Math.random() * 0.6,
      workTimer: 0,
      phase: Math.random() * 6,
      task: null
    });
  });
}
buildSurvivors();
ensureWorkforce();
if (window.__zhSetProgress) window.__zhSetProgress(45, 'Le village et ses habitants se mettent en place…');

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
// Véhicules décoratifs retirés à la demande de Laurent (01/01/2027) : un des modèles
// était déformé et apparaissait comme un énorme « tank » au milieu du camp.

function applyVisualUpgrades(state) {
  if (!state) return;
  houseLabel.setText(`🏠 Maison • niv. ${Math.max(1, Math.min(8, state.houseLv || 1))}`);
  armoryLabel.setText(`🔫 Armurerie • niv. ${Math.max(1, Math.min(6, state.gunLv || 1))}`);
  customRuntime.forEach((rt) => {
    if (rt.label && rt.data) {
      if (rt.data.state === 'building' || rt.data.upgrading) rt.label.setText(`🔨 Chantier ${Math.floor((rt.data.buildP || 0) * 100)}% — ${BUILD_COSTS[rt.data.kind]?.label || rt.data.kind}`);
      else rt.label.setText(`${BUILD_COSTS[rt.data.kind]?.icon || ''} ${BUILD_COSTS[rt.data.kind]?.label || rt.data.kind} • niv. ${rt.data.level || 1}`);
    }
  });
  const houseLv = Math.max(1, Math.min(8, state.houseLv || 1));
  const armoryLv = Math.max(1, Math.min(6, state.gunLv || 1));
  const turretLv = Math.max(1, Math.min(4, state.turretLv || 1));

  if (houseGroup.userData._appliedLv !== houseLv) {
    houseGroup.userData._appliedLv = houseLv;
    [...houseGroup.children].forEach(c => houseGroup.remove(c));
    houseGroup.add(makeCabin(houseLv));
    houseGroup.add(houseLabel);
    tag(houseGroup, 'house');
  }
  if (armoryGroup.userData._appliedLv !== armoryLv) {
    armoryGroup.userData._appliedLv = armoryLv;
    [...armoryGroup.children].forEach(c => armoryGroup.remove(c));
    armoryGroup.add(makeArmory(armoryLv));
    armoryGroup.add(armoryLabel);
    tag(armoryGroup, 'armory');
  }
  turrets.forEach((t) => {
    const g = t.g;
    if (g && g.userData._appliedLv !== turretLv) {
      g.userData._appliedLv = turretLv;
      [...g.children].forEach(c => g.remove(c));
      g.add(makeWatchtower(turretLv));
      tag(g, 'turret', g.userData.extra);
    }
  });
}

// ================= PARCELLES =================
const plotMeshes = [];
S.plots.forEach((p, i) => {
  const col = i % 2, row = Math.floor(i / 2);
  const g = new THREE.Group();
  g.position.set(p.x ?? (-5.8 + col * 2.8), 0, p.z ?? (2.2 + row * 2.8));
  const soilMat = new THREE.MeshStandardMaterial({ color: p.unlocked ? 0x4b3523 : 0x2a3126 });
  const soil = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 1.85), soilMat);
  soil.position.y = 0.12; soil.receiveShadow = true;
  const plant = makeCropVisual(p.crop || 'salades');
  plant.position.y = 0.24; plant.scale.set(0.01, 0.01, 0.01);
  g.add(soil, plant);
  const label = makeLabel(2.7);
  label.position.y = 1.65;
  g.add(label);
  scene.add(g);
  tag(g, 'plot', { idx: i });
  plotMeshes.push({ g, soil, plant, label });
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
    if (pm.label) {
      const crop = p.crop ? CROPS[p.crop] : null;
      pm.label.setText(!p.unlocked ? `Parcelle ${i + 1} 🔒` : crop ? `${crop.icon} ${crop.label}` : `Parcelle ${i + 1}`);
    }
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
if (S.basePos?.farm) farmGroup.position.set(S.basePos.farm.x, 0, S.basePos.farm.z);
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
const farmLabel = makeLabel(3.6);
farmLabel.position.y = 3.1;
farmLabel.setText('🐄 Élevage');
farmGroup.add(farmLabel);
tag(farmGroup, 'farm');

function updatePenScale() {
  const sc = 1 + ((S.farm.penLv || 1) - 1) * 0.22;
  penFloor.scale.set(sc, 1, sc);
  penFences.scale.set(sc, 1, sc);
}

// ===== GRANDS CHAMPS (Laurent, 01/01/2027) : les gros animaux (moutons, cochons,
// vaches, chevaux) vivent dans de grands champs construits, bien plus vastes que
// l'enclos — l'enclos de base ne garde que les poules et les petits animaux. =====
function smallSpeciesCap(kind) {
  const per = { poulailler: 6, canard: 5, oies: 5, clapier: 8, pigeonnier: 8, chevrerie: 5 }[kind] || 5;
  return (S.customBuildings || []).filter(b => b.kind === kind && b.state !== 'building').reduce((t, b) => t + per + ((b.level || 1) - 1) * 2, 0);
}
function pastureCapacity() {
  return (S.customBuildings || []).filter(b => b.kind === 'champ' && b.state === 'active')
    .reduce((t, b) => t + 6 + ((b.level || 1) - 1) * 2, 0);
}
function bigAnimalCount() { const f = S.farm; return (f.sheep || 0) + (f.pigs || 0) + (f.cows || 0) + (f.horses || 0); }

function rebuildAnimalsVisual() {
  updatePenScale();
  clearPenAnimals();
  animalsMeshGroup.clear();
  const f = S.farm;
  const maxS = 2 + (f.penLv - 1) * 2;
  const maxP = 1 + (f.penLv - 1) * 2;
  const maxC = (f.penLv - 1) * 2;
  const maxH = (f.penLv - 1) * 1;
  const items = [
    ...Array.from({ length: Math.min(maxS, f.sheep) }, (_, i) => ({ kind: 'sheep', color: 0xe8e4d8, size: 1.05, x: -1.3 + (i % 3) * 0.85, z: -0.9 + Math.floor(i / 3) * 0.85 })),
    ...Array.from({ length: Math.min(maxP, f.pigs) }, (_, i) => ({ kind: 'pig', color: 0xd99188, size: 1.15, x: 0.7 + (i % 2) * 0.9, z: -0.8 + Math.floor(i / 2) * 0.9 })),
    ...Array.from({ length: Math.min(maxC, f.cows) }, (_, i) => ({ kind: 'cow', color: 0xd6d2c4, size: 1.5, x: -1.1 + i * 1.2, z: 0.95 })),
    ...Array.from({ length: Math.min(maxH, f.horses) }, (_, i) => ({ kind: 'horse', color: 0x8b6243, size: 1.6, x: -0.4 + i * 1.2, z: -0.1 })),
  ];

  // Répartition : si des Grands Champs sont construits et actifs, les gros animaux y
  // vivent, distribués champ par champ jusqu'à leur capacité (les holders sont en
  // coordonnées locales de l'enclos : on décale donc du champ moins l'enclos).
  // Le surplus — ou tous, tant qu'aucun champ n'existe — reste visible dans l'enclos.
  const champs = (S.customBuildings || []).filter(b => b.kind === 'champ' && b.state === 'active');
  const slots = [];
  champs.forEach(b => {
    const cap = 6 + ((b.level || 1) - 1) * 2;
    for (let i = 0; i < cap; i++) slots.push({ x: b.x - farmGroup.position.x, z: b.z - farmGroup.position.z, k: i });
  });
  items.forEach((sp, idx) => {
    const holder = new THREE.Group();
    let hx = sp.x, hz = sp.z;
    if (idx < slots.length) {
      const s = slots[idx];
      hx = s.x - 3.3 + (s.k % 4) * 2.2;
      hz = s.z - 2.4 + Math.floor(s.k / 4) * 1.9;
    }
    holder.position.set(hx, 0.14, hz);
    holder.rotation.y = idx * 0.85;
    const fallback = new THREE.Mesh(
      new THREE.BoxGeometry(sp.size * 0.7, sp.size * 0.5, sp.size * 0.45),
      new THREE.MeshStandardMaterial({ color: sp.color, roughness: 0.85 })
    );
    fallback.position.y = sp.size * 0.25; fallback.castShadow = true;
    holder.add(fallback);
    holder.remove(fallback);
    const am = makeAnimal(sp.kind);
    holder.add(am);
    registerAnimal(am, sp.kind);
    animalsMeshGroup.add(holder);
  });

  // Petites espèces : chacune dans SON bâtiment (poulailler, enclos à canards,
  // clapier, pigeonnier, chèvrerie) — on les voit se promener dans leur enclos.
  // Les poules sans poulailler restent visibles à l'enclos de base.
  smallAnimalAgents.forEach(a => scene.remove(a.group));
  smallAnimalAgents.length = 0;
  const pens = [];
  (S.customBuildings || []).filter(b => b.state !== 'building').forEach(b => {
    const lv = b.level || 1;
    if (b.kind === 'poulailler') pens.push({ kind: 'chicken', cx: b.x, cz: b.z, r: 1.6, left: 6 + (lv - 1) * 2 });
    else if (b.kind === 'canard') pens.push({ kind: 'duck', cx: b.x, cz: b.z, r: 1.6, left: 5 + (lv - 1) * 2 });
    else if (b.kind === 'oies') pens.push({ kind: 'goose', cx: b.x, cz: b.z, r: 1.6, left: 5 + (lv - 1) * 2 });
    else if (b.kind === 'clapier') pens.push({ kind: 'rabbit', cx: b.x, cz: b.z, r: 1.5, left: 8 + (lv - 1) * 2 });
    else if (b.kind === 'pigeonnier') pens.push({ kind: 'pigeon', cx: b.x, cz: b.z, r: 1.5, left: 8 + (lv - 1) * 2 });
    else if (b.kind === 'chevrerie') pens.push({ kind: 'goat', cx: b.x, cz: b.z, r: 1.7, left: 5 + (lv - 1) * 2 });
  });
  pens.push({ kind: 'chicken', cx: farmGroup.position.x, cz: farmGroup.position.z, r: 1.7, left: 99 });
  const counts = { chicken: f.chickens || 0, duck: f.ducks || 0, goose: f.geese || 0, rabbit: f.rabbits || 0, pigeon: f.pigeons || 0, goat: f.goats || 0 };
  for (const pen of pens) {
    const n = Math.min(counts[pen.kind] || 0, pen.left);
    counts[pen.kind] -= n;
    for (let i = 0; i < n; i++) spawnSmallAnimal(pen, i);
  }
}
rebuildAnimalsVisual();

// ================= STRUCTURES PERSONNALISÉES =================
const customRuntime = new Map();

function removePickableTree(obj) {
  const idx = pickables.indexOf(obj);
  if (idx !== -1) pickables.splice(idx, 1);
}

// Échafaudage de chantier : poteaux en bois + cadres + planche, posé autour d'un bâtiment
// pendant sa construction ou son amélioration — on VOIT le chantier.
function makeScaffold(w = 3.6, d = 3.6, h = 3.2) {
  const g = new THREE.Group();
  const poleMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xb08d5a, roughness: 0.95 });
  const hw = w / 2, hd = d / 2;
  [[-hw, -hd], [hw, -hd], [-hw, hd], [hw, hd]].forEach(([x, z]) => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.14, h, 0.14), poleMat);
    p.position.set(x, h / 2, z); p.castShadow = true; g.add(p);
  });
  [0.55, 1].forEach(f => {
    const y = h * f;
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.15, 0.1, 0.1), poleMat); r1.position.set(0, y, -hd); g.add(r1);
    const r2 = r1.clone(); r2.position.z = hd; g.add(r2);
    const r3 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, d + 0.15), poleMat); r3.position.set(-hw, y, 0); g.add(r3);
    const r4 = r3.clone(); r4.position.x = hw; g.add(r4);
  });
  const plank = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.07, 0.5), poleMat);
  plank.position.set(0, h * 0.55 + 0.06, hd + 0.12); plank.rotation.y = 0.2; g.add(plank);
  return g;
}
const SCAFFOLD_SIZE = { watchtower: [3.4, 3.4, 5.6], turret: [3.0, 3.0, 2.6], cabane: [4.2, 3.6, 3.4], farm: [4.4, 3.8, 2.6], plot: [2.4, 2.4, 1.8], road: [2.6, 2.6, 1.6], champ: [10, 7.6, 3.2], scierie: [4.8, 4.2, 3.2], atelier: [3.8, 3.4, 3.0], entrepot: [5.6, 4.8, 3.8], campmil: [5.8, 5.2, 3.6], ecole: [4.4, 3.8, 3.6], chasse: [3.8, 3.4, 3.2], fumoir: [3.2, 2.8, 3.4], moulin: [3.6, 3.4, 5.4], couture: [4.2, 3.6, 3.2], taverne: [5.0, 4.4, 3.6], puits: [2.4, 2.4, 2.8], radio: [2.6, 2.6, 6.2], grange: [5.4, 4.4, 3.6], cloture: [3.4, 3.4, 1.6], epouvantail: [1.2, 1.2, 2.2], citerne: [3.2, 3.2, 2.6], sniper: [3.0, 3.0, 6.4], grenade: [3.0, 3.0, 2.8], barbeles: [3.2, 3.2, 1.2], fosse: [3.4, 3.4, 1.2], sirene: [1.6, 1.6, 4.6], poulailler: [4.6, 4.0, 2.6], canard: [4.6, 4.0, 2.4], oies: [4.6, 4.0, 2.6], clapier: [4.6, 4.0, 2.2], pigeonnier: [2.6, 2.6, 3.8], chevrerie: [5.0, 4.2, 2.8], chemin: [2.8, 2.8, 0.3], dalle: [2.8, 2.8, 0.3] };

// ======== ATELIER « BÂTIMENTS RÉALISTES » ========
// Demande de Laurent (01/01/2027) : « refais les bâtiments pour qu'ils soient super
// réalistes, une boulangerie doit ressembler à une boulangerie ». Chaque métier de
// bâtiment reçoit ses signes distinctifs : enseigne dessinée, auvent rayé, produits
// et outils du métier visibles de loin.
function prismRoof(w, h, d, mat) {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(0, h); shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false });
  geo.translate(0, 0, -d / 2);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  return m;
}
function stripeTexture(c1, c2) {
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 32;
  const cx = cv.getContext('2d');
  for (let i = 0; i < 8; i++) { cx.fillStyle = i % 2 ? c1 : c2; cx.fillRect(i * 16, 0, 16, 32); }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = THREE.RepeatWrapping;
  return t;
}
function solarTexture() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const cx = cv.getContext('2d');
  cx.fillStyle = '#16355f'; cx.fillRect(0, 0, 128, 128);
  cx.fillStyle = '#1f4d8a';
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) cx.fillRect(4 + x * 31, 4 + y * 31, 27, 27);
  cx.strokeStyle = '#9fc3ee'; cx.lineWidth = 2; cx.strokeRect(1, 1, 126, 126);
  return new THREE.CanvasTexture(cv);
}
function emojiSign(emoji, w = 0.9) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const cx = cv.getContext('2d');
  cx.fillStyle = '#6e5136'; cx.fillRect(0, 0, 128, 128);
  cx.fillStyle = '#8a6844'; cx.fillRect(9, 9, 110, 110);
  cx.font = '82px serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.fillText(emoji, 64, 70);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, w, 0.07), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(cv), roughness: 0.85 }));
  m.castShadow = true;
  return m;
}
function breadLoaf(s = 1) {
  const grp = new THREE.Group();
  const loaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.11 * s, 0.3 * s, 3, 8), new THREE.MeshStandardMaterial({ color: 0xd9a45c, roughness: 0.8 }));
  loaf.rotation.z = Math.PI / 2; loaf.castShadow = true;
  grp.add(loaf);
  for (let i = -1; i <= 1; i++) {
    const cut = new THREE.Mesh(new THREE.BoxGeometry(0.03 * s, 0.03 * s, 0.14 * s), new THREE.MeshStandardMaterial({ color: 0xf2ddae }));
    cut.position.set(i * 0.12 * s, 0.1 * s, 0); cut.rotation.y = 0.5;
    grp.add(cut);
  }
  return grp;
}
function produceCrate(colors) {
  const grp = new THREE.Group();
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.3, 0.45), new THREE.MeshStandardMaterial({ map: woodTex, color: 0xb08c58, roughness: 0.95 }));
  crate.position.y = 0.15; crate.castShadow = true;
  grp.add(crate);
  colors.forEach((c, i) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 7), new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 }));
    s.position.set(-0.18 + (i % 3) * 0.18, 0.34, i > 2 ? 0.1 : -0.08);
    s.castShadow = true;
    grp.add(s);
  });
  return grp;
}

function buildCustomVisual(data) {
  const M = (c, r = 0.9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const g = new THREE.Group();
  g.position.set(data.x, 0, data.z);
  g.rotation.y = data.rotY || 0;
  let plant = null, light = null, blades = null;
  const label = makeLabel(3.6);
  label.position.y = data.kind === 'sniper' ? 7.6 : data.kind === 'watchtower' ? 7.0 : data.kind === 'turret' ? 3.6 : data.kind === 'plot' || data.kind === 'farm' || data.kind === 'champ' ? 2.2 : 3.2;
  // Pas d'étiquette flottante sur les chemins décoratifs (demande de Laurent :
  // « faut pas qu'il y ait écrit chemin etc… c'est moche ») — une allée se
  // fond dans le décor, elle ne porte pas un panneau.
  if (data.kind !== 'chemin' && data.kind !== 'dalle') g.add(label);

  if (data.kind === 'plot') {
    const soil = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 1.85), new THREE.MeshStandardMaterial({ color: 0x4b3523 }));
    soil.position.y = 0.12; soil.receiveShadow = true;
    plant = makeCropVisual(data.crop || 'salades');
    plant.position.y = 0.24; plant.scale.set(0.01, 0.01, 0.01);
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
    // Abri à foin dans un coin, botte de foin et abreuvoir : un vrai enclos.
    const hay = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.6, 10), new THREE.MeshStandardMaterial({ color: 0xd9b84a, roughness: 1 }));
    hay.rotation.z = Math.PI / 2; hay.position.set(1.15, 0.42, -1.05); hay.castShadow = true; g.add(hay);
    const trough = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.28, 0.45), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x7a5c3e, roughness: 0.95 }));
    trough.position.set(-1.1, 0.21, 1.05); trough.castShadow = true; g.add(trough);
    const troughWater = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.05, 0.32), new THREE.MeshStandardMaterial({ color: 0x3f9fd8, roughness: 0.25 }));
    troughWater.position.set(-1.1, 0.34, 1.05); g.add(troughWater);
    [[1.5, -1.3], [0.6, -1.3]].forEach(([px, pz]) => {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.0, 0.1), postMat);
      sp.position.set(px, 0.5, pz); g.add(sp);
    });
    const shelterRoof = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.07, 1.1), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 0.95 }));
    shelterRoof.position.set(1.05, 1.05, -1.15); shelterRoof.rotation.z = -0.12; shelterRoof.castShadow = true; g.add(shelterRoof);
    g.remove(fb); const shm = makeAnimal('sheep'); g.add(shm); registerAnimal(shm, 'sheep', 'custom'); tag(g, 'custom', { id: data.id });
  } else if (data.kind === 'scierie') {
    // SCIERIE : hangar ouvert sur 4 poteaux, grande scie circulaire sur son établi,
    // grumes en attente d'un côté, planches débitées empilées de l'autre, enseigne 🪚.
    const postM = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 0.95 });
    [[-2.1, -1.5], [2.1, -1.5], [-2.1, 1.5], [2.1, 1.5]].forEach(([px, pz]) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.2, 0.22), postM);
      p.position.set(px, 1.1, pz); p.castShadow = true; g.add(p);
    });
    const roofS = prismRoof(5.2, 1.0, 4.0, new THREE.MeshStandardMaterial({ color: 0x6e5136, roughness: 0.9 }));
    roofS.position.y = 2.2; g.add(roofS);
    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.75, 0.9), postM);
    bench.position.set(0, 0.38, 0); bench.castShadow = true; g.add(bench);
    const saw = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.05, 24), new THREE.MeshStandardMaterial({ color: 0xb9bec4, metalness: 0.8, roughness: 0.3 }));
    saw.rotation.x = Math.PI / 2; saw.position.set(0, 1.05, 0); saw.castShadow = true; g.add(saw);
    const logM = new THREE.MeshStandardMaterial({ color: 0x9a7a52, roughness: 1 });
    [[-1.7, 0.9], [-1.7, 1.25], [-1.35, 1.07]].forEach(([lx, lz]) => {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.5, 9), logM);
      log.rotation.z = Math.PI / 2; log.position.set(lx, 0.18, lz); log.castShadow = true; g.add(log);
    });
    for (let i = 0; i < 4; i++) {
      const pl = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.34), new THREE.MeshStandardMaterial({ map: woodTex, color: 0xd8b988, roughness: 0.9 }));
      pl.position.set(1.65, 0.1 + i * 0.075, 1.0); pl.rotation.y = i * 0.06; pl.castShadow = true; g.add(pl);
    }
    const signS = emojiSign('🪚', 0.55); signS.position.set(0, 2.0, 1.95); g.add(signS);
  } else if (data.kind === 'atelier') {
    // ATELIER DE PIERRE : cabane en pierre, établi extérieur avec un bloc en cours de
    // taille, blocs finis empilés, tas de gravats, enseigne 🧱.
    const bodyA = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 2.0), new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xcfc8ba, roughness: 1 }));
    bodyA.position.set(-0.4, 0.75, -0.3); bodyA.castShadow = true; bodyA.receiveShadow = true; g.add(bodyA);
    const roofA = prismRoof(2.8, 0.85, 2.4, new THREE.MeshStandardMaterial({ color: 0x5d6066, roughness: 0.8 }));
    roofA.position.set(-0.4, 1.5, -0.3); g.add(roofA);
    const benchA = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.7, 0.7), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x7a5c38, roughness: 0.95 }));
    benchA.position.set(1.15, 0.35, 0.75); benchA.castShadow = true; g.add(benchA);
    const blockM = new THREE.MeshStandardMaterial({ color: 0xb5b0a4, roughness: 0.95 });
    const half = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.4, 0.45), blockM);
    half.position.set(1.15, 0.9, 0.75); half.rotation.y = 0.3; half.castShadow = true; g.add(half);
    [[1.75, -0.75, 0], [1.75, -0.75, 0.42], [1.75, -0.28, 0.2]].forEach(([bx, bz, by]) => {
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.4, 0.42), blockM);
      bl.position.set(bx, 0.2 + by, bz); bl.castShadow = true; g.add(bl);
    });
    [[0.4, 1.15], [0.75, 1.3], [0.55, 0.95]].forEach(([gx, gz]) => {
      const gr = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13), new THREE.MeshStandardMaterial({ color: 0x9a958c, roughness: 1 }));
      gr.position.set(gx, 0.1, gz); gr.rotation.set(gx * 3, gz * 2, 0); g.add(gr);
    });
    const signA = emojiSign('🧱', 0.55); signA.position.set(-0.4, 1.95, 0.85); g.add(signA);
  } else if (data.kind === 'entrepot') {
    // ENTREPÔT : grand hangar à bardage bois, large porte coulissante, toit en pente,
    // cageots et tonneaux stockés devant, enseigne 📦.
    const bodyE = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.3, 3.4), new THREE.MeshStandardMaterial({ map: woodTex, color: 0xa8875e, roughness: 0.95 }));
    bodyE.position.y = 1.15; bodyE.castShadow = true; bodyE.receiveShadow = true; g.add(bodyE);
    const roofE = prismRoof(5.0, 1.1, 3.8, new THREE.MeshStandardMaterial({ color: 0x707880, metalness: 0.4, roughness: 0.6 }));
    roofE.position.y = 2.3; g.add(roofE);
    const doorE = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.8, 0.08), new THREE.MeshStandardMaterial({ color: 0x4c5157, metalness: 0.5, roughness: 0.55 }));
    doorE.position.set(-0.5, 0.9, 1.72); g.add(doorE);
    const crateM = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xbb9a68, roughness: 0.95 });
    [[1.55, 2.15, 0.35], [2.25, 2.15, 0.35], [1.9, 2.15, 1.05], [-1.9, 2.2, 0.35]].forEach(([cx, cz, cy]) => {
      const cr = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.66, 0.66), crateM);
      cr.position.set(cx, cy, cz); cr.rotation.y = cx; cr.castShadow = true; g.add(cr);
    });
    const barM = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x7d6242, roughness: 0.9 });
    [[2.5, 1.35], [2.5, 2.35]].forEach(([bx, bz]) => {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.8, 10), barM);
      bar.position.set(bx, 0.4, bz); bar.castShadow = true; g.add(bar);
    });
    const signE = emojiSign('📦', 0.6); signE.position.set(-0.5, 2.35, 1.85); g.add(signE);
  } else if (data.kind === 'ecole') {
    // ÉCOLE : murs crème, toit en pente, petit clocher avec sa cloche dorée, drapeau,
    // tableau noir de cour et enseigne 📚 — on la reconnaît au premier coup d'œil.
    const bodyS = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.9, 2.6), new THREE.MeshStandardMaterial({ color: 0xf3e6c8, roughness: 0.95 }));
    bodyS.position.y = 0.95; bodyS.castShadow = true; bodyS.receiveShadow = true; g.add(bodyS);
    const roofSc = prismRoof(3.8, 1.1, 3.0, new THREE.MeshStandardMaterial({ color: 0x9c4a38, roughness: 0.85 }));
    roofSc.position.y = 1.9; g.add(roofSc);
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.1, 0.55), new THREE.MeshStandardMaterial({ color: 0xf3e6c8, roughness: 0.95 }));
    tower.position.set(0, 2.9, 0); tower.castShadow = true; g.add(tower);
    const towerRoof = prismRoof(0.8, 0.5, 0.8, new THREE.MeshStandardMaterial({ color: 0x9c4a38, roughness: 0.85 }));
    towerRoof.position.set(0, 3.45, 0); g.add(towerRoof);
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.13, 9, 7), new THREE.MeshStandardMaterial({ color: 0xd8a92c, metalness: 0.75, roughness: 0.3 }));
    bell.position.set(0, 2.78, 0.3); g.add(bell);
    const doorS = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.15, 0.06), new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 0.9 }));
    doorS.position.set(-0.7, 0.58, 1.31); g.add(doorS);
    const winM = new THREE.MeshStandardMaterial({ color: 0xbfd9e8, roughness: 0.25, metalness: 0.3 });
    [[0.75, 1.31], [-1.35, 1.31]].forEach(([wx, wz]) => {
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.6, 0.05), winM);
      w.position.set(wx, 1.15, wz); g.add(w);
    });
    const poleS = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.4, 7), new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 0.6, roughness: 0.4 }));
    poleS.position.set(1.95, 1.2, 1.3); g.add(poleS);
    const flagS = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.36, 0.02), new THREE.MeshStandardMaterial({ color: 0x3f6d9e, roughness: 0.8 }));
    flagS.position.set(2.27, 2.2, 1.3); g.add(flagS);
    const boardS = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.65, 0.05), new THREE.MeshStandardMaterial({ color: 0x2e4a3a, roughness: 0.9 }));
    boardS.position.set(1.35, 0.75, 1.55); boardS.rotation.y = -0.25; g.add(boardS);
    const signSc = emojiSign('📚', 0.55); signSc.position.set(-0.7, 1.75, 1.42); g.add(signSc);
  } else if (data.kind === 'campmil') {
    // CAMP MILITAIRE : deux tentes kaki, mât avec drapeau rouge, ligne de sacs de
    // sable, mannequin d'entraînement au tir, enseigne 🎖️.
    const tentM = new THREE.MeshStandardMaterial({ color: 0x6b7248, roughness: 1 });
    [[-1.6, -0.9], [1.5, -1.1]].forEach(([tx, tz]) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.75, 1.6), tentM);
      base.position.set(tx, 0.37, tz); base.castShadow = true; g.add(base);
      const rf = prismRoof(2.1, 0.8, 1.8, tentM);
      rf.position.set(tx, 0.75, tz); g.add(rf);
    });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.4, 8), new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 0.6, roughness: 0.4 }));
    pole.position.set(0, 1.7, 0.9); pole.castShadow = true; g.add(pole);
    const flag = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.55, 0.03), new THREE.MeshStandardMaterial({ color: 0xc23b2e, roughness: 0.8 }));
    flag.position.set(0.5, 3.05, 0.9); g.add(flag);
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xcbb489, roughness: 1 });
    for (let i = 0; i < 6; i++) {
      const sb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), sandMat);
      sb.scale.set(1.25, 0.55, 0.8); sb.position.set(-1.9 + i * 0.62, 0.16, 1.85); sb.castShadow = true; g.add(sb);
    }
    const dumP = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.5, 7), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 0.95 }));
    dumP.position.set(2.1, 0.75, 1.2); g.add(dumP);
    const dumT = new THREE.Mesh(new THREE.SphereGeometry(0.21, 9, 8), new THREE.MeshStandardMaterial({ color: 0xd8c096, roughness: 1 }));
    dumT.position.set(2.1, 1.6, 1.2); dumT.castShadow = true; g.add(dumT);
    const dumA = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.09, 0.09), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 0.95 }));
    dumA.position.set(2.1, 1.25, 1.2); g.add(dumA);
    const signM = emojiSign('🎖️', 0.55); signM.position.set(0, 2.1, 1.6); g.add(signM);
  } else if (data.kind === 'chasse') {
    // CABANE DE CHASSE : cabane en rondins sombre, toit en pente, cible d'entraînement
    // ronde rouge et blanche, bois de cerf au-dessus de la porte, enseigne 🏹.
    const logM = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x7d5f3a, roughness: 0.95 });
    const walls = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.9, 2.5), logM);
    walls.position.y = 0.95; walls.castShadow = true; g.add(walls);
    const rf = prismRoof(3.3, 1.1, 2.9, new THREE.MeshStandardMaterial({ color: 0x5d4a33, roughness: 1 }));
    rf.position.y = 1.9; g.add(rf);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.15, 0.06), new THREE.MeshStandardMaterial({ color: 0x4a3823, roughness: 1 }));
    door.position.set(-0.6, 0.58, 1.26); g.add(door);
    const antlerM = new THREE.MeshStandardMaterial({ color: 0xd8c096, roughness: 0.8 });
    [-1, 1].forEach(sd => {
      const a1 = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.55, 6), antlerM);
      a1.position.set(-0.6 + sd * 0.16, 1.62, 1.30); a1.rotation.z = sd * 0.5; g.add(a1);
      const a2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.025, 0.34, 6), antlerM);
      a2.position.set(-0.6 + sd * 0.30, 1.78, 1.30); a2.rotation.z = sd * 0.95; g.add(a2);
    });
    const postT = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 7), logM);
    postT.position.set(1.65, 0.55, 0.9); g.add(postT);
    const targetW = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.07, 18), new THREE.MeshStandardMaterial({ color: 0xf0ede4, roughness: 0.8 }));
    targetW.rotation.x = Math.PI / 2; targetW.position.set(1.65, 1.25, 0.9); g.add(targetW);
    const targetR = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.075, 18), new THREE.MeshStandardMaterial({ color: 0xc23b2e, roughness: 0.8 }));
    targetR.rotation.x = Math.PI / 2; targetR.position.set(1.65, 1.25, 0.9); g.add(targetR);
    const targetC = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0xf0ede4, roughness: 0.8 }));
    targetC.rotation.x = Math.PI / 2; targetC.position.set(1.65, 1.25, 0.9); g.add(targetC);
    const signH = emojiSign('🏹', 0.55); signH.position.set(0.7, 2.0, 1.45); g.add(signH);
  } else if (data.kind === 'fumoir') {
    // FUMOIR : cabane haute et étroite en bois fumé, cheminée qui dépasse, des
    // pièces de viande et de poisson pendues sous l'auvent, enseigne 🍢.
    const darkWood = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x6e5136, roughness: 1 });
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.2, 1.4), darkWood);
    box.position.y = 1.1; box.castShadow = true; g.add(box);
    const rf = prismRoof(1.8, 0.7, 1.7, new THREE.MeshStandardMaterial({ color: 0x4a3a28, roughness: 1 }));
    rf.position.y = 2.2; g.add(rf);
    const chim = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.8, 8), new THREE.MeshStandardMaterial({ map: stoneTex, color: 0x9a938a, roughness: 1 }));
    chim.position.set(0.3, 2.9, 0); chim.castShadow = true; g.add(chim);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.7, 6), darkWood);
    beam.rotation.z = Math.PI / 2; beam.position.set(0, 1.72, 0.95); g.add(beam);
    const meatM = new THREE.MeshStandardMaterial({ color: 0xa84a3a, roughness: 0.75 });
    const fishM = new THREE.MeshStandardMaterial({ color: 0xb9c9d4, roughness: 0.5, metalness: 0.3 });
    [[-0.5, meatM], [0, fishM], [0.5, meatM]].forEach(([hx, hm]) => {
      const piece = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.22, 3, 7), hm);
      piece.position.set(hx, 1.48, 0.95); piece.castShadow = true; g.add(piece);
    });
    const signF = emojiSign('🍢', 0.55); signF.position.set(-0.95, 1.9, 0.6); signF.rotation.y = -0.5; g.add(signF);
  } else if (data.kind === 'moulin') {
    // MOULIN : tour en pierre légèrement conique, toit pointu, et les quatre
    // grandes ailes en croix que tout le monde reconnaît, enseigne 🌾.
    const towerM = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.15, 3.1, 10), new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xcfc4ae, roughness: 1 }));
    towerM.position.y = 1.55; towerM.castShadow = true; g.add(towerM);
    const capM2 = new THREE.Mesh(new THREE.ConeGeometry(1.05, 1.0, 10), new THREE.MeshStandardMaterial({ color: 0x8a4a38, roughness: 0.95 }));
    capM2.position.y = 3.6; capM2.castShadow = true; g.add(capM2);
    const doorM = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.05, 0.06), new THREE.MeshStandardMaterial({ color: 0x5d4630, roughness: 1 }));
    doorM.position.set(0, 0.53, 1.08); g.add(doorM);
    const hub = new THREE.Mesh(new THREE.SphereGeometry(0.16, 9, 8), new THREE.MeshStandardMaterial({ color: 0x5d4630, roughness: 0.9 }));
    hub.position.set(0, 3.15, 1.0); g.add(hub);
    const bladeM = new THREE.MeshStandardMaterial({ color: 0xe9e2cc, roughness: 0.85, side: THREE.DoubleSide });
    const frameM = new THREE.MeshStandardMaterial({ color: 0x7d6248, roughness: 0.95 });
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Group();
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.9, 0.04), frameM); arm.position.y = 0.95; blade.add(arm);
      const sail = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.55, 0.02), bladeM); sail.position.set(0.28, 1.05, 0.02); blade.add(sail);
      blade.position.set(0, 3.15, 1.02); blade.rotation.z = i * Math.PI / 2 + 0.4;
      g.add(blade);
    }
    const signMo = emojiSign('🌾', 0.55); signMo.position.set(1.15, 1.7, 0.75); signMo.rotation.y = 0.6; g.add(signMo);
  } else if (data.kind === 'couture') {
    // ATELIER DE COUTURE : maisonnette claire, grande bobine de fil colorée devant,
    // rouleaux de tissus aux couleurs vives, enseigne 🧵.
    const wallC = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.95, 2.6), new THREE.MeshStandardMaterial({ map: woodTex, color: 0xd9c9a8, roughness: 0.95 }));
    wallC.position.y = 0.97; wallC.castShadow = true; g.add(wallC);
    const rfC = prismRoof(3.5, 1.05, 3.0, new THREE.MeshStandardMaterial({ color: 0x7a4a56, roughness: 1 }));
    rfC.position.y = 1.95; g.add(rfC);
    const spool = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.62, 12), new THREE.MeshStandardMaterial({ color: 0xc94f7c, roughness: 0.7 }));
    spool.position.set(-1.15, 0.55, 1.15); spool.rotation.x = 0.25; spool.castShadow = true; g.add(spool);
    const spoolT = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.07, 12), new THREE.MeshStandardMaterial({ map: woodTex, color: 0xa8814f, roughness: 0.9 }));
    spoolT.position.set(-1.15, 0.90, 1.22); spoolT.rotation.x = 0.25; g.add(spoolT);
    [0xd94f4f, 0x4f7dd9, 0x53a65a].forEach((c, i) => {
      const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.95, 9), new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }));
      roll.position.set(0.75 + i * 0.30, 0.48, 1.32); roll.rotation.z = 0.12 * (i - 1); roll.castShadow = true; g.add(roll);
    });
    const signC = emojiSign('🧵', 0.55); signC.position.set(0.2, 2.15, 1.45); g.add(signC);
  } else if (data.kind === 'taverne') {
    // TAVERNE : bâtiment chaleureux, enseigne 🍺, tonneaux, table et tabourets
    // dehors pour les soirées du village, guirlande de petits drapeaux.
    const wallT = new THREE.Mesh(new THREE.BoxGeometry(3.9, 2.1, 3.1), new THREE.MeshStandardMaterial({ map: woodTex, color: 0xa8793f, roughness: 0.95 }));
    wallT.position.y = 1.05; wallT.castShadow = true; g.add(wallT);
    const rfT = prismRoof(4.3, 1.15, 3.5, new THREE.MeshStandardMaterial({ color: 0x6e4630, roughness: 1 }));
    rfT.position.y = 2.1; g.add(rfT);
    const winT = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.7, 0.05), new THREE.MeshStandardMaterial({ color: 0xffca7a, emissive: 0xa86a1d, emissiveIntensity: 0.55, roughness: 0.3 }));
    winT.position.set(-1.1, 1.25, 1.56); g.add(winT);
    const winT2 = winT.clone(); winT2.position.x = 1.1; g.add(winT2);
    const barrelM = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 0.95 });
    [[-1.7, 1.95], [-1.25, 2.05], [1.75, 1.9]].forEach(([bx, bz]) => {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.72, 11), barrelM);
      bar.position.set(bx, 0.36, bz); bar.castShadow = true; g.add(bar);
    });
    const tableT = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 12), barrelM);
    tableT.position.set(0.4, 0.72, 2.15); tableT.castShadow = true; g.add(tableT);
    const legT = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.7, 8), barrelM);
    legT.position.set(0.4, 0.36, 2.15); g.add(legT);
    const flagCols = [0xc94f42, 0xe8b93b, 0x4f8ac9, 0x53a65a];
    for (let i = 0; i < 5; i++) {
      const fl = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.15, 0.02), new THREE.MeshStandardMaterial({ color: flagCols[i % 4], roughness: 0.8 }));
      fl.position.set(-1.5 + i * 0.75, 2.62 - Math.sin(i / 4 * Math.PI) * 0.18, 1.75); fl.rotation.x = 0.25; g.add(fl);
    }
    const signT = emojiSign('🍺', 0.6); signT.position.set(0, 2.35, 1.7); g.add(signT);
  } else if (data.kind === 'puits') {
    // PUITS : margelle de pierres rondes, deux montants, petit toit, seau pendu
    // à sa corde — l'eau de secours du village, enseigne 🪣.
    const ringM = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xa39a8b, roughness: 1 });
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.62, 12, 1, true), ringM);
    ring.position.y = 0.31; ring.castShadow = true; g.add(ring);
    const waterP = new THREE.Mesh(new THREE.CircleGeometry(0.58, 12), new THREE.MeshStandardMaterial({ color: 0x2e5d7d, roughness: 0.15 }));
    waterP.rotation.x = -Math.PI / 2; waterP.position.y = 0.42; g.add(waterP);
    const postM = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x7d6248, roughness: 0.95 });
    [-0.55, 0.55].forEach(px => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 7), postM); p.position.set(px, 0.95, 0); p.castShadow = true; g.add(p); });
    const rfP = prismRoof(1.5, 0.45, 1.1, new THREE.MeshStandardMaterial({ color: 0x8a4a38, roughness: 1 }));
    rfP.position.y = 1.72; g.add(rfP);
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.55, 5), new THREE.MeshStandardMaterial({ color: 0xcbb489, roughness: 1 }));
    rope.position.set(0, 1.28, 0); g.add(rope);
    const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.2, 9), postM);
    bucket.position.set(0, 0.95, 0); bucket.castShadow = true; g.add(bucket);
    const signP = emojiSign('🪣', 0.5); signP.position.set(0.95, 1.15, 0.3); signP.rotation.y = 0.7; g.add(signP);
  } else if (data.kind === 'radio') {
    // TOUR RADIO : mât treillis haut et fin, antennes en croix, petite parabole,
    // cabine technique au pied, voyant rouge au sommet, enseigne 📻.
    const mastM = new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 0.65, roughness: 0.4 });
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 5.6, 7), mastM);
    mast.position.y = 2.8; mast.castShadow = true; g.add(mast);
    [2.2, 3.4, 4.6].forEach((hy, i) => {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.1 - i * 0.22, 6), mastM);
      bar.rotation.z = Math.PI / 2; bar.position.y = hy; g.add(bar);
      const bar2 = bar.clone(); bar2.rotation.z = 0; bar2.rotation.x = Math.PI / 2; g.add(bar2);
    });
    const dish = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 8, 0, Math.PI * 2, 0, Math.PI / 3.2), new THREE.MeshStandardMaterial({ color: 0xd8dce2, metalness: 0.4, roughness: 0.35, side: THREE.DoubleSide }));
    dish.position.set(0.35, 1.9, 0.2); dish.rotation.set(0.7, 0.5, 0); g.add(dish);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.9), new THREE.MeshStandardMaterial({ color: 0x707880, metalness: 0.3, roughness: 0.6 }));
    cab.position.set(-0.75, 0.48, 0.35); cab.castShadow = true; g.add(cab);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 7), new THREE.MeshStandardMaterial({ color: 0xff3b30, emissive: 0xc2170f, emissiveIntensity: 1.4 }));
    beacon.position.y = 5.68; g.add(beacon);
    const signR = emojiSign('📻', 0.5); signR.position.set(0.8, 1.0, 0.55); signR.rotation.y = 0.6; g.add(signR);
    } else if (data.kind === 'grange') {
      const walls = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.6, 3.4), M(0x8a4a38)); walls.position.y = 1.3; g.add(walls);
      const roof = prismRoof(4.8, 1.5, 3.8, M(0x5d4037)); roof.position.y = 3.35; g.add(roof);
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.0, 0.1), M(0x4e342e)); door.position.set(0, 1.0, 1.73); g.add(door);
      const cross1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 0.06), M(0xd7ccc8)); cross1.position.set(0, 1.0, 1.8); cross1.rotation.z = 0.75; g.add(cross1);
      const cross2 = cross1.clone(); cross2.rotation.z = -0.75; g.add(cross2);
      const hay = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.9, 10), M(0xd9b23a)); hay.rotation.z = Math.PI / 2; hay.position.set(2.9, 0.55, 0.9); g.add(hay);
      const hay2 = hay.clone(); hay2.position.set(2.9, 0.55, -0.7); g.add(hay2);
      const sign = emojiSign('🐄', 1.0); sign.position.set(0, 3.1, 1.95); g.add(sign);
    } else if (data.kind === 'cloture') {
      const postM = M(0x6d4c41), wireM = M(0xb0bec5, 0.35);
      const corners = [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]];
      corners.forEach(([px, pz]) => { const pp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.2, 0.14), postM); pp.position.set(px, 0.6, pz); g.add(pp); });
      for (let sd = 0; sd < 4; sd++) { const a = corners[sd], b = corners[(sd + 1) % 4]; [0.55, 1.0].forEach(h => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const wgeo = new THREE.Mesh(new THREE.BoxGeometry(len, 0.03, 0.03), wireM); wgeo.position.set((a[0] + b[0]) / 2, h, (a[1] + b[1]) / 2); wgeo.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); g.add(wgeo); }); }
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, 0.3), M(0x37474f)); box.position.set(1.9, 0.35, 0); g.add(box);
      const sign = emojiSign('⚡', 0.8); sign.position.set(0, 1.7, 0); g.add(sign);
    } else if (data.kind === 'epouvantail') {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.0, 6), M(0x6d4c41)); pole.position.y = 1.0; g.add(pole);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 6), M(0x6d4c41)); arm.rotation.z = Math.PI / 2; arm.position.y = 1.55; g.add(arm);
      const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.7, 0.3), M(0xb0413e)); shirt.position.y = 1.25; g.add(shirt);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 8, 8), M(0xe0c084)); head.position.y = 1.95; g.add(head);
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.3, 8), M(0xc9a227)); hat.position.y = 2.18; g.add(hat);
      [-0.6, 0.6].forEach(cx => { const can = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.18, 6), M(0xb0bec5, 0.35)); can.position.set(cx, 1.32, 0); g.add(can); });
      const sign = emojiSign('🔔', 0.6); sign.position.set(0, 2.6, 0); g.add(sign);
    } else if (data.kind === 'citerne') {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 2.2, 14), M(0x90a4ae, 0.45)); tank.position.y = 1.1; g.add(tank);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.6, 14), M(0x607d8b)); roof.position.y = 2.5; g.add(roof);
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.6, 6), M(0x546e7a)); pipe.position.set(1.45, 0.8, 0); g.add(pipe);
      const tap = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), M(0xffb300)); tap.position.set(1.45, 0.35, 0); g.add(tap);
      const sign = emojiSign('💧', 0.9); sign.position.set(0, 3.1, 0.9); g.add(sign);
  } else if (data.kind === 'sniper') {
      const legM = M(0x5d4037);
      [[-0.8, -0.8], [0.8, -0.8], [0.8, 0.8], [-0.8, 0.8]].forEach(([lx, lz]) => { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 5.2, 6), legM); leg.position.set(lx, 2.6, lz); g.add(leg); });
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.3, 1.9), M(0x6d7c5f)); cab.position.y = 5.85; g.add(cab);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.6, 0.8, 4), M(0x455a3c)); roof.position.y = 6.9; roof.rotation.y = Math.PI / 4; g.add(roof);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 6), M(0x263238)); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 5.95, 1.6); g.add(barrel);
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 6), M(0x111111)); scope.rotation.x = Math.PI / 2; scope.position.set(0, 6.2, 1.1); g.add(scope);
      [-0.7, 0, 0.7].forEach(sx => { const bag = new THREE.Mesh(new THREE.SphereGeometry(0.32, 7, 6), M(0xa08c5a)); bag.scale.y = 0.55; bag.position.set(sx, 5.05, 0.95); g.add(bag); });
      const sign = emojiSign('🎯', 0.9); sign.position.set(0, 7.5, 0); g.add(sign);
    } else if (data.kind === 'grenade') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.1, 0.8, 10), M(0x546e7a)); base.position.y = 0.4; g.add(base);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 1.5, 8), M(0x37474f)); barrel.rotation.x = -0.7; barrel.position.set(0, 1.35, 0.3); g.add(barrel);
      const crate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.7), M(0x795548)); crate.position.set(1.2, 0.25, 0.4); g.add(crate);
      const crate2 = crate.clone(); crate2.position.set(1.2, 0.72, 0.4); crate2.scale.setScalar(0.8); g.add(crate2);
      [-0.35, 0.35].forEach(gx => { const shell = new THREE.Mesh(new THREE.SphereGeometry(0.16, 7, 6), M(0x8bc34a)); shell.position.set(gx, 0.16, 1.1); g.add(shell); });
      const sign = emojiSign('💥', 0.9); sign.position.set(0, 2.6, 0); g.add(sign);
    } else if (data.kind === 'barbeles') {
      const frameM = M(0x4e342e), wireM = M(0x9e9e9e, 0.35);
      [-1.2, 0, 1.2].forEach(fx => {
        const d1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.1, 0.08), frameM); d1.position.set(fx, 0.5, 0); d1.rotation.z = 0.6; g.add(d1);
        const d2 = d1.clone(); d2.rotation.z = -0.6; g.add(d2);
        for (let r = 0; r < 3; r++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.028, 5, 10), wireM); ring.position.set(fx - 0.45 + r * 0.45, 0.55, 0); ring.rotation.y = Math.PI / 2; g.add(ring); }
      });
      const sign = emojiSign('🌀', 0.7); sign.position.set(0, 1.5, 0); g.add(sign);
    } else if (data.kind === 'fosse') {
      const pit = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.12, 3.0), M(0x2e2118)); pit.position.y = 0.06; g.add(pit);
      const spikeM = M(0x8d6e63);
      for (let sx = -1; sx <= 1; sx++) for (let sz = -1; sz <= 1; sz++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.55, 5), spikeM); sp.position.set(sx * 0.95 + (sz % 2) * 0.2, 0.3, sz * 0.95); sp.rotation.z = (sx * 0.12); g.add(sp); }
      const plank = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.08, 0.3), M(0x6d4c41)); plank.position.set(0, 0.1, 1.65); g.add(plank);
      const plank2 = plank.clone(); plank2.position.z = -1.65; g.add(plank2);
      const sign = emojiSign('⚠️', 0.8); sign.position.set(0, 1.3, 1.8); g.add(sign);
    } else if (data.kind === 'sirene') {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 4.2, 6), M(0x607d8b, 0.4)); pole.position.y = 2.1; g.add(pole);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.4), M(0x37474f)); box.position.y = 0.4; g.add(box);
      [-0.45, 0.45].forEach(hx => { const horn = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 8), M(0xffb300)); horn.rotation.z = hx > 0 ? -Math.PI / 2 : Math.PI / 2; horn.position.set(hx, 4.15, 0); g.add(horn); });
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), new THREE.MeshStandardMaterial({ color: 0x881111, emissive: 0xff2222, emissiveIntensity: 1.6 })); lamp.position.y = 4.55; g.add(lamp);
      const sign = emojiSign('🚨', 0.8); sign.position.set(0, 5.2, 0); g.add(sign);
    } else if (data.kind === 'chemin') {
      const tile = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.07, 2.6), new THREE.MeshStandardMaterial({ map: dirtTex, color: 0xa8845c, roughness: 1 }));
      tile.position.y = 0.035 + ((Math.abs(Math.round(data.x * 10) + Math.round(data.z * 10)) % 5) * 0.0025); tile.receiveShadow = true; g.add(tile);
      // (Cailloux clairs en pointillés retirés : ils faisaient des rangées de
      // points blancs sur les routes — incohérent visuellement.)
    } else if (data.kind === 'dalle') {
      const tile = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.09, 2.6), new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xd8d2c2, roughness: 0.85 }));
      tile.position.y = 0.045 + ((Math.abs(Math.round(data.x * 10) + Math.round(data.z * 10)) % 5) * 0.0025); tile.receiveShadow = true; g.add(tile);
      [[-1.15, -1.15], [1.15, -1.15], [1.15, 1.15], [-1.15, 1.15]].forEach(([px, pz]) => { const st = new THREE.Mesh(new THREE.SphereGeometry(0.13, 6, 5), M(0xb8b2a2)); st.scale.y = 0.55; st.position.set(px, 0.08, pz); g.add(st); });
    } else if (data.kind === 'poulailler') {
      const house = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.15, 1.4), M(0xa4713d)); house.position.set(-0.9, 0.58, -0.9); g.add(house);
      const roof = prismRoof(2.0, 0.7, 1.6, M(0x9c3d31)); roof.position.set(-0.9, 1.5, -0.9); g.add(roof);
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.7, 0.06), M(0x4e342e)); door.position.set(-0.9, 0.35, -0.16); g.add(door);
      const ramp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.9), M(0x8a6a42)); ramp.position.set(-0.9, 0.18, 0.35); ramp.rotation.x = 0.35; g.add(ramp);
      const perch = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.7, 6), M(0x8a6a42)); perch.rotation.z = Math.PI / 2; perch.position.set(0.9, 0.55, 0.6); g.add(perch);
      [-1.55, 2.25].forEach(px => { const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.6, 0.09), M(0x8a6a42)); post.position.set(px, 0.3, 0.6); g.add(post); });
      const straw = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.1, 0.07, 10), M(0xd9b23a)); straw.position.set(0.7, 0.04, -0.7); g.add(straw);
      const fenceM = M(0x8a6a42), wireM2 = M(0xb0bec5, 0.35);
      const fc = [[-1.95, -1.95], [1.95, -1.95], [1.95, 1.95], [-1.95, 1.95]];
      fc.forEach(([px, pz]) => { const pp = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.95, 0.11), fenceM); pp.position.set(px, 0.48, pz); g.add(pp); });
      for (let sd = 0; sd < 4; sd++) { const a = fc[sd], b = fc[(sd + 1) % 4]; [0.4, 0.8].forEach(h => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const wgeo = new THREE.Mesh(new THREE.BoxGeometry(len, 0.025, 0.025), wireM2); wgeo.position.set((a[0] + b[0]) / 2, h, (a[1] + b[1]) / 2); wgeo.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); g.add(wgeo); }); }
      const sign = emojiSign('🐔', 0.9); sign.position.set(-0.9, 2.3, -0.9); g.add(sign);
    } else if (data.kind === 'canard') {
      const pond = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.07, 14), M(0x7ec3e8, 0.25)); pond.position.set(0.6, 0.04, 0.5); g.add(pond);
      [-1.2, -0.2, 0.8].forEach(px => { const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.0, 0.09), M(0x8a6a42)); post.position.set(px, 0.5, -1.2); g.add(post); });
      const roofS = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 1.1), M(0x9c3d31)); roofS.position.set(-0.2, 1.05, -1.2); roofS.rotation.z = 0.06; g.add(roofS);
      const nest = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.18, 9), M(0xd9b23a)); nest.position.set(-1.2, 0.09, 0.9); g.add(nest);
      const fenceM = M(0x8a6a42), wireM2 = M(0xb0bec5, 0.35);
      const fc = [[-1.95, -1.95], [1.95, -1.95], [1.95, 1.95], [-1.95, 1.95]];
      fc.forEach(([px, pz]) => { const pp = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.95, 0.11), fenceM); pp.position.set(px, 0.48, pz); g.add(pp); });
      for (let sd = 0; sd < 4; sd++) { const a = fc[sd], b = fc[(sd + 1) % 4]; [0.4, 0.8].forEach(h => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const wgeo = new THREE.Mesh(new THREE.BoxGeometry(len, 0.025, 0.025), wireM2); wgeo.position.set((a[0] + b[0]) / 2, h, (a[1] + b[1]) / 2); wgeo.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); g.add(wgeo); }); }
      const sign = emojiSign('🦆', 0.9); sign.position.set(0, 1.9, 0); g.add(sign);
    } else if (data.kind === 'oies') {
      const house = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.0, 1.3), M(0xb08954)); house.position.set(-0.8, 0.5, -1.0); g.add(house);
      const roof = prismRoof(2.1, 0.65, 1.5, M(0x707a52)); roof.position.set(-0.8, 1.32, -1.0); g.add(roof);
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.65, 0.06), M(0x4e342e)); door.position.set(-0.8, 0.33, -0.32); g.add(door);
      [[0.9, 0.8], [1.4, 0.2], [0.5, 1.3]].forEach(([tx, tz]) => { const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.4, 6), M(0x63913f)); tuft.position.set(tx, 0.2, tz); g.add(tuft); });
      const trough = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.22, 0.4), M(0x607d8b)); trough.position.set(1.0, 0.11, -0.9); g.add(trough);
      const fenceM = M(0x8a6a42), wireM2 = M(0xb0bec5, 0.35);
      const fc = [[-1.95, -1.95], [1.95, -1.95], [1.95, 1.95], [-1.95, 1.95]];
      fc.forEach(([px, pz]) => { const pp = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.95, 0.11), fenceM); pp.position.set(px, 0.48, pz); g.add(pp); });
      for (let sd = 0; sd < 4; sd++) { const a = fc[sd], b = fc[(sd + 1) % 4]; [0.4, 0.8].forEach(h => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const wgeo = new THREE.Mesh(new THREE.BoxGeometry(len, 0.025, 0.025), wireM2); wgeo.position.set((a[0] + b[0]) / 2, h, (a[1] + b[1]) / 2); wgeo.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); g.add(wgeo); }); }
      const sign = emojiSign('🪿', 0.9); sign.position.set(-0.8, 2.1, -1.0); g.add(sign);
    } else if (data.kind === 'clapier') {
      [-1.3, 0, 1.3].forEach((hx, hi) => {
        const hutch = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.62, 0.75), M(0xa4713d)); hutch.position.set(hx, 0.55, -1.1); g.add(hutch);
        const wire = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 0.04), M(0xb0bec5, 0.35)); wire.position.set(hx, 0.55, -0.71); g.add(wire);
        const roof = prismRoof(1.2, 0.35, 0.9, M(0x9c3d31)); roof.position.set(hx, 1.03, -1.1); g.add(roof);
        [-0.4, 0.4].forEach(lx => { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.28, 0.07), M(0x6d4c41)); leg.position.set(hx + lx, 0.14, -1.1); g.add(leg); });
      });
      const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.07, 10), M(0xd9b23a)); straw.position.set(0.3, 0.04, 0.7); g.add(straw);
      const carrot = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 6), M(0xe67e22)); carrot.rotation.x = 2.6; carrot.position.set(-0.8, 0.08, 0.9); g.add(carrot);
      const fenceM = M(0x8a6a42), wireM2 = M(0xb0bec5, 0.35);
      const fc = [[-1.8, -1.8], [1.8, -1.8], [1.8, 1.8], [-1.8, 1.8]];
      fc.forEach(([px, pz]) => { const pp = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.95, 0.11), fenceM); pp.position.set(px, 0.48, pz); g.add(pp); });
      for (let sd = 0; sd < 4; sd++) { const a = fc[sd], b = fc[(sd + 1) % 4]; [0.4, 0.8].forEach(h => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const wgeo = new THREE.Mesh(new THREE.BoxGeometry(len, 0.025, 0.025), wireM2); wgeo.position.set((a[0] + b[0]) / 2, h, (a[1] + b[1]) / 2); wgeo.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); g.add(wgeo); }); }
      const sign = emojiSign('🐰', 0.9); sign.position.set(0, 1.8, -1.1); g.add(sign);
    } else if (data.kind === 'pigeonnier') {
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.85, 2.9, 10), M(0xb8ab90)); tower.position.y = 1.45; g.add(tower);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.85, 10), M(0x9c3d31)); roof.position.y = 3.32; g.add(roof);
      const holeM = M(0x2e2118);
      [[0, 2.5, 0.78], [0.55, 2.2, 0.55], [-0.55, 2.2, 0.55], [0.3, 2.75, 0.68], [-0.3, 2.75, 0.68], [0, 1.9, 0.82]].forEach(([hx, hy, hz]) => { const hole = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.24, 0.06), holeM); hole.position.set(hx, hy, hz); hole.lookAt(hx * 3, hy, hz * 3); g.add(hole); });
      [[-0.55, 2.15, 0.32], [0.45, 2.55, -0.2], [0.05, 2.95, 0.28], [-0.3, 2.5, 0.35]].forEach(([px, py, pz]) => { const perch = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 5), M(0x8a6a42)); perch.rotation.z = Math.PI / 2; perch.position.set(px, py - 0.18, pz); g.add(perch); });
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.8, 0.06), M(0x4e342e)); door.position.set(0, 0.4, 0.83); g.add(door);
      const sign = emojiSign('🕊️', 0.9); sign.position.set(0, 4.1, 0); g.add(sign);
    } else if (data.kind === 'chevrerie') {
      [[-2.0, -1.5], [2.0, -1.5], [-2.0, 1.5], [2.0, 1.5]].forEach(([px, pz]) => { const post = new THREE.Mesh(new THREE.BoxGeometry(0.13, 2.0, 0.13), M(0x8a6a42)); post.position.set(px, 1.0, pz); g.add(post); });
      const roof = prismRoof(4.5, 1.0, 3.5, M(0x707a52)); roof.position.set(0, 2.5, 0); g.add(roof);
      const back = new THREE.Mesh(new THREE.BoxGeometry(4.1, 1.1, 0.08), M(0xa4713d)); back.position.set(0, 0.55, -1.55); g.add(back);
      const rack = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.5, 0.4), M(0x6d4c41)); rack.position.set(-1.2, 0.45, -1.2); g.add(rack);
      const hay = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.1, 8), M(0xd9b23a)); hay.rotation.z = Math.PI / 2; hay.position.set(-1.2, 0.62, -1.2); g.add(hay);
      const trough = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.22, 0.4), M(0x607d8b)); trough.position.set(1.2, 0.11, 0.9); g.add(trough);
      const fenceM = M(0x8a6a42), wireM2 = M(0xb0bec5, 0.35);
      const fc = [[-2.1, -2.1], [2.1, -2.1], [2.1, 2.1], [-2.1, 2.1]];
      fc.forEach(([px, pz]) => { const pp = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.95, 0.11), fenceM); pp.position.set(px, 0.48, pz); g.add(pp); });
      for (let sd = 0; sd < 4; sd++) { const a = fc[sd], b = fc[(sd + 1) % 4]; [0.4, 0.8].forEach(h => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const wgeo = new THREE.Mesh(new THREE.BoxGeometry(len, 0.025, 0.025), wireM2); wgeo.position.set((a[0] + b[0]) / 2, h, (a[1] + b[1]) / 2); wgeo.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); g.add(wgeo); }); }
      const sign = emojiSign('🐐', 0.9); sign.position.set(0, 3.3, 0); g.add(sign);
    } else if (data.kind === 'champ') {
    // GRAND CHAMP : vaste pâture clôturée (9,6 × 7,2 m) pour les gros animaux —
    // râtelier à foin, abreuvoir, abri ouvert, bottes de foin, enseigne 🐴 au portail.
    const W = 9.6, D = 7.2;
    const grass = new THREE.Mesh(new THREE.BoxGeometry(W, 0.1, D), new THREE.MeshStandardMaterial({ map: grassTex, color: 0x9fbf7a, roughness: 1 }));
    grass.position.y = 0.05; grass.receiveShadow = true; g.add(grass);
    const postG = new THREE.BoxGeometry(0.14, 0.95, 0.14);
    const postsAt = [];
    for (let x = -W / 2; x <= W / 2 + 0.01; x += 1.6) { postsAt.push([x, -D / 2]); postsAt.push([x, D / 2]); }
    for (let z = -D / 2 + 1.6; z <= D / 2 - 0.01; z += 1.6) { postsAt.push([-W / 2, z]); postsAt.push([W / 2, z]); }
    postsAt.forEach(([x, z]) => { const p = new THREE.Mesh(postG, postMat); p.position.set(x, 0.48, z); p.castShadow = true; g.add(p); });
    [[0, -D / 2, W, 0], [0, D / 2, W, 0], [-W / 2, 0, D, Math.PI / 2], [W / 2, 0, D, Math.PI / 2]].forEach(([x, z, len, rot]) => {
      [0.42, 0.78].forEach(y => { const r = new THREE.Mesh(new THREE.BoxGeometry(len, 0.09, 0.06), fenceMat); r.position.set(x, y, z); r.rotation.y = rot; r.castShadow = true; g.add(r); });
    });
    const rack = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.5, 0.6), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 0.95 }));
    rack.position.set(-3.2, 0.35, -2.6); rack.castShadow = true; g.add(rack);
    const hayTop = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.35, 0.45), new THREE.MeshStandardMaterial({ color: 0xd9b84a, roughness: 1 }));
    hayTop.position.set(-3.2, 0.75, -2.6); hayTop.castShadow = true; g.add(hayTop);
    [[2.8, 2.4], [3.6, 1.5]].forEach(([x, z]) => { const bale = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.7, 10), new THREE.MeshStandardMaterial({ color: 0xd9b84a, roughness: 1 })); bale.rotation.z = Math.PI / 2; bale.position.set(x, 0.5, z); bale.castShadow = true; g.add(bale); });
    const trough = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.3, 0.5), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x7a5c3e, roughness: 0.95 }));
    trough.position.set(3.0, 0.22, -2.7); trough.castShadow = true; g.add(trough);
    const troughWater = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.05, 0.36), new THREE.MeshStandardMaterial({ color: 0x3f9fd8, roughness: 0.25 }));
    troughWater.position.set(3.0, 0.36, -2.7); g.add(troughWater);
    [[-4.2, 1.6], [-2.2, 1.6], [-4.2, 3.2], [-2.2, 3.2]].forEach(([px, pz]) => { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.15, 0.11), postMat); sp.position.set(px, 0.57, pz); sp.castShadow = true; g.add(sp); });
    const abriRoof = prismRoof(2.9, 0.55, 2.3, new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 0.95 }));
    abriRoof.position.set(-3.2, 1.42, 2.4); abriRoof.castShadow = true; g.add(abriRoof);
    const sign = emojiSign('🐴', 0.85); sign.position.set(1.3, 1.2, D / 2 + 0.15); g.add(sign);
    tag(g, 'custom', { id: data.id });
  } else if (data.kind === 'turret') {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 0.28, 12), postMat);
    pad.position.y = 0.14; pad.receiveShadow = true;
    g.add(pad);
    // Mitrailleuse réaliste : couronne de sacs de sable, trépied, canon long, viseur, caisse de munitions, plaque de protection
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xa5936e, roughness: 1 });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 1.5 - Math.PI * 0.75;
      [0.3, 0.62].forEach(by => {
        const bag = new THREE.Mesh(new THREE.SphereGeometry(0.34, 7, 6), sandMat);
        bag.position.set(Math.sin(a) * 0.95, by, Math.cos(a) * 0.95);
        bag.scale.set(1.15, 0.55, 0.8);
        bag.rotation.y = a;
        bag.castShadow = true;
        g.add(bag);
      });
    }
    const gunMat = new THREE.MeshStandardMaterial({ color: 0x2b2b2e, metalness: 0.65, roughness: 0.35 });
    const tripodMat = new THREE.MeshStandardMaterial({ color: 0x3a3d40, metalness: 0.5, roughness: 0.5 });
    [[-0.4, -0.3], [0.4, -0.3], [0, 0.45]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.0, 6), tripodMat);
      leg.position.set(lx * 0.8, 0.55, lz * 0.8);
      leg.rotation.z = lx * 0.5;
      leg.rotation.x = -lz * 0.5;
      g.add(leg);
    });
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 1.05), gunMat);
    receiver.position.y = 1.12; receiver.castShadow = true;
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.95, 8), gunMat);
    barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 1.16, 0.95);
    const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.22, 8), gunMat);
    muzzle.rotation.x = Math.PI / 2; muzzle.position.set(0, 1.16, 1.45);
    const sight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.06), gunMat);
    sight.position.set(0, 1.36, 0.15);
    const ammoBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 0.55), new THREE.MeshStandardMaterial({ color: 0x55613f, metalness: 0.3, roughness: 0.6 }));
    ammoBox.position.set(0.45, 0.95, -0.1); ammoBox.castShadow = true;
    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.6, 0.06), new THREE.MeshStandardMaterial({ color: 0x4a4f45, metalness: 0.55, roughness: 0.45 }));
    shield.position.set(0, 1.05, 0.62); shield.rotation.x = -0.12;
    g.add(receiver, barrel, muzzle, sight, ammoBox, shield);
  } else if (data.kind === 'market') {
    // ÉTAL DE MARCHÉ : 4 poteaux, toit de toile rayée verte, comptoir chargé de
    // cageots de fruits et légumes, tonneau et enseigne 🍎.
    [[-1.3, -0.85], [1.3, -0.85], [-1.3, 0.85], [1.3, 0.85]].forEach(([px, pz]) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.0, 0.11), postMat);
      p.position.set(px, 1.0, pz); p.castShadow = true; g.add(p);
    });
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.07, 2.3), new THREE.MeshStandardMaterial({ map: stripeTexture('#2e7d4f', '#f4ead8'), roughness: 0.9 }));
    canopy.position.y = 2.05; canopy.rotation.x = 0.1; canopy.castShadow = true;
    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.75, 1.1), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x9a7448, roughness: 0.95 }));
    counter.position.set(0, 0.38, 0.25); counter.castShadow = true;
    g.add(canopy, counter);
    const crate1 = produceCrate([0xd43a2a, 0xd43a2a, 0xe07b2a, 0xd43a2a, 0xe07b2a, 0xd43a2a]); crate1.position.set(-0.75, 0.76, 0.25); g.add(crate1);
    const crate2 = produceCrate([0x77a83c, 0x77a83c, 0x9cc24f, 0x77a83c, 0x9cc24f, 0x77a83c]); crate2.position.set(0.15, 0.76, 0.3); crate2.rotation.y = 0.3; g.add(crate2);
    const crate3 = produceCrate([0xe8862a, 0xe8862a, 0xd96f1e, 0xe8862a, 0xd96f1e, 0xe8862a]); crate3.position.set(0.95, 0.76, 0.2); crate3.rotation.y = -0.2; g.add(crate3);
    const crate4 = produceCrate([0xf2e3c9, 0xf2e3c9, 0xe8d5a8, 0xf2e3c9, 0xe8d5a8, 0xf2e3c9]); crate4.position.set(-0.5, 0, 1.15); g.add(crate4);
    const barrelM = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.75, 10), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 0.95 }));
    barrelM.position.set(1.35, 0.38, 1.05); barrelM.castShadow = true; g.add(barrelM);
    const signM = emojiSign('🍎', 0.5); signM.position.set(1.3, 1.6, 0.99); g.add(signM);
  } else if (data.kind === 'bakery') {
    // BOULANGERIE reconnaissable au premier coup d'œil : murs en pierre, toit de
    // tuiles, vitrine chaude éclairée, auvent rayé rouge, enseigne 🥖, étal de
    // pains devant et sacs de farine près de la porte.
    const bodyB = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 2.1), new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xd8cfc0, roughness: 0.95 }));
    bodyB.position.y = 0.8; bodyB.castShadow = true; bodyB.receiveShadow = true;
    const roofB = prismRoof(3.0, 1.0, 2.5, new THREE.MeshStandardMaterial({ color: 0xa8542e, roughness: 0.85 }));
    roofB.position.y = 1.6;
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.1, 0.42), new THREE.MeshStandardMaterial({ map: stoneTex, color: 0x9a958c, roughness: 1 }));
    chimney.position.set(0.75, 2.3, 0.45); chimney.castShadow = true;
    const winFrame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 0.08), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x7a5a38, roughness: 0.9 }));
    winFrame.position.set(-0.35, 0.95, 1.06);
    const winGlow = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.68, 0.04), new THREE.MeshStandardMaterial({ color: 0xffc46b, emissive: 0xff9d2e, emissiveIntensity: 0.85 }));
    winGlow.position.set(-0.35, 0.95, 1.11);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.25, 0.07), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x6e4f30, roughness: 0.9 }));
    door.position.set(0.78, 0.63, 1.06);
    const awn = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 0.85), new THREE.MeshStandardMaterial({ map: stripeTexture('#b8452e', '#f4ead8'), roughness: 0.85 }));
    awn.position.set(-0.2, 1.52, 1.32); awn.rotation.x = 0.42; awn.castShadow = true;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.8, 6), new THREE.MeshStandardMaterial({ color: 0x2b2b2e, metalness: 0.6 }));
    arm.rotation.z = Math.PI / 2; arm.position.set(0.78, 1.95, 1.3);
    const sign = emojiSign('🥖', 0.55); sign.position.set(1.12, 1.58, 1.3);
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.07, 0.5), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 0.9 }));
    shelf.position.set(-0.35, 0.55, 1.45);
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.55, 0.07), postMat); legL.position.set(-0.9, 0.27, 1.45);
    const legR = legL.clone(); legR.position.x = 0.2;
    g.add(bodyB, roofB, chimney, winFrame, winGlow, door, awn, arm, sign, shelf, legL, legR);
    [-0.75, -0.35, 0.05].forEach((lx, i) => { const b = breadLoaf(1); b.position.set(lx, 0.66, 1.45); b.rotation.y = i * 0.4; g.add(b); });
    [[1.15, 1.35], [1.32, 1.02]].forEach(([sx, sz]) => {
      const sack = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 7), new THREE.MeshStandardMaterial({ color: 0xe9e2d2, roughness: 1 }));
      sack.scale.set(1, 0.78, 1); sack.position.set(sx, 0.2, sz); sack.castShadow = true;
      g.add(sack);
    });
  } else if (data.kind === 'cuisine') {
    // CUISINE : maisonnette en bois + coin cuisson EXTÉRIEUR — chaudron suspendu
    // au-dessus d'un vrai feu de bois, table de préparation, réserve de bûches.
    const bodyC = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.5, 1.9), new THREE.MeshStandardMaterial({ map: woodTex, color: 0xc9a877, roughness: 0.95 }));
    bodyC.position.set(-0.3, 0.75, -0.35); bodyC.castShadow = true; bodyC.receiveShadow = true;
    const roofC2 = prismRoof(2.7, 0.85, 2.3, new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: 0.9 }));
    roofC2.position.set(-0.3, 1.5, -0.35);
    const chimC = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.9, 0.36), new THREE.MeshStandardMaterial({ map: stoneTex, color: 0x9a958c, roughness: 1 }));
    chimC.position.set(-0.95, 2.1, -0.6); chimC.castShadow = true;
    g.add(bodyC, roofC2, chimC);
    // Foyer extérieur : anneau de pierres, bûches, feu, trépied et chaudron.
    const fireX = 0.95, fireZ = 0.75;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.18), new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xa8a294, roughness: 1 }));
      st.position.set(fireX + Math.cos(a) * 0.42, 0.08, fireZ + Math.sin(a) * 0.42);
      st.rotation.y = -a; g.add(st);
    }
    [[0.25, 0.3], [-0.2, 0.9]].forEach(([lx, lz], i) => {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.55, 7), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 1 }));
      log.rotation.z = Math.PI / 2; log.rotation.y = i * 0.9; log.position.set(fireX + lx * 0.3, 0.1, fireZ + (lz - 0.6) * 0.3);
      g.add(log);
    });
    const fire = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), new THREE.MeshStandardMaterial({ color: 0xff7b2e, emissive: 0xd94f04, emissiveIntensity: 1.1 }));
    fire.position.set(fireX, 0.22, fireZ); fire.scale.y = 1.25; g.add(fire);
    const triMat = new THREE.MeshStandardMaterial({ color: 0x2b2b2e, metalness: 0.6, roughness: 0.5 });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.25, 6), triMat);
      leg.position.set(fireX + Math.cos(a) * 0.3, 0.6, fireZ + Math.sin(a) * 0.3);
      leg.rotation.z = Math.cos(a) * 0.42; leg.rotation.x = -Math.sin(a) * 0.42;
      g.add(leg);
    }
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.27, 0.36, 10), new THREE.MeshStandardMaterial({ color: 0x2e2e2e, metalness: 0.55, roughness: 0.45 }));
    pot.position.set(fireX, 0.62, fireZ); pot.castShadow = true; g.add(pot);
    const soup = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 10), new THREE.MeshStandardMaterial({ color: 0xc96a1e, roughness: 0.35 }));
    soup.position.set(fireX, 0.8, fireZ); g.add(soup);
    // Table de préparation avec planches et bols.
    const table = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.07, 0.6), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x9a7448, roughness: 0.95 }));
    table.position.set(-0.85, 0.62, 0.95); table.castShadow = true; g.add(table);
    [[-1.3, 0.75], [-0.4, 0.75], [-1.3, 1.15], [-0.4, 1.15]].forEach(([tx, tz]) => {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.62, 0.07), postMat);
      tl.position.set(tx, 0.31, tz); g.add(tl);
    });
    [[-1.05, 0.9], [-0.65, 1.0]].forEach(([bx, bz]) => {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.09, 0.1, 9), new THREE.MeshStandardMaterial({ color: 0xb8452e, roughness: 0.7 }));
      bowl.position.set(bx, 0.7, bz); g.add(bowl);
    });
    const boardLoaf = breadLoaf(0.9); boardLoaf.position.set(-0.85, 0.7, 0.88); g.add(boardLoaf);
  } else if (data.kind === 'infirmary') {
    // INFIRMERIE : bâtiment blanc, toit rouge en prisme, croix rouge devant ET
    // sur le toit (visible du ciel), porte et fenêtres claires.
    const bodyI = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.7, 2.0), new THREE.MeshStandardMaterial({ color: 0xf0eee6, roughness: 0.85 }));
    bodyI.position.y = 0.85; bodyI.castShadow = true; bodyI.receiveShadow = true;
    const crossMat = new THREE.MeshStandardMaterial({ color: 0xd42b2b, emissive: 0x8c1414, emissiveIntensity: 0.45 });
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.95, 0.1), crossMat); crossV.position.set(-0.7, 1.15, 1.03);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.28, 0.1), crossMat); crossH.position.set(-0.7, 1.15, 1.03);
    const roofI = prismRoof(2.9, 0.85, 2.4, new THREE.MeshStandardMaterial({ color: 0xb8452e, roughness: 0.85 }));
    roofI.position.y = 1.7;
    const crossTopV = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 1.1), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdddddd, emissiveIntensity: 0.25 }));
    crossTopV.position.set(0, 2.62, 0); crossTopV.rotation.x = 0; crossTopV.rotation.z = 0;
    const crossTopH = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.3), crossTopV.material);
    crossTopH.position.set(0, 2.62, 0);
    const doorI = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 0.07), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a9aa8, roughness: 0.8 }));
    doorI.position.set(0.65, 0.6, 1.03);
    const winI = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, 0.05), new THREE.MeshStandardMaterial({ color: 0xbfe0f2, emissive: 0x6fa8c9, emissiveIntensity: 0.35 }));
    winI.position.set(0.65, 1.25, 1.03);
    g.add(bodyI, crossV, crossH, roofI, crossTopV, crossTopH, doorI, winI);
  } else if (data.kind === 'chenil') {
    // CHENIL : enclos grillagé bas, DEUX niches avec toit en prisme et porte
    // ronde, gamelles et un os à ronger.
    const floorC = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 2.8), new THREE.MeshStandardMaterial({ color: 0x4a422c, roughness: 0.95 }));
    floorC.position.y = 0.07; floorC.receiveShadow = true;
    g.add(floorC);
    [[0, -1.36, 3.2, 0], [0, 1.36, 3.2, 0], [-1.56, 0, 2.8, Math.PI / 2], [1.56, 0, 2.8, Math.PI / 2]].forEach(([x, z, len, rot]) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.4, 0.08), fenceMat);
      rail.position.set(x, 0.32, z); rail.rotation.y = rot; g.add(rail);
    });
    [[-0.85, -0.65], [0.55, -0.7]].forEach(([nx, nz]) => {
      const niche = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.8, 1.05), new THREE.MeshStandardMaterial({ map: woodTex, color: 0xa5713d, roughness: 0.95 }));
      niche.position.set(nx, 0.54, nz); niche.castShadow = true; g.add(niche);
      const roofN = prismRoof(1.4, 0.45, 1.25, new THREE.MeshStandardMaterial({ color: 0x6e4630, roughness: 0.9 }));
      roofN.position.set(nx, 0.94, nz); g.add(roofN);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.26, 12), new THREE.MeshStandardMaterial({ color: 0x1f150c, roughness: 1 }));
      hole.position.set(nx, 0.48, nz + 0.54); g.add(hole);
    });
    [[0.9, 0.75, 0xb8452e], [1.25, 0.7, 0x2e6da4]].forEach(([bx, bz, bc]) => {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.13, 10), new THREE.MeshStandardMaterial({ color: bc, roughness: 0.6 }));
      bowl.position.set(bx, 0.2, bz); g.add(bowl);
    });
    const boneMat = new THREE.MeshStandardMaterial({ color: 0xf2ead6, roughness: 0.8 });
    const bone = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 7), boneMat);
    shaft.rotation.z = Math.PI / 2; bone.add(shaft);
    [[-0.17, 0.05], [-0.17, -0.05], [0.17, 0.05], [0.17, -0.05]].forEach(([ex, ez]) => {
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.075, 7, 6), boneMat);
      knob.position.set(ex, 0, ez); bone.add(knob);
    });
    bone.position.set(-0.2, 0.18, 0.8); bone.rotation.y = 0.7;
    g.add(bone);
  } else if (data.kind === 'watchtower') {
    // TOUR DE GUET : poteaux contreventés, plateforme avec garde-corps complet,
    // échelle d'accès et drapeau rouge au sommet.
    const legMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6a48, roughness: 0.95 });
    [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.4, 0.22), legMat);
      leg.position.set(lx, 2.2, lz); leg.castShadow = true;
      g.add(leg);
    });
    [[0, -0.8, 0], [0, 0.8, 0]].forEach(([bx, bz]) => {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.1), legMat);
      brace.position.set(bx, 1.6, bz); brace.rotation.z = 0.75;
      g.add(brace);
      const brace2 = brace.clone(); brace2.rotation.z = -0.75; g.add(brace2);
    });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.14, 2.3), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x9a7448, roughness: 0.95 }));
    deck.position.y = 4.45; deck.castShadow = true; g.add(deck);
    [[0, -1.1, 2.3, 0], [0, 1.1, 2.3, 0], [-1.1, 0, 2.3, Math.PI / 2], [1.1, 0, 2.3, Math.PI / 2]].forEach(([x, z, len, rot]) => {
      [4.85, 5.2].forEach(ry => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.09, 0.09), legMat);
        rail.position.set(x, ry, z); rail.rotation.y = rot; g.add(rail);
      });
    });
    const roofT = prismRoof(2.7, 0.8, 2.7, new THREE.MeshStandardMaterial({ color: 0x54432a, roughness: 0.9 }));
    roofT.position.y = 5.45; g.add(roofT);
    // Échelle sur la face sud.
    const ladMat = new THREE.MeshStandardMaterial({ color: 0x6e5136, roughness: 0.95 });
    [-0.3, 0.3].forEach(lx => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.07, 4.4, 0.07), ladMat);
      side.position.set(lx, 2.2, 1.0); g.add(side);
    });
    for (let i = 0; i < 8; i++) {
      const rung = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.06, 0.06), ladMat);
      rung.position.set(0, 0.5 + i * 0.52, 1.0); g.add(rung);
    }
    const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.1, 6), ladMat);
    flagPole.position.set(0.9, 6.3, 0.9); g.add(flagPole);
    const flag = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.32, 0.03), new THREE.MeshStandardMaterial({ color: 0xc22e2e, roughness: 0.8 }));
    flag.position.set(1.18, 6.62, 0.9); g.add(flag);
  } else if (data.kind === 'traps') {
    const baseT = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 2.4), new THREE.MeshStandardMaterial({ color: 0x3a3f35, roughness: 1 }));
    baseT.position.y = 0.05; baseT.receiveShadow = true;
    g.add(baseT);
    const spikeMat = new THREE.MeshStandardMaterial({ color: 0xb9bec4, metalness: 0.7, roughness: 0.4 });
    for (let sx = -0.8; sx <= 0.8; sx += 0.55) for (let sz = -0.8; sz <= 0.8; sz += 0.55) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.5, 5), spikeMat);
      spike.position.set(sx, 0.32, sz);
      g.add(spike);
    }
    // Panneau d'avertissement au coin du champ de pièges.
    const warnPost = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08), postMat);
    warnPost.position.set(1.25, 0.45, 1.25); g.add(warnPost);
    const warnSign = emojiSign('⚠️', 0.45); warnSign.position.set(1.25, 0.95, 1.25); warnSign.rotation.y = 0.6; g.add(warnSign);
  } else if (data.kind === 'spotlight') {
    // PROJECTEUR : socle béton, mât, fourche et boîtier de lampe cylindrique
    // avec lentille éclairée (la lumière réelle est allumée la nuit par le jeu).
    const baseS = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.35, 10), new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xa8a294, roughness: 1 }));
    baseS.position.y = 0.17; g.add(baseS);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 3.4, 8), new THREE.MeshStandardMaterial({ color: 0x4c5157, metalness: 0.6, roughness: 0.5 }));
    pole.position.y = 1.85; pole.castShadow = true;
    const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.5, 10), new THREE.MeshStandardMaterial({ color: 0x2b2f33, metalness: 0.6, roughness: 0.4 }));
    housing.rotation.x = Math.PI / 2 - 0.35; housing.position.y = 3.65;
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.27, 12), new THREE.MeshStandardMaterial({ color: 0xffe9a8, emissive: 0xffc95e, emissiveIntensity: 0.9 }));
    lens.position.set(0, 3.56, 0.24); lens.rotation.x = -0.35;
    const lamp = new THREE.PointLight(0xffd9a0, 0, 13);
    lamp.position.y = 3.5;
    g.add(pole, housing, lens, lamp);
    light = lamp;
  } else if (data.kind === 'reservoir') {
    // CHÂTEAU D'EAU miniature : cuve surélevée sur 4 pieds, échelle, jauge de
    // niveau bleue sur le devant et tuyau de descente.
    const legMatR = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x7a5c3e, roughness: 0.95 });
    [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.1, 0.16), legMatR);
      leg.position.set(lx, 0.55, lz); leg.castShadow = true; g.add(leg);
    });
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 1.9, 14), new THREE.MeshStandardMaterial({ color: 0x7d94a6, metalness: 0.45, roughness: 0.45 }));
    tank.position.y = 2.05; tank.castShadow = true;
    const topT = new THREE.Mesh(new THREE.ConeGeometry(1.28, 0.55, 14), new THREE.MeshStandardMaterial({ color: 0x54687a, roughness: 0.6 }));
    topT.position.y = 3.27;
    const bandR = new THREE.Mesh(new THREE.CylinderGeometry(1.17, 1.17, 0.14, 14), new THREE.MeshStandardMaterial({ color: 0x54687a, metalness: 0.5, roughness: 0.5 }));
    bandR.position.y = 1.35;
    const gauge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.06), new THREE.MeshStandardMaterial({ color: 0xe8f2f8, roughness: 0.4 }));
    gauge.position.set(0.55, 2.0, 1.13);
    const gaugeFill = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.95, 0.07), new THREE.MeshStandardMaterial({ color: 0x2e8fd8, emissive: 0x1a5f8c, emissiveIntensity: 0.4 }));
    gaugeFill.position.set(0.55, 1.75, 1.14);
    const pipeDown = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.15, 8), new THREE.MeshStandardMaterial({ color: 0x54687a, metalness: 0.5 }));
    pipeDown.position.set(-0.5, 0.55, 0.9);
    g.add(tank, topT, bandR, gauge, gaugeFill, pipeDown);
  } else if (data.kind === 'purificateur') {
    // PURIFICATEUR : cuve principale + 2 colonnes filtrantes blanches à bandes
    // bleues, tuyauterie et panneau de contrôle à voyants.
    const bodyP = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.0, 1.4), new THREE.MeshStandardMaterial({ color: 0xdde4e8, roughness: 0.55, metalness: 0.15 }));
    bodyP.position.y = 0.5; bodyP.castShadow = true;
    const pipeMat = new THREE.MeshStandardMaterial({ color: 0x2e6da4, metalness: 0.5, roughness: 0.4 });
    const pipe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.9, 8), pipeMat);
    pipe1.rotation.z = Math.PI / 2; pipe1.position.set(0, 1.62, -0.3);
    g.add(bodyP, pipe1);
    [-0.55, 0.55].forEach(fx => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.35, 12), new THREE.MeshStandardMaterial({ color: 0xf2f4f6, roughness: 0.4 }));
      col.position.set(fx, 1.05, -0.3); col.castShadow = true; g.add(col);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.22, 12), pipeMat);
      band.position.set(fx, 1.35, -0.3); g.add(band);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.14, 10), pipeMat);
      cap.position.set(fx, 1.79, -0.3); g.add(cap);
    });
    const panelP = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.06), new THREE.MeshStandardMaterial({ color: 0x2b3138, roughness: 0.5, metalness: 0.3 }));
    panelP.position.set(0, 0.62, 0.72); g.add(panelP);
    [[0x53d769, -0.18], [0xffc95e, 0], [0x3f9fd8, 0.18]].forEach(([dc, dx]) => {
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.05, 8), new THREE.MeshStandardMaterial({ color: dc, emissive: dc, emissiveIntensity: 0.8 }));
      dot.position.set(dx, 0.68, 0.76); g.add(dot);
    });
    const signP = emojiSign('💧', 0.5); signP.position.set(-1.15, 1.15, 0.4); signP.rotation.y = -0.4; g.add(signP);
  } else if (data.kind === 'recuperateur') {
    // RÉCUPÉRATEUR DE PLUIE : grand collecteur incliné qui verse dans l'entonnoir,
    // tonneau bleu cerclé, robinet en bas et tuyau de trop-plein.
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.5, 1.1, 12), new THREE.MeshStandardMaterial({ color: 0x2e6da4, roughness: 0.65 }));
    barrel.position.y = 0.55; barrel.castShadow = true;
    [0.25, 0.85].forEach(by => {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.565, 0.565, 0.07, 12), new THREE.MeshStandardMaterial({ color: 0x1d4e79, roughness: 0.6 }));
      ring.position.y = by; g.add(ring);
    });
    const funnel = new THREE.Mesh(new THREE.ConeGeometry(0.8, 0.45, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0x9db8c6, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.3 }));
    funnel.rotation.x = Math.PI; funnel.position.y = 1.32;
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.05, 1.5), new THREE.MeshStandardMaterial({ color: 0xb9ccd6, roughness: 0.45, metalness: 0.45 }));
    sheet.position.set(-0.55, 1.95, -0.45); sheet.rotation.z = 0.38; sheet.rotation.x = 0.22; sheet.castShadow = true;
    const poleR = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.9, 7), new THREE.MeshStandardMaterial({ color: 0x4c5157, metalness: 0.5 }));
    poleR.position.set(-1.35, 0.95, -0.95);
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 7), new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.7, roughness: 0.35 }));
    tap.rotation.x = Math.PI / 2; tap.position.set(0, 0.28, 0.6);
    const tapTop = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.05), new THREE.MeshStandardMaterial({ color: 0xc22e2e, roughness: 0.6 }));
    tapTop.position.set(0, 0.38, 0.68);
    g.add(barrel, funnel, sheet, poleR, tap, tapTop);
  } else if (data.kind === 'solaire') {
    // PANNEAU SOLAIRE : cellules bleues quadrillées sous cadre alu, posé sur un
    // pied en A incliné vers le soleil, boîtier de jonction derrière.
    const legMatS = new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 0.6, roughness: 0.4 });
    const legF = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.75, 0.12), legMatS); legF.position.set(0, 0.37, 0.55);
    const legB = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.25, 0.12), legMatS); legB.position.set(0, 0.62, -0.5);
    const panelG = new THREE.Group();
    const frameP = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.07, 1.7), new THREE.MeshStandardMaterial({ color: 0xb9bec4, metalness: 0.7, roughness: 0.35 }));
    frameP.castShadow = true;
    const cells = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.09, 1.56), new THREE.MeshStandardMaterial({ map: solarTexture(), metalness: 0.4, roughness: 0.3 }));
    const jbox = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.3), new THREE.MeshStandardMaterial({ color: 0x2b3138, roughness: 0.6 }));
    jbox.position.set(0, -0.12, 0);
    panelG.add(frameP, cells, jbox);
    panelG.position.y = 1.2; panelG.rotation.x = -0.5;
    g.add(legF, legB, panelG);
  } else if (data.kind === 'eolienne') {
    const poleW = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 5.2, 8), new THREE.MeshStandardMaterial({ color: 0xd8d8d8, roughness: 0.5, metalness: 0.3 }));
    poleW.position.y = 2.6; poleW.castShadow = true;
    g.add(poleW);
    const hub = new THREE.Group();
    hub.position.set(0, 5.2, 0.25);
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.4 });
    for (let bi = 0; bi < 3; bi++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.05), bladeMat);
      blade.position.y = 0.75;
      const holder = new THREE.Group();
      holder.rotation.z = (bi / 3) * Math.PI * 2;
      holder.add(blade);
      hub.add(holder);
    }
    g.add(hub);
    blades = hub;
  } else if (data.kind === 'batterie') {
    // ARMOIRE BATTERIE : caisson métal posé sur une plaque rayée jaune/noir,
    // porte à fentes d'aération, bornes + et − sur le dessus, voyant vert.
    const skid = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.09, 1.1), new THREE.MeshStandardMaterial({ map: stripeTexture('#e8c832', '#2b2b2e'), roughness: 0.8 }));
    skid.position.y = 0.045; g.add(skid);
    const boxBat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 0.9), new THREE.MeshStandardMaterial({ color: 0x394048, roughness: 0.5, metalness: 0.45 }));
    boxBat.position.y = 0.64; boxBat.castShadow = true;
    g.add(boxBat);
    for (let i = 0; i < 3; i++) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.07, 0.03), new THREE.MeshStandardMaterial({ color: 0x14181c, roughness: 0.8 }));
      vent.position.set(-0.15, 0.95 - i * 0.16, 0.46); g.add(vent);
    }
    const ledB = new THREE.Mesh(new THREE.CircleGeometry(0.05, 8), new THREE.MeshStandardMaterial({ color: 0x53d769, emissive: 0x53d769, emissiveIntensity: 1 }));
    ledB.position.set(0.55, 1.0, 0.46); g.add(ledB);
    [[0xc22e2e, -0.4], [0x1c1c1e, 0.4]].forEach(([tc, tx]) => {
      const term = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.16, 9), new THREE.MeshStandardMaterial({ color: tc, roughness: 0.5, metalness: 0.3 }));
      term.position.set(tx, 1.27, 0); term.castShadow = true; g.add(term);
    });
  } else if (data.kind === 'cabane') {
    // Petite maison d'habitation : +2 lits (puis +1 par niveau) pour accueillir de nouveaux habitants.
    const cab = makeCabin(1 + ((data.level || 1) - 1) * 0.6);
    cab.scale.setScalar(0.8);
    g.add(cab);
  } else if (data.kind === 'road') {
    // CHEMIN DE TERRE battue (fini la dalle de béton) : terre texturée, deux
    // traces de pas plus sombres et quelques cailloux sur les bords.
    const slab = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.07, 2.3), new THREE.MeshStandardMaterial({ map: dirtTex, color: 0xcbb489, roughness: 1 }));
    slab.position.y = 0.035; slab.receiveShadow = true;
    g.add(slab);
    [-0.55, 0.55].forEach(rx => {
      const rut = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.075, 2.3), new THREE.MeshStandardMaterial({ color: 0x9a7d55, roughness: 1 }));
      rut.position.set(rx, 0.038, 0); g.add(rut);
    });
    [[-1.0, -0.9], [1.02, 0.4], [-1.02, 0.85]].forEach(([px, pz]) => {
      const peb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.09), new THREE.MeshStandardMaterial({ color: 0x9a958c, roughness: 1 }));
      peb.position.set(px, 0.09, pz); peb.rotation.set(px * 3, pz * 2, 0); g.add(peb);
    });
  }

  scene.add(g);
  tag(g, 'custom', { id: data.id });
  customRuntime.set(data.id, { data, group: g, plant, light, blades, label, cooldown: 0 });
}

function rebuildCustomBuildings() {
  clearPenAnimals('custom');
  customRuntime.forEach((rt) => {
    scene.remove(rt.group);
    if (rt.scaffold) { scene.remove(rt.scaffold); rt.scaffold = null; }
    removePickableTree(rt.group);
  });
  customRuntime.clear();
  S.customBuildings.forEach(buildCustomVisual);
  rebuildAnimalsVisual(); // les gros animaux suivent les Grands Champs (construction, retrait, déplacement)
}
rebuildCustomBuildings();
if (window.__zhSetProgress) window.__zhSetProgress(70, 'Construction des bâtiments…');

// ============ ANIMAUX SAUVAGES (idées de Laurent, 01/01/2027) ============
// La survie ne s'arrête pas aux zombies : la nuit, des LOUPS visent l'élevage ;
// le jour, un SANGLIER peut foncer ravager une parcelle. Les chiens adultes et
// les gardes les combattent automatiquement (dégâts abstraits quand ils sont à
// portée) ; un animal qui tient assez longtemps réussit son méfait puis fuit,
// sinon il finit au Grenier. Ils entrent par les portes, comme tout le monde.
const wildAnimals = [];
let wildAcc = 0;
function spawnWild(kind) {
  const angle = Math.random() * Math.PI * 2;
  const dist = villageExtent() + 5 + Math.random() * 4;
  const dm = makeAnimal(kind === 'wolf' ? 'dog' : 'pig');
  dm.traverse(o => { if (o.material && o.material.color) { o.material = o.material.clone(); o.material.color.multiplyScalar(kind === 'wolf' ? 0.40 : 0.5); } });
  dm.scale.setScalar(kind === 'wolf' ? 1.3 : 1.15);
  const g = new THREE.Group();
  g.add(dm);
  g.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
  scene.add(g);
  wildAnimals.push({ kind, group: g, rig: dm.rig, hp: kind === 'wolf' ? 45 : 55, state: 'approach', wait: 0, phase: Math.random() * 6, target: null, doneT: 0 });
}
function tickWildAnimals(dt) {
  wildAcc += dt;
  if (wildAcc >= 20) {
    wildAcc = 0;
    const h = new Date().getHours();
    const isNight = h >= 21 || h < 5;
    const totalFarm = (S.farm.chickens || 0) + (S.farm.ducks || 0) + (S.farm.geese || 0) + (S.farm.rabbits || 0) + (S.farm.pigeons || 0) + (S.farm.goats || 0) + (S.farm.sheep || 0) + (S.farm.pigs || 0) + (S.farm.cows || 0) + (S.farm.horses || 0);
    if (isNight && totalFarm > 0 && !wildAnimals.some(w => w.kind === 'wolf') && Math.random() < 0.30) {
      const n = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < n; i++) spawnWild('wolf');
      addLog('Alerte', `🐺 Une meute de ${n} loups rôde autour de l'élevage ! Les chiens et les gardes s'en occupent…`);
    }
    if (!isNight && !wildAnimals.some(w => w.kind === 'boar') && Math.random() < 0.22) {
      if (S.customBuildings.some(b => b.kind === 'plot' && b.state === 'growing')) { spawnWild('boar'); addLog('Alerte', '🐗 Un sanglier fonce vers les parcelles !'); }
    }
  }
  for (let i = wildAnimals.length - 1; i >= 0; i--) {
    const w = wildAnimals[i];
    const wp = w.group.position;
    // Défense automatique : les gardes tirent à 18 m, les chiens adultes mordent à 9 m.
    let dps = 0;
    for (const a of survivorAgents) { if (a.data.role === 'guard' && (!a.data.stage || a.data.stage === 'adulte') && Math.hypot(a.group.position.x - wp.x, a.group.position.z - wp.z) < 18) { dps += 14; break; } }
    for (const da of dogAgents) { if (da.data.stage === 'chiot') continue; const dd = Math.hypot(da.group.position.x - wp.x, da.group.position.z - wp.z); if (da.data.stage === 'berger' ? dd < 14 : dd < 9) dps += da.data.stage === 'berger' ? 44 : 22; }
    if (dps > 0 && w.state !== 'flee') {
      w.hp -= dps * dt;
      if (w.hp <= 0) {
        scene.remove(w.group); wildAnimals.splice(i, 1);
        const gain = w.kind === 'wolf' ? 1 : 2;
        S.stock.viande = (S.stock.viande || 0) + gain;
        addLog('Village', `${w.kind === 'wolf' ? '🐺 Loup abattu' : '🐗 Sanglier abattu'} par les défenseurs : +${gain}🍖 de viande au Grenier.`);
        save();
        continue;
      }
      if (w.hp < 18 && w.state === 'attack') { w.state = 'flee'; addLog('Village', `${w.kind === 'wolf' ? '🐺 Un loup blessé' : '🐗 Le sanglier blessé'} s'enfuit dans la forêt !`); }
    }
    // ⚡ Clôture électrique : 60 % de chances de repousser la bête avant l'attaque.
    if (!w.repelChecked && w.state === 'approach') {
      const champT = S.customBuildings.find(b => b.kind === 'champ' && b.state !== 'building');
      const txT = w.kind === 'wolf' ? (champT ? champT.x : farmGroup.position.x) : (w.target ? w.target.x : wp.x);
      const tzT = w.kind === 'wolf' ? (champT ? champT.z : farmGroup.position.z) : (w.target ? w.target.z : wp.z);
      if (Math.hypot(txT - wp.x, tzT - wp.z) < 13) {
        w.repelChecked = true;
        if (hasBuilding('cloture') && Math.random() < 0.6) { w.state = 'flee'; addLog('Village', `⚡ La clôture électrique repousse ${w.kind === 'wolf' ? 'un loup' : 'le sanglier'} d'une bonne décharge !`); }
      }
    }
    let tx, tz;
    if (w.state === 'flee') {
      const d = Math.hypot(wp.x, wp.z) || 1;
      tx = wp.x / d * (villageExtent() + 16); tz = wp.z / d * (villageExtent() + 16);
      if (d > villageExtent() + 13) { scene.remove(w.group); wildAnimals.splice(i, 1); continue; }
    } else if (w.kind === 'wolf') {
      const champ = S.customBuildings.find(b => b.kind === 'champ' && b.state !== 'building');
      tx = champ ? champ.x : farmGroup.position.x; tz = champ ? champ.z : farmGroup.position.z;
    } else {
      if (!w.target || w.target.state !== 'growing') { const growing = S.customBuildings.filter(b => b.kind === 'plot' && b.state === 'growing'); w.target = growing.length ? growing[Math.floor(Math.random() * growing.length)] : null; }
      if (!w.target) { w.state = 'flee'; continue; }
      tx = w.target.x; tz = w.target.z;
    }
    const atTarget = w.state !== 'flee' && Math.hypot(tx - wp.x, tz - wp.z) < 1.7;
    if (!atTarget) {
      const st = navTarget(w, wp.x, wp.z, tx, tz);
      const dx = st.x - wp.x, dz = st.z - wp.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.15) {
        const sp = (w.kind === 'wolf' ? 3.3 : 2.9) * dt;
        tryStepPos(wp, wp.x + (dx / dist) * Math.min(sp, dist), wp.z + (dz / dist) * Math.min(sp, dist));
        w.group.lookAt(st.x, 0, st.z);
        w.phase += dt * 11;
        poseQuadrupedWalk(w.rig, w.phase, 0.5);
      }
      if (w.state !== 'flee') w.state = 'approach';
    } else {
      w.state = 'attack';
      w.phase += dt * 3;
      poseQuadrupedWalk(w.rig, w.phase, 0.15);
      w.doneT += dt;
      const need = w.kind === 'wolf' ? 11 : 6;
      if (w.doneT >= need) {
        if (w.kind === 'wolf') {
          const f = S.farm;
          let victim = null;
          if (hasBuilding('grange')) { victim = '__grange__'; addLog('Village', '🏚️ Les loups repartent bredouilles : le bétail dort en sécurité dans la Grange fermée !'); }
          else if ((f.chickens || 0) > 0) { f.chickens--; victim = 'une poule'; }
          else if ((f.ducks || 0) > 0) { f.ducks--; victim = 'un canard'; }
          else if ((f.rabbits || 0) > 0) { f.rabbits--; victim = 'un lapin'; }
          else if ((f.pigeons || 0) > 0) { f.pigeons--; victim = 'un pigeon'; }
          else if ((f.geese || 0) > 0) { f.geese--; victim = 'une oie'; }
          else if ((f.goats || 0) > 0) { f.goats--; victim = 'une chèvre'; }
          else if ((f.sheep || 0) > 0) { f.sheep--; victim = 'un mouton'; }
          else if ((f.pigs || 0) > 0) { f.pigs--; victim = 'un cochon'; }
          else if ((f.cows || 0) > 0) { f.cows--; victim = 'une vache'; }
          else if ((f.horses || 0) > 0) { f.horses--; victim = 'un cheval'; }
          if (victim && victim !== '__grange__') { addLog('Alerte', `🐺 Les loups ont emporté ${victim} ! Une Grange fermée mettrait le bétail à l'abri la nuit.`); rebuildAnimalsVisual(); }
          else if (!victim) addLog('Village', '🐺 Les loups repartent bredouilles : plus rien à manger ici.');
        } else if (w.target) {
          if (hasBuilding('epouvantail') && Math.random() < 0.5) {
            addLog('Village', '🔔 Au dernier moment, l\'Épouvantail sonore fait un vacarme d\'enfer : le sanglier détale sans rien ravager !');
          } else {
            w.target.progress = 0.05;
            addLog('Alerte', `🐗 Le sanglier a ravagé une parcelle de ${CROPS[w.target.crop]?.label || 'cultures'} ! La pousse repart presque de zéro… Un Épouvantail sonore ou un chien de berger l'aurait chassé.`);
          }
        }
        save();
        w.state = 'flee';
      }
    }
  }
}

// ================= ZOMBIES & COMBAT =================
const zombies = [];
const tracers = [];
let spawnQueue = 0, spawnTimer = 0;

// Rayon actuel du village (camp + lots ouverts) : les zombies doivent apparaître
// AU-DELÀ de la palissade extérieure, même quand le village devient immense.
function villageExtent() {
  let e = 12.2;
  for (const l of (S.lots || [])) {
    if (l.state !== 'cleared' && l.state !== 'clearing') continue;
    const d = LOT_DEFS.find(x => x.id === l.id);
    if (!d) continue;
    e = Math.max(e, Math.abs(d.rect.x0), Math.abs(d.rect.x1), Math.abs(d.rect.z0), Math.abs(d.rect.z1));
  }
  return e;
}
// Zombie le plus proche d'une position, dans la limite de portée. AVANT, toutes les
// défenses tiraient sur le premier zombie À TRAVERS TOUTE LA CARTE dès son apparition :
// l'attaque était pliée en 2-3 tirs avant même qu'on voie les zombies (plainte de
// Laurent : « ça va trop vite, pas le temps de les voir »). Maintenant, les zombies
// approchent VISIBLEMENT et les défenses n'ouvrent le feu qu'à portée.
function nearestZombieInRange(pos, range) {
  let best = null, bd = range * range;
  for (const z of zombies) {
    const dx = z.mesh.position.x - pos.x, dz = z.mesh.position.z - pos.z;
    const d = dx * dx + dz * dz;
    if (d < bd) { bd = d; best = z; }
  }
  return best;
}

// ============ TYPES DE ZOMBIES (idées de Laurent, 01/01/2027) ============
// normal : le zombie de base. runner : rapide et fragile. brute : énorme, lente,
// tape la palissade 3× plus fort. spitter : crache de l'acide DE LOIN (il s'arrête
// à ~6 m du mur : les gardes doivent le descendre, il ne vient pas au contact).
// carrier (le Porteur) : porte un gros sac — en mourant, il lâche un butin bonus.
let spawnList = [];
function spawnZombie(type = 'normal') {
  if (zombies.length >= 44) return;
  const angle = Math.random() * Math.PI * 2;
  const dist = villageExtent() + 6 + Math.random() * 5;
  const m = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.5, 0.55), new THREE.MeshStandardMaterial({ color: 0x5c7c52 }));
  body.position.y = 0.75; body.castShadow = true;
  m.add(body);
  m.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
  scene.add(m);

  const zombieFigure = makeHuman('guard', Math.floor(Math.random() * 6), true);
  m.remove(body);
  m.add(zombieFigure.group);

  let hp = 45 + S.wave * 14, speed = 1.4 + Math.min(1.6, S.wave * 0.05), scale = 1, dmgMul = 1;
  if (type === 'runner') { hp *= 0.55; speed *= 1.75; scale = 0.88; }
  if (type === 'brute') { hp *= 4.2; speed *= 0.55; scale = 1.5; dmgMul = 3; }
  if (type === 'spitter') { hp *= 0.9; speed *= 0.9; scale = 1.05; }
  if (type === 'carrier') { hp *= 1.3; scale = 1.1; }
  zombieFigure.group.scale.setScalar(scale);
  if (type === 'spitter') { // poche d'acide verte et luisante dans le dos
    const sac = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), new THREE.MeshStandardMaterial({ color: 0x69d13c, emissive: 0x2d6b12, emissiveIntensity: 0.9, roughness: 0.35 }));
    sac.position.set(0, 1.52, -0.24); zombieFigure.group.add(sac);
  }
  if (type === 'carrier') { // le gros sac à dos orange du Porteur
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.66, 0.3), new THREE.MeshStandardMaterial({ color: 0xd97b2f, roughness: 0.85 }));
    pack.position.set(0, 1.12, -0.3); pack.castShadow = true; zombieFigure.group.add(pack);
  }

  zombies.push({ mesh: m, group: m, rig: zombieFigure.rig, zombie: true, type, dmgMul, moving: false, working: null, speedNow: 0, hp, speed, atkCd: 0, phase: Math.random() * 6 });
}

function isFullMoonDay(d = new Date()) { // une « semaine » de jeu sur sept : le jour de pleine lune
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d - start) / 86400000) % 7 === 3;
}

function queueWave() {
  let total = Math.min(32, 5 + S.wave * 2); // une vraie horde : vague 4 = 13 zombies, vague 10 = 25
  const fullMoon = isFullMoonDay() && new Date().getHours() >= 18;
  if (fullMoon) total = Math.min(44, Math.round(total * 1.5));
  S._fullMoonWave = fullMoon;
  S._sirenWave = fullMoon && hasBuilding('sirene');
  if (S._sirenWave) addLog('Combat', '🚨 La sirène d’alerte hurle : les gardes sont à leurs postes et frappent +10 % plus fort pour cette vague de pleine lune !');
  // Composition de la horde selon la vague : les spéciaux arrivent petit à petit.
  const runners = S.wave >= 2 ? Math.round(total * 0.25) : 0;
  const brutes = S.wave >= 3 ? Math.min(3, 1 + Math.floor(S.wave / 4)) : 0;
  const spitters = S.wave >= 4 ? Math.round(total * 0.12) : 0;
  const carriers = (S.wave >= 3 && Math.random() < 0.7) ? 1 : 0;
  spawnList = [];
  for (let i = 0; i < runners; i++) spawnList.push('runner');
  for (let i = 0; i < brutes; i++) spawnList.push('brute');
  for (let i = 0; i < spitters; i++) spawnList.push('spitter');
  for (let i = 0; i < carriers; i++) spawnList.push('carrier');
  while (spawnList.length < total) spawnList.push('normal');
  spawnList.sort(() => Math.random() - 0.5);
  spawnQueue = spawnList.length;
  spawnTimer = 0;
  const detail = [runners && `${runners} Coureurs`, brutes && `${brutes} Costauds`, spitters && `${spitters} Cracheurs`, carriers && `1 Porteur 🎒`].filter(Boolean).join(', ');
  addLog('Système', fullMoon
    ? `🌕 PLEINE LUNE ! Vague ${S.wave} gonflée : ${spawnQueue} zombies${detail ? ` (${detail})` : ''} — mais la récompense sera DOUBLE !`
    : `🧟 Vague ${S.wave} lancée (${spawnQueue} zombies${detail ? ` : ${detail}` : ''}) !`);
}

function fireTracer(from, to, color = 0xffd166) {
  if (tracers.length > 40) return;
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([from, to]), new THREE.LineBasicMaterial({ color }));
  scene.add(line);
  tracers.push({ line, life: 0.12 });
}

// ================= ATTAQUE QUOTIDIENNE 19H00 (Étape 1) =================
// ATTAQUES TOUTES LES 3 HEURES (demande de Laurent, 01/01/2027 : « on ne les voit
// jamais » avec la seule attaque de 19h) : créneaux fixes 01h, 04h, 07h, 10h, 13h,
// 16h, 19h, 22h (heure réelle). En échange, la force des vagues monte ~3× moins vite
// qu'avant (voir queueWave/spawnZombie), et les 3 heures entre deux attaques laissent
// le temps de réparer et d'améliorer les défenses — comme Laurent l'a demandé.
// RÉÉQUILIBRAGE SPECTACLE (01/01/2027, après sa première attaque vécue « trop vite,
// pas le temps de voir les zombies ») : hordes plus grosses et plus solides, arrivée
// par petits groupes, et surtout des PORTÉES de tir (26-30 m) — l'attaque dure
// maintenant une vraie minute et les zombies atteignent la palissade.
const ATTACK_SLOTS = [1, 4, 7, 10, 13, 16, 19, 22];
let dailyAttackInProgress = false;
let dailyAttackDate = null; // clé du créneau en cours, ex. « 2027-01-01@16 »

function dayStr(d) {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function slotKey(d, h) { return `${dayStr(d)}@${h}`; }
function slotStart(d, h) { const t = new Date(d); t.setHours(h, 0, 0, 0); return t; }
function currentSlot(now) {
  let cur = null;
  for (const h of ATTACK_SLOTS) { const t = slotStart(now, h); if (t <= now) cur = { h, t }; }
  if (!cur) { const y = new Date(now); y.setDate(y.getDate() - 1); cur = { h: 22, t: slotStart(y, 22) }; }
  return cur;
}
function nextSlot(now) {
  for (const h of ATTACK_SLOTS) { const t = slotStart(now, h); if (t > now) return { h, t }; }
  const tm = new Date(now); tm.setDate(tm.getDate() + 1);
  return { h: 1, t: slotStart(tm, 1) };
}
function nextAttackMoment() {
  const now = new Date();
  const cur = currentSlot(now);
  if (S.lastAttackSlot !== slotKey(cur.t, cur.h)) return now; // créneau courant pas encore joué : imminent
  return nextSlot(now).t;
}

function checkDailyAttack() {
  const now = new Date();
  // Changement de date réelle : nouveau jour de jeu + tirages quotidiens (population,
  // quêtes, météo, boutique) — découplé des attaques, qui ont leur propre rythme de 3 h.
  if (S.lastDayStr && dayStr(now) !== S.lastDayStr) {
    S.lastDayStr = dayStr(now);
    S.day++;
    addLog('Système', `☀️ Jour ${S.day} — un nouveau jour commence au village.`);
    if (seasonOf(S.day).key !== seasonOf(S.day - 1).key) {
      const ns = currentSeason();
      const tips = { printemps: 'les cultures repartent fort (+10 %) et les couples ont plus de chances d\'avoir un bébé.', ete: 'grosse chaleur : cultures +30 %, mais tout le monde boit 50 % de plus — surveille l\'eau potable !', automne: 'cueillette doublée (baies et champignons) et cultures +15 % — remplis le Grenier avant l\'hiver !', hiver: 'le froid bloque presque toutes les cultures (sauf avec la Serre du Village), la rivière gèle en partie et les récupérateurs ne donnent plus rien : Puits et réserves deviennent vitaux.' };
      addLog('Système', `${ns.icon} CHANGEMENT DE SAISON : bienvenue en ${ns.label} — ${tips[ns.key]}`);
      applySeasonVisual();
    }
    rollDailyPopulation();
    save();
  }
  const cur = currentSlot(now);
  const key = slotKey(cur.t, cur.h);
  if (S.lastAttackSlot !== key && !dailyAttackInProgress && zombies.length === 0 && spawnQueue === 0) {
    if (now - cur.t < 45 * 60000) {
      // Créneau récent : on joue l'attaque en direct.
      dailyAttackInProgress = true;
      dailyAttackDate = key;
      S.pendingDaily = key;
      save();
      addLog('Système', `🧟 Attaque de ${cur.h}h00 ! Les zombies arrivent (Vague ${S.wave}) !`);
      queueWave();
    } else {
      // Créneau ancien (page restée fermée) : déjà rattrapé en simulation au chargement.
      S.lastAttackSlot = key;
      save();
    }
  }
}
setInterval(checkDailyAttack, 1000);

function simulateMissedAttack() {
  // Une attaque subie pendant l'absence : jamais de game over, le camp garde au moins 25 PV (règle Lovable validée).
  // Dégâts adoucis : avec 8 attaques par jour au lieu d'une, la montée en puissance est ~3× plus lente.
  const dmg = 8 + Math.round(S.wave * 0.8);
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
  const now = new Date();
  if (!S.lastDayStr) { S.lastDayStr = dayStr(now); save(); }
  // Ancien format (attaque unique de 19h) : on repart proprement sur les créneaux de 3 h,
  // sans rattrapage surprise.
  if (S.pendingDaily && !String(S.pendingDaily).includes('@')) S.pendingDaily = null;
  if (S.lastAttackSlot === null || S.lastAttackSlot === undefined) {
    const cur = currentSlot(now);
    S.lastAttackSlot = slotKey(cur.t, cur.h);
    save();
  }
  // Attaque interrompue par une fermeture de page : elle est comptée comme tenue.
  if (S.pendingDaily && S.lastAttackSlot !== S.pendingDaily) {
    S.lastAttackSlot = S.pendingDaily;
    S.pendingDaily = null;
    save();
    addLog('Système', 'Le camp a tenu pendant ton absence (attaque interrompue comptée).');
  }
  // Rattrapage des créneaux manqués pendant l'absence : simulation douce (jamais de
  // game over, plancher 25 PV), 6 créneaux maximum. Le créneau courant de moins de
  // 45 minutes sera joué EN DIRECT par checkDailyAttack juste après.
  const [dPart, hPart] = String(S.lastAttackSlot).split('@');
  const from = slotStart(new Date(dPart + 'T12:00:00'), parseInt(hPart, 10) || 0);
  const missed = [];
  for (let t = new Date(from.getTime() + 3600000); t <= now; t = new Date(t.getTime() + 3600000)) {
    if (ATTACK_SLOTS.includes(t.getHours())) missed.push(new Date(t));
  }
  const toSimulate = missed.filter(t => now - t >= 45 * 60000).slice(-6);
  if (toSimulate.length) {
    let repelled = 0, pillaged = 0;
    for (const t of toSimulate) {
      const r = simulateMissedAttack();
      if (r === 'pillaged') pillaged++; else repelled++;
      S.wave++;
      S.lastAttackSlot = slotKey(t, t.getHours());
    }
    save();
    addLog('Système', `Pendant ton absence : ${toSimulate.length} attaque(s) — ${repelled} repoussée(s), ${pillaged} avec pillage. Le camp tient toujours.`);
  }
  checkDailyAttack();
}

// ================= HABITANTS VIVANTS : BESOINS, MÉTIERS, ARRIVÉES, NAISSANCES (Étape 3) =================
const ARRIVAL_NAMES = ['Nina', 'Hugo', 'Emma', 'Louis', 'Chloé', 'Nathan', 'Jade', 'Raphaël', 'Lina', 'Maël', 'Zoé', 'Théo', 'Mila', 'Ethan', 'Léa', 'Noah', 'Anna', 'Paul', 'Jules', 'Alice', 'Gabin', 'Rose', 'Tiago', 'Léon', 'Aya', 'Marius', 'Iris', 'Sacha', 'Nour', 'Éden'];
const CHILD_NAMES = ['P’tit Louis', 'Rose', 'Gabin', 'Alba', 'Marius', 'Céleste', 'Oscar', 'Léonie', 'Basille', 'Agathe'];
let arrivalCheckCounter = 0;

function maybeArrival() {
  if (S.pendingArrival) return false;
  const freeBeds = bedCapacity() - S.survivors.length;
  if (freeBeds <= 0) return false;
  // Les lits libres ATTIRENT les voyageurs : 2 visiteurs garantis par jour, +1 par
  // tranche de 3 lits libres (18 lits et 9 habitants = 9 lits libres → jusqu'à 5 par
  // jour). Avant : 1 ou 2 par jour maximum — le village grandissait bien plus vite
  // que ses habitants (Laurent : « j'ai 18 lits et seulement 9 habitants, pourquoi ? »).
  const maxToday = 2 + Math.floor(freeBeds / 3) + (hasBuilding('radio') ? 1 : 0); // 📻 la Tour radio attire un visiteur de plus par jour
  if ((S.arrivalsToday || 0) >= maxToday) return false;
  if (foodPoints() < 10 || avgMorale() < 50) return false;
  const free = ARRIVAL_NAMES.filter(n => !S.survivors.some(sv => sv.name === n));
  if (!free.length) return false;
  const name = free[Math.floor(Math.random() * free.length)];
  S.pendingArrival = { name, modelIdx: Math.floor(Math.random() * 6) };
  S.arrivalsToday = (S.arrivalsToday || 0) + 1;
  S.lastArrivalDay = S.day;
  addLog('Village', `🚶 ${name} arrive aux portes du camp et demande à vous rejoindre ! Ouvre l'onglet 👥 Habitants pour accepter ou refuser.`);
  save();
  return true;
}

function rollDailyPopulation() {
  S.arrivalsToday = 0;
  // Vieillissement des enfants : bébé (2 j) → enfant (3 j) → adulte. Avec une École
  // et un Enseignant, les enfants sont SCOLARISÉS : ils accumulent des jours d'école
  // et démarrent leur vie d'adulte au niveau 2, déjà formés (demande de Laurent).
  const schooled = hasBuilding('ecole') && S.survivors.some(sv => sv.role === 'teacher' && (!sv.stage || sv.stage === 'adulte'));
  let grew = false;
  S.survivors.forEach(sv => {
    if (sv.stage === 'bebe') {
      sv.ageDays = (sv.ageDays || 0) + 1;
      if (sv.ageDays >= 2) { sv.stage = 'enfant'; sv.ageDays = 0; grew = true; addLog('Village', `👶 ${sv.name} grandit : c'est maintenant un enfant du village.`); }
    } else if (sv.stage === 'enfant') {
      sv.ageDays = (sv.ageDays || 0) + 1;
      if (schooled) sv.schoolDays = (sv.schoolDays || 0) + 1;
      if (sv.ageDays >= 3) {
        sv.stage = 'adulte'; sv.ageDays = 0; sv.role = 'garden';
        if ((sv.schoolDays || 0) >= 2) { sv.level = 2; addLog('Village', `🎓 ${sv.name} devient adulte — formé à l'École, il démarre directement au niveau 2 !`); }
        else addLog('Village', `🎉 ${sv.name} devient adulte et prend le métier de Fermier !`);
        grew = true;
      }
    }
  });
  if (grew) buildSurvivors();
  // 💕 COUPLES (demande de Laurent) : chaque matin, deux adultes célibataires peuvent
  // tomber amoureux et former un couple. Seuls les couples ont des bébés — c'est la
  // vie du village qui fait grandir la population, en plus des arrivées.
  const adultsNow = S.survivors.filter(sv => (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
  // 🍺 TAVERNE : la soirée d'hier a remonté le moral de tout le monde (et vidé un
  // peu le Grenier) — et c'est là que les couples se forment le plus facilement.
  const hasTavern = hasBuilding('taverne');
  if (hasTavern && adultsNow.length) {
    adultsNow.forEach(sv => { sv.morale = Math.min(100, (sv.morale ?? 75) + 6); });
    consumeFoodPoint(); consumeFoodPoint();
    if ((S.stock.orge || 0) > 0) S.stock.orge -= 1;
    addLog('Village', '🍺 Soirée à la Taverne : le moral du village remonte (+6 pour tous) — on a mangé et bu un peu du Grenier.');
  }
  const singles = adultsNow.filter(sv => !sv.partnerId);
  if (singles.length >= 2 && Math.random() < (hasTavern ? 0.8 : 0.5)) {
    const a = singles[Math.floor(Math.random() * singles.length)];
    const others = singles.filter(sv => sv.id !== a.id);
    const b = others[Math.floor(Math.random() * others.length)];
    a.partnerId = b.id; b.partnerId = a.id;
    a.morale = Math.min(100, (a.morale ?? 80) + 10); b.morale = Math.min(100, (b.morale ?? 80) + 10);
    addLog('Village', `💕 ${a.name} et ${b.name} forment un couple ! Le village s'agrandit… peut-être bientôt un bébé.`);
  }
  // 🍼 NAISSANCES : réservées aux couples, s'il reste un lit et de quoi manger.
  // ❄️ Froid d'hiver : sans Poêle à bois (onglet Village), le froid entame le
  // moral et la santé ; avec, le village brûle 3 bois et tout le monde dort au chaud.
  if (currentSeason().key === 'hiver') {
    if (S.village?.poele && (S.wood || 0) >= 3) { S.wood -= 3; addLog('Village', '🔥 Le Poêle à bois ronronne (3 🪵 brûlés) : le village traverse l\'hiver au chaud, moral et santé préservés.'); }
    else { S.survivors.forEach(sv => { sv.morale = Math.max(0, (sv.morale ?? 80) - 5); sv.health = Math.max(10, (sv.health ?? 100) - 2); }); addLog('Village', '🥶 Nuit d\'hiver glaciale : moral -5 et santé -2 pour tout le monde. Un 🔥 Poêle à bois (onglet Village) réglerait ça…'); }
  }
  // 🛡️ Armures de cuir : dès que le Grenier a 3 Cuirs de chasse et qu'un garde
  // veille, le village coud des armures renforcées : +25 % de dégâts des gardes, pour toujours.
  if (!S.armorUp && (S.stock.cuir || 0) >= 3 && S.survivors.some(sv => sv.role === 'guard' && (!sv.stage || sv.stage === 'adulte'))) {
    S.stock.cuir -= 3; S.armorUp = true;
    addLog('Village', '🛡️ Armures de cuir renforcé cousues pour les gardes (3 🧥 Cuirs du Grenier) : leurs dégâts augmentent de 25 % pour toujours !');
  }
  // 🐰 Les lapins se reproduisent vite : +1 lapin certains matins s'il y a la place au Clapier.
  if ((S.farm.rabbits || 0) >= 2 && (S.farm.rabbits || 0) < smallSpeciesCap('clapier') && Math.random() < 0.5) {
    S.farm.rabbits++;
    addLog('Élevage', '🐰 Les lapins se sont reproduits : +1 lapin au Clapier !');
    rebuildAnimalsVisual();
  }
  const couples = [];
  const seenP = new Set();
  for (const sv of adultsNow) {
    if (sv.partnerId && !seenP.has(sv.id)) {
      const p = S.survivors.find(x => x.id === sv.partnerId);
      if (p && (!p.stage || p.stage === 'adulte')) { couples.push([sv, p]); seenP.add(sv.id); seenP.add(p.id); }
    }
  }
  for (const [pa, pb] of couples) {
    if (foodPoints() < 15 || S.survivors.length >= bedCapacity()) break;
    if (Math.random() < (currentSeason().key === 'printemps' ? 0.45 : 0.30)) { // 🌱 le printemps favorise les naissances
      const freeNames = CHILD_NAMES.filter(n => !S.survivors.some(sv => sv.name === n));
      const name = freeNames.length ? freeNames[Math.floor(Math.random() * freeNames.length)] : `Bébé du Jour ${S.day}`;
      S.survivors.push({ id: 'bb' + Date.now() + Math.floor(Math.random() * 999), name, role: 'garden', modelIdx: Math.floor(Math.random() * 6), ...freshSurvivorStats(), stage: 'bebe', hunger: 10, morale: 90, parents: [pa.name, pb.name] });
      buildSurvivors();
      addLog('Village', `🍼 Naissance au village : ${pa.name} et ${pb.name} accueillent ${name} ! (bébé → enfant dans 2 jours → adulte dans 5 jours)`);
    }
  }
  maybeArrival();
  dailyDogCare();
  rollDailyQuests();
  rollWeather();
  rollShop();
  ensureWorkforce();
  save();
}

// Village autonome : les métiers vitaux ne restent jamais vacants. S'il n'y a aucun
// Bûcheron (puis aucun Ferrailleur quand le village grandit), un habitant dont le
// métier est en surnombre prend le poste tout seul — Laurent peut toujours changer
// les métiers à la main dans l'onglet Habitants.
function ensureWorkforce() {
  const adults = S.survivors.filter(sv => (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
  if (adults.length < 4) return;
  let changed = false;
  const fillRole = (role, label, reason) => {
    if (S.roleLocks && S.roleLocks[role]) return; // Laurent a retiré ce métier à la main : on respecte son choix.
    if (adults.some(sv => sv.role === role)) return;
    const guards = adults.filter(sv => sv.role === 'guard');
    const gardens = adults.filter(sv => sv.role === 'garden');
    const pick = guards.length >= 3 ? guards[guards.length - 1] : (gardens.length >= 2 ? gardens[gardens.length - 1] : null);
    if (!pick) return;
    pick.role = role;
    changed = true;
    const roleName = { lumberjack: 'Bûcheron', scavenger: 'Ferrailleur', builder: 'Constructeur', merchant: 'Marchand', architect: 'Architecte', carrier: 'Carrier', scieur: 'Scieur', macon: 'Maçon', logisticien: 'Logisticien', teacher: 'Enseignant', hunter: 'Chasseur', fisher: 'Pêcheur', gatherer: 'Cueilleur', herbalist: 'Herboriste', tailor: 'Couturier' }[role] || role;
    addLog('Village', `${label} ${pick.name} devient ${roleName} : ${reason} (métier automatique — changeable dans l'onglet 👥 Habitants)`);
  };
  fillRole('lumberjack', '🪓', 'le village manquait de bois');
  if (adults.length >= 5) fillRole('scavenger', '🎒', 'personne ne partait en expédition chercher de la ferraille');
  // Un chantier sans Constructeur avance au ralenti : on en nomme un dès qu'un chantier démarre.
  if (S.customBuildings.some(b => b.state === 'building' || b.upgrading) || S.houseUp) fillRole('builder', '🔨', 'un chantier attendait un Constructeur pour avancer vite');
  // Quand le village est assez grand, un Marchand vend les surplus du Grenier tout seul.
  if (adults.length >= 7) fillRole('merchant', '💰', 'personne ne vendait les surplus du Grenier pour faire rentrer l\'or tout seul');
  // Et un Architecte pour lancer les améliorations tout seul quand le village grandit encore.
  if (adults.length >= 8) fillRole('architect', '📐', 'personne ne planifiait les améliorations du camp');
  // Métiers des nouveaux bâtiments de production : nommés dès que le bâtiment existe.
  if (hasBuilding('scierie')) fillRole('scieur', '🪚', 'la Scierie attendait son Scieur pour débiter des planches');
  if (hasBuilding('atelier')) fillRole('macon', '🧱', 'l\'Atelier de pierre attendait son Maçon pour tailler des blocs');
  if (hasBuilding('atelier') && adults.length >= 6) fillRole('carrier', '⛏️', 'personne ne cassait les rochers pour fournir la pierre');
  if (hasBuilding('entrepot')) fillRole('logisticien', '📦', 'l\'Entrepôt attendait son Logisticien pour booster les ventes du Marchand');
  if (hasBuilding('ecole')) fillRole('teacher', '🎓', 'l\'École attendait son Enseignant pour former les enfants du village');
  // Chasse, pêche et cueillette : le village se nourrit aussi de la nature.
  if (hasBuilding('chasse')) fillRole('hunter', '🏹', 'la Cabane de chasse attendait son Chasseur pour rapporter viande et cuir de la forêt');
  if (adults.length >= 6) fillRole('fisher', '🎣', 'personne ne pêchait dans la rivière, pourtant pleine de poissons');
  if (adults.length >= 7) fillRole('gatherer', '🧺', 'personne ne cueillait les baies et les champignons en lisière de forêt');
  if (hasBuilding('infirmary') && adults.length >= 9) fillRole('herbalist', '🌿', 'ses remèdes rendent les soins de l\'Infirmerie 50 % plus efficaces');
  if (hasBuilding('couture')) fillRole('tailor', '🧵', 'l\'Atelier de couture attendait son Couturier pour transformer la laine en vêtements');
  if (changed) { buildSurvivors(); save(); }
}

function tickNeeds() {
  tickWaterEnergy();
  const adults = S.survivors.filter(sv => (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
  const variety = Object.entries(S.stock).filter(([k, q]) => q > 0 && (ITEM_DEFS[k]?.food || 0) > 0).length;

  // Faim, santé, moral de chacun.
  S.survivors.forEach(sv => {
    sv.hunger = Math.min(100, (sv.hunger ?? 20) + ((!sv.stage || sv.stage === 'adulte') ? 0.30 : 0.22));
    if (sv.hunger >= 65 && foodPoints() > 0) {
      const ate = consumeFoodPoint();
      if (ate) {
        sv.hunger = Math.max(0, sv.hunger - 45);
        sv.morale = Math.min(100, (sv.morale ?? 75) + (ate === 'repas' ? 5 : 1));
      }
    }
    if (sv.hunger >= 100) {
      sv.health = Math.max(0, (sv.health ?? 100) - 0.5);
      sv.morale = Math.max(0, (sv.morale ?? 75) - 0.3);
    } else if (sv.hunger < 55 && (sv.health ?? 100) < 100) {
      sv.health = Math.min(100, sv.health + 0.12);
    }
    if (S.thirst) sv.health = Math.max(0, (sv.health ?? 100) - 0.25);
    let target = 62 + Math.min(24, variety * 4);
    if (S.thirst) target -= 20;
    if (sv.hunger > 80) target -= 25; else if (sv.hunger > 60) target -= 10;
    if ((sv.health ?? 100) < 40) target -= 15;
    const m = sv.morale ?? 75;
    sv.morale = Math.max(0, Math.min(100, m + Math.max(-0.25, Math.min(0.25, target - m))));
  });

  // Soigneur : soigne l'habitant le plus blessé (beaucoup plus vite avec une Infirmerie).
  const healers = adults.filter(sv => sv.role === 'healer');
  if (healers.length) {
    const patient = S.survivors.filter(sv => (sv.health ?? 100) < 100).sort((a, b) => (a.health ?? 100) - (b.health ?? 100))[0];
    if (patient) {
      const herbMul = S.survivors.some(sv => sv.role === 'herbalist' && (!sv.stage || sv.stage === 'adulte')) ? 1.5 : 1; // 🌿 remèdes de l'Herboriste
      patient.health = Math.min(100, patient.health + (hasBuilding('infirmary') ? 0.9 * (1 + 0.25 * Math.max(0, bestLevel('infirmary') - 1)) : 0.3) * healers.length * herbMul);
      healers.forEach(h => gainXP(h, 0.04));
    }
  }

  // Constructeur : répare lentement la défense du camp, gratuitement.
  const builders = adults.filter(sv => sv.role === 'builder');
  if (builders.length && S.def < maxDef()) {
    S.def = Math.min(maxDef(), S.def + 0.4 * builders.length);
    builders.forEach(b => gainXP(b, 0.03));
  }

  // Cuisinier : prépare des repas à la Cuisine (1 viande + 1 carotte → 1 repas, mangé en priorité, gros bonus de moral).
  const cooks = adults.filter(sv => sv.role === 'cook');
  if (cooks.length && hasBuilding('cuisine')) {
    S._cookT = (S._cookT || 0) + 1;
    const cookThreshold = Math.max(8, Math.round(25 / (1 + 0.2 * Math.max(0, bestLevel('cuisine') - 1))));
    if (S._cookT >= cookThreshold && (S.stock.viande || 0) >= 1 && (S.stock.carottes || 0) >= 1) {
      S._cookT = 0;
      S.stock.viande--; S.stock.carottes--;
      S.stock.repas = (S.stock.repas || 0) + 1;
      cooks.forEach(c => gainXP(c, 4));
      addLog('Cuisine', '🍲 Un repas cuisiné est prêt (1 🍖 Viande + 1 🥕 Carotte) : mangé en priorité, moral en hausse !');
    }
  }

  // Une arrivée peut aussi se présenter en cours de journée (1 max par jour de jeu).
  arrivalCheckCounter++;
  if (arrivalCheckCounter >= 60) { arrivalCheckCounter = 0; maybeArrival(); }

  save();
}

// ================= DÉFENSES : PALISSADE, CHIENS (Étape 4) =================
function maxDef() { return ([0, 150, 250, 350][S.palissade?.level || 1] || 150) + (S.village?.cloture ? 50 : 0) + clearedLotCount() * 25; }
const PALISSADE_UPGRADES = { 1: { gold: 150, scrap: 30, label: 'Bois renforcé' }, 2: { gold: 300, scrap: 60, label: 'Pierre et métal' } };

let palissadeGroup = null;
// Tracé des murs (segments [x0, z0, x1, z1]) : source unique pour l'affichage ET les collisions.
// Portails des lots défrichés (segments d'ouverture), recalculés par palissadeSegments() :
// buildPalissade y dessine montants et linteau, zombieSegments les referme pour les zombies.
let _villageGates = [];
function palissadeSegments() {
  // GÉNÉRIQUE depuis l'expansion « village immense » (16 lots) : les murs sont calculés
  // depuis les rectangles de LOT_DEFS, plus aucun lot codé en dur.
  // Un lot est « ouvert » dès le défrichage : le Bûcheron doit pouvoir y ENTRER pour
  // le défricher (avant, le côté partagé ne s'ouvrait qu'une fois le lot 'cleared' —
  // impossible à atteindre, les habitants restaient collés au mur : plainte de Laurent).
  const st = (id) => { const l = (S.lots || []).find(x => x.id === id); return l ? l.state : null; };
  const isOpen = (id) => { const s = st(id); return s === 'clearing' || s === 'cleared'; };
  const isCleared = (id) => st(id) === 'cleared';
  const CAMP = { x0: -12.2, z0: -10.2, x1: 12.2, z1: 10.2 };
  const segs = [];
  // Découpe un côté [a0,a1] (à la coordonnée fixe `fixed`) en retirant les intervalles `gaps`.
  const pushSide = (fixed, a0, a1, gaps, horizontal) => {
    let spans = [[a0, a1]];
    for (const [g0, g1] of gaps) {
      const next = [];
      for (const [s0, s1] of spans) {
        if (g1 <= s0 || g0 >= s1) { next.push([s0, s1]); continue; }
        if (g0 > s0) next.push([s0, g0]);
        if (g1 < s1) next.push([g1, s1]);
      }
      spans = next;
    }
    for (const [s0, s1] of spans) {
      if (s1 - s0 < 0.05) continue;
      if (horizontal) segs.push([s0, fixed, s1, fixed]); else segs.push([fixed, s0, fixed, s1]);
    }
  };
  // --- Murs du camp : PORTES sur les 4 côtés (demande de Laurent) — les zombies, eux,
  // ne savent pas ouvrir les portes (voir GATE_DOORS : ils frappent la palissade).
  // Si un lot ouvert touche un côté, son emprise devient une large ouverture à la place de la porte.
  const adjOpen = (side) => LOT_DEFS.filter(d => {
    if (!isOpen(d.id)) return false;
    const r = d.rect;
    if (side === 'E') return Math.abs(r.x0 - CAMP.x1) < 0.8;
    if (side === 'W') return Math.abs(r.x1 - CAMP.x0) < 0.8;
    if (side === 'N') return Math.abs(r.z1 - CAMP.z0) < 0.8;
    return Math.abs(r.z0 - CAMP.z1) < 0.8;
  });
  const gapsFor = (lots, lo, hi, horizontal) => lots.length
    ? lots.map(d => horizontal ? [Math.max(lo, d.rect.x0), Math.min(hi, d.rect.x1)] : [Math.max(lo, d.rect.z0), Math.min(hi, d.rect.z1)])
    : [[-1.7, 1.7]];
  pushSide(CAMP.z0, CAMP.x0, CAMP.x1, gapsFor(adjOpen('N'), CAMP.x0, CAMP.x1, true), true);   // nord
  pushSide(CAMP.z1, CAMP.x0, CAMP.x1, gapsFor(adjOpen('S'), CAMP.x0, CAMP.x1, true), true);   // sud
  pushSide(CAMP.x1, CAMP.z0, CAMP.z1, gapsFor(adjOpen('E'), CAMP.z0, CAMP.z1, false), false); // est
  pushSide(CAMP.x0, CAMP.z0, CAMP.z1, gapsFor(adjOpen('W'), CAMP.z0, CAMP.z1, false), false); // ouest
  // --- Anneaux des lots défrichés : chaque côté est dessiné SAUF s'il touche le camp
  // ou un lot voisin ouvert (côté intérieur du village, donc ouvert).
  const facesCamp = (r, edge) => edge === 'x0' ? Math.abs(r.x0 - CAMP.x1) < 0.8
    : edge === 'x1' ? Math.abs(r.x1 - CAMP.x0) < 0.8
    : edge === 'z0' ? Math.abs(r.z0 - CAMP.z1) < 0.8
    : Math.abs(r.z1 - CAMP.z0) < 0.8;
  const neighborOpen = (r, edge) => LOT_DEFS.some(d => {
    if (d.rect === r || !isOpen(d.id)) return false;
    const o = d.rect;
    if (edge === 'x0') return Math.abs(o.x1 - r.x0) < 0.8 && o.z0 < r.z1 && o.z1 > r.z0;
    if (edge === 'x1') return Math.abs(o.x0 - r.x1) < 0.8 && o.z0 < r.z1 && o.z1 > r.z0;
    if (edge === 'z0') return Math.abs(o.z1 - r.z0) < 0.8 && o.x0 < r.x1 && o.x1 > r.x0;
    return Math.abs(o.z0 - r.z1) < 0.8 && o.x0 < r.x1 && o.x1 > r.x0;
  });
  // LES 4 ENTRÉES DU VILLAGE — et pas une de plus (règle de Laurent : « je t'ai dit
  // seulement 4 entrées »). Avant, CHAQUE lot défriché avait son propre portail sur
  // son côté extérieur : des portes partout dans la palissade extérieure, incohérent.
  // Désormais : une entrée par point cardinal, posée sur le côté extérieur le plus
  // lointain le long de l'axe (x=0 pour nord/sud, z=0 pour est/ouest) — l'entrée
  // « avance » toute seule quand le village grandit. S'il n'y a aucun lot dans une
  // direction, c'est la porte du camp elle-même qui sert d'entrée (voir plus haut).
  // Les côtés intérieurs (camp↔lot, lot↔lot) restent ouverts : c'est la circulation
  // DANS le village, pas des entrées. Les zombies voient les 4 entrées fermées.
  _villageGates = [];
  const colX = LOT_DEFS.filter(d => isCleared(d.id) && d.rect.x0 <= 0 && d.rect.x1 >= 0);
  const rowZ = LOT_DEFS.filter(d => isCleared(d.id) && d.rect.z0 <= 0 && d.rect.z1 >= 0);
  // Candidats PAR DIRECTION (un lot du sud ne doit jamais devenir l'« entrée nord »).
  const outerN = colX.filter(d => d.rect.z1 <= CAMP.z0 + 0.8).reduce((b, d) => (!b || d.rect.z0 < b.rect.z0) ? d : b, null);
  const outerS = colX.filter(d => d.rect.z0 >= CAMP.z1 - 0.8).reduce((b, d) => (!b || d.rect.z1 > b.rect.z1) ? d : b, null);
  const outerE = rowZ.filter(d => d.rect.x0 >= CAMP.x1 - 0.8).reduce((b, d) => (!b || d.rect.x1 > b.rect.x1) ? d : b, null);
  const outerW = rowZ.filter(d => d.rect.x1 <= CAMP.x0 + 0.8).reduce((b, d) => (!b || d.rect.x0 < b.rect.x0) ? d : b, null);
  if (outerN) _villageGates.push({ lotId: outerN.id, edge: 'z0', seg: [-1.2, outerN.rect.z0, 1.2, outerN.rect.z0] });
  if (outerS) _villageGates.push({ lotId: outerS.id, edge: 'z1', seg: [-1.2, outerS.rect.z1, 1.2, outerS.rect.z1] });
  if (outerE) _villageGates.push({ lotId: outerE.id, edge: 'x1', seg: [outerE.rect.x1, -1.2, outerE.rect.x1, 1.2] });
  if (outerW) _villageGates.push({ lotId: outerW.id, edge: 'x0', seg: [outerW.rect.x0, -1.2, outerW.rect.x0, 1.2] });
  for (const def of LOT_DEFS) {
    if (!isCleared(def.id)) continue;
    const r = def.rect;
    const gateHere = (e) => _villageGates.some(g => g.lotId === def.id && g.edge === e);
    const gapsFor = (e) => gateHere(e) ? [[-1.2, 1.2]] : (def.id === 'rive' && e === 'z1' && S.bridge ? [[-1, 1]] : []);
    if (!facesCamp(r, 'z0') && !neighborOpen(r, 'z0')) pushSide(r.z0, r.x0, r.x1, gapsFor('z0'), true);
    if (!facesCamp(r, 'z1') && !neighborOpen(r, 'z1')) pushSide(r.z1, r.x0, r.x1, gapsFor('z1'), true);
    if (!facesCamp(r, 'x1') && !neighborOpen(r, 'x1')) pushSide(r.x1, r.z0, r.z1, gapsFor('x1'), false);
    if (!facesCamp(r, 'x0') && !neighborOpen(r, 'x0')) pushSide(r.x0, r.z0, r.z1, gapsFor('x0'), false);
  }
  return segs;
}

function buildPalissade() {
  if (palissadeGroup) { scene.remove(palissadeGroup); }
  palissadeGroup = new THREE.Group();
  const lv = S.palissade?.level || 1;
  const segs = palissadeSegments();
  if (lv >= 3) {
    // Pierre et métal : panneaux gris + piliers de pierre aux extrémités
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x8a8d90, roughness: 0.6, metalness: 0.55 });
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x6f7268, roughness: 1 });
    const topMat = new THREE.MeshStandardMaterial({ color: 0x4c5157, metalness: 0.6, roughness: 0.5 });
    const pillarPts = new Map();
    segs.forEach(([x0, z0, x1, z1]) => {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ang = Math.atan2(z1 - z0, x1 - x0);
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, 1.9, 0.22), panelMat);
      m.position.set((x0 + x1) / 2, 0.95, (z0 + z1) / 2); m.rotation.y = -ang; m.castShadow = true; m.receiveShadow = true;
      palissadeGroup.add(m);
      const t = new THREE.Mesh(new THREE.BoxGeometry(len, 0.16, 0.3), topMat);
      t.position.set((x0 + x1) / 2, 1.98, (z0 + z1) / 2); t.rotation.y = -ang;
      palissadeGroup.add(t);
      const k0 = `${x0},${z0}`, k1 = `${x1},${z1}`;
      pillarPts.set(k0, (pillarPts.get(k0) || 0) + 1); pillarPts.set(k1, (pillarPts.get(k1) || 0) + 1);
    });
    pillarPts.forEach((n, k) => {
      // Un point touché par UN seul segment = le bord d'une PORTE : pas de
      // pilier, sinon un gros poteau gris se dresse au milieu du passage et
      // des routes de Laurent (il les a cerclés de rouge sur sa capture).
      if (n < 2) return;
      const [px, pz] = k.split(',').map(Number);
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.3, 0.55), pillarMat);
      pil.position.set(px, 1.15, pz); pil.castShadow = true;
      palissadeGroup.add(pil);
    });
  } else {
    // Bois façon Lovable : planches verticales jointives, 2 rangées de traverses, gros poteaux
    const H = lv === 2 ? 1.55 : 1.2;
    const plankMats = [0xd8c096, 0xcbb086, 0xe0c8a2].map(c => new THREE.MeshStandardMaterial({ map: woodTexPlank, color: c, roughness: 0.95 }));
    const railMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xa8895e, roughness: 0.95 });
    const postMatP = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x9a7c52, roughness: 0.95 });
    let n = 0;
    const run = (x0, z0, x1, z1) => {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const steps = Math.floor(len / 0.34);
      const ang = Math.atan2(z1 - z0, x1 - x0);
      for (let i = 0; i <= steps; i++) {
        const t = steps ? i / steps : 0;
        const jitter = ((n * 37) % 10) / 10 * 0.09;
        const plank = new THREE.Mesh(new THREE.BoxGeometry(0.3, H + jitter, 0.09), plankMats[n % 3]);
        plank.position.set(x0 + (x1 - x0) * t, (H + jitter) / 2, z0 + (z1 - z0) * t);
        plank.rotation.y = -ang;
        plank.castShadow = true; plank.receiveShadow = true;
        palissadeGroup.add(plank);
        n++;
      }
      [0.38, H - 0.28].forEach(ry => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.13, 0.07), railMat);
        rail.position.set((x0 + x1) / 2 - Math.sin(ang) * 0.09, ry, (z0 + z1) / 2 + Math.cos(ang) * 0.09);
        rail.rotation.y = -ang;
        palissadeGroup.add(rail);
      });
      const posts = Math.max(1, Math.round(len / 3.1));
      for (let i = 0; i <= posts; i++) {
        const t = i / posts;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, H + 0.3, 0.24), postMatP);
        post.position.set(x0 + (x1 - x0) * t, (H + 0.3) / 2, z0 + (z1 - z0) * t);
        post.castShadow = true;
        palissadeGroup.add(post);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.22, 4), postMatP);
        cap.position.set(post.position.x, H + 0.4, post.position.z);
        cap.rotation.y = Math.PI / 4;
        palissadeGroup.add(cap);
      }
    };
    segs.forEach(([x0, z0, x1, z1]) => run(x0, z0, x1, z1));
    if (lv === 2) {
      const tipMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a4, metalness: 0.7, roughness: 0.4 });
      [[-12.2, -10.2], [12.2, -10.2], [-12.2, 10.2], [12.2, 10.2]].forEach(([px, pz]) => {
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 6), tipMat);
        tip.position.set(px, H + 0.65, pz);
        palissadeGroup.add(tip);
      });
    }
  }
  // Les 4 entrées du village : 2 gros montants + un linteau = une entrée qu'on VOIT.
  const gateH = lv >= 3 ? 1.9 : lv === 2 ? 1.55 : 1.2;
  const gateMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6844, roughness: 0.95 });
  _villageGates.forEach(gt => {
    const [x0, z0, x1, z1] = gt.seg;
    const ang = Math.atan2(z1 - z0, x1 - x0);
    [[x0, z0], [x1, z1]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, gateH + 0.55, 0.32), gateMat);
      post.position.set(px, (gateH + 0.55) / 2, pz); post.castShadow = true;
      palissadeGroup.add(post);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.2, 0.26), gateMat);
    beam.position.set((x0 + x1) / 2, gateH + 0.5, (z0 + z1) / 2); beam.rotation.y = -ang; beam.castShadow = true;
    palissadeGroup.add(beam);
  });
  scene.add(palissadeGroup);
}

const DOG_STAGES = {
  chiot:  { label: '🐶 Chiot',          size: 0.5,  dps: 0 },
  garde:  { label: '🐕 Chien de garde', size: 0.75, dps: 4 },
  combat: { label: '🐺 Chien de combat', size: 0.95, dps: 10 },
  berger: { label: '🐕‍🦺 Chien de berger', size: 0.8, dps: 6 },
};
const dogAgents = [];
function dogCapacity() { return S.customBuildings.filter(b => b.kind === 'chenil' && b.state !== 'building').reduce((t, b) => t + 2 + (b.level || 1), 0); }
function rebuildDogs() {
  dogAgents.forEach(a => scene.remove(a.group));
  dogAgents.length = 0;
  S.dogs.forEach((dg, i) => {
    const g = new THREE.Group();
    const chenil = S.customBuildings.find(b => b.kind === 'chenil');
    const bx = chenil ? chenil.x : -6, bz = chenil ? chenil.z : -6;
    g.position.set(bx + Math.cos(i * 2.2) * 1.6, 0, bz + Math.sin(i * 2.2) * 1.6);
    const fb = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.4, 0.35), new THREE.MeshStandardMaterial({ color: 0xa67848 }));
    fb.position.y = 0.25; fb.castShadow = true;
    g.add(fb);
    const size = (DOG_STAGES[dg.stage] || DOG_STAGES.chiot).size;
    g.remove(fb);
    const dm = makeAnimal('dog');
    dm.scale.setScalar(size / 0.85);
    g.add(dm);
    scene.add(g);
    dogAgents.push({ data: dg, group: g, rig: dm.rig, phase: Math.random() * 6 });
  });
}
function dailyDogCare() {
  if (!S.dogs.length) { S.dogsHungry = false; return; }
  // Nourriture : 1 viande par chien et par jour, prise automatiquement au Grenier.
  const need = S.dogs.length;
  if ((S.stock.viande || 0) >= need) {
    S.stock.viande -= need;
    S.dogsHungry = false;
  } else {
    if (!S.dogsHungry) addLog('Chenil', `⚠️ Pas assez de 🍖 Viande au Grenier pour nourrir les ${need} chien(s) : ils ne progressent pas et ne défendent pas aujourd'hui.`);
    S.dogsHungry = true;
    return;
  }
  // Progression : chiot →(1 j)→ chien de garde →(2 j, 1 j avec un Dresseur)→ chien de combat.
  const hasTrainer = S.survivors.some(sv => sv.role === 'trainer' && (!sv.stage || sv.stage === 'adulte'));
  let changed = false;
  S.dogs.forEach(dg => {
    dg.ageDays = (dg.ageDays || 0) + 1;
    if (dg.stage === 'chiot' && dg.ageDays >= 1) { dg.stage = 'garde'; dg.ageDays = 0; changed = true; addLog('Chenil', '🐕 Un chiot devient Chien de garde : il commence à défendre le camp !'); }
    else if (dg.stage === 'garde' && dg.ageDays >= (hasTrainer ? 1 : 2)) {
      const wantBerger = hasBuilding('grange') && !S.dogs.some(d2 => d2.stage === 'berger');
      dg.stage = wantBerger ? 'berger' : 'combat'; dg.ageDays = 0; changed = true;
      addLog('Chenil', wantBerger ? '🐕‍🦺 Un chien de garde devient Chien de BERGER : il veille sur l\'élevage et chasse loups et sangliers deux fois plus fort !' : '🐺 Un chien de garde devient Chien de combat : dégâts doublés !');
    }
  });
  if (changed) rebuildDogs();
}

// ================= BOIS, VILLAGE, QUÊTES (Étape 5) =================
function isNightReal() { const h = new Date().getHours(); return h >= 19 || h < 7; }
function bLevel(b) { return b?.level || 1; }
function bestLevel(kind) { return S.customBuildings.filter(b => b.kind === kind).reduce((m, b) => Math.max(m, bLevel(b)), 0); }
// ============ SAISONS (idée de Laurent, 01/01/2027) ============
// Le cycle du village : 4 jours de jeu par saison, 16 jours le cycle complet.
// Chaque saison change VRAIMENT la vie du village : vitesse des cultures, soif,
// rivière et récupérateurs gelés, pêche sur glace, cueillette d'automne doublée,
// naissances de printemps… et la couleur même de la prairie et de la brume.
const SEASONS = [
  { key: 'printemps', label: 'Printemps', icon: '🌱', ground: 0xaec79b, fog: 0xb9c9b4 },
  { key: 'ete',       label: 'Été',       icon: '☀️', ground: 0xb9c4a4, fog: 0xc2cdb2 },
  { key: 'automne',   label: 'Automne',   icon: '🍂', ground: 0xc9b183, fog: 0xc9bfa4 },
  { key: 'hiver',     label: 'Hiver',     icon: '❄️', ground: 0xdfe8dd, fog: 0xd8dee2 },
];
function seasonOf(day) { return SEASONS[Math.floor(((Math.max(1, day) - 1) % 16) / 4)]; }
function currentSeason() { return seasonOf(S.day); }
// 🧥 Équipement d'hiver : assez de Vêtements au Grenier pour tout le village
// annule les ralentissements du froid (pêche sur glace, chasse).
function winterGear() { return (S.stock.vetements || 0) >= Math.max(1, S.survivors.length); }
function applySeasonVisual() {
  const s = currentSeason();
  if (typeof outerGround !== 'undefined' && outerGround) outerGround.material.color.setHex(s.ground);
  if (scene.fog) scene.fog.color.setHex(s.fog);
}

function growthMul() {
  let m = S.village?.arrosage ? 1.25 : 1;
  const seas = currentSeason().key;
  if (seas === 'printemps') m *= 1.1;
  else if (seas === 'ete') m *= 1.3;
  else if (seas === 'automne') m *= 1.15;
  else if (seas === 'hiver' && !S.village?.serre) m *= 0.15; // ❄️ l'hiver gèle presque toutes les cultures (la Serre du Village protège)
  if (isNightReal() && !S.village?.serre) m *= 0.5; // la nuit réelle, ça pousse moitié moins vite (sauf avec la Serre)
  if (S.weather === 'Pluie') m *= 1.15; // la pluie arrose les cultures
  if ((S.water?.brute || 0) + (S.water?.potable || 0) <= 0) m *= 0.25; // plus d'eau du tout : les cultures souffrent
  return m;
}

const VILLAGE_UPGRADES = [
  { key: 'arrosage', label: '💧 Arrosage',        desc: 'Les cultures poussent 25 % plus vite.', gold: 150, scrap: 0,  wood: 0 },
  { key: 'serre',    label: '🌿 Serre',           desc: 'Les cultures poussent à pleine vitesse même la nuit réelle (sinon ×0,5).', gold: 250, scrap: 20, wood: 0 },
  { key: 'haches',   label: '🪓 Haches affûtées', desc: 'Les Bûcherons rapportent 50 % de bois en plus.', gold: 120, scrap: 0, wood: 0 },
  { key: 'cloture',  label: '🧱 Clôture renforcée', desc: '+50 PV maximum pour la palissade.', gold: 200, scrap: 30, wood: 10 },
  { key: 'grenier',  label: '🧺 Grand Grenier',   desc: 'Prix de vente +10 % sur tout.', gold: 180, scrap: 0, wood: 0 },
  { key: 'four',     label: '🔥 Four amélioré',   desc: 'La Boulangerie produit 2× plus vite.', gold: 160, scrap: 0, wood: 10 },
  { key: 'comptoir', label: '⚖️ Comptoir',        desc: 'Avec un Marché construit : prix de vente +15 %.', gold: 220, scrap: 0, wood: 0 },
  { key: 'charrette', label: '🛒 Charrette',       desc: 'Les habitants se déplacent 15 % plus vite, partout.', gold: 160, scrap: 10, wood: 15 },
  { key: 'ecole',    label: '📚 Bibliothèque du village', desc: 'Tous les habitants gagnent 50 % d\'XP en plus : ils montent de niveau bien plus vite.', gold: 200, scrap: 0, wood: 20 },
  { key: 'fondations', label: '🧱 Bonnes fondations', desc: 'Tous les chantiers (constructions et améliorations) avancent 50 % plus vite.', gold: 140, scrap: 15, wood: 25 },
  { key: 'poele', label: '🔥 Poêle à bois', desc: 'En hiver, le village brûle un peu de bois chaque matin : aucun malus de froid sur le moral et la santé des habitants.', gold: 110, scrap: 5, wood: 15 },
];

const QUEST_TEMPLATES = [
  { type: 'harvest',  label: n => `Récolter ${n} cultures`,            targets: [4, 6, 8],    rewardGold: 40, rewardScrap: 0 },
  { type: 'kill',     label: n => `Éliminer ${n} zombies`,             targets: [8, 12, 16],  rewardGold: 50, rewardScrap: 0 },
  { type: 'sellGold', label: n => `Vendre pour ${n}🪙 au Grenier`,     targets: [60, 100, 150], rewardGold: 0, rewardScrap: 8 },
  { type: 'wood',     label: n => `Rapporter ${n}🪵 de bois`,          targets: [6, 10, 14],  rewardGold: 35, rewardScrap: 0 },
  { type: 'build',    label: n => `Terminer ${n} chantier(s) (construction ou amélioration)`, targets: [1, 2, 3], rewardGold: 50, rewardScrap: 5 },
  { type: 'produce',  label: n => `Produire ${n} produits d'élevage`,  targets: [4, 6, 8],    rewardGold: 30, rewardScrap: 0 },
];
function rollDailyQuests() {
  const pool = [...QUEST_TEMPLATES].sort(() => Math.random() - 0.5).slice(0, 3);
  S.quests = {
    day: S.day,
    list: pool.map(t => {
      const target = t.targets[Math.floor(Math.random() * t.targets.length)];
      return { type: t.type, label: t.label(target), target, progress: 0, rewardGold: t.rewardGold, rewardScrap: t.rewardScrap, done: false };
    }),
  };
  addLog('Village', `📜 Nouvelles quêtes du Jour ${S.day} : regarde l'onglet 🏡 Village !`);
}
function questProgress(type, n) {
  if (!S.quests || S.quests.day !== S.day) return;
  let changed = false;
  S.quests.list.forEach(q => {
    if (q.done || q.type !== type) return;
    q.progress = Math.min(q.target, q.progress + n);
    changed = true;
    if (q.progress >= q.target) {
      q.done = true;
      S.gold += q.rewardGold; S.scrap += q.rewardScrap;
      addLog('Village', `📜 Quête terminée : « ${q.label} » (+${q.rewardGold}🪙${q.rewardScrap ? `, +${q.rewardScrap}⚙️` : ''})`);
    }
  });
  if (changed) save();
}

function openVillageInspector() {
  showInspector();
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  title.textContent = '🏡 Village — Quêtes & Améliorations';
  if (!S.quests || S.quests.day !== S.day) rollDailyQuests();
  const qTxt = S.quests.list.map(q => `${q.done ? '✅' : '🔸'} ${q.label} : ${Math.floor(q.progress)}/${q.target}`).join(' • ');
  desc.textContent = `📜 Quêtes du Jour ${S.day} — ${qTxt} • 🪵 Bois : ${S.wood || 0} (les Bûcherons en rapportent de la forêt)`;
  acts.innerHTML = '';

  VILLAGE_UPGRADES.forEach(up => {
    const owned = !!S.village?.[up.key];
    const row = document.createElement('div');
    row.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;';
    const txt = document.createElement('span');
    txt.style.fontSize = '11px';
    txt.textContent = `${up.label} — ${up.desc}`;
    row.appendChild(txt);
    if (owned) {
      const ok = document.createElement('span');
      ok.textContent = '✅';
      row.appendChild(ok);
    } else {
      const b = document.createElement('button');
      b.className = 'btn btn-g';
      b.style.cssText = 'padding:4px 8px;font-size:11px;white-space:nowrap;';
      b.textContent = `${up.gold}🪙${up.scrap ? ` ${up.scrap}⚙️` : ''}${up.wood ? ` ${up.wood}🪵` : ''}`;
      b.onclick = () => {
        if (S.gold < up.gold || S.scrap < up.scrap || (S.wood || 0) < up.wood) return;
        S.gold -= up.gold; S.scrap -= up.scrap; S.wood -= up.wood;
        if (!S.village) S.village = {};
        S.village[up.key] = true;
        if (up.key === 'cloture') S.def = Math.min(maxDef(), S.def + 50);
        save();
        addLog('Village', `🌳 Amélioration débloquée : ${up.label} !`);
        openVillageInspector();
      };
      row.appendChild(b);
    }
    acts.appendChild(row);
  });


  renderLotsSection(acts);
}

// ================= EAU & ÉNERGIE (Étape 6) =================
const WEATHERS = [
  { name: 'Soleil',  icon: '☀️', w: 0.40 },
  { name: 'Nuageux', icon: '☁️', w: 0.25 },
  { name: 'Pluie',   icon: '🌧️', w: 0.20 },
  { name: 'Vent',    icon: '🌬️', w: 0.15 },
];
function weatherIcon() { return (WEATHERS.find(w => w.name === S.weather) || WEATHERS[0]).icon; }
function rollWeather() {
  let r = Math.random(), acc = 0;
  for (const w of WEATHERS) { acc += w.w; if (r <= acc) { S.weather = w.name; break; } }
  S.weatherDay = S.day;
  addLog('Météo', `${weatherIcon()} Météo du Jour ${S.day} : ${S.weather}${S.weather === 'Pluie' ? ' — les récupérateurs se remplissent et les cultures boivent toutes seules !' : S.weather === 'Vent' ? ' — les éoliennes tournent à plein !' : ''}`);
}
function waterCap() { return 50 + 40 * S.customBuildings.filter(b => b.kind === 'reservoir' && b.state !== 'building').length + 120 * S.customBuildings.filter(b => b.kind === 'citerne' && b.state !== 'building').length; }
function energyCap() { return 50 + 40 * S.customBuildings.filter(b => b.kind === 'batterie' && b.state !== 'building').length; }
function powerUnits(kind) { return S.customBuildings.filter(b => b.kind === kind && b.state !== 'building').reduce((t, b) => t + 1 + 0.2 * ((b.level || 1) - 1), 0); }

let thirstAlertT = 0, powerAlertT = 0;
function tickWaterEnergy() {
  if (!S.water) S.water = { brute: 15, potable: 20 };
  if (!S.energy) S.energy = { stock: 20 };
  const wCap = waterCap(), eCap = energyCap();

  // Sources d'eau : puisage à la rivière (continu) + récupérateurs de pluie.
  const seasonKey = currentSeason().key;
  S.water.brute = Math.min(wCap, S.water.brute + (seasonKey === 'hiver' ? 0.02 : 0.06)); // ❄️ la rivière gèle en partie l'hiver
  const puitsN = powerUnits('puits'); // 🪣 les Puits puisent la nappe souterraine, même sans pluie — et même en hiver
  if (puitsN > 0) S.water.brute = Math.min(wCap, S.water.brute + 0.05 * puitsN);
  const recups = powerUnits('recuperateur');
  if (recups > 0 && seasonKey !== 'hiver') S.water.brute = Math.min(wCap, S.water.brute + (S.weather === 'Pluie' ? 0.15 : 0.012) * recups); // ❄️ récupérateurs gelés l'hiver

  // Purification : eau brute → eau potable.
  const purif = powerUnits('purificateur');
  if (purif > 0) {
    S._purifT = (S._purifT || 0) + 0.25 * purif;
    while (S._purifT >= 1) {
      S._purifT -= 1;
      if (S.water.brute >= 1 && S.water.potable < wCap) { S.water.brute -= 1; S.water.potable += 1; }
      else { S._purifT = 0; break; }
    }
  }

  // Consommation d'eau potable : les habitants boivent (50 % de plus en été ☀️).
  const nb = S.survivors.length;
  const drink = 0.006 * nb * (seasonKey === 'ete' ? 1.5 : 1);
  if (S.water.potable >= drink) { S.water.potable -= drink; S.thirst = false; }
  else {
    S.water.potable = 0;
    S.thirst = true;
    thirstAlertT++;
    if (thirstAlertT >= 60) { thirstAlertT = 0; addLog('Eau', '⚠️ Plus d\'eau potable ! Les habitants ont soif (santé et moral en baisse). Construis un Purificateur et puise à la rivière.'); }
  }

  // Cultures et animaux boivent l'eau brute (sinon la potable).
  const animals = (S.farm.sheep || 0) + (S.farm.pigs || 0) + (S.farm.cows || 0) + (S.farm.horses || 0) + (S.farm.chickens || 0);
  const growing = S.plots.filter(p => p.unlocked && p.state === 'growing').length + S.customBuildings.filter(b => b.kind === 'plot' && b.state === 'growing').length;
  let use = 0.001 * animals + (S.weather === 'Pluie' ? 0 : 0.002 * growing);
  if (S.water.brute >= use) S.water.brute -= use;
  else { use -= S.water.brute; S.water.brute = 0; S.water.potable = Math.max(0, S.water.potable - use); }

  // Électricité : production solaire (jour réel uniquement, 0 la nuit) et éolienne (selon météo).
  const h = new Date().getHours();
  const isDay = h >= 7 && h < 19;
  let prod = 0;
  if (isDay) prod += 0.3 * powerUnits('solaire') * (S.weather === 'Pluie' ? 0.4 : S.weather === 'Nuageux' ? 0.6 : 1);
  const windRate = { Vent: 0.35, Pluie: 0.2, Nuageux: 0.12, Soleil: 0.06 }[S.weather || 'Soleil'];
  prod += windRate * powerUnits('eolienne');
  let cons = 0;
  cons += 0.015 * S.customBuildings.filter(b => b.kind === 'turret').length;
  if (hasBuilding('infirmary')) cons += 0.02;
  if (hasBuilding('cuisine')) cons += 0.02;
  if (isNightReal()) {
    cons += 0.06 * S.customBuildings.filter(b => b.kind === 'spotlight').length;
    if (S.village?.serre) cons += 0.03;
  }
  S.energy.stock = Math.max(0, Math.min(eCap, S.energy.stock + prod - cons));
  S.energyNet = prod - cons;
  S.energyProd = prod;
  S.energyCons = cons;
  if (S.energy.stock <= 0 && cons > 0) {
    powerAlertT++;
    if (powerAlertT >= 90) { powerAlertT = 0; addLog('Énergie', '⚡ Plus d\'électricité ! Les projecteurs s\'éteignent. Ajoute panneaux solaires, éoliennes et batteries.'); }
  } else powerAlertT = 0;
}

function openWaterInspector() {
  showInspector();
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  title.textContent = '💧 Eau & Énergie';
  const net = S.energyNet || 0;
  desc.textContent = `${weatherIcon()} Météo du Jour ${S.day} : ${S.weather} • 🌊 Eau brute : ${Math.floor(S.water?.brute || 0)}/${waterCap()} (rivière + pluie) • 💧 Eau potable : ${Math.floor(S.water?.potable || 0)}/${waterCap()} (à boire — passe par un Purificateur !) • ⚡ Électricité : ${Math.floor(S.energy?.stock || 0)}/${energyCap()} (bilan ${net >= 0 ? '+' : ''}${net.toFixed(2)}/s)${S.thirst ? ' • ⚠️ LES HABITANTS ONT SOIF !' : ''}`;
  acts.innerHTML = '';
  const lines = [
    `🌊 La rivière coule derrière le camp : les habitants y puisent de l'eau brute en continu. L'eau brute arrose cultures et animaux, mais elle rend malade si on la boit : seul le Purificateur la rend potable.`,
    `☀️ Panneaux solaires : produisent le jour réel (7h-19h), 0 la nuit — les éoliennes et les batteries prennent le relais. 🌬️ Éoliennes : produisent selon la météo (Vent ≫ Pluie > Nuageux > Soleil).`,
    `🔦 Consommateurs : projecteurs (la nuit), mitrailleuses posées, Cuisine, Infirmerie, Serre (la nuit). Sans courant, les projecteurs s'éteignent.`,
    `🏗️ Construis Réservoirs, Purificateurs, Récupérateurs, Panneaux, Éoliennes et Batteries via le Mode Création.`,
  ];
  lines.forEach(t => {
    const row = document.createElement('div');
    row.style.cssText = 'width:100%;font-size:11px;color:#cfe0ee;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;';
    row.textContent = t;
    acts.appendChild(row);
  });
}

// ================= LOTS DE TERRAIN, PONT, ROUTES (Étape 7) =================
const LOT_DEFS = [
  { id: 'pre',   name: 'Pré du Levant',   price: 150, req: null,     reqLabel: 'Collé à la palissade du camp',        rect: { x0: 12.5,  z0: -6, x1: 20.5,  z1: 6 } },
  { id: 'bois',  name: 'Bois du Couchant', price: 250, req: null,    reqLabel: 'Collé à la palissade du camp',        rect: { x0: -20.5, z0: -6, x1: -12.5, z1: 6 } },
  { id: 'berge', name: 'Berge aux Saules', price: 400, req: 'pre',   reqLabel: 'Achetez d\'abord le Pré du Levant',   rect: { x0: 21,    z0: -6, x1: 29,    z1: 6 } },
  { id: 'usine', name: 'Vieille Usine',    price: 600, req: 'bois',  reqLabel: 'Achetez d\'abord le Bois du Couchant', rect: { x0: -29,   z0: -6, x1: -21,   z1: 6 } },
  { id: 'rive',  name: 'Rive Nord',        price: 900, req: 'bridge', reqLabel: 'Construisez d\'abord le Pont',       rect: { x0: -8,    z0: -24, x1: 8,    z1: -19 } },
  // ===== EXPANSION « VILLAGE IMMENSE » (Laurent, 01/01/2027) : les lots TUILEnt un
  // grand territoire cohérent autour du camp (plus de forme en croix) et chaque lot
  // acheté débloque ses VOISINS (voir lotReqMet : adjacence, plus de chaîne imposée). =====
  { id: 'colline',   name: 'Colline aux Chênes',    price: 1300, rect: { x0: 29.5,  z0: -6,    x1: 37.5,  z1: 6 } },
  { id: 'carriere',  name: 'Carrière Abandonnée',   price: 1300, rect: { x0: -37.5, z0: -6,    x1: -29.5, z1: 6 } },
  { id: 'saulaie',   name: 'Saulaie Humide',        price: 1500, rect: { x0: -25,   z0: -24,   x1: -17,   z1: -19 } },
  { id: 'verger',    name: 'Verger Sauvage',        price: 1100, rect: { x0: -16.5, z0: -24,   x1: -8.5,  z1: -19 } },
  { id: 'source',    name: 'Source Claire',         price: 1100, rect: { x0: 8.5,   z0: -24,   x1: 16.5,  z1: -19 } },
  { id: 'roseaux',   name: 'Roselière',             price: 1500, rect: { x0: 17,    z0: -24,   x1: 25,    z1: -19 } },
  { id: 'brume',     name: 'Forêt de Brume',        price: 2000, rect: { x0: -25,   z0: -31.5, x1: -17,   z1: -24.5 } },
  { id: 'sapiniere', name: 'Sapinière',             price: 1700, rect: { x0: -16.5, z0: -31.5, x1: -8.5,  z1: -24.5 } },
  { id: 'pinede',    name: 'Pinède Haute',          price: 1500, rect: { x0: -8,    z0: -31.5, x1: 8,     z1: -24.5 } },
  { id: 'clairiere', name: 'Clairière aux Cerfs',   price: 1700, rect: { x0: 8.5,   z0: -31.5, x1: 16.5,  z1: -24.5 } },
  { id: 'belvedere', name: 'Belvédère',             price: 2000, rect: { x0: 17,    z0: -31.5, x1: 25,    z1: -24.5 } },
  { id: 'bocage',    name: 'Bocage aux Lapins',     price: 800,  rect: { x0: -23,   z0: 10.5,  x1: -15,   z1: 18.5 } },
  { id: 'prairie-o', name: "Prairie de l'Ouest",    price: 600,  rect: { x0: -14.5, z0: 10.5,  x1: -6.5,  z1: 18.5 } },
  { id: 'champ',     name: 'Champ du Sud',          price: 450,  rect: { x0: -6,    z0: 10.5,  x1: 6,     z1: 18.5 } },
  { id: 'prairie-e', name: "Prairie de l'Est",      price: 600,  rect: { x0: 6.5,   z0: 10.5,  x1: 14.5,  z1: 18.5 } },
  { id: 'coteau',    name: 'Coteau Ensoleillé',     price: 800,  rect: { x0: 15,    z0: 10.5,  x1: 23,    z1: 18.5 } },
  { id: 'lande',     name: 'Lande Sauvage',         price: 1400, rect: { x0: -23,   z0: 19,    x1: -15,   z1: 27 } },
  { id: 'ble',       name: 'Champ de Blé',          price: 1200, rect: { x0: -14.5, z0: 19,    x1: -6.5,  z1: 27 } },
  { id: 'tournesols', name: 'Prairie aux Tournesols', price: 1000, rect: { x0: -6,   z0: 19,    x1: 6,     z1: 27 } },
  { id: 'vallon',    name: 'Vallon Vert',           price: 1200, rect: { x0: 6.5,   z0: 19,    x1: 14.5,  z1: 27 } },
  { id: 'moutons',   name: 'Colline aux Moutons',   price: 1400, rect: { x0: 15,    z0: 19,    x1: 23,    z1: 27 } },
  { id: 'marecage',  name: 'Marécage Calme',        price: 1900, rect: { x0: -14.5, z0: 27.5,  x1: -6.5,  z1: 35.5 } },
  { id: 'etang',     name: 'Étang aux Roseaux',     price: 1700, rect: { x0: -6,    z0: 27.5,  x1: 6,     z1: 35.5 } },
  { id: 'boisclair', name: 'Bois Clair',            price: 1900, rect: { x0: 6.5,   z0: 27.5,  x1: 14.5,  z1: 35.5 } },
  // ===== EXPANSION 2 « TERRES LOINTAINES » (Laurent, 01/01/2027 : « j'ai presque
  // tout acheté déjà ») : 46 lots de plus — le territoire s'étend à x ±55,
  // z de -47,5 à +51. Grands domaines aux coins, prix croissants (2 100 à 5 000)
  // pour garder des objectifs d'achat sur la durée. Adjacence toujours. =====
  { id: 'givre',       name: 'Plaine de Givre',      price: 2500, rect: { x0: -25,   z0: -40,   x1: -17,   z1: -32 } },
  { id: 'sapinsnoirs', name: 'Sapins Noirs',         price: 2300, rect: { x0: -16.5, z0: -40,   x1: -8.5,  z1: -32 } },
  { id: 'hauteurs',    name: 'Les Hauteurs',         price: 2200, rect: { x0: -8,    z0: -40,   x1: 8,     z1: -32 } },
  { id: 'aiguilles',   name: 'Forêt d\'Aiguilles',   price: 2300, rect: { x0: 8.5,   z0: -40,   x1: 16.5,  z1: -32 } },
  { id: 'ventfroid',   name: 'Plaine du Vent Froid', price: 2500, rect: { x0: 17,    z0: -40,   x1: 25,    z1: -32 } },
  { id: 'hautefutaie', name: 'Haute Futaie',         price: 2800, rect: { x0: -37.5, z0: -31.5, x1: -25.5, z1: -19 } },
  { id: 'pinedeouest', name: 'Pinède de l\'Ouest',   price: 2100, rect: { x0: -37.5, z0: -18.5, x1: -29.5, z1: -6.5 } },
  { id: 'plateau',     name: 'Grand Plateau',        price: 2800, rect: { x0: 25.5,  z0: -31.5, x1: 37.5,  z1: -19 } },
  { id: 'terrasse',    name: 'Terrasse du Levant',   price: 2100, rect: { x0: 29.5,  z0: -18.5, x1: 37.5,  z1: -6.5 } },
  { id: 'confins',     name: 'Les Confins',          price: 3200, rect: { x0: -47,   z0: -6,    x1: -38,   z1: 6 } },
  { id: 'boissombre',  name: 'Bois Sombre',          price: 2900, rect: { x0: -47,   z0: -18.5, x1: -38,   z1: -6.5 } },
  { id: 'falaises',    name: 'Pied des Falaises',    price: 3400, rect: { x0: -47,   z0: -31.5, x1: -38,   z1: -19 } },
  { id: 'presouest',   name: 'Prés de l\'Ouest',     price: 2700, rect: { x0: -47,   z0: 6.5,   x1: -38,   z1: 18.5 } },
  { id: 'combe',       name: 'La Combe',             price: 3000, rect: { x0: -47,   z0: 19,    x1: -38,   z1: 27 } },
  { id: 'maraisouest', name: 'Marais de l\'Ouest',   price: 3300, rect: { x0: -47,   z0: 27.5,  x1: -38,   z1: 35.5 } },
  { id: 'steppe',      name: 'La Steppe',            price: 3200, rect: { x0: 38,    z0: -6,    x1: 47,    z1: 6 } },
  { id: 'dunes',       name: 'Dunes Dorées',         price: 2900, rect: { x0: 38,    z0: -18.5, x1: 47,    z1: -6.5 } },
  { id: 'observatoire', name: 'Colline de l\'Observatoire', price: 3400, rect: { x0: 38, z0: -31.5, x1: 47,  z1: -19 } },
  { id: 'vergerest',   name: 'Verger du Levant',     price: 2700, rect: { x0: 38,    z0: 6.5,   x1: 47,    z1: 18.5 } },
  { id: 'soleillevant', name: 'Plaine du Soleil Levant', price: 3000, rect: { x0: 38, z0: 19,    x1: 47,    z1: 27 } },
  { id: 'roseauxsud',  name: 'Roseaux du Sud',       price: 3300, rect: { x0: 38,    z0: 27.5,  x1: 47,    z1: 35.5 } },
  { id: 'sauge',       name: 'Champ de Sauge',       price: 2200, rect: { x0: -23,   z0: 27.5,  x1: -15,   z1: 35.5 } },
  { id: 'bruyere',     name: 'Lande de Bruyère',     price: 2200, rect: { x0: 15,    z0: 27.5,  x1: 23,    z1: 35.5 } },
  { id: 'grandeprairie', name: 'Grande Prairie',     price: 2600, rect: { x0: -14.5, z0: 36,    x1: -6.5,  z1: 43.5 } },
  { id: 'plaine',      name: 'Plaine Centrale',      price: 2400, rect: { x0: -6,    z0: 36,    x1: 6,     z1: 43.5 } },
  { id: 'champsoleil', name: 'Champ du Soleil',      price: 2600, rect: { x0: 6.5,   z0: 36,    x1: 14.5,  z1: 43.5 } },
  { id: 'bocagesud',   name: 'Bocage du Sud',        price: 2800, rect: { x0: -23,   z0: 36,    x1: -15,   z1: 43.5 } },
  { id: 'coteausud',   name: 'Coteau du Sud',        price: 2800, rect: { x0: 15,    z0: 36,    x1: 23,    z1: 43.5 } },
  { id: 'landessud',   name: 'Landes du Sud',        price: 3100, rect: { x0: -37.5, z0: 27.5,  x1: -23.5, z1: 35.5 } },
  { id: 'tourbiere',   name: 'La Tourbière',         price: 3600, rect: { x0: -37.5, z0: 36,    x1: -23.5, z1: 43.5 } },
  { id: 'plaineest',   name: 'Plaine de l\'Est',     price: 3100, rect: { x0: 23.5,  z0: 27.5,  x1: 37.5,  z1: 35.5 } },
  { id: 'grandvent',   name: 'Plaine du Grand Vent', price: 3600, rect: { x0: 23.5,  z0: 36,    x1: 37.5,  z1: 43.5 } },
  { id: 'toundra',     name: 'La Toundra',           price: 3800, rect: { x0: -37.5, z0: -40,   x1: -25.5, z1: -32 } },
  { id: 'crete',       name: 'La Crête',             price: 3800, rect: { x0: 25.5,  z0: -40,   x1: 37.5,  z1: -32 } },
  { id: 'glacier',     name: 'Pied du Glacier',      price: 4200, rect: { x0: -25,   z0: -47.5, x1: -17,   z1: -40.5 } },
  { id: 'boreal',      name: 'Forêt Boréale',        price: 4000, rect: { x0: -16.5, z0: -47.5, x1: -8.5,  z1: -40.5 } },
  { id: 'toitdumonde', name: 'Toit du Monde',        price: 4500, rect: { x0: -8,    z0: -47.5, x1: 8,     z1: -40.5 } },
  { id: 'aurore',      name: 'Plaine de l\'Aurore',  price: 4000, rect: { x0: 8.5,   z0: -47.5, x1: 16.5,  z1: -40.5 } },
  { id: 'bise',        name: 'Plaine de la Bise',    price: 4200, rect: { x0: 17,    z0: -47.5, x1: 25,    z1: -40.5 } },
  { id: 'boutdumonde', name: 'Bout du Monde',        price: 5000, rect: { x0: -55,   z0: -6,    x1: -47.5, z1: 6 } },
  { id: 'horizonouest', name: 'Horizon de l\'Ouest', price: 4600, rect: { x0: -55,   z0: 6.5,   x1: -47.5, z1: 18.5 } },
  { id: 'levantlointain', name: 'Levant Lointain',   price: 5000, rect: { x0: 47.5,  z0: -6,    x1: 55,    z1: 6 } },
  { id: 'horizonest',  name: 'Horizon de l\'Est',    price: 4600, rect: { x0: 47.5,  z0: 6.5,   x1: 55,    z1: 18.5 } },
  { id: 'grandesteppe', name: 'Grande Steppe',       price: 4200, rect: { x0: -14.5, z0: 44,    x1: -6.5,  z1: 51 } },
  { id: 'plaineinfinie', name: 'Plaine Infinie',     price: 4500, rect: { x0: -6,    z0: 44,    x1: 6,     z1: 51 } },
  { id: 'savane',      name: 'La Savane',            price: 4200, rect: { x0: 6.5,   z0: 44,    x1: 14.5,  z1: 51 } },
];
function lotState(id) { return S.lots.find(l => l.id === id) || null; }
// Deux rectangles se touchent-ils (côté contre côté, avec recouvrement) ?
function rectsAdjacent(a, b) {
  const xTouch = Math.abs(a.x1 - b.x0) < 0.9 || Math.abs(a.x0 - b.x1) < 0.9;
  const zTouch = Math.abs(a.z1 - b.z0) < 0.9 || Math.abs(a.z0 - b.z1) < 0.9;
  const xOverlap = a.x0 < b.x1 - 0.5 && a.x1 > b.x0 + 0.5;
  const zOverlap = a.z0 < b.z1 - 0.5 && a.z1 > b.z0 + 0.5;
  return (xTouch && zOverlap) || (zTouch && xOverlap);
}
// Règle d'expansion de Laurent : un lot s'achète s'il TOUCHE le camp ou un lot déjà
// acheté — chaque achat débloque donc ses voisins, et le village grandit en bloc.
// Seule exception : la Rive Nord, de l'autre côté de la rivière, demande le Pont
// (et tous les lots du nord touchent ensuite la Rive Nord ou ses voisines).
const CAMP_RECT = { x0: -12.2, z0: -10.2, x1: 12.2, z1: 10.2 };
function lotReqMet(def) {
  if (def.id === 'rive') return !!S.bridge;
  if (rectsAdjacent(def.rect, CAMP_RECT)) return true;
  return (S.lots || []).some(l => {
    if (l.id === def.id) return false;
    const o = LOT_DEFS.find(x => x.id === l.id);
    return o && rectsAdjacent(def.rect, o.rect);
  });
}
// Achat d'un lot (partagé entre la liste de l'onglet Village et le clic direct sur le terrain).
function buyLot(def) {
  if (lotState(def.id)) return false;
  if (!lotReqMet(def)) { addLog('Village', `🔒 Le lot « ${def.name} » ne touche pas encore ton village : achète d'abord un lot voisin.`); return false; }
  if (S.gold < def.price) { addLog('Village', `Pas assez d'or pour le lot « ${def.name} » : il faut ${def.price}🪙, tu en as ${Math.floor(S.gold)}.`); return false; }
  S.gold -= def.price;
  S.lots.push({ id: def.id, state: 'clearing', progress: 0 });
  buildLotVisuals(); buildPalissade(); save();
  addLog('Village', `🗺️ Lot « ${def.name} » acheté ! Le défrichage commence — et ses lots voisins sont maintenant en vente.`);
  return true;
}
function inClearedLot(x, z) {
  return LOT_DEFS.some(def => {
    const l = lotState(def.id);
    if (!l || l.state !== 'cleared') return false;
    const r = def.rect;
    return x >= r.x0 + 0.8 && x <= r.x1 - 0.8 && z >= r.z0 + 0.8 && z <= r.z1 - 0.8;
  });
}
function clearedLotCount() { return S.lots.filter(l => l.state === 'cleared').length; }
// Version « un seul terrain » : dans un lot défriché, on construit presque
// jusqu'au bord (marge 0,15 m au lieu de 0,8 m) — camp + lots achetés forment
// une seule surface, sans effet « cases » aux frontières.
function inOwnedLotSoft(x, z) {
  return LOT_DEFS.some(def => {
    const l = lotState(def.id);
    if (!l || l.state !== 'cleared') return false;
    const r = def.rect;
    return x >= r.x0 + 0.15 && x <= r.x1 - 0.15 && z >= r.z0 + 0.15 && z <= r.z1 - 0.15;
  });
}

let lotGroup = null;
let lotGroundMeshes = []; // sols des lots cliquables (achat direct au clic) — nettoyés à chaque reconstruction
function makeLotLabel(text, sub) {
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 144;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = 'rgba(12,16,12,0.55)';
  ctx.fillRect(0, 0, 512, 144);
  ctx.fillStyle = '#f2eee4';
  ctx.font = 'bold 44px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(text, 256, 58);
  ctx.fillStyle = '#ffd28a';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText(sub, 256, 112);
  const tex = new THREE.CanvasTexture(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 2.14), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  m.rotation.x = -Math.PI / 2;
  return m;
}
// Arbres à abattre dans un lot en défrichage : positions fixes par lot (6 arbres).
function lotTreeSpots(def) {
  const r = def.rect;
  let h = 7;
  for (const ch of def.id) h = (h * 31 + ch.charCodeAt(0)) % 997;
  const rnd = () => { h = (h * 16807) % 2147483647; return h / 2147483647; };
  const spots = [];
  for (let i = 0; i < 6; i++) {
    spots.push({ x: r.x0 + 1.3 + rnd() * (r.x1 - r.x0 - 2.6), z: r.z0 + 1.3 + rnd() * (r.z1 - r.z0 - 2.6) });
  }
  return spots;
}
function lotTreesRemaining(lot) {
  if (!lot || lot.state !== 'clearing') return 0;
  return Math.max(0, Math.ceil(6 * (1 - (lot.progress || 0) / 100)));
}

function buildLotVisuals() {
  if (lotGroup) scene.remove(lotGroup);
  lotGroundMeshes.forEach(m => { const i = pickables.indexOf(m); if (i !== -1) pickables.splice(i, 1); });
  lotGroundMeshes = [];
  lotGroup = new THREE.Group();
  LOT_DEFS.forEach(def => {
    const r = def.rect;
    const w = r.x1 - r.x0, d = r.z1 - r.z0;
    const cx = (r.x0 + r.x1) / 2, cz = (r.z0 + r.z1) / 2;
    const owned = lotState(def.id);
    const cleared = owned && owned.state === 'cleared';
    // Cohérence du village (demande de Laurent) : fini les carrés de couleur —
    // un lot défriché devient de la PELOUSE identique à celle du camp (même
    // texture, même densité, même teinte) : tout le territoire possédé forme
    // une seule belle pelouse continue. En défrichage : terre travaillée.
    // Pas encore acheté : prairie sauvage plus claire — on distingue le
    // sauvage du cultivé, sans effet « dalle » ni bordures dures.
    let groundMat;
    if (cleared) {
      const tex = grassTexCamp.clone(); tex.needsUpdate = true; tex.repeat.set(Math.max(1, Math.round(w / 4.8)), Math.max(1, Math.round(d / 5)));
      groundMat = new THREE.MeshStandardMaterial({ map: tex, color: 0xe8eed8, roughness: 0.92 });
    } else if (owned) {
      const tex = dirtTex.clone(); tex.needsUpdate = true; tex.repeat.set(Math.max(1, Math.round(w / 3)), Math.max(1, Math.round(d / 3)));
      groundMat = new THREE.MeshStandardMaterial({ map: tex, color: 0xb08a5e, roughness: 1 });
    } else {
      const tex = grassTex.clone(); tex.needsUpdate = true; tex.repeat.set(Math.max(1, Math.round(w / 6)), Math.max(1, Math.round(d / 6)));
      groundMat = new THREE.MeshStandardMaterial({ map: tex, color: 0x9aa87c, roughness: 1 });
    }
    // Lot défriché : la pelouse déborde de 0,25 m de chaque côté pour
    // recouvrir la bande entre lots voisins achetés — une seule pelouse
    // continue, zéro couture visible.
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(cleared ? w + 0.5 : w, cleared ? d + 0.5 : d), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(cx, 0.03, cz);
    ground.receiveShadow = true;
    lotGroup.add(ground);
    // (L'ancienne « rue principale » automatique sur les lots du sud a été
    // supprimée : Laurent décide seul où passent ses routes.)
    // Clic direct sur le lot (demande de Laurent) : ouvre sa fiche d'achat, sans
    // passer par la liste de l'onglet Village.
    tag(ground, 'lot', { lotId: def.id });
    lotGroundMeshes.push(ground);
    // Plus AUCUNE écriture peinte au sol sur les lots (Laurent, 01/01/2027 : « les écritures,
    // aucun intérêt ») — l'état des lots se voit à la couleur du sol et dans l'onglet Village.
    // Pas de clôture ici : c'est buildPalissade() qui dessine l'anneau autour des lots défrichés.
    // (L'ancienne clôture simplifiée en plus créait un doublon qui se chevauchait avec la palissade.)
    // Pendant le défrichage, les arbres encore debout sont visibles : le Bûcheron les abat un par un.
    if (owned && owned.state === 'clearing') {
      const spots = lotTreeSpots(def);
      const remain = lotTreesRemaining(owned);
      for (let i = 0; i < remain; i++) {
        const t = i % 2 === 0 ? makePineTree(0.95, i) : makeLeafyTree(0.85, i);
        t.position.set(spots[i].x, 0, spots[i].z);
        t.rotation.y = i * 1.7;
        lotGroup.add(t);
      }
    }
  });
  scene.add(lotGroup);
}

let bridgeGroup = null;
function buildBridge() {
  if (bridgeGroup) { scene.remove(bridgeGroup); bridgeGroup = null; }
  if (!S.bridge) return;
  bridgeGroup = new THREE.Group();
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x8a6844, roughness: 0.9 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 8.6), deckMat);
  deck.position.set(0, 0.22, -15.5); deck.castShadow = true; deck.receiveShadow = true;
  bridgeGroup.add(deck);
  [-1.45, 1.45].forEach(x => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.55, 8.6), deckMat);
    rail.position.set(x, 0.6, -15.5); rail.castShadow = true;
    bridgeGroup.add(rail);
  });
  scene.add(bridgeGroup);
}

function renderLotsSection(acts) {
  const head = document.createElement('div');
  head.style.cssText = 'width:100%;font-size:12px;font-weight:800;color:#8a5a12;padding:4px 2px;';
  head.textContent = '🗺️ Agrandir le village — chaque lot acheté débloque ses voisins. Astuce : clique directement un lot sur le terrain ou la minicarte pour l\'acheter !';
  acts.appendChild(head);

  // Pont
  const brow = document.createElement('div');
  brow.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;';
  const btxt = document.createElement('span');
  btxt.style.fontSize = '11px';
  btxt.textContent = S.bridge ? '🌉 Pont sur la rivière — construit ! La Rive Nord est accessible.' : '🌉 Pont sur la rivière — débloque le lot Rive Nord, de l\'autre côté de l\'eau.';
  brow.appendChild(btxt);
  if (!S.bridge) {
    const bb = document.createElement('button');
    bb.className = 'btn btn-g'; bb.style.cssText = 'padding:4px 8px;font-size:11px;white-space:nowrap;';
    bb.textContent = '200🪙 40🪵';
    bb.onclick = () => {
      if (S.gold < 200 || (S.wood || 0) < 40) { addLog('Village', `Pas assez de ressources pour le pont : il faut 200🪙 et 40🪵 (tu as ${Math.floor(S.gold)}🪙 et ${Math.floor(S.wood || 0)}🪵).`); return; }
      S.gold -= 200; S.wood -= 40; S.bridge = true;
      buildBridge(); buildLotVisuals(); buildPalissade(); save();
      addLog('Village', '🌉 Le pont sur la rivière est construit ! Le lot Rive Nord peut maintenant être acheté.');
      openVillageInspector();
    };
    brow.appendChild(bb);
  } else {
    const ok = document.createElement('span'); ok.textContent = '✅'; brow.appendChild(ok);
  }
  acts.appendChild(brow);

  LOT_DEFS.forEach(def => {
    const owned = lotState(def.id);
    const row = document.createElement('div');
    row.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;';
    const txt = document.createElement('span');
    txt.style.fontSize = '11px';
    if (!owned) txt.textContent = `🗺️ ${def.name} — ${lotReqMet(def) ? `${def.price}🪙 • touche ton village, en vente !` : def.id === 'rive' ? '🔒 Construisez d\'abord le Pont' : '🔒 Achetez d\'abord un lot voisin'}`;
    else if (owned.state === 'clearing') txt.textContent = `⛏️ ${def.name} — défrichage en cours : ${Math.floor(owned.progress || 0)}% (Bûcherons, Ferrailleurs et Constructeurs accélèrent) puis la palissade s'étendra autour (+25 PV max)`;
    else txt.textContent = `✅ ${def.name} — défriché et constructible ! La palissade l'entoure (+25 PV max).`;
    row.appendChild(txt);
    if (!owned && lotReqMet(def)) {
      const b = document.createElement('button');
      b.className = 'btn btn-g'; b.style.cssText = 'padding:4px 8px;font-size:11px;white-space:nowrap;';
      b.textContent = `Acheter ${def.price}🪙`;
      b.onclick = () => { buyLot(def); openVillageInspector(); };
      row.appendChild(b);
    }
    acts.appendChild(row);
  });
}

// ================= CONSEILLER & NAVIGATION (Étape 8) =================
function openAdvisorInspector() {
  showInspector();
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  title.textContent = '💡 Conseiller du village';
  const sugg = [];
  const nb = S.survivors.length;
  const focusHouse = () => openInspector({ kind: 'house' });

  if (S.thirst) sugg.push({ prio: 0, text: `💧 URGENT — Plus d'eau potable : les habitants perdent santé et moral. Construis un Purificateur (l'eau de la rivière est brute).`, go: () => openWaterInspector() });
  if (foodPoints() < nb * 2) sugg.push({ prio: 0, text: `🍽️ URGENT — Nourriture basse : ${foodPoints()} points pour ${nb} habitants (vise au moins ${nb * 2}). Plante des salades (graines illimitées) et récolte !`, go: () => openGrenierInspector() });
  if (S.dogsHungry) sugg.push({ prio: 0, text: `🐕 URGENT — Les chiens sont affamés (pas assez de 🍖 Viande) : ils ne défendent plus le camp. Élève des cochons ou achète de quoi produire.`, go: () => openGrenierInspector() });
  if (S.def < maxDef() * 0.35) sugg.push({ prio: 0, text: `🛡️ URGENT — Palissade à ${Math.round(S.def)}/${maxDef()} PV avant la prochaine attaque (toutes les 3 h) : répare (bouton Réparer, 25🪙) ou assigne un Constructeur.`, go: focusHouse });
  if ((S.energy?.stock || 0) <= 2 && hasBuilding('spotlight')) sugg.push({ prio: 0, text: `⚡ URGENT — Batterie vide : les projecteurs vont s'éteindre cette nuit. Ajoute éoliennes et batteries.`, go: () => openWaterInspector() });
  if (S.pendingArrival) sugg.push({ prio: 1, text: `🚶 ${S.pendingArrival.name} attend aux portes du camp : accepte-le (onglet Habitants) avant la fin du jour.`, go: () => openTeamInspector() });
  if (!hasBuilding('purificateur') && (S.water?.potable || 0) < 15) sugg.push({ prio: 1, text: `💧 Eau potable fragile (${Math.floor(S.water?.potable || 0)} unités, pas de Purificateur) : un coup de soif peut vite arriver.`, go: () => setBuildMode(true) });
  if (!hasMarket() && S.gold >= 120) sugg.push({ prio: 1, text: `🏪 Tu vends tout à -30 % : un Marché (120🪙, 20⚙️) te ferait vendre au plein prix.`, go: () => setBuildMode(true) });
  if (S.gold > 1000 && S.scrap < 20) sugg.push({ prio: 1, text: `🪙 Tu dors sur ${S.gold}🪙 mais la ferraille bloque (${S.scrap}⚙️) : achète-en au Grenier (arrivage du jour à ${shopPrice('scrap')}🪙/u).`, go: () => openGrenierInspector() });
  if (nb >= bedCapacity() && avgMorale() >= 50) sugg.push({ prio: 1, text: `🛏️ Lits pleins (${nb}/${bedCapacity()}) : construis une 🏠 Cabane (Mode Création, +2 lits) ou améliore la Maison (+2 lits par niveau) pour accueillir de nouveaux habitants.`, go: focusHouse });
  if (!S.survivors.some(sv => sv.role === 'architect' && (!sv.stage || sv.stage === 'adulte'))) sugg.push({ prio: 3, text: `📐 Pas d'Architecte : assigne ce métier à un habitant (onglet Habitants) et il lancera TOUT SEUL les améliorations utiles — bâtiments, Maison, palissade — en gardant toujours les réserves du camp (150🪙, 15⚙️, 20🪵).`, go: openTeamInspector });
  const openQuests = (S.quests?.list || []).filter(q => !q.done).length;
  if (openQuests > 0) sugg.push({ prio: 2, text: `📜 ${openQuests} quête(s) du jour en cours : les récompenses tombent toutes seules quand l'objectif est atteint.`, go: () => openVillageInspector() });
  const nextUp = VILLAGE_UPGRADES.filter(u => !S.village?.[u.key]).sort((a, b) => a.gold - b.gold)[0];
  if (nextUp) sugg.push({ prio: 2, text: `🌳 Prochaine amélioration du village : ${nextUp.label} (${nextUp.gold}🪙${nextUp.scrap ? `, ${nextUp.scrap}⚙️` : ''}${nextUp.wood ? `, ${nextUp.wood}🪵` : ''}) — ${nextUp.desc}`, go: () => openVillageInspector() });
  if (hasBuilding('chenil') && S.dogs.length >= dogCapacity()) sugg.push({ prio: 2, text: `🐕 Chenil plein (${S.dogs.length}/${dogCapacity()}) : améliore-le (Niv.+) ou construis-en un second pour plus de chiens.`, go: () => openVillageInspector() });

  sugg.sort((a, b) => a.prio - b.prio);
  const top = sugg.slice(0, 5);
  desc.textContent = top.length ? `Voici ce qui compte le plus pour ton village là, tout de suite (Jour ${S.day}) :` : `Tout va bien au village, chef. Rien d'urgent : développe à ton rythme.`;
  acts.innerHTML = '';
  const prioTags = ['🔴 Urgent', '🟠 Important', '🟢 Confort'];
  top.forEach(s => {
    const row = document.createElement('div');
    row.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;';
    const txt = document.createElement('span');
    txt.style.fontSize = '11px';
    txt.textContent = `${prioTags[s.prio]} — ${s.text}`;
    row.appendChild(txt);
    const b = document.createElement('button');
    b.className = 'btn btn-g'; b.style.cssText = 'padding:4px 8px;font-size:11px;white-space:nowrap;';
    b.textContent = 'Y aller →';
    b.onclick = s.go;
    row.appendChild(b);
    acts.appendChild(row);
  });

  const rest = VILLAGE_UPGRADES.filter(u => !S.village?.[u.key]);
  if (rest.length) {
    const head = document.createElement('div');
    head.style.cssText = 'width:100%;font-size:12px;font-weight:800;color:#8a5a12;padding:4px 2px;';
    head.textContent = '🌳 Améliorations restantes (manquants en rouge)';
    acts.appendChild(head);
    rest.forEach(u => {
      const miss = [];
      if (S.gold < u.gold) miss.push(`${u.gold - S.gold}🪙`);
      if (S.scrap < u.scrap) miss.push(`${u.scrap - S.scrap}⚙️`);
      if ((S.wood || 0) < u.wood) miss.push(`${u.wood - (S.wood || 0)}🪵`);
      const row = document.createElement('div');
      row.style.cssText = 'width:100%;font-size:11px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;';
      row.innerHTML = `${u.label} — ${u.gold}🪙${u.scrap ? `, ${u.scrap}⚙️` : ''}${u.wood ? `, ${u.wood}🪵` : ''}${miss.length ? ` • <span style="color:#ff8a8a;">manque ${miss.join(', ')}</span>` : ' • <span style="color:#8aff9a;">achetable !</span>'}`;
      acts.appendChild(row);
    });
  }
}

// Navigation : déplacement de la vue au clavier (ZQSD/flèches sur AZERTY = codes physiques), minicarte cliquable, double-clic pour centrer.
const keysDown = new Set();
addEventListener('keydown', e => { keysDown.add(e.code); });
addEventListener('keyup', e => { keysDown.delete(e.code); });
function jumpTo(wx, wz) {
  const d = new THREE.Vector3(wx - controls.target.x, 0, wz - controls.target.z);
  controls.target.add(d);
  camera.position.add(d);
}
function drawMinimap() {
  const cv = document.getElementById('minimap');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const mx = x => (x + 58) / 116 * W;
  const my = z => (z + 51) / 105 * H;
  ctx.fillStyle = '#22301f'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#2e6da4'; ctx.fillRect(0, my(-18.25), W, my(-12.75) - my(-18.25));
  LOT_DEFS.forEach(def => {
    const l = lotState(def.id);
    ctx.fillStyle = l ? (l.state === 'cleared' ? '#5d8148' : '#8a6d35') : '#4c4038';
    const r = def.rect;
    ctx.fillRect(mx(r.x0), my(r.z0), mx(r.x1) - mx(r.x0), my(r.z1) - my(r.z0));
  });
  ctx.fillStyle = '#3f4e34'; ctx.fillRect(mx(-12), my(-10), mx(12) - mx(-12), my(10) - my(-10));
  ctx.strokeStyle = '#c9a86a'; ctx.strokeRect(mx(-12.2), my(-10.2), mx(12.2) - mx(-12.2), my(10.2) - my(-10.2));
  ctx.fillStyle = '#ffa94d';
  S.customBuildings.forEach(b => { ctx.fillRect(mx(b.x) - 1.5, my(b.z) - 1.5, 3, 3); });
  survivorAgents.forEach(a => {
    ctx.fillStyle = '#' + createRoleColor(a.data.role).toString(16).padStart(6, '0');
    const p = a.group.position;
    ctx.fillRect(mx(p.x) - 1.5, my(p.z) - 1.5, 3, 3);
  });
  ctx.fillStyle = '#e8c07a';
  dogAgents.forEach(a => { const p = a.group.position; ctx.fillRect(mx(p.x) - 1, my(p.z) - 1, 2, 2); });
  ctx.fillStyle = '#ff4d4d';
  zombies.forEach(z => { const p = z.mesh.position; ctx.fillRect(mx(p.x) - 1.5, my(p.z) - 1.5, 3, 3); });
  ctx.strokeStyle = '#ffffff';
  const tx = mx(controls.target.x), ty = my(controls.target.z);
  ctx.beginPath();
  ctx.moveTo(tx - 5, ty); ctx.lineTo(tx + 5, ty);
  ctx.moveTo(tx, ty - 5); ctx.lineTo(tx, ty + 5);
  ctx.stroke();
}
document.getElementById('minimap')?.addEventListener('click', (e) => {
  const r = e.target.getBoundingClientRect();
  const wx = ((e.clientX - r.left) / r.width) * 116 - 58;
  const wz = ((e.clientY - r.top) / r.height) * 105 - 51;
  jumpTo(wx, wz);
  // Clic sur un lot de la minicarte : sa fiche d'achat s'ouvre directement.
  const lotHit = LOT_DEFS.find(def => wx >= def.rect.x0 && wx <= def.rect.x1 && wz >= def.rect.z0 && wz <= def.rect.z1);
  if (lotHit) openInspector({ kind: 'lot', lotId: lotHit.id });
});
document.getElementById('navCamp')?.addEventListener('click', () => jumpTo(0, 0));
document.getElementById('navRiver')?.addEventListener('click', () => jumpTo(0, -14));
document.getElementById('navLots')?.addEventListener('click', () => jumpTo(18, 0));
renderer.domElement.addEventListener('dblclick', (e) => {
  const r = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(pickables, true);
  if (hits.length) {
    const wp = new THREE.Vector3();
    hits[0].object.getWorldPosition(wp);
    jumpTo(wp.x, wp.z);
  }
});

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

function canPlaceAt(x, z, kind, excludeId = null, excludePos = null) {
  // CHEMINS, DALLES ET ROUTES : liberté totale de tracé (Laurent : « je ne
  // peux pas relier les routes à cet endroit »). Le fantôme restait rouge à
  // certains carrefours à cause de trois blocages cumulés : la bande
  // interdite du centre (réservée aux bâtiments), la distance minimale de
  // 1,5 m entre dalles, et le rectangle constructible plus petit que
  // l'intérieur réel de la palissade. Les chemins se posent donc partout
  // dans le territoire habité — tout l'intérieur de la palissade, les lots
  // défrichés, et à cheval entre deux terrains achetés voisins — sans
  // distance minimale : on peut les coller pour boucher le moindre trou.
  if (kind === 'chemin' || kind === 'dalle' || kind === 'road') {
    const inPathGround = (px, pz) => (Math.abs(px) <= 12.0 && Math.abs(pz) <= 10.0) || inOwnedLotSoft(px, pz);
    if (inPathGround(x, z)) return true;
    return (inPathGround(x - 0.8, z) && inPathGround(x + 0.8, z)) || (inPathGround(x, z - 0.8) && inPathGround(x, z + 0.8));
  }
  const maxX = 9.8 + (S.campLv - 1) * 2.5;
  const maxZ = 8.2 + (S.campLv - 1) * 2.0;
  const inCamp = Math.abs(x) <= maxX && Math.abs(z) <= maxZ;
  // UN SEUL TERRAIN (demande de Laurent : « quand on a acheté les lots, il n'y
  // a plus de cases mais un seul terrain pour construire ») : le camp et les
  // lots défrichés forment une seule surface. Les chemins peuvent en plus
  // enjamber la petite bande entre deux terrains achetés voisins — sinon la
  // route se retrouvait coupée à chaque frontière de lot.
  const inGround = (px, pz) => (Math.abs(px) <= maxX && Math.abs(pz) <= maxZ) || inOwnedLotSoft(px, pz);
  if (!inGround(x, z)) {
    const isPathKind = kind === 'chemin' || kind === 'dalle' || kind === 'road';
    const bridge = isPathKind && ((inGround(x - 0.8, z) && inGround(x + 0.8, z)) || (inGround(x, z - 0.8) && inGround(x, z + 0.8)));
    if (!bridge) return false;
  }
  if (Math.abs(x - 1.2) < 2.0 && z > -1 && z < 9.5) return false;
  const minDist = kind === 'champ' ? 5.6 : (kind === 'farm' || kind === 'house') ? 3.8 : (kind === 'scierie' || kind === 'entrepot' || kind === 'campmil' || kind === 'atelier' || kind === 'ecole' || kind === 'chasse' || kind === 'moulin' || kind === 'couture' || kind === 'taverne' || kind === 'fumoir' || kind === 'grange' || kind === 'citerne' || kind === 'cloture' || kind === 'sniper' || kind === 'grenade' || kind === 'barbeles' || kind === 'fosse' || kind === 'poulailler' || kind === 'canard' || kind === 'oies' || kind === 'clapier' || kind === 'pigeonnier' || kind === 'chevrerie') ? 3.4 : 2.0;
  // Les chemins décoratifs ne bloquent AUCUN bâtiment : ils sont exclus de
  // cette liste, on construit par-dessus ou à côté sans souci.
  const fixed = [
    houseGroup.position,
    armoryGroup.position,
    farmGroup.position,
    ...turrets.map(t => t.g.position),
    ...S.customBuildings.filter(b => b.id !== excludeId && b.kind !== 'chemin' && b.kind !== 'dalle').map(b => new THREE.Vector3(b.x, 0, b.z)),
  ];
  return fixed.every(p => p === excludePos || Math.hypot(p.x - x, p.z - z) >= minDist);
}

function setBuildMode(active) {
  const was = buildMode;
  if (active && moveMode) setMoveMode(false);
  if (active && demoMode) setDemoMode(false);
  buildMode = active;
  document.getElementById('buildBar').style.display = active ? 'flex' : 'none';
  document.getElementById('buildToggleBtn').classList.toggle('active', active);
  ghostMesh.visible = active;
  if (!active) buildGhostPos = null;
  if (!active && was) addLog('Camp', 'Mode Création fermé.');
}

document.getElementById('buildToggleBtn').onclick = () => setBuildMode(!buildMode);
document.getElementById('inspClose').onclick = () => { document.getElementById('inspector').style.display = 'none'; };
document.getElementById('tutoBtn').onclick = () => openTutorialInspector();

// ================= MODE DÉPLACER =================
// Tout peut se déplacer : bâtiments posés ET éléments d'origine (Maison, Armurerie, enclos, parcelles, tour).
let moveMode = false;
let movingRef = null;
const MOVABLE_LABELS = { house: '🏠 Maison', armory: '🔫 Armurerie', farm: '🐄 Enclos', plot: '🌱 Parcelle', turret: '🗼 Tour de guet' };
function movingPos() {
  if (!movingRef) return null;
  if (movingRef.kind === 'house') return houseGroup.position;
  if (movingRef.kind === 'armory') return armoryGroup.position;
  if (movingRef.kind === 'farm') return farmGroup.position;
  if (movingRef.kind === 'plot') return plotMeshes[movingRef.idx]?.g.position || null;
  if (movingRef.kind === 'turret') return turrets[movingRef.idx]?.g.position || null;
  return null;
}
function movingKindForPlace() {
  if (!movingRef) return buildKind;
  if (movingRef.kind === 'custom') return S.customBuildings.find(b => b.id === movingRef.id)?.kind || buildKind;
  if (movingRef.kind === 'farm') return 'farm';
  if (movingRef.kind === 'house') return 'house';
  return 'plot';
}
function setMoveMode(active) {
  const was = moveMode;
  if (active && buildMode) setBuildMode(false);
  if (active && demoMode) setDemoMode(false);
  moveMode = active;
  movingRef = null;
  document.getElementById('moveToggleBtn').classList.toggle('active', active);
  ghostMesh.visible = false;
  buildGhostPos = null;
  if (active) addLog('Camp', '✥ Mode Déplacer : clique sur un élément pour le prendre — Maison, Armurerie, enclos, parcelles, tours et bâtiments posés — puis clique où le reposer (gratuit). Échap pour quitter.');
  else if (was) addLog('Camp', 'Mode Déplacer fermé.');
}
document.getElementById('moveToggleBtn').onclick = () => setMoveMode(!moveMode);

// ================= MODE DÉMOLITION =================
// Laurent ne pouvait retirer AUCUN bâtiment posé (la bande de « Routes » de
// l'ancien jeu au milieu de son village était impossible à enlever une par
// une). Le mode Démolition retire n'importe quel bâtiment posé en un clic,
// avec remboursement. Le remboursement utilise les champs refund* du coût
// quand ils existent, sinon la moitié du prix (les bâtiments récents n'ont
// pas tous des champs refund* — l'ancien bouton « Retirer » affichait alors
// « undefined » et mettait l'or à NaN !).
let demoMode = false;
function refundOf(cost) {
  return {
    g: cost.refundGold ?? Math.floor((cost.gold || 0) / 2),
    s: cost.refundScrap ?? Math.floor((cost.scrap || 0) / 2),
    w: cost.refundWood ?? Math.floor((cost.wood || 0) / 2),
    st: cost.refundStone ?? Math.floor((cost.stone || 0) / 2),
  };
}
function demolishCustom(b) {
  const cost = BUILD_COSTS[b.kind] || {};
  const rf = refundOf(cost);
  S.gold += rf.g; S.scrap += rf.s; S.wood += rf.w; S.stone = (S.stone || 0) + rf.st;
  S.customBuildings = S.customBuildings.filter(x => x.id !== b.id);
  rebuildCustomBuildings();
  save();
  addLog('Camp', `🧨 ${cost.label || b.kind} retiré (+${rf.g}🪙${rf.s ? ` +${rf.s}⚙️` : ''}${rf.w ? ` +${rf.w}🪵` : ''}${rf.st ? ` +${rf.st}🪨` : ''}).`);
}
function setDemoMode(active) {
  const was = demoMode;
  if (active && buildMode) setBuildMode(false);
  if (active && moveMode) setMoveMode(false);
  demoMode = active;
  document.getElementById('demoToggleBtn').classList.toggle('active', active);
  if (active) addLog('Camp', '🧨 Mode Démolition : clique sur un bâtiment posé (route, chemin, cabane…) pour le retirer avec remboursement. Échap pour quitter.');
  else if (was) addLog('Camp', 'Mode Démolition fermé.');
}
document.getElementById('demoToggleBtn').onclick = () => setDemoMode(!demoMode);
document.getElementById('rotateBuildBtn').onclick = () => {
  buildRotY = (buildRotY + Math.PI / 2) % (Math.PI * 2);
  ghostMesh.rotation.y = buildRotY;
};
// Sous-menus du Mode Création (demande de Laurent) : on clique une catégorie
// (Industrie, Armée…) et seuls ses bâtiments s'affichent en dessous.
document.querySelectorAll('[data-catbtn]').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('[data-catbtn]').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.build-group').forEach(g => g.classList.toggle('on', g.dataset.cat === btn.dataset.catbtn));
  };
});
document.querySelectorAll('.build-item').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.build-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buildKind = btn.dataset.build;
    const s = buildKind === 'champ' ? 5.6 : buildKind === 'farm' ? 3.6 : (buildKind === 'scierie' || buildKind === 'entrepot' || buildKind === 'campmil' || buildKind === 'ecole' || buildKind === 'taverne' || buildKind === 'grange') ? 3.6 : (buildKind === 'atelier' || buildKind === 'chasse' || buildKind === 'fumoir' || buildKind === 'moulin' || buildKind === 'couture' || buildKind === 'citerne' || buildKind === 'cloture' || buildKind === 'sniper' || buildKind === 'grenade' || buildKind === 'barbeles' || buildKind === 'fosse' || buildKind === 'poulailler' || buildKind === 'canard' || buildKind === 'oies' || buildKind === 'clapier' || buildKind === 'chevrerie') ? 3.0 : 2.1;
    ghostMesh.scale.set(s / 2.2, 1, s / 2.2);
  };
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setBuildMode(false);
    setMoveMode(false);
    setDemoMode(false);
    const insp = document.getElementById('inspector');
    if (insp) insp.style.display = 'none';
    return;
  }
  if (!buildMode && !moveMode) return;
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
  if (!buildMode && !(moveMode && movingRef)) return;
  const r = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObject(buildGround)[0];
  if (!hit) { ghostMesh.visible = false; buildGhostPos = null; return; }
  const x = snapVal(hit.point.x);
  const z = snapVal(hit.point.z);
  buildGhostPos = { x, z };
  const movingKind = (moveMode && movingRef) ? movingKindForPlace() : buildKind;
  buildValid = canPlaceAt(x, z, movingKind, movingRef?.kind === 'custom' ? movingRef.id : null, movingPos());
  // Aperçu de pose : pour les chemins/dalles/routes, un simple carré PLAT au
  // sol — le gros cube en fil de fer ressemblait à un objet posé dans le
  // village (Laurent l'a photographié deux fois comme une « incohérence »).
  const flatGhost = movingKind === 'chemin' || movingKind === 'dalle' || movingKind === 'road';
  ghostMesh.scale.y = flatGhost ? 0.08 : 1;
  ghostMesh.position.set(x, flatGhost ? 0.06 : 0.7, z);
  ghostMesh.rotation.y = buildRotY;
  ghostMat.color.setHex(buildValid ? 0x4dff88 : 0xff4d4d);
  ghostMesh.visible = true;
});

// Quand la souris sort du jeu (pour écrire un message, faire une capture…),
// l'aperçu de pose disparaît : avant, le cube restait figé au milieu du
// village et ressemblait à un objet oublié.
renderer.domElement.addEventListener('pointerleave', () => { ghostMesh.visible = false; buildGhostPos = null; });

renderer.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
renderer.domElement.addEventListener('pointerup', e => {
  if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
  const r = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  if (moveMode) {
    if (movingRef) {
      if (!buildGhostPos || !buildValid) { addLog('Camp', 'Emplacement invalide pour cet élément.'); return; }
      const { x, z } = buildGhostPos;
      let label = 'Bâtiment';
      if (movingRef.kind === 'custom') {
        const b = S.customBuildings.find(v => v.id === movingRef.id);
        if (b) { b.x = x; b.z = z; b.movedAt = Date.now(); rebuildCustomBuildings(); label = BUILD_COSTS[b.kind].label; }
      } else if (movingRef.kind === 'house') { houseGroup.position.set(x, 0, z); S.basePos.house = { x, z }; label = MOVABLE_LABELS.house; }
      else if (movingRef.kind === 'armory') { armoryGroup.position.set(x, 0, z); S.basePos.armory = { x, z }; label = MOVABLE_LABELS.armory; }
      else if (movingRef.kind === 'farm') { farmGroup.position.set(x, 0, z); S.basePos.farm = { x, z }; label = MOVABLE_LABELS.farm; }
      else if (movingRef.kind === 'plot') { const pm = plotMeshes[movingRef.idx]; if (pm) { pm.g.position.set(x, 0, z); S.plots[movingRef.idx].x = x; S.plots[movingRef.idx].z = z; } label = MOVABLE_LABELS.plot; }
      else if (movingRef.kind === 'turret') { const t = turrets[movingRef.idx]; if (t) { t.g.position.set(x, 0, z); S.basePos['turret' + movingRef.idx] = { x, z }; } label = MOVABLE_LABELS.turret; }
      save();
      addLog('Camp', `${label} déplacé.`);
      movingRef = null;
      ghostMesh.visible = false;
      buildGhostPos = null;
      return;
    }
    const hitsM = raycaster.intersectObjects(pickables, true);
    const hitM = hitsM.find(h => ['custom', 'house', 'armory', 'farm', 'plot', 'turret'].includes(h.object.userData.kind));
    if (hitM) {
      const ud = hitM.object.userData;
      if (ud.kind === 'custom') movingRef = { kind: 'custom', id: ud.id };
      else if (ud.kind === 'plot' || ud.kind === 'turret') movingRef = { kind: ud.kind, idx: ud.idx ?? ud.extra?.idx ?? 0 };
      else movingRef = { kind: ud.kind };
      const customKind = movingRef.kind === 'custom' ? S.customBuildings.find(b => b.id === movingRef.id)?.kind : null;
      const s = (movingRef.kind === 'champ' || customKind === 'champ') ? 5.6 : (movingRef.kind === 'farm' || customKind === 'farm') ? 3.6 : (movingRef.kind === 'scierie' || customKind === 'scierie' || movingRef.kind === 'entrepot' || customKind === 'entrepot' || movingRef.kind === 'campmil' || customKind === 'campmil' || movingRef.kind === 'ecole' || customKind === 'ecole') ? 3.6 : (movingRef.kind === 'atelier' || customKind === 'atelier' || movingRef.kind === 'chasse' || customKind === 'chasse' || movingRef.kind === 'fumoir' || customKind === 'fumoir' || movingRef.kind === 'moulin' || customKind === 'moulin' || movingRef.kind === 'couture' || customKind === 'couture' || movingRef.kind === 'taverne' || customKind === 'taverne') ? 3.0 : movingRef.kind === 'house' ? 4.4 : movingRef.kind === 'armory' ? 3.4 : 2.1;
      ghostMesh.scale.set(s / 2.2, 1, s / 2.2);
      ghostMesh.visible = true;
      const label = movingRef.kind === 'custom' ? (BUILD_COSTS[customKind]?.label || 'Bâtiment') : MOVABLE_LABELS[movingRef.kind];
      addLog('Camp', `${label} pris : clique où le reposer.`);
    }
    return;
  }

  if (buildMode) {
    if (!buildGhostPos || !buildValid) {
      addLog('Création', 'Emplacement invalide ou hors du camp.');
      return;
    }
    const cost = BUILD_COSTS[buildKind];
    if (S.gold < cost.gold || S.scrap < cost.scrap || S.wood < (cost.wood || 0) || (S.stone || 0) < (cost.stone || 0)) {
      addLog('Création', `Ressources insuffisantes (${cost.gold}🪙, ${cost.scrap}⚙️${cost.wood ? `, ${cost.wood}🪵` : ''}${cost.stone ? `, ${cost.stone}🪨` : ''}).`);
      return;
    }
    S.gold -= cost.gold;
    S.scrap -= cost.scrap;
    S.wood -= (cost.wood || 0);
    S.stone = (S.stone || 0) - (cost.stone || 0);
    const item = {
      id: `${buildKind}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      kind: buildKind,
      x: buildGhostPos.x,
      z: buildGhostPos.z,
      rotY: buildRotY,
      state: (buildKind === 'chemin' || buildKind === 'dalle') ? 'active' : 'building',
      progress: 0.1,
      buildP: 0,
      buildDur: buildDurationNew(cost),
      crop: buildKind === 'plot' ? (chooseCropAuto() || 'salades') : 'salades',
      level: 1,
    };
    S.customBuildings.push(item);
    buildCustomVisual(item);
    save();
    if (item.state === 'active') { addLog('Création', `🛤️ ${cost.label} posé (-${cost.gold}🪙${cost.stone ? `, -${cost.stone}🪨` : ''}).`); return; }
    addLog('Création', `🏗️ Chantier lancé : ${cost.label} se construit (environ ${item.buildDur} s, plus vite avec un Constructeur dessus) (-${cost.gold}🪙${cost.scrap ? `, -${cost.scrap}⚙️` : ''}${cost.wood ? `, -${cost.wood}🪵` : ''}).`);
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
  if (demoMode && hits.length && hits[0].object.userData.kind === 'custom') {
    const b = S.customBuildings.find(x => x.id === hits[0].object.userData.id);
    if (b) { demolishCustom(b); return; }
  }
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
  showInspector();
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
    row.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:4px 6px;border-radius:6px;';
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
      questProgress('sellGold', qty * sellPrice(k));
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

  renderShopSection(acts);
}

function shopPrice(kind) {
  const base = kind === 'scrap' ? (S.shop?.scrapPrice || 10) : 3;
  return Math.max(1, Math.round(base * (hasMarket() ? 1 : 1.3)));
}
function rollShop() {
  S.shop = { day: S.day, scrapStock: 100, woodStock: 200, scrapPrice: 8 + Math.floor(Math.random() * 7) };
}
function renderShopSection(acts) {
  if (!S.shop || S.shop.day !== S.day) rollShop();
  const head = document.createElement('div');
  head.style.cssText = 'width:100%;font-size:12px;font-weight:800;color:#8a5a12;padding:4px 2px;';
  head.textContent = `🛒 Acheter — arrivage du jour : ferraille à ${shopPrice('scrap')}🪙/u ${hasMarket() ? '(prix Marché)' : '(marchand ambulant, +30 % — construis un Marché !)'} • Stock du marchand : ${S.shop.scrapStock}⚙️, ${S.shop.woodStock}🪵 (renouvelé chaque jour)`;
  acts.appendChild(head);

  [['scrap', '⚙️ Ferraille', S.shop.scrapStock], ['wood', '🪵 Bois', S.shop.woodStock]].forEach(([kind, label, stockLeft]) => {
    const row = document.createElement('div');
    row.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:4px 6px;border-radius:6px;';
    const name = document.createElement('span');
    name.style.fontSize = '11px';
    name.textContent = `${label} — ${shopPrice(kind)}🪙/u (reste ${stockLeft})`;
    row.appendChild(name);
    const btns = document.createElement('div');
    btns.style.cssText = 'display:flex;gap:4px;';
    [1, 10, 50].forEach(qty => {
      const b = document.createElement('button');
      b.className = 'btn'; b.style.cssText = 'padding:3px 6px;font-size:10px;'; b.textContent = `×${qty}`;
      b.onclick = () => {
        const price = shopPrice(kind);
        const left = kind === 'scrap' ? S.shop.scrapStock : S.shop.woodStock;
        const can = Math.min(qty, left, Math.floor(S.gold / price));
        if (can <= 0) return;
        S.gold -= can * price;
        if (kind === 'scrap') { S.scrap += can; S.shop.scrapStock -= can; } else { S.wood = (S.wood || 0) + can; S.shop.woodStock -= can; }
        save();
        addLog('Marché', `Achat : ${can} × ${label} (${can * price}🪙)`);
        openGrenierInspector();
      };
      btns.appendChild(b);
    });
    row.appendChild(btns);
    acts.appendChild(row);
  });

  const seedBuyRow = document.createElement('div');
  seedBuyRow.style.cssText = 'width:100%;display:flex;gap:4px;flex-wrap:wrap;align-items:center;';
  const seedLbl = document.createElement('span');
  seedLbl.style.fontSize = '11px';
  seedLbl.textContent = '🌱 Graines (5🪙) :';
  seedBuyRow.appendChild(seedLbl);
  Object.entries(CROPS).forEach(([k, c]) => {
    if (k === 'salades') return;
    const b = document.createElement('button');
    b.className = 'btn'; b.style.cssText = 'padding:3px 6px;font-size:10px;';
    b.textContent = `${c.icon} +1`;
    b.title = `Acheter une graine de ${c.label} (5🪙)`;
    b.onclick = () => {
      if (S.gold < 5) return;
      S.gold -= 5;
      S.seeds[k] = (S.seeds[k] || 0) + 1;
      save();
      openGrenierInspector();
    };
    seedBuyRow.appendChild(b);
  });
  acts.appendChild(seedBuyRow);
}

function openTeamInspector() {
  showInspector();
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  title.textContent = '👥 Gestion des habitants';
  desc.textContent = `🛏️ Lits : ${S.survivors.length}/${bedCapacity()} (améliore la Maison pour en ajouter) • 🍽️ Nourriture : ${foodPoints()} pts • 😊 Moral moyen : ${Math.round(avgMorale())}% • Les habitants mangent, travaillent et progressent tout seuls ; à toi de choisir leur métier.`;
  acts.innerHTML = '';

  if (S.pendingArrival) {
    const row = document.createElement('div');
    row.style.cssText = 'width:100%;display:flex;flex-direction:column;gap:5px;background:rgba(80,60,20,.92);border:1px solid #d9822b;padding:6px;border-radius:6px;';
    const t = document.createElement('span');
    t.style.fontSize = '12px';
    t.textContent = `🚶 ${S.pendingArrival.name} demande à rejoindre le village (lit libre : ${S.survivors.length}/${bedCapacity()})`;
    row.appendChild(t);
    const btns = document.createElement('div');
    btns.style.cssText = 'display:flex;gap:4px;';
    const acc = document.createElement('button');
    acc.className = 'btn btn-g'; acc.style.cssText = 'padding:4px 8px;font-size:11px;'; acc.textContent = '✅ Accepter';
    acc.onclick = () => {
      const p = S.pendingArrival;
      S.survivors.push({ id: 'arr' + Date.now(), name: p.name, role: 'garden', modelIdx: p.modelIdx, ...freshSurvivorStats(), hunger: 30, morale: 70 });
      S.pendingArrival = null;
      S.lastArrivalDay = S.day;
      buildSurvivors();
      ensureWorkforce();
      save();
      addLog('Village', `🎉 ${p.name} rejoint le village comme Fermier ! Assigne-lui un métier dans l'onglet Habitants.`);
      openTeamInspector();
    };
    const ref = document.createElement('button');
    ref.className = 'btn btn-r'; ref.style.cssText = 'padding:4px 8px;font-size:11px;'; ref.textContent = '❌ Refuser';
    ref.onclick = () => {
      addLog('Village', `${S.pendingArrival.name} repart dans la nature...`);
      S.pendingArrival = null;
      S.lastArrivalDay = S.day;
      save();
      openTeamInspector();
    };
    btns.appendChild(acc); btns.appendChild(ref);
    row.appendChild(btns);
    acts.appendChild(row);
  }

  S.survivors.forEach(sv => {
    const row = document.createElement('div');
    row.style.cssText = 'width:100%;display:flex;flex-direction:column;gap:4px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;';
    const head = document.createElement('span');
    head.style.fontSize = '11px';
    const adult = !sv.stage || sv.stage === 'adulte';
    head.innerHTML = `<strong>${sv.name}</strong> — ${adult ? `${ROLE_LABELS[sv.role]} • Niv. ${sv.level || 1}/10 (XP ${Math.floor(sv.xp || 0)}/${xpNext(sv)})` : (sv.stage === 'bebe' ? '🍼 Bébé' : '🧒 Enfant')} • 🍽️ Faim ${Math.round(sv.hunger ?? 0)}% • 😊 Moral ${Math.round(sv.morale ?? 0)}% • ❤️ Santé ${Math.round(sv.health ?? 100)}%${adult && (sv.health ?? 100) <= 25 ? ' • 🩹 Blessé : au repos' : ''}${sv.partnerId ? ` • 💕 En couple avec ${(S.survivors.find(x => x.id === sv.partnerId) || {}).name || '?'}` : ''}${sv.parents ? ` • 👨‍👩‍👧 Enfant de ${sv.parents[0]} et ${sv.parents[1]}` : ''}${sv.stage === 'enfant' && (sv.schoolDays || 0) > 0 ? ` • 🎓 ${sv.schoolDays} j d'école` : ''}`;
    row.appendChild(head);

    if (adult) {
      const btns = document.createElement('div');
      btns.style.cssText = 'display:flex;gap:3px;flex-wrap:wrap;';
      ROLES.forEach(role => {
        const b = document.createElement('button');
        b.className = `btn ${sv.role === role ? 'btn-g' : ''}`;
        b.style.cssText = `padding:3px 5px;font-size:11px;opacity:${sv.role === role ? '1' : '0.55'};`;
        b.textContent = ROLE_ICONS[role];
        b.title = ROLE_LABELS[role];
        b.onclick = () => {
          if (!S.roleLocks) S.roleLocks = {};
          const wasLastHolder = (sv.role === 'lumberjack' || sv.role === 'scavenger') && role !== sv.role && !S.survivors.some(o => o !== sv && o.role === sv.role && (!o.stage || o.stage === 'adulte'));
          if (wasLastHolder) S.roleLocks[sv.role] = true;
          if (role === 'lumberjack' || role === 'scavenger') delete S.roleLocks[role];
          sv.role = role;
          buildSurvivors();
          save();
          addLog('Équipe', `${sv.name} → ${ROLE_LABELS[role]}`);
          openTeamInspector();
        };
        btns.appendChild(b);
      });
      row.appendChild(btns);
    }
    acts.appendChild(row);
  });
}

function showInspector() {
  const el = document.getElementById('inspector');
  if (el) el.style.display = 'block';
}

function defensePower() {
  let p = (S.palissade?.level || 1) * 10;
  p += turrets.length * (10 + S.turretLv * 8);
  p += S.customBuildings.filter(b => b.kind === 'turret').length * (10 + S.turretLv * 8);
  p += S.customBuildings.filter(b => b.kind === 'watchtower').length * (6 + S.turretLv * 3);
  p += (S.dogs || []).reduce((a, d) => a + (DOG_STAGES[d.stage]?.dps || 0), 0);
  p += S.survivors.filter(s => s.role === 'guard' && (!s.stage || s.stage === 'adulte')).length * 15;
  return Math.round(p);
}

function villageLevel() {
  return 1 + Object.values(S.village || {}).filter(Boolean).length;
}

function openTutorialInspector() {
  showInspector();
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  acts.innerHTML = '';
  title.textContent = '❓ Tutoriel — bienvenue à Zombie Homestead';
  desc.textContent = '🎯 But : fais grandir ton village et survive aux attaques de zombies qui tombent TOUTES LES 3 HEURES (1h, 4h, 7h, 10h, 13h, 16h, 19h, 22h — heure réelle). Entre deux attaques, répare et améliore tes défenses ! 🏗️ Mode Création pour construire, ✥ Déplacer pour tout réorganiser (même la Maison et les parcelles d\'origine). 🌱 Tes habitants travaillent tout seuls selon leur métier (onglet Habitants) : plante, récolte, nourris-les via le Grenier. 💧 Puise l\'eau à la rivière, purifie-la, produis de l\'électricité (panneaux le jour, éoliennes et batteries la nuit). 🖱️ Caméra : glisser pour pivoter, molette pour zoomer, ZQSD/flèches pour se déplacer, double-clic pour centrer. 🗺️ Agrandis le village avec les lots de terrain (onglet Village). Bonne survie !';
  acts.appendChild(mkBtn('💡 Voir le Conseiller', () => openAdvisorInspector()));
  acts.appendChild(mkBtn('📋 Tableau de bord', () => openDashboardInspector()));
}

function openDashboardInspector() {
  showInspector();
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  acts.innerHTML = '';
  title.textContent = '📋 Tableau de bord';
  const nextIn = Math.max(0, Math.round((nextAttackMoment() - new Date()) / 60000));
  desc.textContent = `Jour ${S.day} • 🧟 Vague ${S.wave} • ⏳ Prochaine attaque dans ${Math.floor(nextIn / 60)} h ${String(nextIn % 60).padStart(2, '0')} • 👥 ${S.survivors.length} habitants • 🛡️ ${Math.round(S.def)}/${maxDef()} PV • 🪙 ${Math.floor(S.gold)} • ⚙️ ${Math.floor(S.scrap)} • 🪵 ${Math.floor(S.wood || 0)}`;
  acts.appendChild(mkBtn('🧺 Grenier', () => openGrenierInspector()));
  acts.appendChild(mkBtn('👥 Habitants', () => openTeamInspector()));
  acts.appendChild(mkBtn('🏡 Village & lots', () => openVillageInspector()));
  acts.appendChild(mkBtn('💡 Conseiller', () => openAdvisorInspector()));
}

function openInspector(d) {
  showInspector();
  const title = document.getElementById('inspTitle');
  const desc = document.getElementById('inspDesc');
  const acts = document.getElementById('inspActions');
  acts.innerHTML = '';

  if (d.kind === 'survivor') {
    const sv = S.survivors.find(x => x.id === d.id);
    if (!sv) return;
    title.textContent = `Habitant : ${sv.name}`;
    const adult = !sv.stage || sv.stage === 'adulte';
    desc.textContent = adult
      ? `${ROLE_LABELS[sv.role]} • Niv. ${sv.level || 1}/10 (XP ${Math.floor(sv.xp || 0)}/${xpNext(sv)}) • 🍽️ Faim ${Math.round(sv.hunger ?? 0)}% • 😊 Moral ${Math.round(sv.morale ?? 0)}% • ❤️ Santé ${Math.round(sv.health ?? 100)}%${(sv.health ?? 100) <= 25 ? ' • 🩹 Blessé : il se repose près de la maison' : ''}`
      : sv.stage === 'bebe' ? `🍼 Bébé du village (enfant dans ${Math.max(0, 2 - (sv.ageDays || 0))} jour(s)) • 🍽️ Faim ${Math.round(sv.hunger ?? 0)}% • 😊 Moral ${Math.round(sv.morale ?? 0)}% • ❤️ Santé ${Math.round(sv.health ?? 100)}%`
      : `🧒 Enfant du village (adulte dans ${Math.max(0, 3 - (sv.ageDays || 0))} jour(s)) • 🍽️ Faim ${Math.round(sv.hunger ?? 0)}% • 😊 Moral ${Math.round(sv.morale ?? 0)}% • ❤️ Santé ${Math.round(sv.health ?? 100)}%`;
    if (adult) {
      ROLES.forEach(role => {
        acts.appendChild(mkBtn(ROLE_LABELS[role], () => {
          sv.role = role;
          updateSurvivorBadge(sv);
          save();
          addLog('Équipe', `${sv.name} assigné : ${ROLE_LABELS[role]}`);
          openInspector(d);
        }, sv.role === role ? 'btn-g' : ''));
      });
    }
  } else if (d.kind === 'lot') {
    // Fiche d'un lot, ouverte en cliquant son sol sur le terrain ou sur la minicarte.
    const def = LOT_DEFS.find(x => x.id === d.lotId);
    if (!def) return;
    const owned = lotState(def.id);
    title.textContent = `🗺️ Lot — ${def.name}`;
    if (!owned) {
      const unlocked = lotReqMet(def);
      desc.textContent = def.id === 'rive' && !S.bridge
        ? `De l'autre côté de la rivière : construis d'abord le 🌉 Pont (onglet Village, 200🪙 et 40🪵) pour pouvoir acheter ce lot (${def.price}🪙). Une fois défriché : +25 PV max de palissade et un nouveau terrain à construire.`
        : unlocked
          ? `Ce lot touche ton village : tu peux l'acheter pour ${def.price}🪙. Ton Bûcheron le défrichera en priorité, la palissade s'étendra autour (+25 PV max), et ses lots voisins deviendront achetables à leur tour.`
          : `🔒 Ce lot ne touche pas encore ton village : achète d'abord un de ses lots voisins pour le débloquer. Prix : ${def.price}🪙.`;
      if (unlocked) acts.appendChild(mkBtn(`Acheter ce lot (${def.price}🪙)`, () => { buyLot(def); openInspector(d); }, 'btn-g'));
    } else if (owned.state === 'clearing') {
      desc.textContent = `⛏️ Défrichage en cours : ${Math.floor(owned.progress || 0)}% — ton Bûcheron y travaille en priorité, les autres métiers donnent un coup de main. Ensuite : palissade étendue (+25 PV max) et terrain constructible.`;
    } else {
      desc.textContent = `✅ Lot défriché et constructible ! Ouvre le 🏗️ Mode Création et clique sur ce terrain pour y poser des bâtiments. La palissade l'entoure (+25 PV max).`;
    }
  } else if (d.kind === 'custom') {
    const b = S.customBuildings.find(x => x.id === d.id);
    if (!b) return;
    const cost = BUILD_COSTS[b.kind];
    title.textContent = `${cost.label} Niv.${b.level || 1} (ajouté)`;
    if (b.kind === 'plot') {
      const c = CROPS[b.crop] || CROPS.salades;
      desc.textContent = b.state === 'ready' ? `${c.icon} ${c.label} mûre(s) !` : `${c.icon} ${c.label} — Croissance ${Math.round((b.progress || 0) * 100)}%`;
      if (b.state === 'ready') {
        acts.appendChild(mkBtn(`Récolter (+${Math.round(c.yield * (1 + 0.2 * (bLevel(b) - 1)))} ${c.icon} au Grenier)`, () => {
          S.stock[b.crop] = (S.stock[b.crop] || 0) + Math.round(c.yield * (1 + 0.2 * (bLevel(b) - 1)));
          S.seeds[b.crop] = (S.seeds[b.crop] || 0) + 1;
          questProgress('harvest', 1);
          let crop = chooseCropAuto() || b.crop;
          b.crop = crop;
          if ((S.seeds[crop] || 0) > 0) S.seeds[crop]--; else if ((S.seeds.salades || 0) > 0) { crop = 'salades'; b.crop = crop; S.seeds.salades--; }
          b.state = 'growing'; b.progress = 0.02; save(); openInspector(d);
        }, 'btn-g'));
      }
    } else if (b.kind === 'farm') {
      desc.textContent = `Production annexe • Cycle ${Math.round((b.progress || 0) * 100)}% (donne des 🥚 Œufs)`;
    } else if (b.kind === 'champ') {
      const cap = pastureCapacity();
      const used = bigAnimalCount();
      const f2 = S.farm;
      desc.textContent = `🐴 Grand champ d'élevage : les gros animaux vivent ici, au large — l'enclos de base ne garde que les poules et les petits animaux. Tes champs accueillent ${used}/${cap} gros animaux (chaque Grand Champ : 6 places, +2 par niveau). Ils continuent de produire normalement (laine, lait, viande, fumier) et de manger au Grenier.`;
      acts.appendChild(mkBtn('+ Mouton (30🪙) 🧶🥛', () => { if (S.gold < 30 || bigAnimalCount() >= pastureCapacity()) return; S.gold -= 30; f2.sheep++; save(); rebuildAnimalsVisual(); openInspector(d); }));
      acts.appendChild(mkBtn('+ Cochon (55🪙) 🍖', () => { if (S.gold < 55 || bigAnimalCount() >= pastureCapacity()) return; S.gold -= 55; f2.pigs++; save(); rebuildAnimalsVisual(); openInspector(d); }));
      acts.appendChild(mkBtn('+ Vache (95🪙, 5⚙️) 🥛', () => { if (S.gold < 95 || S.scrap < 5 || bigAnimalCount() >= pastureCapacity()) return; S.gold -= 95; S.scrap -= 5; f2.cows++; save(); rebuildAnimalsVisual(); openInspector(d); }));
      acts.appendChild(mkBtn('+ Cheval (120🪙, 8⚙️) 💩', () => { if (S.gold < 120 || S.scrap < 8 || bigAnimalCount() >= pastureCapacity()) return; S.gold -= 120; S.scrap -= 8; f2.horses++; save(); rebuildAnimalsVisual(); openInspector(d); }));
    } else if (b.kind === 'poulailler') {
      const cap = smallSpeciesCap('poulailler'), n = S.farm.chickens || 0;
      desc.textContent = `🐔 Poulailler : tes poules vivent ICI, bien visibles dans leur parcours — elles picorent, se promènent et pondent des 🥚 Œufs (elles mangent blé/maïs au Grenier). ${n} poule(s) au village, ${cap} place(s) dans tes poulaillers. Sans poulailler, les poules restent à l'enclos de base.`;
      acts.appendChild(mkBtn('+ Poule (25🪙) 🥚', () => { if (S.gold < 25 || (S.farm.chickens || 0) >= smallSpeciesCap('poulailler')) return; S.gold -= 25; S.farm.chickens = (S.farm.chickens || 0) + 1; save(); rebuildAnimalsVisual(); openInspector(d); addLog('Élevage', '🐔 Une poule rejoint le poulailler !'); }));
    } else if (b.kind === 'canard') {
      const cap = smallSpeciesCap('canard'), n = S.farm.ducks || 0;
      desc.textContent = `🦆 Enclos à canards : une petite mare, un abri, et tes canards qui barbotent et se promènent — ils pondent des 🥚 Œufs (ils mangent du blé au Grenier). ${n} canard(s), ${cap} place(s).`;
      acts.appendChild(mkBtn('+ Canard (35🪙) 🥚', () => { if (S.gold < 35 || (S.farm.ducks || 0) >= smallSpeciesCap('canard')) return; S.gold -= 35; S.farm.ducks = (S.farm.ducks || 0) + 1; save(); rebuildAnimalsVisual(); openInspector(d); addLog('Élevage', '🦆 Un canard rejoint la mare !'); }));
    } else if (b.kind === 'oies') {
      const cap = smallSpeciesCap('oies'), n = S.farm.geese || 0;
      desc.textContent = `🪿 Enclos à oies : grandes, blanches et bruyantes — tes oies se promènent fièrement, pondent des 🥚 Œufs et donnent parfois de la 🍖 Viande (elles mangent de l'orge au Grenier). ${n} oie(s), ${cap} place(s).`;
      acts.appendChild(mkBtn('+ Oie (45🪙) 🥚', () => { if (S.gold < 45 || (S.farm.geese || 0) >= smallSpeciesCap('oies')) return; S.gold -= 45; S.farm.geese = (S.farm.geese || 0) + 1; save(); rebuildAnimalsVisual(); openInspector(d); addLog('Élevage', '🪿 Une oie rejoint l’enclos !'); }));
    } else if (b.kind === 'clapier') {
      const cap = smallSpeciesCap('clapier'), n = S.farm.rabbits || 0;
      desc.textContent = `🐰 Clapier à lapins : des huttes, de la paille, et tes lapins qui sautillent partout — ils donnent de la 🍖 Viande et parfois du 🧥 Cuir (ils mangent des carottes). Et ils se reproduisent tout seuls quand il y a de la place ! ${n} lapin(s), ${cap} place(s).`;
      acts.appendChild(mkBtn('+ Lapin (20🪙) 🍖', () => { if (S.gold < 20 || (S.farm.rabbits || 0) >= smallSpeciesCap('clapier')) return; S.gold -= 20; S.farm.rabbits = (S.farm.rabbits || 0) + 1; save(); rebuildAnimalsVisual(); openInspector(d); addLog('Élevage', '🐰 Un lapin rejoint le clapier !'); }));
    } else if (b.kind === 'pigeonnier') {
      const cap = smallSpeciesCap('pigeonnier'), n = S.farm.pigeons || 0;
      desc.textContent = `🕊️ Pigeonnier : la tour aux trous — une partie de tes pigeons se perche dessus, les autres roucoulent au sol. Ils donnent de la 🍖 Viande fine (ils mangent du maïs au Grenier). ${n} pigeon(s), ${cap} place(s).`;
      acts.appendChild(mkBtn('+ Pigeon (15🪙) 🍖', () => { if (S.gold < 15 || (S.farm.pigeons || 0) >= smallSpeciesCap('pigeonnier')) return; S.gold -= 15; S.farm.pigeons = (S.farm.pigeons || 0) + 1; save(); rebuildAnimalsVisual(); openInspector(d); addLog('Élevage', '🕊️ Un pigeon rejoint le pigeonnier !'); }));
    } else if (b.kind === 'chevrerie') {
      const cap = smallSpeciesCap('chevrerie'), n = S.farm.goats || 0;
      desc.textContent = `🐐 Chèvrerie : abri ouvert, râtelier de foin, et tes chèvres qui broutent et gambadent — elles donnent du 🥛 Lait (elles mangent de l'orge au Grenier). ${n} chèvre(s), ${cap} place(s).`;
      acts.appendChild(mkBtn('+ Chèvre (60🪙) 🥛', () => { if (S.gold < 60 || (S.farm.goats || 0) >= smallSpeciesCap('chevrerie')) return; S.gold -= 60; S.farm.goats = (S.farm.goats || 0) + 1; save(); rebuildAnimalsVisual(); openInspector(d); addLog('Élevage', '🐐 Une chèvre rejoint la chèvrerie !'); }));
    } else if (b.kind === 'market') {
      desc.textContent = 'Ton étal de marché : les ventes du Grenier se font au plein prix, et le Marchand (métier) ajoutera +25 %. Le Marchand vend aussi TOUT SEUL les surplus du Grenier (petites quantités, toutes les ~15 s) en gardant toujours les réserves : nourriture du village, nourriture des animaux et ingrédients. Il ne vendra jamais de quoi affamer le camp.';
      acts.appendChild(mkBtn('🧺 Ouvrir le Grenier (vendre)', () => { openGrenierInspector(); }, 'btn-g'));
    } else if (b.kind === 'bakery') {
      desc.textContent = `Four en marche : 3 🌾 Blé → 2 🍞 Pain. Stock de blé : ${S.stock.ble || 0} • Pains au Grenier : ${S.stock.pain || 0}${S.survivors.some(sv => sv.role === 'baker' && (!sv.stage || sv.stage === 'adulte')) ? ' • Un Boulanger fait tourner le four 3× plus vite.' : ''}`;
    } else if (b.kind === 'scierie') {
      desc.textContent = `La scie débite le bois du village : 2 🪵 Bois → 1 Planche (vendue 9🪙 au Grenier, bien plus cher que le bois brut). Bois dispo : ${Math.floor(S.wood || 0)} • Planches au Grenier : ${S.stock.planches || 0} • Cycle ${Math.round((b.progress || 0) * 100)}%${S.survivors.some(sv => sv.role === 'scieur' && (!sv.stage || sv.stage === 'adulte')) ? ' • Un Scieur fait tourner la scie 3× plus vite.' : ' • ⚠️ Aucun Scieur assigné (il sera nommé tout seul au prochain matin).'}`;
    } else if (b.kind === 'atelier') {
      desc.textContent = `Le Maçon y taille la pierre du village : 2 🪨 Pierre → 1 🧱 Bloc de pierre (vendu 12🪙). Pierre dispo : ${S.stone || 0} (les Bûcherons et le Carrier en rapportent en cassant les rochers) • Blocs au Grenier : ${S.stock.blocs || 0} • Cycle ${Math.round((b.progress || 0) * 100)}%${S.survivors.some(sv => sv.role === 'macon' && (!sv.stage || sv.stage === 'adulte')) ? ' • Un Maçon taille 3× plus vite.' : ' • ⚠️ Aucun Maçon assigné (il sera nommé tout seul au prochain matin).'}`;
    } else if (b.kind === 'entrepot') {
      desc.textContent = `La logistique du village : +10 % sur TOUS les prix de vente du Grenier, et le Marchand écoule jusqu'à 9 articles par voyage au lieu de 4.${S.survivors.some(sv => sv.role === 'logisticien' && (!sv.stage || sv.stage === 'adulte')) ? ' Un Logisticien y travaille : le Marchand vend deux fois plus souvent.' : ' ⚠️ Aucun Logisticien assigné (il sera nommé tout seul au prochain matin).'}`;
    } else if (b.kind === 'campmil') {
      const nbG = S.survivors.filter(sv => sv.role === 'guard' && (!sv.stage || sv.stage === 'adulte')).length;
      desc.textContent = `Tes ${nbG} Guerrier(s) y sont entraînés comme des soldats : +50 % de dégâts, rondes plus rapides, et leurs patrouilles couvrent aussi tes lots défrichés. Sans ce camp, les gardes patrouillent déjà le camp — avec, ils deviennent une vraie armée.`;
    } else if (b.kind === 'ecole') {
      const kids = S.survivors.filter(sv => sv.stage === 'enfant');
      const hasTeacher = S.survivors.some(sv => sv.role === 'teacher' && (!sv.stage || sv.stage === 'adulte'));
      desc.textContent = `Les enfants du village y sont formés par un Enseignant : scolarisés au moins 2 jours, ils deviennent adultes directement au NIVEAU 2. Enfants en âge d'y aller : ${kids.length}${kids.length ? ` (${kids.map(k => `${k.name} : ${k.schoolDays || 0} j d'école`).join(', ')})` : ''}${hasTeacher ? ' • L\'Enseignant fait classe devant l\'école.' : ' • ⚠️ Aucun Enseignant assigné (il sera nommé tout seul au prochain matin).'}`;
    } else if (b.kind === 'chasse') {
      desc.textContent = `Le Chasseur du village y prépare ses expéditions : il part traquer le gibier en forêt et rapporte Viande 🍖 et Cuir 🧥 (vendu 15🪙) plus vite et en plus grande quantité. Attention, la chasse blesse parfois…${S.survivors.some(sv => sv.role === 'hunter' && (!sv.stage || sv.stage === 'adulte')) ? '' : ' • ⚠️ Aucun Chasseur assigné (il sera nommé tout seul au prochain matin).'}`;
    } else if (b.kind === 'fumoir') {
      desc.textContent = `On y fume la viande et le poisson du village : 1 🍖 Viande ou 1 🐟 Poisson → 1 🍢 Fumé maison (nourriture riche, vendue 26🪙). Fumés au Grenier : ${S.stock.fume || 0}${S.survivors.some(sv => sv.role === 'cook' && (!sv.stage || sv.stage === 'adulte')) ? ' • Un Cuisinier fait tourner le fumoir 3× plus vite.' : ''}`;
    } else if (b.kind === 'moulin') {
      desc.textContent = `Les ailes du moulin moulent le blé du village : 2 🌾 Blé → 1 🫙 Farine. Et ta Boulangerie préfère la farine : 2 🫙 Farine → 3 🍞 Pains (au lieu de 3 blés pour 2 pains) ! Farine au Grenier : ${S.stock.farine || 0}${S.survivors.some(sv => sv.role === 'baker' && (!sv.stage || sv.stage === 'adulte')) ? ' • Un Boulanger fait tourner le moulin 3× plus vite.' : ''}`;
    } else if (b.kind === 'couture') {
      desc.textContent = `On y transforme la laine des moutons en vêtements : 2 🧶 Laine → 1 👕 Vêtements (vendus 24🪙). Vêtements au Grenier : ${S.stock.vetements || 0}${S.survivors.some(sv => sv.role === 'tailor' && (!sv.stage || sv.stage === 'adulte')) ? ' • Un Couturier coud 3× plus vite.' : ' • ⚠️ Aucun Couturier assigné (il sera nommé tout seul au prochain matin).'}`;
    } else if (b.kind === 'taverne') {
      desc.textContent = `Le cœur social du village ! Chaque soir, les habitants s'y retrouvent : moral en hausse pour tout le monde, et les couples s'y forment beaucoup plus facilement 💕. La taverne consomme un peu de nourriture et d'orge (la bière !) chaque jour.`;
    } else if (b.kind === 'puits') {
      desc.textContent = `Un puits d'eau souterraine : il alimente le village en eau brute en continu, même sans pluie et sans aller à la rivière. Idéal en secours les jours secs. Pense au Purificateur pour la rendre potable.`;
    } else if (b.kind === 'sniper') { body = `<p>🎯 <b>Tour de sniper</b> (Niv.${b.level || 1}) — portée 45 m, un tir lent mais 26 dégâts : LA réponse aux Cracheurs qui restent loin, et elle entame les Costauds de très loin.</p>` + upgradeBtn(b); }
    else if (b.kind === 'grenade') { body = `<p>💥 <b>Tourelle lance-grenades</b> (Niv.${b.level || 1}) — portée 24 m, dégâts de zone dans un rayon de 3,5 m : parfaite contre les hordes serrées et les vagues de pleine lune.</p>` + upgradeBtn(b); }
    else if (b.kind === 'barbeles') { body = `<p>🌀 <b>Barbelés</b> (Niv.${b.level || 1}) — à poser DEVANT la palissade : les zombies qui traversent avancent 2× moins vite et perdent 2 PV/s. Les Coureurs détestent.</p>` + upgradeBtn(b); }
    else if (b.kind === 'fosse') { body = `<p>⚠️ <b>Fossé à pieux</b> (Niv.${b.level || 1}) — les zombies dedans avancent à 30 % de leur vitesse et perdent 6 PV/s. Idéal devant les portes et contre les Costauds.</p>` + upgradeBtn(b); }
    else if (b.kind === 'sirene') { body = `<p>🚨 <b>Sirène d'alerte</b> (Niv.${b.level || 1}) — les soirs de pleine lune, elle hurle dès le lancement de la vague : tes gardes frappent +10 % plus fort pendant toute l'attaque.</p>` + upgradeBtn(b); }
    else if (b.kind === 'grange') { body = `<p>🏚️ <b>Grange fermée</b> (Niv.${b.level || 1}) — la nuit, tout le bétail dort DEDANS, à l'abri : les loups repartent bredouilles. Elle débloque aussi le Chien de berger au Chenil.</p>` + upgradeBtn(b); }
  else if (b.kind === 'cloture') { body = `<p>⚡ <b>Clôture électrique</b> (Niv.${b.level || 1}) — 60 % de chances de repousser loups et sangliers d'une bonne décharge avant qu'ils n'attaquent l'élevage ou les parcelles.</p>` + upgradeBtn(b); }
  else if (b.kind === 'epouvantail') { body = `<p>🔔 <b>Épouvantail sonore</b> (Niv.${b.level || 1}) — ses boîtes de conserve font un vacarme d'enfer : 1 sanglier sur 2 détale au dernier moment, sans ravager la parcelle.</p>` + upgradeBtn(b); }
  else if (b.kind === 'citerne') { body = `<p>🛢️ <b>Grande Citerne</b> (Niv.${b.level || 1}) — +120 de capacité d'eau brute. LA réserve à remplir avant l'été (la soif) et l'hiver (la rivière gelée).</p>` + upgradeBtn(b); }
    else if (b.kind === 'radio') {
      desc.textContent = `La tour capte les appels des survivants des environs : les visiteurs frappent à ta porte plus souvent (+1 visiteur par jour) et plus vite (toutes les ~25 s au lieu de 45 s). C'est aussi le premier pas vers le commerce entre villages…`;
    } else if (b.kind === 'cuisine') {
      desc.textContent = `Un Cuisinier y prépare des repas : 1 🍖 Viande + 1 🥕 Carotte → 1 🍲 Repas (mangé en priorité, gros bonus de moral). Repas prêts : ${S.stock.repas || 0}${S.survivors.some(sv => sv.role === 'cook' && (!sv.stage || sv.stage === 'adulte')) ? '' : ' • ⚠️ Aucun Cuisinier assigné !'}`;
    } else if (b.kind === 'infirmary') {
      desc.textContent = `Les Soigneurs y soignent les blessés beaucoup plus vite. Santé moyenne du village : ${Math.round(S.survivors.reduce((t, sv) => t + (sv.health ?? 100), 0) / Math.max(1, S.survivors.length))}%${S.survivors.some(sv => sv.role === 'healer' && (!sv.stage || sv.stage === 'adulte')) ? '' : ' • ⚠️ Aucun Soigneur assigné !'}`;
    } else if (b.kind === 'chenil') {
      const byStage = st => S.dogs.filter(dg => dg.stage === st).length;
      desc.textContent = `🐶 Chiots : ${byStage('chiot')} • 🐕 Gardes : ${byStage('garde')} • 🐺 Combat : ${byStage('combat')} (places : ${S.dogs.length}/${dogCapacity()}) • Progression : chiot →(1 jour)→ chien de garde →(2 jours, 1 seul avec un Dresseur)→ chien de combat • Chaque chien mange 1 🍖 Viande par jour, prise automatiquement au Grenier${S.dogsHungry ? ' • ⚠️ AFFAMÉS : pas assez de viande, ils ne défendent pas !' : ''} • Un Dresseur donne +25 % de dégâts aux chiens.`;
      acts.appendChild(mkBtn('🐶 Adopter un chiot (40🪙)', () => {
        if (S.gold < 40 || S.dogs.length >= dogCapacity()) return;
        S.gold -= 40;
        S.dogs.push({ stage: 'chiot', ageDays: 0 });
        rebuildDogs(); save(); openInspector(d);
        addLog('Chenil', '🐶 Un chiot rejoint le village ! Nourri chaque jour (1 🍖), il deviendra chien de garde demain.');
      }, 'btn-g'));
    } else if (b.kind === 'watchtower') {
      desc.textContent = 'Un tireur posté en hauteur : il tire sur les zombies et chaque tour donne +15 % de dégâts à toutes tes défenses (max +45 %).';
    } else if (b.kind === 'traps') {
      desc.textContent = 'Des pointes au sol : les zombies qui marchent dessus prennent 12 dégâts (déclenchement toutes les 0,6 s). Place-les sur leur chemin, près de la palissade !';
    } else if (b.kind === 'spotlight') {
      desc.textContent = `La nuit réelle (19h-7h), les zombies éclairés avancent 18 % moins vite et tes défenses font +15 % de dégâts. Il consomme de l'électricité la nuit : sans courant, il s'éteint. ${spotlightNight ? '🔦 Actif en ce moment !' : 'Éteint (jour ou panne de courant).'}`;
    } else if (b.kind === 'reservoir') {
      desc.textContent = `Stocke l'eau : +40 de capacité (brute et potable). Actuel : 🌊 ${Math.floor(S.water?.brute || 0)} brute, 💧 ${Math.floor(S.water?.potable || 0)} potable / ${waterCap()}.`;
    } else if (b.kind === 'purificateur') {
      desc.textContent = `Transforme l'eau brute de la rivière en eau potable (environ 1 unité / 4 s, plus vite en montant de niveau). Sans eau potable, les habitants ont soif et perdent santé et moral.`;
    } else if (b.kind === 'recuperateur') {
      desc.textContent = `Collecte l'eau de pluie : beaucoup quand il pleut (météo Pluie), un filet le reste du temps. Météo du jour : ${weatherIcon()} ${S.weather}.`;
    } else if (b.kind === 'solaire') {
      desc.textContent = `Produit de l'électricité le jour réel (7h-19h) — et 0 la nuit, c'est la physique : les éoliennes et les batteries prennent le relais. Stock actuel : ⚡ ${Math.floor(S.energy?.stock || 0)}/${energyCap()}.`;
    } else if (b.kind === 'eolienne') {
      desc.textContent = `Produit jour et nuit selon la météo : Vent ≫ Pluie > Nuageux > Soleil. Météo du jour : ${weatherIcon()} ${S.weather}. Stock actuel : ⚡ ${Math.floor(S.energy?.stock || 0)}/${energyCap()}.`;
    } else if (b.kind === 'batterie') {
      desc.textContent = `Stocke l'électricité : +40 de capacité. Indispensable pour passer la nuit (projecteurs, Serre) quand les panneaux dorment. Stock actuel : ⚡ ${Math.floor(S.energy?.stock || 0)}/${energyCap()}.`;
    } else if (b.kind === 'road') {
      desc.textContent = 'Les habitants marchent 30 % plus vite quand ils sont sur une route. Aligne-les entre la maison, le potager, l\'élevage et tes bâtiments ! Déplaçable gratuitement avec le bouton ✥ Déplacer.';
    } else {
      desc.textContent = `Tourelle Niv.${S.turretLv} • Tire automatiquement.`;
    }
    if (b.state === 'building') {
      desc.textContent += ` 🏗️ En construction : ${Math.floor((b.buildP || 0) * 100)}% — regarde-le grandir ! Un Constructeur dessus accélère le chantier ×3.`;
    } else if (b.upgrading) {
      desc.textContent += ` 🔨 Amélioration vers le niveau ${b.upgrading} en cours : ${Math.floor((b.buildP || 0) * 100)}% — un Constructeur dessus accélère le chantier ×3.`;
    } else if ((b.level || 1) < 5) {
      const lv = b.level || 1;
      const uGold = Math.round(cost.gold * 0.8 * lv), uScrap = Math.round(cost.scrap * 0.8 * lv), uWood = Math.round((cost.wood || 0) * 0.8 * lv), uStone = Math.round((cost.stone || 0) * 0.8 * lv);
      acts.appendChild(mkBtn(`⬆️ Améliorer → Niv.${lv + 1} (${uGold}🪙${uScrap ? `, ${uScrap}⚙️` : ''}${uWood ? `, ${uWood}🪵` : ''}${uStone ? `, ${uStone}🪨` : ''}) • chantier ~${buildDurationUpgrade(lv + 1)}s`, () => {
        if (S.gold < uGold || S.scrap < uScrap || S.wood < uWood || (S.stone || 0) < uStone) return;
        S.gold -= uGold; S.scrap -= uScrap; S.wood -= uWood; S.stone = (S.stone || 0) - uStone;
        b.upgrading = lv + 1;
        b.buildP = 0;
        b.buildDur = buildDurationUpgrade(lv + 1);
        save(); openInspector(d);
        addLog('Camp', `🏗️ Chantier lancé : ${cost.label} vers le niveau ${lv + 1} — regarde l'échafaudage monter !`);
      }, 'btn-b'));
    }
    const rfB = refundOf(cost);
    acts.appendChild(mkBtn(`Retirer (+${rfB.g}🪙${rfB.s ? ` +${rfB.s}⚙️` : ''}${rfB.w ? ` +${rfB.w}🪵` : ''}${rfB.st ? ` +${rfB.st}🪨` : ''})`, () => {
      demolishCustom(b);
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
    desc.textContent = `🐔 ${f.chickens || 0} poules vivent ici (🥚 Œufs, mangent blé/maïs) — l'enclos ne garde que les petits animaux. 🐴 Gros animaux : ${bigAnimalCount()} (🐑 ${f.sheep} • 🐷 ${f.pigs} • 🐄 ${f.cows} • 🐎 ${f.horses}) dans tes Grands Champs : ${bigAnimalCount()}/${pastureCapacity()} places${pastureCapacity() === 0 ? ' — construis un 🐴 Grand Champ (Mode Création) pour les élever au large et en acheter d\'autres !' : ' — achète-les depuis la fiche d\'un Grand Champ.'}${f.alert ? ` • ⚠️ Il manque ${f.alert}` : ''}`;
    acts.appendChild(mkBtn('+ Poule (25🪙)', () => { if (S.gold < 25) return; S.gold -= 25; f.chickens = (f.chickens || 0) + 1; save(); openInspector(d); addLog('Élevage', 'Une poule rejoint l\'enclos : des œufs en vue !'); }));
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
    desc.textContent = `Améliore la défense ou agrandis la zone de construction. 🛏️ Lits : ${S.survivors.length}/${bedCapacity()} — chaque niveau de Maison ajoute 2 lits, et chaque 🏠 Cabane construite (Mode Création) aussi : +2 lits, +1 par niveau. 🛡️ Palissade Niv.${S.palissade?.level || 1} : ${Math.round(S.def)}/${maxDef()} PV.${S.houseUp ? ` 🔨 Amélioration de la Maison en cours : ${Math.floor((S.houseUp.p || 0) * 100)}% — un Constructeur dessus accélère le chantier ×3.` : ''}`;
    if (!S.houseUp) acts.appendChild(mkBtn(`Améliorer (${S.houseLv * 80}🪙, 10⚙️) • chantier ~${15 + (S.houseLv + 1) * 20}s`, () => {
      if (S.gold < S.houseLv * 80 || S.scrap < 10) return;
      S.gold -= S.houseLv * 80; S.scrap -= 10;
      S.houseUp = { p: 0, dur: 15 + (S.houseLv + 1) * 20 };
      save(); openInspector(d);
      addLog('Camp', `🏗️ Chantier lancé : la Maison passe niveau ${S.houseLv + 1} — regarde l'échafaudage autour !`);
    }));
    const palLv = S.palissade?.level || 1;
    if (palLv < 3) {
      const up = PALISSADE_UPGRADES[palLv];
      acts.appendChild(mkBtn(`🛡️ Palissade → Niv.${palLv + 1} ${up.label} (${up.gold}🪙, ${up.scrap}⚙️)`, () => {
        if (S.gold < up.gold || S.scrap < up.scrap) return;
        S.gold -= up.gold; S.scrap -= up.scrap;
        if (!S.palissade) S.palissade = { level: 1 };
        S.palissade.level = palLv + 1;
        S.def = maxDef();
        buildPalissade(); save(); openInspector(d);
        addLog('Camp', `🛡️ Palissade améliorée : ${up.label} ! Défense restaurée au maximum (${maxDef()} PV).`);
      }, 'btn-b'));
    }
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
    if (f === 'all') { openDashboardInspector(); controls.target.set(0, 1.2, 0); camera.position.set(22, 18, 24); return; }
    if (f === 'team') { openTeamInspector(); return; }
    if (f === 'grenier') { openGrenierInspector(); return; }
    if (f === 'village') { openVillageInspector(); return; }
    if (f === 'water') { openWaterInspector(); return; }
    if (f === 'advisor') { openAdvisorInspector(); return; }
    if (f === 'house') { openInspector({ kind: 'house' }); controls.target.set(houseGroup.position.x, 1.5, houseGroup.position.z); camera.position.set(houseGroup.position.x + 11, 9, houseGroup.position.z + 12); }
    else if (f === 'armory') { openInspector({ kind: 'armory' }); controls.target.set(armoryGroup.position.x, 1.2, armoryGroup.position.z); camera.position.set(armoryGroup.position.x + 9, 8, armoryGroup.position.z + 10); }
    else if (f === 'plots') { openInspector({ kind: 'plot', idx: 0 }); controls.target.set(-4.4, 0.5, 3.6); camera.position.set(4, 10, 14); }
    else if (f === 'farm') { openInspector({ kind: 'farm' }); controls.target.set(farmGroup.position.x, 0.8, farmGroup.position.z); camera.position.set(farmGroup.position.x + 8, 8, farmGroup.position.z + 9); }
    else { controls.target.set(0, 1.2, 0); camera.position.set(22, 18, 24); }
  };
});

function syncHud() {
  document.getElementById('gold').textContent = S.gold;
  document.getElementById('food').textContent = foodPoints();
  document.getElementById('scrap').textContent = S.scrap;
  const woodEl = document.getElementById('wood');
  if (woodEl) woodEl.textContent = S.wood || 0;
  const stoneEl = document.getElementById('stone');
  if (stoneEl) stoneEl.textContent = S.stone || 0;
  const waterEl = document.getElementById('waterPot');
  if (waterEl) waterEl.textContent = Math.floor(S.water?.potable || 0);
  const waterRawEl = document.getElementById('waterRaw');
  if (waterRawEl) waterRawEl.textContent = Math.floor(S.water?.brute || 0);
  const energyEl = document.getElementById('energy');
  if (energyEl) energyEl.textContent = Math.floor(S.energy?.stock || 0);
  const energyFlowEl = document.getElementById('energyFlow');
  if (energyFlowEl) energyFlowEl.textContent = `+${(S.energyProd || 0).toFixed(1)} -${(S.energyCons || 0).toFixed(1)}`;
  const defMaxEl = document.getElementById('defMax');
  if (defMaxEl) defMaxEl.textContent = maxDef();
  const defPowEl = document.getElementById('defPow');
  if (defPowEl) defPowEl.textContent = defensePower();
  const villageLvEl = document.getElementById('villageLv');
  if (villageLvEl) villageLvEl.textContent = villageLevel();
  const popCountEl = document.getElementById('popCount');
  if (popCountEl) popCountEl.textContent = S.survivors.length;
  const popBedsEl = document.getElementById('popBeds');
  if (popBedsEl) popBedsEl.textContent = bedCapacity();
  const arrivalPillEl = document.getElementById('arrivalPill');
  if (arrivalPillEl) {
    arrivalPillEl.style.display = S.pendingArrival ? '' : 'none';
    if (S.pendingArrival) document.getElementById('arrivalName').textContent = S.pendingArrival.name;
  }
  const weatherEl = document.getElementById('weatherPill');
  if (weatherEl) weatherEl.textContent = `${weatherIcon()} ${S.weather || 'Soleil'} · ${currentSeason().icon} ${currentSeason().label}`;
  const stockEl = document.getElementById('stockItems');
  if (stockEl) {
    const html = Object.keys(ITEM_DEFS).map(k => {
      const d = ITEM_DEFS[k];
      const n = Math.floor(S.stock?.[k] || 0);
      return `<span style="${n ? '' : 'opacity:.45;'}">${d.icon} ${d.label} <b>${n}</b></span>`;
    }).join('');
    if (stockEl._h !== html) { stockEl.innerHTML = html; stockEl._h = html; }
  }
  document.getElementById('hp').textContent = Math.round(S.hp);
  document.getElementById('def').textContent = Math.round(S.def);
  document.getElementById('wave').textContent = S.wave;
  document.getElementById('zCount').textContent = zombies.length;
  const dayEl = document.getElementById('day');
  if (dayEl) dayEl.textContent = S.day;
  const cdEl = document.getElementById('countdown');
  if (cdEl) {
    const nahEl = document.getElementById('nextAttackHour');
    if (nahEl) { const ns = nextSlot(new Date()); const cur = currentSlot(new Date()); nahEl.textContent = (S.lastAttackSlot !== slotKey(cur.t, cur.h)) ? `${cur.h}h00 (en cours !)` : `${ns.h}h00`; }
    const ms = Math.max(0, nextAttackMoment() - new Date());
    const s = Math.floor(ms / 1000);
    const hh = String(Math.floor(s / 3600)).padStart(2, '0');
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    cdEl.textContent = `${hh}:${mm}:${ss}`;
  }

  S.plots.forEach((p, i) => {
    const pm = plotMeshes[i];
    if (!pm) return;
    if (pm.plant && pm.plant.userData.cropKey !== (p.crop || 'salades')) {
      pm.plant = swapCropVisual(pm.g, pm.plant, p.crop || 'salades');
    }
    const pl = pm.plant;
    if (!pl) return;
    if (!p.unlocked || p.state === 'empty') pl.scale.set(0.01, 0.01, 0.01);
    else {
      const s = (0.45 + p.progress * 0.9) * (1 + ((p.sizeLv || 1) - 1) * 0.18);
      pl.scale.set(s, s, s);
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
  if (S.gold < 25 || S.def >= maxDef()) return;
  S.gold -= 25;
  S.def = Math.min(maxDef(), S.def + 50);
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

function applyAgentCollisions(pos, wide = false) {
  const mx = wide ? 30 : 10.2, mz = wide ? 26 : 8.2;
  pos.x = Math.max(-mx, Math.min(mx, pos.x));
  pos.z = Math.max(-mz, Math.min(mz, pos.z));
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

// ================= COLLISIONS AVEC LA PALISSADE =================
// Personne ne traverse les murs : ni les habitants, ni les chiens, ni les zombies.
// Pour sortir ou entrer, tout le monde passe par la porte (ou le pont), en contournant les coins.
let _wallSegsCache = null, _wallSegsKey = '';
function wallSegments() {
  const key = (S.lots || []).map(l => l.state).join(',') + '|' + (S.bridge ? 1 : 0);
  if (_wallSegsCache && _wallSegsKey === key) return _wallSegsCache;
  _wallSegsCache = palissadeSegments();
  _wallSegsKey = key;
  return _wallSegsCache;
}
function segCross(x1, z1, x2, z2, x3, z3, x4, z4) {
  const d = (x2 - x1) * (z4 - z3) - (z2 - z1) * (x4 - x3);
  if (Math.abs(d) < 1e-9) return false;
  const t = ((x3 - x1) * (z4 - z3) - (z3 - z1) * (x4 - x3)) / d;
  const u = ((x3 - x1) * (z2 - z1) - (z3 - z1) * (x2 - x1)) / d;
  return t > 0.02 && t < 1 && u > 0.001 && u < 0.999;
}
function stepCrossesWall(x0, z0, x1, z1, segs = wallSegments()) {
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    if (segCross(x0, z0, x1, z1, s[0], s[1], s[2], s[3])) return true;
  }
  return false;
}
// Les 4 portes du camp, VUES PAR LES ZOMBIES : fermées. Les zombies ne savent pas
// ouvrir une porte — ils frappent la palissade, portes comprises. Les habitants et
// les chiens, eux, passent librement (segments normaux, avec les ouvertures).
const GATE_DOORS = [[-1.7, 10.2, 1.7, 10.2], [-1.7, -10.2, 1.7, -10.2], [12.2, -1.7, 12.2, 1.7], [-12.2, -1.7, -12.2, 1.7]];
function zombieSegments() { return wallSegments().concat(GATE_DOORS, _villageGates.map(g => g.seg)); }
// Tente un pas : entier si libre, sinon glissé le long du mur (un seul axe), sinon rien.
function tryStepPosSegs(p, nx, nz, segs) {
  if (!stepCrossesWall(p.x, p.z, nx, nz, segs)) { p.x = nx; p.z = nz; return true; }
  if (!stepCrossesWall(p.x, p.z, nx, p.z, segs)) { p.x = nx; return true; }
  if (!stepCrossesWall(p.x, p.z, p.x, nz, segs)) { p.z = nz; return true; }
  return false;
}
function tryStepPos(p, nx, nz) { return tryStepPosSegs(p, nx, nz, wallSegments()); }
// Points de passage : intérieur/extérieur des 4 portes du camp, coins extérieurs,
// centres des lots ouverts (le chemin doit pouvoir ENTRER dans un lot, sinon
// l'agent reste collé au mur), pont de la Rive Nord.
function gatePoints() {
  const pts = [
    { x: 0, z: 8.4 }, { x: 0, z: 12.2 },
    { x: 0, z: -8.4 }, { x: 0, z: -12.2 },
    { x: 10.4, z: 0 }, { x: 14, z: 0 },
    { x: -10.4, z: 0 }, { x: -14, z: 0 },
    { x: -13.8, z: 11.8 }, { x: 13.8, z: 11.8 }, { x: -13.8, z: -11.8 }, { x: 13.8, z: -11.8 },
  ];
  const lotOpen = (id) => { const l = (S.lots || []).find(x => x.id === id); return !!l && (l.state === 'clearing' || l.state === 'cleared'); };
  // Centre de chaque lot ouvert = point de passage pour la navigation (générique, 16 lots).
  for (const def of LOT_DEFS) if (lotOpen(def.id)) pts.push({ x: (def.rect.x0 + def.rect.x1) / 2, z: (def.rect.z0 + def.rect.z1) / 2 });
  // Les 4 entrées du village sont aussi des points de passage.
  wallSegments();
  _villageGates.forEach(g => pts.push({ x: (g.seg[0] + g.seg[2]) / 2, z: (g.seg[1] + g.seg[3]) / 2 }));
  const rive = (S.lots || []).find(l => l.id === 'rive');
  if (rive && rive.state === 'cleared' && S.bridge) { pts.push({ x: 0, z: -16.6 }, { x: 0, z: -21.4 }); }
  return pts;
}
// Si un mur sépare le point de départ de la cible, vise le meilleur point de passage.
// IMPORTANT : un point de passage où l'on se trouve DÉJÀ (à moins de 0,6 m) est exclu des
// candidats — sinon l'agent le re-choisit éternellement (c'est le point le plus proche)
// et reste figé devant la porte ou à un coin, sans jamais faire le saut suivant.
function steerTarget(x, z, tx, tz) {
  if (!stepCrossesWall(x, z, tx, tz)) return { x: tx, z: tz };
  let best = null, bestScore = Infinity;
  for (const gp of gatePoints()) {
    if (Math.hypot(gp.x - x, gp.z - z) < 0.6) continue;
    if (stepCrossesWall(x, z, gp.x, gp.z)) continue;
    const score = Math.hypot(gp.x - x, gp.z - z) + Math.hypot(tx - gp.x, tz - gp.z);
    if (score < bestScore) { bestScore = score; best = gp; }
  }
  return best || { x: tx, z: tz };
}
// Vrai chemin (Dijkstra) entre les points de passage : porte, coins, pont.
// Le choix glouton « meilleur point unique » créait des boucles (rentrer pour ressortir),
// ici on calcule l'itinéraire COMPLET le plus court dont chaque étape est sans mur.
function findPath(x, z, tx, tz) {
  const nodes = [{ x, z }, ...gatePoints(), { x: tx, z: tz }];
  const N = nodes.length;
  const dist = new Array(N).fill(Infinity); dist[0] = 0;
  const prev = new Array(N).fill(-1);
  const done = new Array(N).fill(false);
  for (let it = 0; it < N; it++) {
    let u = -1, bestD = Infinity;
    for (let i = 0; i < N; i++) if (!done[i] && dist[i] < bestD) { bestD = dist[i]; u = i; }
    if (u === -1) break;
    done[u] = true;
    if (u === N - 1) break;
    for (let v = 0; v < N; v++) {
      if (v === u || done[v]) continue;
      if (stepCrossesWall(nodes[u].x, nodes[u].z, nodes[v].x, nodes[v].z)) continue;
      const w = Math.hypot(nodes[v].x - nodes[u].x, nodes[v].z - nodes[u].z);
      if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; }
    }
  }
  if (!isFinite(dist[N - 1])) return null;
  const path = [];
  let cur = N - 1;
  while (cur > 0) { path.unshift(nodes[cur]); cur = prev[cur]; }
  return path;
}
// Navigation d'un agent (habitant ou chien) : suit son chemin point par point.
// Le chemin est recalculé si la cible a bougé de plus d'1 m (cas des chiens qui
// poursuivent un zombie) ou s'il n'existe pas encore.
function navTarget(holder, x, z, tx, tz) {
  let path = holder._nav;
  const lastPt = path && path.length ? path[path.length - 1] : null;
  if (!path || !path.length || !lastPt || Math.hypot(lastPt.x - tx, lastPt.z - tz) > 1) {
    path = stepCrossesWall(x, z, tx, tz) ? (findPath(x, z, tx, tz) || [{ x: tx, z: tz }]) : [{ x: tx, z: tz }];
    holder._nav = path;
  }
  while (path.length > 1 && Math.hypot(path[0].x - x, path[0].z - z) < 0.35) path.shift();
  return path[0];
}

// Point où un zombie se poste pour frapper le mur : juste devant le segment le plus proche.
function zombieStandPoint(pos) {
  let bx = 0, bz = 0, bestD = Infinity;
  for (const s of zombieSegments()) {
    const vx = s[2] - s[0], vz = s[3] - s[1];
    const len2 = (vx * vx + vz * vz) || 1;
    let t = ((pos.x - s[0]) * vx + (pos.z - s[1]) * vz) / len2;
    t = Math.max(0, Math.min(1, t));
    const cx = s[0] + vx * t, cz = s[1] + vz * t;
    const d = Math.hypot(pos.x - cx, pos.z - cz);
    if (d < bestD) { bestD = d; bx = cx; bz = cz; }
  }
  let ox = pos.x - bx, oz = pos.z - bz;
  const od = Math.hypot(ox, oz);
  if (od < 0.01) { ox = pos.x; oz = pos.z; const l = Math.hypot(ox, oz) || 1; ox /= l; oz /= l; }
  else { ox /= od; oz /= od; }
  return { x: bx + ox * 0.55, z: bz + oz * 0.55 };
}

function moveAgentToward(agent, tx, tz, speed, dt) {
  // Les routes accélèrent tout le monde de 30 % ; la palissade ne se traverse plus (passage par la porte).
  const p = agent.group.position;
  if (S.customBuildings.some(b => (b.kind === 'road' || b.kind === 'chemin' || b.kind === 'dalle') && Math.abs(b.x - p.x) < 1.5 && Math.abs(b.z - p.z) < 1.5)) speed *= 1.3;
  if (S.village?.charrette) speed *= 1.15; // 🛒 Charrette : tout le monde se déplace plus vite
  // Navigation par chemin complet (porte, coins, pont) : voir findPath/navTarget.
  const st = navTarget(agent, p.x, p.z, tx, tz);
  const isWaypoint = st.x !== tx || st.z !== tz;
  const dx = st.x - p.x;
  const dz = st.z - p.z;
  const d = Math.hypot(dx, dz);
  if (d > 0.25) {
    const stepLen = Math.min(d, speed * dt);
    tryStepPos(p, p.x + (dx / d) * stepLen, p.z + (dz / d) * stepLen);
    applyAgentCollisions(p, true);
    agent.group.lookAt(st.x, 0, st.z);
    agent.moving = true;
    agent.speedNow = speed;
    agent.phase += dt * (4.5 + speed * 1.7);
    return false;
  }
  agent.moving = false;
  return !isWaypoint;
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

// Le Fermier choisit TOUT SEUL quoi planter (village autonome) : la culture la plus utile
// au village en ce moment, c'est-à-dire celle dont le stock est le plus bas en tenant compte
// de ce qui pousse déjà, parmi les graines disponibles. Résultat : une vraie rotation —
// un peu de tout (nourriture variée, blé pour le pain, orge/maïs pour les animaux…),
// au lieu de replanter éternellement la même culture sur chaque parcelle.
function chooseCropAuto() {
  const growing = {};
  const countGrowing = (k) => { if (k) growing[k] = (growing[k] || 0) + 1; };
  S.plots.forEach(p => { if (p.unlocked && p.state === 'growing') countGrowing(p.crop); });
  S.customBuildings.forEach(b => { if (b.kind === 'plot' && b.state === 'growing') countGrowing(b.crop); });
  const candidates = Object.keys(CROPS).filter(k => (S.seeds[k] || 0) > 0);
  if (!candidates.length) return null;
  candidates.sort((a, b) => {
    const needA = (S.stock[a] || 0) + (growing[a] || 0) * (CROPS[a].yield || 5);
    const needB = (S.stock[b] || 0) + (growing[b] || 0) * (CROPS[b].yield || 5);
    return needA - needB;
  });
  return candidates[0];
}

function harvestBasePlot(p, sz, authorName, svObj) {
  const c = CROPS[p.crop] || CROPS.carottes;
  let gain = c.yield * (sz || 1);
  if (p.fertilized) { gain = Math.round(gain * 1.5); p.fertilized = false; }
  S.stock[p.crop] = (S.stock[p.crop] || 0) + gain;
  S.seeds[p.crop] = (S.seeds[p.crop] || 0) + 1;
  p.state = 'empty'; p.progress = 0;
  if (svObj) gainXP(svObj, 4);
  questProgress('harvest', 1);
  save();
  addLog(authorName || 'Potager', `Récolte : +${gain} ${c.icon} ${c.label} au Grenier (+1 graine)`);
}
function plantBasePlot(p, cropKey) {
  let crop = cropKey || chooseCropAuto() || p.crop || 'carottes';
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
    agent.working = null;
    agent.firing = false;
    agent.moving = false;
    const sv = agent.data;
    const lvlMul = 1 + 0.04 * ((sv.level || 1) - 1);

    // Enfants et blessés graves : pas de travail, ils restent près de la maison.
    if ((sv.stage && sv.stage !== 'adulte') || (sv.health ?? 100) <= 25) {
      const hx = houseGroup.position.x + 1.5 + Math.cos(performance.now() * 0.0006 + idx * 2.1) * 1.8;
      const hz = houseGroup.position.z + 2 + Math.sin(performance.now() * 0.0006 + idx * 2.1) * 1.5;
      moveAgentToward(agent, hx, hz, 1.4, dt);
      poseHuman(agent, dt, performance.now());
      return;
    }

    if (role === 'garden') {
      if (!agent.task || (agent.task.type === 'base' && S.plots[agent.task.idx]?.state !== (agent.task.action === 'harvest' ? 'ready' : 'empty'))) {
        agent.task = findGardenTask();
      }
      if (agent.task) {
        const arrived = moveAgentToward(agent, agent.task.pos.x + 1.1, agent.task.pos.z + 1.1, 3.0 * lvlMul, dt);
        if (arrived) {
          agent.working = 'garden';
          agent.workTimer += dt;
          if (agent.workTimer >= 0.7) {
            agent.workTimer = 0;
            if (agent.task.type === 'base') {
              const p = S.plots[agent.task.idx];
              if (agent.task.action === 'harvest' && p.state === 'ready') {
                harvestBasePlot(p, p.sizeLv || 1, agent.data.name, agent.data);
              } else if (agent.task.action === 'plant' && p.state === 'empty') {
                if (plantBasePlot(p)) { gainXP(agent.data, 2); addLog(agent.data.name, `Plante auto #${agent.task.idx + 1} (${(CROPS[p.crop] || {}).icon || ''} ${p.crop})`); }
              }
            } else if (agent.task.type === 'custom') {
              const b = S.customBuildings.find(x => x.id === agent.task.id);
              if (b && b.state === 'ready') {
                const c = CROPS[b.crop] || CROPS.salades;
                S.stock[b.crop] = (S.stock[b.crop] || 0) + Math.round(c.yield * (1 + 0.2 * (bLevel(b) - 1)));
                S.seeds[b.crop] = (S.seeds[b.crop] || 0) + 1;
                questProgress('harvest', 1);
                let crop = chooseCropAuto() || b.crop;
                b.crop = crop;
                if ((S.seeds[crop] || 0) > 0) { S.seeds[crop]--; } else if ((S.seeds.salades || 0) > 0) { crop = 'salades'; b.crop = crop; S.seeds.salades--; }
                b.state = 'growing'; b.progress = 0.02;
                gainXP(agent.data, 4);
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
    } else if (role === 'guard') {
      // RONDES (demande de Laurent : « il faudrait que les gardes fassent des rondes,
      // afin que quand les zombies attaquent à l'autre bout du camp, ils ne les
      // attendent pas »). Fini le poste fixe : les gardes PATROUILLENT le long de la
      // palissade, et dès qu'un zombie approche, ils COURANT au tronçon menacé (la
      // navigation les fait passer par les portes et les portails). Avec un Camp
      // militaire : soldats entraînés (+50 % de dégâts, rondes plus rapides) et
      // patrouilles étendues aux lots défrichés.
      const trained = hasBuilding('campmil');
      const zNear = zombies.length ? nearestZombieInRange(agent.group.position, 16) : null; // tir à 16 m max
      if (zNear) {
        agent.firing = true;
        agent.group.lookAt(zNear.mesh.position.x, 0, zNear.mesh.position.z);
        if (agent.cd <= 0) {
          agent.cd = Math.max(0.42, 1.05 - S.gunLv * 0.1);
          const trainerBonus = S.survivors.some(x => x.role === 'trainer' && (!x.stage || x.stage === 'adulte')) ? 1.1 : 1;
          zNear.hp -= (8 + S.gunLv * 5) * (1 + 0.05 * ((sv.level || 1) - 1)) * trainerBonus * towerMul * (trained ? 1.5 : 1) * (S.armorUp ? 1.25 : 1) * (S._sirenWave ? 1.1 : 1);
          fireTracer(agent.group.position.clone().add(new THREE.Vector3(0, 1.3, 0)), zNear.mesh.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffa94d);
        }
      } else if (zombies.length) {
        // Un zombie est là mais hors de portée : le garde court au tronçon menacé.
        let bz = null, bd = Infinity;
        for (const z of zombies) {
          const dx = z.mesh.position.x - agent.group.position.x, dz = z.mesh.position.z - agent.group.position.z, d = dx * dx + dz * dz;
          if (d < bd) { bd = d; bz = z; }
        }
        if (bz) moveAgentToward(agent, bz.mesh.position.x, bz.mesh.position.z, 3.3 * lvlMul * (trained ? 1.2 : 1), dt);
      } else {
        // La ronde : coins et portes du camp, pause d'observation à chaque point —
        // et les lots défrichés aussi, si le Camp militaire est construit. Sécurité :
        // si un point est inatteignable (un bâtiment posé dessus, un obstacle), le
        // garde n'y reste pas bloqué éternellement — au bout de 6 s, il passe au
        // point suivant. (Premier contrôle en ligne : des gardes semblaient figés.)
        if (!agent.patrol) agent.patrol = { i: idx % 4, wait: 0, stuck: 0 };
        const pts = [[-10.4, -8.4], [0, -8.6], [10.4, -8.4], [10.6, 0], [10.4, 8.4], [0, 8.6], [-10.4, 8.4], [-10.6, 0]];
        if (trained) for (const def of LOT_DEFS) if (lotOpen(def.id)) pts.push([(def.rect.x0 + def.rect.x1) / 2, (def.rect.z0 + def.rect.z1) / 2]);
        const p = pts[agent.patrol.i % pts.length];
        if (agent.patrol.wait > 0) { agent.patrol.wait -= dt; agent.patrol.stuck = 0; }
        else if (moveAgentToward(agent, p[0], p[1], 2.5 * lvlMul * (trained ? 1.25 : 1), dt)) { agent.patrol.i++; agent.patrol.wait = 1.2; agent.patrol.stuck = 0; }
        else { agent.patrol.stuck += dt; if (agent.patrol.stuck > 6) { agent.patrol.i++; agent.patrol.stuck = 0; } }
      }
    } else if (role === 'scavenger') {
      // Expéditions : il sort du camp, fouille, et revient avec de la ferraille (rendement ÷2 la nuit réelle).
      if (!agent.exped) agent.exped = { phase: 'wait', wait: 2 + Math.random() * 4 };
      const ang = idx * 2.3 + 0.7;
      const ex = Math.cos(ang) * 15, ez = Math.sin(ang) * 15;
      if (agent.exped.phase === 'wait') {
        agent.exped.wait -= dt;
        moveAgentToward(agent, 1.5 + Math.cos(idx * 2.0) * 1.6, 4.6 + Math.sin(idx * 2.0) * 1.2, 1.8, dt);
        if (agent.exped.wait <= 0) agent.exped.phase = 'out';
      } else if (agent.exped.phase === 'out') {
        if (moveAgentToward(agent, ex, ez, 3.4 * lvlMul, dt)) { agent.exped.phase = 'loot'; agent.exped.wait = 0; }
      } else if (agent.exped.phase === 'loot') {
        agent.working = 'loot';
        agent.exped.wait += dt;
        if (agent.exped.wait >= 2.5) { agent.exped.wait = 0; agent.exped.phase = 'back'; }
      } else if (moveAgentToward(agent, 1.5, 4.6, 3.4 * lvlMul, dt)) {
        const h = new Date().getHours();
        const night = h >= 19 || h < 7;
        const gain = night ? 2 + Math.floor(Math.random() * 6) : 5 + Math.floor(Math.random() * 11);
        S.scrap += gain;
        gainXP(sv, 6);
        save();
        addLog(sv.name, `Expédition ${night ? 'de nuit (proche du camp, rendement réduit)' : 'de jour'} : +${gain}⚙️ de ferraille`);
        agent.exped.phase = 'wait';
        agent.exped.wait = 4 + Math.random() * 5;
      }
    } else if (role === 'lumberjack' || role === 'carrier') {
      const clearingLot = S.lots.find(l => l.state === 'clearing');
      if (clearingLot) {
        // PRIORITÉ au défrichage : dès qu'un lot est acheté, le Bûcheron va abattre SES arbres,
        // un par un, pour libérer le terrain à construire (la forêt attendra).
        const def = LOT_DEFS.find(d => d.id === clearingLot.id);
        const spots = lotTreeSpots(def);
        const remain = lotTreesRemaining(clearingLot);
        const spot = spots[Math.max(0, remain - 1)] || { x: (def.rect.x0 + def.rect.x1) / 2, z: (def.rect.z0 + def.rect.z1) / 2 };
        if (!agent.lotWork || agent.lotWork.id !== clearingLot.id) agent.lotWork = { id: clearingLot.id, phase: 'go', wait: 0 };
        const lw = agent.lotWork;
        if (lw.phase === 'go') {
          if (moveAgentToward(agent, spot.x, spot.z, 3.0 * lvlMul, dt)) lw.phase = 'chop';
        } else {
          agent.working = 'chop';
          lw.wait += dt;
          if (lw.wait >= 2.5) {
            lw.wait = 0;
            lw.phase = 'go';
            const before = lotTreesRemaining(clearingLot);
            clearingLot.progress = Math.min(100, (clearingLot.progress || 0) + 6);
            S.wood = (S.wood || 0) + 1;
            gainXP(sv, 3);
            if (lotTreesRemaining(clearingLot) !== before) {
              buildLotVisuals();
              addLog(sv.name, `🌲 Arbre abattu dans le lot « ${def.name} » : défrichage ${Math.floor(clearingLot.progress)}% (+1🪵 récupéré)`);
            }
            save();
          }
        }
      } else {
        agent.lotWork = null;
      // Bûcheron : il nettoie d'abord les abords du camp — il vise l'arbre ou le rocher LE
      // PLUS PROCHE du camp, on voit l'arbre trembler sous la hache, tomber et disparaître ;
      // il dépose son butin au camp, puis il va PLANTER un jeune arbre loin du camp :
      // la forêt recule, mais elle ne disparaîtra jamais.
      if (!agent.wood) agent.wood = { phase: 'go', wait: 0, target: null, carry: null, plantSpot: null };
      const w = agent.wood;
      if (w.phase === 'go') {
        if (!w.target || w.target.ref.state === 'falling' || (w.target.type === 'tree' && w.target.ref.state !== 'ready') || (w.target.type === 'rock' && w.target.ref.state !== 'idle')) w.target = role === 'carrier' ? (nearestRockTarget() || nearestClearTarget()) : nearestClearTarget(); // le Carrier vise les rochers en priorité : c'est lui qui fournit la Pierre
        if (!w.target) {
          moveAgentToward(agent, -3.5, 5.5, 2.0 * lvlMul, dt); // plus rien à nettoyer pour l'instant
        } else if (moveAgentToward(agent, w.target.ref.x, w.target.ref.z, 3.0 * lvlMul, dt)) {
          w.phase = 'chop'; w.wait = 0;
        }
      } else if (w.phase === 'chop') {
        agent.working = 'chop';
        w.wait += dt;
        if (w.target?.ref.group && w.target.type === 'tree') w.target.ref.group.rotation.z = Math.sin(performance.now() * 0.045) * 0.035; // l'arbre tremble sous les coups de hache
        if (w.wait >= 3) {
          w.wait = 0;
          if (w.target) {
            w.target.ref.state = 'falling';
            w.target.ref.fallT = 0;
            w.target.ref.group.rotation.z = 0;
            w.carry = w.target.type;
          }
          w.target = null;
          w.phase = 'back';
        }
      } else if (w.phase === 'back') {
        if (moveAgentToward(agent, -2, 3.5, 3.0 * lvlMul, dt)) {
          const wasRock = w.carry === 'rock';
          if (wasRock) {
            // Un rocher = surtout de la PIERRE (nouvelle ressource) + un peu de ferraille
            // dans les décombres. Le Carrier, spécialiste, en extrait davantage.
            const stoneGain = role === 'carrier' ? 3 : 2;
            S.stone = (S.stone || 0) + stoneGain;
            S.scrap = (S.scrap || 0) + 1;
            const rs = pickPlantSpot();
            if (rs) spawnRock(rs.x, rs.z); // un nouveau rocher loin du camp : la nature reprend ses droits
            addLog(sv.name, `Rocher brisé près du camp : +${stoneGain}🪨 de pierre et +1⚙️ de ferraille récupérés`);
          } else {
            const gain = Math.max(1, Math.round(2 * (S.village?.haches ? 1.5 : 1)));
            S.wood = (S.wood || 0) + gain;
            questProgress('wood', gain);
            addLog(sv.name, `Retour de la forêt : +${gain}🪵 de bois`);
          }
          gainXP(sv, 4);
          save();
          w.carry = null;
          w.plantSpot = wasRock ? null : pickPlantSpot();
          w.phase = w.plantSpot ? 'plant' : 'go';
        }
      } else if (w.phase === 'plant') {
        if (!w.plantSpot) w.phase = 'go';
        else if (moveAgentToward(agent, w.plantSpot.x, w.plantSpot.z, 3.2 * lvlMul, dt)) { w.phase = 'dig'; w.wait = 0; }
      } else if (w.phase === 'dig') {
        agent.working = 'garden';
        w.wait += dt;
        if (w.wait >= 2) {
          w.wait = 0;
          spawnTree(w.plantSpot.x, w.plantSpot.z, 0);
          addLog(sv.name, `🌱 ${sv.name} a planté un jeune arbre loin du camp : la forêt se régénère, elle ne manquera jamais.`);
          w.plantSpot = null;
          w.phase = 'go';
        }
      }
      }
    } else if (role === 'scieur' || role === 'macon' || role === 'logisticien' || role === 'tailor') {
      // Métiers d'atelier : ils travaillent à leur bâtiment (la production tourne dans
      // le tick du bâtiment), postés juste devant, en posture de travail.
      const kindFor = { scieur: 'scierie', macon: 'atelier', logisticien: 'entrepot', tailor: 'couture' }[role];
      const b = S.customBuildings.find(x => x.kind === kindFor && x.state !== 'building');
      if (b) {
        if (moveAgentToward(agent, b.x + 1.7, b.z + 1.7, 2.6 * lvlMul, dt)) agent.working = 'chop';
      } else {
        moveAgentToward(agent, -3 + idx * 1.3, 5.2, 1.8, dt);
      }
    } else if (role === 'teacher') {
      // Enseignant : il fait classe devant l'École (les enfants scolarisés y gagnent
      // leurs jours d'école chaque matin — voir rollDailyPopulation).
      const b = S.customBuildings.find(x => x.kind === 'ecole' && x.state !== 'building');
      if (b) {
        if (moveAgentToward(agent, b.x + 0.6, b.z + 2.3, 2.4 * lvlMul, dt)) agent.working = 'garden';
      } else {
        moveAgentToward(agent, -2 + idx, 4.6, 1.8, dt);
      }
    } else if (role === 'hunter') {
      // Chasseur : expéditions en forêt — il traque le gibier à l'arc, puis rapporte
      // Viande et Cuir au camp. La Cabane de chasse accélère la traque et augmente
      // la prise. Petit risque de blessure à chaque retour (la survie a un prix).
      if (!agent.hunt) agent.hunt = { phase: 'go', wait: 0, spot: null };
      const hu = agent.hunt;
      const hasCabin = hasBuilding('chasse');
      if (hu.phase === 'go') {
        if (!hu.spot) { const a = Math.random() * Math.PI * 2, d = 19 + Math.random() * 16; hu.spot = { x: Math.cos(a) * d, z: Math.sin(a) * d * 0.85 }; if (hu.spot.z < -11.5 && hu.spot.z > -19.5) hu.spot.z = -10.5; }
        if (moveAgentToward(agent, hu.spot.x, hu.spot.z, 3.1 * lvlMul, dt)) { hu.phase = 'hunt'; hu.wait = 0; }
      } else if (hu.phase === 'hunt') {
        agent.working = 'attack';
        hu.wait += dt;
        if (hu.wait >= (hasCabin ? 3.5 : 5.5)) hu.phase = 'back';
      } else {
        if (moveAgentToward(agent, -2, 3.5, 3.1 * lvlMul, dt)) {
          const viande = hasCabin ? 3 : 2;
          S.stock.viande = (S.stock.viande || 0) + viande;
          let msg = `🏹 ${sv.name} revient de chasse : +${viande}🍖 de viande`;
          if (Math.random() < 0.65) { S.stock.cuir = (S.stock.cuir || 0) + 1; msg += ' et +1🧥 de cuir'; }
          if (Math.random() < 0.08) { sv.health = Math.max(20, (sv.health ?? 100) - 12); msg += ' — mais une bête l\'a blessé (-12❤️, les Soigneurs s\'en occuperont)'; }
          addLog(sv.name, msg + '.');
          gainXP(sv, 5);
          save();
          hu.spot = null; hu.phase = 'go';
        }
      }
    } else if (role === 'fisher') {
      // Pêcheur : posté sur le Pont s'il existe (le meilleur coin), sinon sur la
      // berge sud de la rivière, atteint par la porte nord. Un poisson / ~7 s.
      if (!agent.fish) agent.fish = { wait: 0, spot: null };
      const fi = agent.fish;
      if (!fi.spot) fi.spot = S.bridge ? { x: Math.random() * 2 - 1, z: -15.5 } : { x: Math.random() * 10 - 5, z: -11.7 };
      if (moveAgentToward(agent, fi.spot.x, fi.spot.z, 2.6 * lvlMul, dt)) {
        agent.working = 'garden';
        fi.wait += dt;
        if (fi.wait >= (currentSeason().key === 'hiver' && !winterGear() ? 12 : 7)) { // ❄️ l'hiver, il faut casser la glace — sauf bien équipé de vêtements chauds
          fi.wait = 0;
          S.stock.poisson = (S.stock.poisson || 0) + 1;
          gainXP(sv, 3);
          if (Math.random() < 0.25) addLog(sv.name, `🎣 ${sv.name} sort un poisson de la rivière (+1🐟 au Grenier).`);
          save();
        }
      }
    } else if (role === 'gatherer') {
      // Cueilleur : petites expéditions en lisière de forêt — baies et champignons.
      if (!agent.gather) agent.gather = { phase: 'go', wait: 0, spot: null };
      const ga = agent.gather;
      if (ga.phase === 'go') {
        if (!ga.spot) { const a = Math.random() * Math.PI * 2, d = 15 + Math.random() * 10; ga.spot = { x: Math.cos(a) * d, z: Math.sin(a) * d * 0.85 }; if (ga.spot.z < -11.5 && ga.spot.z > -19.5) ga.spot.z = 12; }
        if (moveAgentToward(agent, ga.spot.x, ga.spot.z, 2.8 * lvlMul, dt)) { ga.phase = 'pick'; ga.wait = 0; }
      } else if (ga.phase === 'pick') {
        agent.working = 'garden';
        ga.wait += dt;
        if (ga.wait >= 3) ga.phase = 'back';
      } else {
        if (moveAgentToward(agent, -2, 3.5, 2.8 * lvlMul, dt)) {
          const aut = currentSeason().key === 'automne'; // 🍂 en automne, la cueillette est doublée
          S.stock.baies = (S.stock.baies || 0) + (aut ? 4 : 2);
          let msg = `🧺 ${sv.name} revient de cueillette : +${aut ? 4 : 2}🫐 de baies`;
          if (Math.random() < (aut ? 0.8 : 0.55)) { const cm = aut ? 2 : 1; S.stock.champignons = (S.stock.champignons || 0) + cm; msg += ` et +${cm}🍄 champignons`; }
          addLog(sv.name, msg + '.');
          gainXP(sv, 4);
          save();
          ga.spot = null; ga.phase = 'go';
        }
      }
    } else if (role === 'herbalist') {
      // Herboriste : il prépare ses remèdes à l'Infirmerie (les Soigneurs y soignent
      // 50 % plus vite — voir tickNeeds) ; sans Infirmerie, il aide près de la Maison.
      const b = S.customBuildings.find(x => x.kind === 'infirmary' && x.state !== 'building');
      if (b) {
        if (moveAgentToward(agent, b.x - 1.6, b.z + 1.6, 2.4 * lvlMul, dt)) agent.working = 'garden';
      } else {
        moveAgentToward(agent, -3 + idx * 1.2, 4.8, 1.8, dt);
      }
    } else if (role === 'merchant') {
      // Marchand : il fait la navette entre le Marché (ou le Grenier) et la maison pour vendre.
      if (!agent.merch) agent.merch = { phase: 'market', wait: 0 };
      const mk = S.customBuildings.find(b => b.kind === 'market' && b.state !== 'building');
      const mp = mk ? { x: mk.x + 1.8, z: mk.z + 1.8 } : { x: -2, z: 3.5 };
      const target = agent.merch.phase === 'market' ? mp : { x: -2.5, z: 4.5 };
      if (moveAgentToward(agent, target.x, target.z, 2.6 * lvlMul, dt)) {
        agent.merch.wait += dt;
        if (agent.merch.wait > 5) { agent.merch.wait = 0; agent.merch.phase = agent.merch.phase === 'market' ? 'grenier' : 'market'; }
      }
    } else if (role === 'architect') {
      // Architecte : il supervise le chantier en cours ; sinon, il étudie ses plans près de la Maison.
      const cb = S.customBuildings.find(b => b.state === 'building' || b.upgrading);
      // Le point de supervision est TOUJOURS du côté du centre du camp par rapport au
      // chantier (avant : +2,8/+2,8 fixe, qui pouvait tomber de l'autre côté de la
      // palissade pour un bâtiment au bord — l'Architecte restait collé au mur).
      const site = cb ? (() => { const dl = Math.hypot(cb.x, cb.z) || 1; return { x: cb.x - (cb.x / dl) * 2.8, z: cb.z - (cb.z / dl) * 2.8 }; })() : (S.houseUp ? { x: houseGroup.position.x + 3.2, z: houseGroup.position.z + 2.5 } : null);
      if (site) {
        moveAgentToward(agent, site.x, site.z, 2.8 * lvlMul, dt);
      } else {
        const t2 = performance.now() * 0.0006 + idx * 2.1;
        moveAgentToward(agent, houseGroup.position.x + Math.cos(t2) * 2.6, houseGroup.position.z + 2.2 + Math.sin(t2) * 1.6, 1.8 * lvlMul, dt);
      }
    } else if (role === 'builder') {
      // Constructeur : il va MARTELER sur le chantier en cours (bâtiment neuf, amélioration,
      // Maison en travaux) et le fait avancer ×3. Sans chantier, il vit autour du camp
      // (ses réparations de palissade passent par le tick des métiers).
      const cb = S.customBuildings.find(b => b.state === 'building' || b.upgrading);
      const site = cb ? { x: cb.x, z: cb.z, target: cb } : (S.houseUp ? { x: houseGroup.position.x, z: houseGroup.position.z, target: S.houseUp } : null);
      if (site) {
        if (moveAgentToward(agent, site.x + 2.0, site.z + 2.0, 3.2 * lvlMul, dt)) {
          agent.working = 'chop';
          site.target._helped = true;
        }
      } else {
        const t2 = performance.now() * 0.0008 + idx * 1.9;
        moveAgentToward(agent, Math.cos(t2) * 3.4, 1.5 + Math.sin(t2) * 3.0, 2.0 * lvlMul, dt);
      }
    } else {
      // Autres métiers : ils vivent et travaillent autour du camp (leurs effets passent par le tick des métiers).
      const t2 = performance.now() * 0.0008 + idx * 1.9;
      moveAgentToward(agent, Math.cos(t2) * 3.4, 1.5 + Math.sin(t2) * 3.0, 2.0 * lvlMul, dt);
    }
    poseHuman(agent, dt, performance.now());
  });

  return activeFarmers;
}

// ================= BOUCLE PRINCIPALE =================
const center = new THREE.Vector3(0, 0, 0);
let last = performance.now(), hadZ = false, hudAcc = 0, upgradeAcc = 0, needsAcc = 0, mapAcc = 0, arrivalAcc = 0;
let towerMul = 1, spotlightNight = false;

function loop(now) {
  requestAnimationFrame(loop);

  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;

  upgradeAcc += dt;
  if (upgradeAcc >= 1) { upgradeAcc = 0; applyVisualUpgrades(S); }

  if (spawnQueue > 0) {
    spawnTimer -= dt;
    if (spawnTimer <= 0) { spawnTimer = 1.6; const n = Math.min(2, spawnQueue); for (let i = 0; i < n; i++) { spawnQueue--; spawnZombie(spawnList.length ? spawnList.pop() : 'normal'); } } // arrivée par petits groupes : l'attaque s'étale et se regarde
  }

  S.plots.forEach(p => {
    if (p.unlocked && p.state === 'growing') {
      p.progress += (dt * growthMul()) / (CROPS[p.crop]?.grow || 45);
      if (p.progress >= 1) { p.progress = 1; p.state = 'ready'; }
    }
  });

  // Multiplicateurs de défense (tours de guet, projecteur la nuit réelle).
  towerMul = 1 + Math.min(0.45, S.customBuildings.filter(b => b.kind === 'watchtower' && b.state !== 'building').length * 0.15);
  const hrNow = new Date().getHours();
  spotlightNight = hasBuilding('spotlight') && (hrNow >= 19 || hrNow < 7) && (S.energy?.stock || 0) > 0;
  if (spotlightNight) towerMul *= 1.15;

  const activeFarmers = updateSurvivorsAI(dt);
  const farmBonus = 1 + activeFarmers * 0.35;

  needsAcc += dt;
  if (needsAcc >= 1) { needsAcc = 0; tickNeeds(); }
  tickMerchant(dt);
  tickArchitect(dt);
  // Les visiteurs peuvent se présenter EN COURS de journée (pas seulement au changement
  // de jour) : un essai toutes les ~45 s, maybeArrival applique ses propres conditions.
  arrivalAcc += dt;
  if (arrivalAcc >= (hasBuilding('radio') ? 25 : 45)) { arrivalAcc = 0; maybeArrival(); }

  // CHANTIERS : les bâtiments se construisent sous les yeux du joueur — le bâtiment grandit,
  // un échafaudage l'entoure, et un Constructeur qui martèle dessus fait avancer le chantier ×3.
  const fondMul = S.village?.fondations ? 1.5 : 1;
  S.customBuildings.forEach(b => {
    const rt = customRuntime.get(b.id);
    const building = b.state === 'building';
    const upgrading = !!b.upgrading;
    if (!building && !upgrading) return;
    const helped = b._helped ? 3 : 1;
    b._helped = false;
    b.buildP = Math.min(1, (b.buildP || 0) + (dt / (b.buildDur || 30)) * fondMul * helped);
    if (rt) {
      if (!rt.scaffold) {
        const [sw, sd, sh] = SCAFFOLD_SIZE[b.kind] || [3.6, 3.6, 3.2];
        rt.scaffold = makeScaffold(sw, sd, sh);
        scene.add(rt.scaffold); // dans la scène, PAS dans le groupe : l'échelle de croissance l'écrasait
      }
      rt.scaffold.position.set(b.x, 0, b.z);
      rt.scaffold.rotation.y = b.rotY || 0;
      if (building && b.kind !== 'road' && b.kind !== 'plot') rt.group.scale.set(0.7 + 0.3 * b.buildP, 0.25 + 0.75 * b.buildP, 0.7 + 0.3 * b.buildP);
    }
    if (b.buildP >= 1) {
      const label = BUILD_COSTS[b.kind]?.label || b.kind;
      if (building) {
        b.state = b.kind === 'plot' ? 'growing' : 'active';
        if (b.kind === 'plot') b.progress = 0.02;
        addLog('Camp', `✅ Construction terminée : ${label} est prêt !`);
      } else {
        b.level = b.upgrading;
        b.upgrading = null;
        addLog('Camp', `✅ Amélioration terminée : ${label} passe niveau ${b.level} !`);
      }
      b.buildP = 0;
      questProgress('build', 1);
      if (rt) {
        rt.group.scale.set(1, 1, 1);
        if (rt.scaffold) { scene.remove(rt.scaffold); rt.scaffold = null; }
      }
      rebuildCustomBuildings();
      save();
    }
  });
  // Forêt vivante : les jeunes arbres plantés poussent (~2 min 30), les arbres coupés
  // basculent et tombent, les rochers brisés s'effondrent — puis ils disparaissent.
  for (let i = forestTrees.length - 1; i >= 0; i--) {
    const t = forestTrees[i];
    if (t.state === 'grow') {
      t.growth = Math.min(1, t.growth + dt / 150);
      t.group.scale.setScalar(t.baseScale * (0.25 + 0.75 * t.growth));
      if (t.growth >= 1) t.state = 'ready';
    } else if (t.state === 'falling') {
      t.fallT += dt / 0.9;
      const k = Math.min(1, t.fallT);
      t.group.rotation.x = k * k * 1.45;
      t.group.position.y = -0.3 * k * k;
      if (k >= 1) { scene.remove(t.group); forestTrees.splice(i, 1); }
    }
  }
  for (let i = forestRocks.length - 1; i >= 0; i--) {
    const r = forestRocks[i];
    if (r.state !== 'falling') continue;
    r.fallT += dt / 0.6;
    const k = Math.min(1, r.fallT);
    r.group.scale.setScalar(Math.max(0.05, 1 - k * 0.95));
    r.group.position.y = 0.25 - 0.3 * k;
    if (k >= 1) { scene.remove(r.group); forestRocks.splice(i, 1); }
  }

  // Maison en travaux : même principe pour l'amélioration de la Maison principale.
  if (S.houseUp) {
    const hu = S.houseUp;
    const helped = hu._helped ? 3 : 1;
    hu._helped = false;
    hu.p = Math.min(1, (hu.p || 0) + (dt / hu.dur) * fondMul * helped);
    if (!houseScaffold) {
      houseScaffold = makeScaffold(5.4, 4.4, 3.8);
      houseScaffold.position.copy(houseGroup.position);
      scene.add(houseScaffold);
    }
    if (hu.p >= 1) {
      S.houseLv++;
      S.def = Math.min(maxDef(), S.def + 45);
      scene.remove(houseScaffold);
      houseScaffold = null;
      S.houseUp = null;
      addLog('Camp', `✅ Maison améliorée au niveau ${S.houseLv} (+2 🛏️ lits, +45 PV de palissade) !`);
      questProgress('build', 1);
      save();
    }
  }

  // Défrichage des lots : progresse tout seul, plus vite avec Bûcherons, Ferrailleurs et Constructeurs au travail.
  S.lots.filter(l => l.state === 'clearing').forEach(l => {
    const workers = S.survivors.filter(sv => (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25 && ['lumberjack', 'scavenger', 'builder'].includes(sv.role)).length;
    const treesBefore = lotTreesRemaining(l);
    l.progress = (l.progress || 0) + dt * (0.25 + 0.2 * workers);
    if (lotTreesRemaining(l) !== treesBefore) buildLotVisuals(); // un arbre de moins : on le voit tomber du décor
    if (l.progress >= 100) {
      l.state = 'cleared';
      l.progress = 100;
      const def = LOT_DEFS.find(d => d.id === l.id);
      buildLotVisuals();
      buildPalissade();
      save();
      addLog('Village', `✅ Lot « ${def?.name || l.id} » défriché ! La palissade s'étend autour (+25 PV max) et tu peux construire dessus.`);
    }
  });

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
        questProgress('produce', 1);
        S.survivors.filter(sv => sv.role === 'farm' && (!sv.stage || sv.stage === 'adulte')).forEach(sv => gainXP(sv, 1));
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
  prodTick('canard', f.ducks || 0, 50, [[['ble', 1]]], 'du blé', () => { S.stock.oeufs = (S.stock.oeufs || 0) + 1; });
  prodTick('oie', f.geese || 0, 70, [[['orge', 1]]], "de l'orge", () => { S.stock.oeufs = (S.stock.oeufs || 0) + 1; if (Math.random() < 0.3) S.stock.viande = (S.stock.viande || 0) + 1; });
  prodTick('lapin', f.rabbits || 0, 40, [[['carottes', 1]]], 'des carottes', () => { S.stock.viande = (S.stock.viande || 0) + 1; if (Math.random() < 0.25) S.stock.cuir = (S.stock.cuir || 0) + 1; });
  prodTick('pigeon', f.pigeons || 0, 60, [[['mais', 1]]], 'du maïs', () => { S.stock.viande = (S.stock.viande || 0) + 1; });
  prodTick('chevre', f.goats || 0, 80, [[['orge', 1]]], "de l'orge", () => { S.stock.lait = (S.stock.lait || 0) + 1; });

  customRuntime.forEach((rt) => {
    const { data, group, plant } = rt;
    const movePaused = data.movedAt && (Date.now() - data.movedAt < 20000);
    if (data.kind === 'plot') {
      if (data.state === 'growing' && !movePaused) {
        data.progress = Math.min(1, (data.progress || 0) + (dt * growthMul()) / (CROPS[data.crop]?.grow || 45));
        if (data.progress >= 1) data.state = 'ready';
      }
      if (plant && plant.userData.cropKey !== (data.crop || 'salades')) {
        rt.plant = swapCropVisual(group, plant, data.crop || 'salades');
      }
      if (rt.plant) {
        const s = 0.45 + (data.progress || 0) * 0.9;
        rt.plant.scale.set(s, s, s);
      }
    } else if (data.kind === 'farm') {
      if (!movePaused && data.state !== 'building') data.progress = (data.progress || 0) + dt * 0.04 * farmBonus * (1 + 0.25 * (bLevel(data) - 1));
      if (data.progress >= 1) {
        data.progress = 0;
        S.stock.oeufs = (S.stock.oeufs || 0) + 1;
        save();
      }
    } else if (data.kind === 'bakery') {
      const bakers = S.survivors.filter(sv => sv.role === 'baker' && (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
      const useFarine = (S.stock.farine || 0) >= 2; // avec un Moulin, la Boulangerie préfère la farine : meilleur rendement
      if ((useFarine || (S.stock.ble || 0) >= 3) && !movePaused && data.state !== 'building') {
        data.progress = (data.progress || 0) + dt / ((bakers.length ? 7 : 20) / ((S.village?.four ? 2 : 1) * (1 + 0.25 * (bLevel(data) - 1))));
        if (data.progress >= 1) {
          data.progress = 0;
          if (useFarine) { S.stock.farine -= 2; S.stock.pain = (S.stock.pain || 0) + 3; addLog('Boulangerie', 'Fournée terminée : 2 🫙 Farine → 3 🍞 Pain au Grenier (le Moulin rend la boulangerie plus rentable)'); }
          else { S.stock.ble -= 3; S.stock.pain = (S.stock.pain || 0) + 2; addLog('Boulangerie', 'Fournée terminée : 3 🌾 Blé → 2 🍞 Pain au Grenier'); }
          bakers.forEach(b => gainXP(b, 3));
          save();
        }
      } else {
        data.progress = 0;
      }
    } else if (data.kind === 'fumoir') {
      const cooks = S.survivors.filter(sv => sv.role === 'cook' && (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
      const src = (S.stock.viande || 0) >= 1 ? 'viande' : ((S.stock.poisson || 0) >= 1 ? 'poisson' : null);
      if (src && !movePaused && data.state !== 'building') {
        data.progress = (data.progress || 0) + dt / ((cooks.length ? 9 : 24) / (1 + 0.25 * (bLevel(data) - 1)));
        if (data.progress >= 1) {
          data.progress = 0;
          S.stock[src] -= 1;
          S.stock.fume = (S.stock.fume || 0) + 1;
          cooks.forEach(c2 => gainXP(c2, 3));
          save();
          addLog('Fumoir', `🍢 Fumage terminé : 1 ${src === 'viande' ? '🍖 Viande' : '🐟 Poisson'} → 1 Fumé maison au Grenier (vendu 26🪙)`);
        }
      } else {
        data.progress = 0;
      }
    } else if (data.kind === 'moulin') {
      const bakers = S.survivors.filter(sv => sv.role === 'baker' && (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
      if ((S.stock.ble || 0) >= 2 && !movePaused && data.state !== 'building') {
        data.progress = (data.progress || 0) + dt / ((bakers.length ? 8 : 22) / (1 + 0.25 * (bLevel(data) - 1)));
        if (data.progress >= 1) {
          data.progress = 0;
          S.stock.ble -= 2;
          S.stock.farine = (S.stock.farine || 0) + 1;
          bakers.forEach(b => gainXP(b, 3));
          save();
          addLog('Moulin', '🌾 Mouture terminée : 2 Blé → 1 🫙 Farine au Grenier');
        }
      } else {
        data.progress = 0;
      }
    } else if (data.kind === 'couture') {
      const tailors = S.survivors.filter(sv => sv.role === 'tailor' && (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
      if ((S.stock.laine || 0) >= 2 && !movePaused && data.state !== 'building') {
        data.progress = (data.progress || 0) + dt / ((tailors.length ? 9 : 24) / (1 + 0.25 * (bLevel(data) - 1)));
        if (data.progress >= 1) {
          data.progress = 0;
          S.stock.laine -= 2;
          S.stock.vetements = (S.stock.vetements || 0) + 1;
          tailors.forEach(t2 => gainXP(t2, 3));
          save();
          addLog('Couture', '🧵 Vêtement cousu : 2 🧶 Laine → 1 👕 Vêtements au Grenier (vendus 24🪙)');
        }
      } else {
        data.progress = 0;
      }
    } else if (data.kind === 'scierie') {
      const scieurs = S.survivors.filter(sv => sv.role === 'scieur' && (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
      if ((S.wood || 0) >= 2 && !movePaused && data.state !== 'building') {
        data.progress = (data.progress || 0) + dt / ((scieurs.length ? 8 : 22) / (1 + 0.25 * (bLevel(data) - 1)));
        if (data.progress >= 1) {
          data.progress = 0;
          S.wood -= 2;
          S.stock.planches = (S.stock.planches || 0) + 1;
          scieurs.forEach(s2 => gainXP(s2, 3));
          save();
          addLog('Scierie', '🪚 Planches débitées : 2 🪵 Bois → 1 Planche au Grenier (vendable 9🪙)');
        }
      } else {
        data.progress = 0;
      }
    } else if (data.kind === 'atelier') {
      const macons = S.survivors.filter(sv => sv.role === 'macon' && (!sv.stage || sv.stage === 'adulte') && (sv.health ?? 100) > 25);
      if ((S.stone || 0) >= 2 && !movePaused && data.state !== 'building') {
        data.progress = (data.progress || 0) + dt / ((macons.length ? 8 : 22) / (1 + 0.25 * (bLevel(data) - 1)));
        if (data.progress >= 1) {
          data.progress = 0;
          S.stone -= 2;
          S.stock.blocs = (S.stock.blocs || 0) + 1;
          macons.forEach(s2 => gainXP(s2, 3));
          save();
          addLog('Atelier', '🧱 Bloc taillé : 2 🪨 Pierre → 1 Bloc de pierre au Grenier (vendable 12🪙)');
        }
      } else {
        data.progress = 0;
      }
    } else if (data.kind === 'turret') {
      rt.cooldown -= dt;
      if (zombies.length && rt.cooldown <= 0 && data.state !== 'building') {
        const z = nearestZombieInRange(group.position, 26); // portée 26 m : on voit les zombies approcher avant les tirs
        if (z) {
          group.lookAt(z.mesh.position.x, group.position.y, z.mesh.position.z);
          rt.cooldown = Math.max(0.32, 1.15 - S.turretLv * 0.15);
          z.hp -= (10 + S.turretLv * 8) * towerMul * (1 + 0.2 * (bLevel(data) - 1));
          fireTracer(group.position.clone().add(new THREE.Vector3(0, 1.5, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0)));
        }
      }
    } else if (data.kind === 'watchtower') {
      rt.cooldown -= dt;
      if (zombies.length && rt.cooldown <= 0 && data.state !== 'building') {
        const z = nearestZombieInRange(group.position, 30); // la tour voit plus loin : 30 m
        if (z) {
          rt.cooldown = 0.9;
          z.hp -= (6 + S.turretLv * 3) * towerMul * (1 + 0.2 * (bLevel(data) - 1));
          fireTracer(group.position.clone().add(new THREE.Vector3(0, 5.0, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xfff2b0);
        }
      }
    } else if (data.kind === 'sniper') {
      rt.cooldown -= dt;
      if (zombies.length && rt.cooldown <= 0 && data.state !== 'building') {
        const z = nearestZombieInRange(group.position, 45); // 🎯 45 m de portée : LA réponse aux Cracheurs et aux Costauds
        if (z) {
          group.lookAt(z.mesh.position.x, group.position.y, z.mesh.position.z);
          rt.cooldown = 2.2;
          z.hp -= 26 * towerMul * (1 + 0.25 * (bLevel(data) - 1));
          fireTracer(group.position.clone().add(new THREE.Vector3(0, 5.6, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xff5252);
        }
      }
    } else if (data.kind === 'grenade') {
      rt.cooldown -= dt;
      if (zombies.length && rt.cooldown <= 0 && data.state !== 'building') {
        const z = nearestZombieInRange(group.position, 24); // 💥 dégâts de zone : les hordes serrées détestent
        if (z) {
          rt.cooldown = 2.6;
          const dmg = 12 * (1 + 0.2 * (bLevel(data) - 1));
          zombies.forEach(z2 => { if (Math.hypot(z2.mesh.position.x - z.mesh.position.x, z2.mesh.position.z - z.mesh.position.z) < 3.5) z2.hp -= dmg; });
          fireTracer(group.position.clone().add(new THREE.Vector3(0, 1.8, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xff9800);
        }
      }
    } else if (data.kind === 'traps') {
      rt.cooldown -= dt;
      if (rt.cooldown <= 0 && data.state !== 'building') {
        let hit = false;
        zombies.forEach(z => {
          const dx = z.mesh.position.x - group.position.x, dz = z.mesh.position.z - group.position.z;
          if (dx * dx + dz * dz < 5.8) { z.hp -= 12 * (1 + 0.2 * (bLevel(data) - 1)); hit = true; }
        });
        if (hit) rt.cooldown = 0.6;
      }
    } else if (data.kind === 'spotlight') {
      if (rt.light) rt.light.intensity = spotlightNight ? 2.4 : 0;
    } else if (data.kind === 'eolienne') {
      if (rt.blades) rt.blades.rotation.z += dt * (S.weather === 'Vent' ? 3.2 : S.weather === 'Pluie' ? 2.0 : 1.1);
    }
  });

  turrets.forEach(t => {
    t.cooldown -= dt;
    if (!zombies.length) return;
    const z = nearestZombieInRange(t.g.position, 26); // portée 26 m, comme les mitrailleuses posées
    if (!z) return;
    t.g.lookAt(z.mesh.position.x, t.g.position.y, z.mesh.position.z);
    if (t.cooldown <= 0) {
      t.cooldown = Math.max(0.28, 1.1 - S.turretLv * 0.15);
      z.hp -= (12 + S.turretLv * 9) * towerMul;
      fireTracer(t.g.position.clone().add(new THREE.Vector3(0, 1.6, 0)), z.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0)));
    }
  });

  // Chiens : dégâts continus sur le zombie de tête (s'ils sont nourris) + déplacements.
  if (!S.dogsHungry && zombies.length) {
    const hasTrainer = S.survivors.some(sv => sv.role === 'trainer' && (!sv.stage || sv.stage === 'adulte'));
    const dogDps = S.dogs.reduce((t, dg) => t + (DOG_STAGES[dg.stage]?.dps || 0), 0) * (hasTrainer ? 1.25 : 1);
    if (dogDps > 0) zombies[0].hp -= dogDps * dt;
  }
  dogAgents.forEach((da) => {
    const chenil = S.customBuildings.find(b => b.kind === 'chenil');
    let bx = chenil ? chenil.x : -6, bz = chenil ? chenil.z : -6;
    if (da.data.stage === 'berger') { const ch = S.customBuildings.find(b => b.kind === 'champ' && b.state !== 'building'); bx = ch ? ch.x : farmGroup.position.x; bz = ch ? ch.z : farmGroup.position.z; }
    let tx, tz;
    if (zombies.length && da.data.stage !== 'chiot') {
      // Le chien fonce sur le zombie — en passant par la porte, comme tout le monde.
      const zp = zombies[0].mesh.position;
      tx = zp.x; tz = zp.z;
    } else {
      // Vie de chien réaliste : il se REPOSE près du chenil, se lève de temps en temps pour
      // aller renifler un coin vers l'intérieur du camp, puis revient se coucher.
      // (Avant, la cible tournait en cercle autour du chenil et le chien la poursuivait
      // sans fin — « le chiot tourne en rond, ça n'a aucun sens », Laurent 01/01/2027.)
      if (!da.roam) da.roam = { state: 'rest', wait: 2 + Math.random() * 5, tx: bx, tz: bz };
      const r = da.roam;
      if (r.state === 'rest') {
        r.wait -= dt;
        tx = da.group.position.x; tz = da.group.position.z;
        if (r.wait <= 0) {
          const toCx = -bx, toCz = -bz, len = Math.hypot(toCx, toCz) || 1;
          const fwd = 0.8 + Math.random() * 1.8, side = (Math.random() * 2 - 1) * 1.6;
          r.tx = bx + (toCx / len) * fwd + (-toCz / len) * side;
          r.tz = bz + (toCz / len) * fwd + (toCx / len) * side;
          r.state = 'walk';
        }
      } else {
        tx = r.tx; tz = r.tz;
        if (Math.hypot(tx - da.group.position.x, tz - da.group.position.z) < 0.25) { r.state = 'rest'; r.wait = 3 + Math.random() * 7; }
      }
    }
    const st = navTarget(da, da.group.position.x, da.group.position.z, tx, tz);
    const dx = st.x - da.group.position.x, dz = st.z - da.group.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 0.15) {
      const sp = (da.data.stage === 'combat' ? 3.4 : 2.4) * dt;
      tryStepPos(da.group.position, da.group.position.x + (dx / dist) * Math.min(sp, dist), da.group.position.z + (dz / dist) * Math.min(sp, dist));
      da.group.lookAt(st.x, 0, st.z);
      da.phase += dt * 11;
      poseQuadrupedWalk(da.rig, da.phase, da.data.stage === 'chiot' ? 0.35 : 0.5);
    } else {
      poseQuadrupedIdle(da.rig);
    }
    if (da.rig && da.rig.tail) da.rig.tail.rotation.y = Math.sin(now * 0.007 + da.phase * 2) * 0.4;
    if (da.rig && da.rig.neck) da.rig.neck.rotation.y = Math.sin(now * 0.0006 + da.phase) * 0.3;
  });

  tickWildAnimals(dt);
  updateAnimalPoses(dt, now);
  updateSmallAnimals(dt, now);

  for (let i = zombies.length - 1; i >= 0; i--) {
    const z = zombies[i];
    if (z.hp <= 0) {
      scene.remove(z.mesh); zombies.splice(i, 1); S.gold += 18; S.scrap += 3;
      if (z.type === 'carrier') { // 🎒 le Porteur lâche son sac : butin bonus !
        const bonusOr = 15 + Math.floor(Math.random() * 21);
        S.gold += bonusOr; S.scrap += 4;
        let seedMsg = '';
        if (Math.random() < 0.5) { const keys = Object.keys(S.seeds || {}); if (keys.length) { const k = keys[Math.floor(Math.random() * keys.length)]; S.seeds[k] = (S.seeds[k] || 0) + 2; seedMsg = ` et 2 graines`; } }
        addLog('Combat', `🎒 Un Porteur est tombé : son sac contenait +${bonusOr}🪙, +4⚙️${seedMsg} !`);
      }
      if (z.type === 'brute') addLog('Combat', '💥 Un Costaud est tombé ! La palissade respire.');
      questProgress('kill', 1);
      S.survivors.filter(sv => sv.role === 'guard' && (!sv.stage || sv.stage === 'adulte')).forEach(sv => gainXP(sv, 3));
      if (S.survivors.some(sv => sv.role === 'smith' && (!sv.stage || sv.stage === 'adulte'))) {
        S._smithLoot = (S._smithLoot || 0) + 1;
        if (S._smithLoot >= 8) { S._smithLoot = 0; S.scrap += 2; addLog('Forgeron', '♻️ Ferraille récupérée sur le champ de bataille : +2⚙️'); }
      }
      continue;
    }
    // Le zombie avance jusqu'au mur le plus proche et le frappe sur place : il ne traverse plus la palissade.
    // Le Cracheur, lui, s'arrête à ~6 m et crache son acide de loin.
    const stand = zombieStandPoint(z.mesh.position);
    const zdx = stand.x - z.mesh.position.x, zdz = stand.z - z.mesh.position.z;
    const zd = Math.hypot(zdx, zdz);
    const stopDist = z.type === 'spitter' ? 5.8 : 0.3;
    // 🌀⚠️ Défenses de terrain : barbelés (vitesse ÷2, 2 PV/s) et fossé à pieux
    // (vitesse ×0,3, 6 PV/s) — à poser DEVANT la palissade pour user la horde.
    let zoneMul = 1;
    for (const fb of S.customBuildings) {
      if (fb.state === 'building') continue;
      if (fb.kind !== 'barbeles' && fb.kind !== 'fosse') continue;
      const fdx = z.mesh.position.x - fb.x, fdz = z.mesh.position.z - fb.z, fd2 = fdx * fdx + fdz * fdz;
      if (fb.kind === 'barbeles' && fd2 < 5.3) { zoneMul = Math.min(zoneMul, 0.5); z.hp -= 2 * dt * (1 + 0.2 * (bLevel(fb) - 1)); }
      else if (fb.kind === 'fosse' && fd2 < 3.2) { zoneMul = Math.min(zoneMul, 0.3); z.hp -= 6 * dt * (1 + 0.2 * (bLevel(fb) - 1)); }
    }
    if (zd > stopDist) {
      const zStep = Math.min(zd - (z.type === 'spitter' ? 5.8 : 0), z.speed * dt * (spotlightNight ? 0.82 : 1) * zoneMul);
      tryStepPosSegs(z.mesh.position, z.mesh.position.x + (zdx / zd) * zStep, z.mesh.position.z + (zdz / zd) * zStep, zombieSegments());
      z.mesh.lookAt(stand.x, 0, stand.z);
      z.phase += dt * (4.5 + z.speed * 1.7); z.moving = true; z.working = null;
    }
    else if (z.type === 'spitter') {
      z.moving = false; z.working = 'attack'; z.atkCd -= dt;
      if (z.atkCd <= 0) { z.atkCd = 2.4; if (S.def > 0) S.def = Math.max(0, S.def - 3); else S.hp = Math.max(0, S.hp - 4); fireTracer(new THREE.Vector3(z.mesh.position.x, 1.5, z.mesh.position.z), new THREE.Vector3(stand.x, 1.1, stand.z), 0x7ee83c); }
    }
    else { z.moving = false; z.working = 'attack'; z.atkCd -= dt; if (z.atkCd <= 0) { z.atkCd = 1.2; const dm = z.dmgMul || 1; if (S.def > 0) S.def = Math.max(0, S.def - Math.round(4 * dm)); else S.hp = Math.max(0, S.hp - Math.round(5 * dm)); } }
    poseHuman(z, dt, now);
  }

  if (S.hp <= 0) {
    S.hp = 0;
    if (!window._gameOverLogged) {
      window._gameOverLogged = true;
      addLog('Alerte', 'Le camp est tombé ! Clique sur Reset ou soigne-toi.');
    }
  }

  if (zombies.length > 0 || spawnQueue > 0) hadZ = true;
  else if (hadZ) { hadZ = false; S.wave++; const reward = S._fullMoonWave ? 80 : 40; S.gold += reward; if (dailyAttackInProgress) { dailyAttackInProgress = false; S.lastAttackSlot = dailyAttackDate; S.pendingDaily = null; const ns = nextSlot(new Date()); addLog('Système', `Attaque repoussée ! +${reward}🪙${S._fullMoonWave ? ' (récompense de pleine lune doublée 🌕)' : ''} — prochaine attaque à ${ns.h}h00 : tu as 3 heures pour réparer et améliorer tes défenses.`); } else { addLog('Système', `Vague repoussée ! +${reward}🪙 (Vague ${S.wave}).`); } S._fullMoonWave = false; S._sirenWave = false; save(); }

  for (let i = tracers.length - 1; i >= 0; i--) {
    tracers[i].life -= dt;
    if (tracers[i].life <= 0) { scene.remove(tracers[i].line); tracers[i].line.geometry.dispose(); tracers[i].line.material.dispose(); tracers.splice(i, 1); }
  }

  // Déplacement de la vue au clavier (ZQSD / flèches, codes physiques donc OK en AZERTY).
  if (keysDown.size) {
    const fwd = new THREE.Vector3();
    camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0));
    const mv = new THREE.Vector3();
    if (keysDown.has('KeyW') || keysDown.has('ArrowUp')) mv.add(fwd);
    if (keysDown.has('KeyS') || keysDown.has('ArrowDown')) mv.sub(fwd);
    if (keysDown.has('KeyD') || keysDown.has('ArrowRight')) mv.add(right);
    if (keysDown.has('KeyA') || keysDown.has('ArrowLeft')) mv.sub(right);
    if (mv.lengthSq() > 0) {
      mv.normalize().multiplyScalar(22 * dt);
      camera.position.add(mv);
      controls.target.add(mv);
    }
  }

  riverFlow.forEach((f, i) => { f.position.x += dt * (0.7 + (i % 3) * 0.25); if (f.position.x > 340) f.position.x = -340; });
  waterTex.offset.x -= dt * 0.015;
  clouds.forEach(cl => { cl.position.x += dt * cl.userData.speed; if (cl.position.x > 95) cl.position.x = -95; });
  smokeGroup.position.set(houseGroup.position.x + 1.23, 3.95, houseGroup.position.z + 0.5);
  smokePuffs.forEach((sp, i) => {
    const tt = (now * 0.00007 + sp.userData.off) % 1;
    sp.position.set(Math.sin(tt * 5 + i) * 0.22 * tt + tt * 0.9, tt * 2.9, Math.cos(tt * 4 + i) * 0.12 * tt);
    const sc = 0.55 + tt * 2.0;
    sp.scale.set(sc, sc, 1);
    sp.material.opacity = 0.40 * (1 - tt) * Math.min(1, tt * 7);
  });
  motes.rotation.y = now * 0.000008;
  motes.position.y = Math.sin(now * 0.0004) * 0.15;
  controls.update();
  renderer.render(scene, camera);

  hudAcc += dt;
  if (hudAcc >= 0.15) { hudAcc = 0; syncHud(); }
  mapAcc += dt;
  if (mapAcc >= 0.25) { mapAcc = 0; drawMinimap(); }
}

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

if (window.__zhSetProgress) window.__zhSetProgress(88, 'Ta sauvegarde est chargée, dernière main aux défenses…');
applySeasonVisual();
applyVisualUpgrades(S);
buildPalissade();
buildLotVisuals();
buildBridge();
rebuildDogs();
syncHud();
initCloud();
initDailySystem();
if (!S.quests || S.quests.day !== S.day) rollDailyQuests();
if (S.weatherDay !== S.day) rollWeather();
if (!S.shop || S.shop.day !== S.day) rollShop();
requestAnimationFrame(loop);
// Écran de chargement : quelques images rendues derrière l'écran, puis on le
// laisse s'effacer en fondu (le jeu est prêt).
setTimeout(() => { if (window.__zhReady) window.__zhReady(); }, 400);
