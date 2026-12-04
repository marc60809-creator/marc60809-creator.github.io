import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SCENE_CAMERAS } from './data.js';
import { initLandingCanvas } from './landingCanvas.js';
import { buildCozyRoom } from './room.js';
import { buildOfficeRoom } from './officeRoom.js';
import { buildGalleryRoom } from './galleryRoom.js';
import { buildStoreProducts } from './products3d.js';
import { createVinylAudioEngine } from './vinylAudio.js';
import { createUIController } from './ui.js';
import { initStoryExperience } from './storyExperience.js';

// Initialize Kettle-style minimalist floating Pompompurin landing cover
initLandingCanvas(document.getElementById('landing-canvas'));

// Cozy Web Audio Christmas Vinyl Player Engine
const vinylAudio = createVinylAudioEngine();

const container = document.getElementById('canvas-container');

// ------------------------------------------------------------------
// 1. RENDERER, SCENE, ENVIRONMENT & CAMERA
// ------------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(
  container.clientWidth || window.innerWidth,
  container.clientHeight || window.innerHeight
);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#F3EBE0');
scene.fog = new THREE.Fog('#F3EBE0', 7.5, 17);

const pmremGenerator = new THREE.PMREMGenerator(renderer);
const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
scene.environment = envRT.texture;
scene.environmentIntensity = 0.45;

let activeSceneId = 'dining';

function isPortraitMobile() {
  const w = container.clientWidth || window.innerWidth;
  const h = container.clientHeight || window.innerHeight;
  return w < 768 || w / h < 0.88;
}

function getResponsiveFov() {
  const w = container.clientWidth || window.innerWidth;
  const h = container.clientHeight || window.innerHeight;
  const aspect = w / h;
  if (aspect < 0.72) return 60;
  if (aspect < 1.0) return 48;
  return 38;
}

function getSceneCamera(key) {
  const cam = SCENE_CAMERAS[key] || SCENE_CAMERAS.dining;
  if (isPortraitMobile() && cam.mobilePos && cam.mobileTarget) {
    return { pos: cam.mobilePos, target: cam.mobileTarget };
  }
  return { pos: cam.pos, target: cam.target };
}

const initCam = getSceneCamera('dining');
const camera = new THREE.PerspectiveCamera(
  getResponsiveFov(),
  (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
  0.08,
  40
);
camera.position.set(...initCam.pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(...initCam.target);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.enableZoom = false; // Allow native vertical scrolling across Landing -> 3D -> Showcase -> Board -> Footer
controls.maxPolarAngle = Math.PI / 2 - 0.04;
controls.minPolarAngle = 0.25;
controls.minDistance = 0.85;
controls.maxDistance = 8.2;
controls.minAzimuthAngle = -Math.PI * 0.46;
controls.maxAzimuthAngle = Math.PI * 0.46;
controls.panSpeed = 0.5;
controls.update();

// Mobile-friendly 3D Rotation Lock/Unlock toggle so vertical touch scrolling never gets trapped!
const btn3dLock = document.getElementById('btn-3d-lock');
const stageLockIcon = document.getElementById('stage-lock-icon');
const stageLockLabel = document.getElementById('stage-lock-label');
let is3DRotationLocked = window.innerWidth <= 900;

function apply3DLockState() {
  controls.enabled = !is3DRotationLocked;
  renderer.domElement.style.touchAction = is3DRotationLocked ? 'pan-y' : 'none';
  if (btn3dLock) {
    btn3dLock.classList.toggle('is-unlocked', !is3DRotationLocked);
    btn3dLock.setAttribute('aria-pressed', !is3DRotationLocked ? 'true' : 'false');
  }
  if (stageLockIcon) stageLockIcon.textContent = is3DRotationLocked ? '🔓' : '🔒';
  if (stageLockLabel) {
    stageLockLabel.textContent = is3DRotationLocked ? '開啟 3D 旋轉' : '鎖定 3D（方便滑動）';
  }
}

if (btn3dLock) {
  btn3dLock.addEventListener('click', () => {
    is3DRotationLocked = !is3DRotationLocked;
    apply3DLockState();
  });
}
apply3DLockState();

// ------------------------------------------------------------------
// 2. WARM LIGHTING RIG (Shared + Scene-Specific Lamps)
// ------------------------------------------------------------------
const hemiLight = new THREE.HemisphereLight('#FFF8EC', '#C8A882', 0.92);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight('#FFF1D6', 1.85);
sunLight.position.set(-4.2, 3.6, 2.2);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 0.5;
sunLight.shadow.camera.far = 15;
sunLight.shadow.camera.left = -3.8;
sunLight.shadow.camera.right = 3.8;
sunLight.shadow.camera.top = 3.6;
sunLight.shadow.camera.bottom = -2.6;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.normalBias = 0.015;
scene.add(sunLight);

const fillLight = new THREE.DirectionalLight('#FFEEDB', 0.52);
fillLight.position.set(3.2, 1.9, 2.8);
scene.add(fillLight);

// Dining room overhead pendant light
const pendantLight = new THREE.PointLight('#FFC978', 0.9, 7.5, 1.5);
pendantLight.position.set(0, 1.65, -0.05);
scene.add(pendantLight);

// Dining sideboard corner lamp
const sideboardLight = new THREE.PointLight('#FFB764', 0.35, 4.0, 1.8);
sideboardLight.position.set(-0.08, 0.15, -2.05);
scene.add(sideboardLight);

// Office architect brass desk lamp light
const deskLampLight = new THREE.PointLight('#FFBA62', 0.0, 6.2, 1.4);
deskLampLight.position.set(0.98, 0.72, -0.32);
scene.add(deskLampLight);

// ------------------------------------------------------------------
// 3. BUILD ALL 3 COMPLETE 3D SCENES + TABLE PRODUCTS
// ------------------------------------------------------------------
const diningRefs = buildCozyRoom(scene);
const officeRefs = buildOfficeRoom(scene);
const galleryRefs = buildGalleryRoom(scene);
const productEntries = buildStoreProducts(scene, activeSceneId);
const productMap = new Map(productEntries.map((e) => [e.product.id, e]));

// Mood interpolator (0 = Morning Sun, 0.5 = Golden Afternoon, 1 = Warm Evening)
const colorMorningBg = new THREE.Color('#F4EDE3');
const colorAfternoonBg = new THREE.Color('#EBDAC2');
const colorEveningBg = new THREE.Color('#231C18');

const colorMorningSun = new THREE.Color('#FFF4DF');
const colorAfternoonSun = new THREE.Color('#FFC680');
const colorEveningSun = new THREE.Color('#475680');

const colorMorningSky = new THREE.Color('#FFF9EC');
const colorAfternoonSky = new THREE.Color('#FFD492');
const colorEveningSky = new THREE.Color('#232D47');

let lastMoodT = 0.28;

function updateRoomMood(t) {
  lastMoodT = Math.max(0, Math.min(1, t));
  const clamped = lastMoodT;
  const bg = new THREE.Color();
  const sunCol = new THREE.Color();
  const skyCol = new THREE.Color();
  const isOffice = activeSceneId === 'office';
  const isGallery = activeSceneId === 'gallery';

  let lampIntensity = 0;
  let bulbGlow = 0;

  if (clamped < 0.5) {
    const k = clamped * 2;
    bg.lerpColors(colorMorningBg, colorAfternoonBg, k);
    sunCol.lerpColors(colorMorningSun, colorAfternoonSun, k);
    skyCol.lerpColors(colorMorningSky, colorAfternoonSky, k);
    sunLight.intensity = THREE.MathUtils.lerp(1.9, 1.55, k);
    sunLight.position.set(
      THREE.MathUtils.lerp(-4.2, -4.6, k),
      THREE.MathUtils.lerp(3.7, 2.2, k),
      THREE.MathUtils.lerp(2.2, 1.6, k)
    );
    hemiLight.intensity = THREE.MathUtils.lerp(0.95, 0.72, k);
    fillLight.intensity = THREE.MathUtils.lerp(0.54, 0.4, k);
    lampIntensity = THREE.MathUtils.lerp(0.65, 1.75, k);
    bulbGlow = THREE.MathUtils.lerp(0.85, 1.9, k);
    sideboardLight.intensity = !isOffice && !isGallery ? THREE.MathUtils.lerp(0.22, 0.85, k) : 0;
    diningRefs.accentLampShadeMat.emissiveIntensity = THREE.MathUtils.lerp(0.22, 0.75, k);
    officeRefs.laptopScreenMat.emissiveIntensity = THREE.MathUtils.lerp(0.32, 0.55, k);
    scene.environmentIntensity = THREE.MathUtils.lerp(0.46, 0.34, k);
    pendantLight.color.set('#FFC978');
    deskLampLight.color.set('#FFC978');
  } else {
    const k = (clamped - 0.5) * 2;
    bg.lerpColors(colorAfternoonBg, colorEveningBg, k);
    sunCol.lerpColors(colorAfternoonSun, colorEveningSun, k);
    skyCol.lerpColors(colorAfternoonSky, colorEveningSky, k);
    sunLight.intensity = THREE.MathUtils.lerp(1.55, 0.18, k);
    sunLight.position.set(-4.6, THREE.MathUtils.lerp(2.2, 1.4, k), 1.4);
    hemiLight.intensity = THREE.MathUtils.lerp(0.72, 0.25, k);
    fillLight.intensity = THREE.MathUtils.lerp(0.4, 0.18, k);
    lampIntensity = THREE.MathUtils.lerp(1.75, 4.4, k);
    bulbGlow = THREE.MathUtils.lerp(1.9, 3.6, k);
    sideboardLight.intensity = !isOffice && !isGallery ? THREE.MathUtils.lerp(0.85, 2.1, k) : 0;
    diningRefs.accentLampShadeMat.emissiveIntensity = THREE.MathUtils.lerp(0.75, 1.7, k);
    officeRefs.laptopScreenMat.emissiveIntensity = THREE.MathUtils.lerp(0.55, 0.95, k);
    scene.environmentIntensity = THREE.MathUtils.lerp(0.34, 0.12, k);
    pendantLight.color.set('#FFB052');
    deskLampLight.color.set('#FFAD4C');
  }

  pendantLight.intensity = isOffice ? lampIntensity * 0.48 : isGallery ? lampIntensity * 0.85 : lampIntensity;
  deskLampLight.intensity = isOffice ? lampIntensity * 0.92 : 0;
  galleryRefs.treeGlowLight.intensity = isGallery ? Math.max(1.2, lampIntensity * 0.95) : 0;
  diningRefs.bulbMat.emissiveIntensity = bulbGlow;
  officeRefs.deskBulbMat.emissiveIntensity = bulbGlow;

  scene.background.copy(bg);
  scene.fog.color.copy(bg);
  sunLight.color.copy(sunCol);
  diningRefs.windowSkyMat.color.copy(skyCol);
  officeRefs.windowSkyMat.color.copy(skyCol);
}

// ------------------------------------------------------------------
// 4. SMOOTH CAMERA FLIGHT, 3-SCENE SWITCHING & SELECTION STATE
// ------------------------------------------------------------------
let selectedProductId = null;
let hoveredProductId = null;
let hoveredGalleryArtIdx = null;
let hoveredWishTree = false;
let hoveredVinylPlayer = false;

const camTransition = {
  active: false,
  startTime: 0,
  duration: 820,
  fromPos: new THREE.Vector3(),
  toPos: new THREE.Vector3(),
  fromTarget: new THREE.Vector3(),
  toTarget: new THREE.Vector3(),
};

function flyCameraTo(posArr, targetArr) {
  camTransition.active = true;
  camTransition.startTime = performance.now();
  camTransition.fromPos.copy(camera.position);
  camTransition.toPos.set(...posArr);
  camTransition.fromTarget.copy(controls.target);
  camTransition.toTarget.set(...targetArr);
}

controls.addEventListener('start', () => {
  camTransition.active = false;
});

function focusProductCamera(entry) {
  const sceneKey = activeSceneId === 'office' ? 'office' : 'dining';
  const placement = entry.product.scenes[sceneKey];
  const isWide = window.innerWidth > 960;
  const targetOffsetX = isWide ? 0.22 : 0.0;

  flyCameraTo(placement.cameraPos, [
    placement.cameraTarget[0] + targetOffsetX,
    placement.cameraTarget[1],
    placement.cameraTarget[2],
  ]);
}

function focusWishTreeCamera() {
  const isWide = window.innerWidth > 960;
  const cam = getSceneCamera('wishTree');
  flyCameraTo(cam.pos, [cam.target[0] + (isWide ? 0.35 : 0), cam.target[1], cam.target[2]]);
}

function selectProduct(id) {
  const entry = productMap.get(id);
  if (!entry) return;
  if (activeSceneId === 'gallery') {
    switchScene('dining');
    ui.applySceneUI('dining');
  }
  selectedProductId = id;
  ui.closeWishDrawer();
  focusProductCamera(entry);
  ui.openProductDrawer(entry.product);
}

function resetView() {
  selectedProductId = null;
  const cam = getSceneCamera(activeSceneId);
  flyCameraTo(cam.pos, cam.target);
  ui.closeProductDrawer();
  ui.closeWishDrawer();
}

function switchScene(sceneId) {
  if (sceneId !== 'dining' && sceneId !== 'office' && sceneId !== 'gallery') return;
  activeSceneId = sceneId;

  const isGallery = sceneId === 'gallery';
  diningRefs.roomGroup.visible = sceneId === 'dining';
  officeRefs.officeGroup.visible = sceneId === 'office';
  galleryRefs.galleryGroup.visible = isGallery;

  // Toggle table products visibility (shown on Dining Table & Office Desk; hidden inside Art Gallery)
  for (const entry of productEntries) {
    entry.root.visible = !isGallery;
    if (!isGallery) {
      const placement = entry.product.scenes[sceneId];
      entry.targetPos.set(...placement.position);
      entry.baseRotY = placement.rotationY;
    }
  }

  // Unlock full 360° orbit inside the Open-Sided Front/Back Art Gallery so visitors can spin freely to see both walls!
  controls.minAzimuthAngle = isGallery ? -Infinity : -Math.PI * 0.46;
  controls.maxAzimuthAngle = isGallery ? Infinity : Math.PI * 0.46;

  updateRoomMood(lastMoodT);

  if (isGallery) {
    selectedProductId = null;
    ui.closeProductDrawer();
    const cam = getSceneCamera('gallery');
    flyCameraTo(cam.pos, cam.target);
  } else {
    ui.closeWishDrawer();
    if (selectedProductId) {
      const entry = productMap.get(selectedProductId);
      if (entry) focusProductCamera(entry);
    } else {
      const cam = getSceneCamera(sceneId);
      flyCameraTo(cam.pos, cam.target);
    }
  }
}

function setWallArtwork(src, label) {
  if (diningRefs.setWallArtwork) {
    diningRefs.setWallArtwork(src, label);
  }
  if (activeSceneId !== 'dining') {
    switchScene('dining');
    ui.applySceneUI('dining');
  } else {
    resetView();
  }
}

async function handleVinylToggle() {
  await vinylAudio.toggle();
  ui.updateVinylUI(vinylAudio.getState());
}

async function handleVinylNext() {
  const st = await vinylAudio.nextTrack();
  ui.updateVinylUI(st);
}

const ui = createUIController({
  onSelectProduct: selectProduct,
  onResetView: resetView,
  onMoodChange: updateRoomMood,
  onSceneChange: switchScene,
  onSetWallArt: setWallArtwork,
  onFocusWishTree: focusWishTreeCamera,
  onWishesUpdated: (wishes) => {
    galleryRefs.syncWishOrnaments(wishes);
  },
  onVinylToggle: handleVinylToggle,
  onVinylNext: handleVinylNext,
});

// ------------------------------------------------------------------
// 5. RAYCASTING (PRODUCTS IN HOME/OFFICE + ARTWORKS & WISH TREE IN GALLERY)
// ------------------------------------------------------------------
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
const interactiveProductRoots = productEntries.map((e) => e.root);
const interactiveDiningRoots = [...interactiveProductRoots, diningRefs.vinylGroup];
const interactiveGalleryRoots = [
  ...galleryRefs.clickableFrames.map((f) => f.group),
  galleryRefs.treeGroup,
];

let pointerDownPos = { x: 0, y: 0 };

function hitTestActiveScene(clientX, clientY) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);

  if (activeSceneId === 'gallery') {
    // Only raycast currently visible gallery objects (skip hidden cutaway wall!)
    const visibleGalleryRoots = galleryRefs.clickableFrames
      .filter((f) => f.group.parent && f.group.parent.visible)
      .map((f) => f.group);
    visibleGalleryRoots.push(galleryRefs.treeGroup);

    const hits = raycaster.intersectObjects(visibleGalleryRoots, true);
    if (hits.length > 0) {
      const ud = hits[0].object.userData;
      if (ud.isWishTree) return { type: 'wishTree' };
      if (typeof ud.galleryArtworkIdx === 'number') {
        return { type: 'galleryArt', idx: ud.galleryArtworkIdx, label: ud.galleryLabel };
      }
    }
    return null;
  }

  const roots = activeSceneId === 'dining' ? interactiveDiningRoots : interactiveProductRoots;
  const hits = raycaster.intersectObjects(roots, true);
  if (hits.length > 0) {
    const ud = hits[0].object.userData;
    if (ud.isVinylPlayer) return { type: 'vinyl' };
    if (ud.productId) return { type: 'product', id: ud.productId };
  }
  return null;
}

renderer.domElement.addEventListener('pointermove', (e) => {
  const hit = hitTestActiveScene(e.clientX, e.clientY);
  hoveredProductId = null;
  hoveredGalleryArtIdx = null;
  hoveredWishTree = false;
  hoveredVinylPlayer = false;

  if (!hit) {
    container.classList.remove('is-hovering-product');
    ui.hideHoverTooltip();
    return;
  }

  container.classList.add('is-hovering-product');
  if (hit.type === 'product') {
    hoveredProductId = hit.id;
    const entry = productMap.get(hit.id);
    if (entry) ui.showHoverTooltip(entry.product, e.clientX, e.clientY);
  } else if (hit.type === 'vinyl') {
    hoveredVinylPlayer = true;
    const s = ui.getStrings();
    ui.showCustomTooltip(s.vinylTooltipTitle, s.vinylTooltipSub, e.clientX, e.clientY);
  } else if (hit.type === 'wishTree') {
    hoveredWishTree = true;
    ui.showCustomTooltip('🎄 聖誕許願樹', '點擊掛上願望 ✨', e.clientX, e.clientY);
  } else if (hit.type === 'galleryArt') {
    hoveredGalleryArtIdx = hit.idx;
    ui.showCustomTooltip(hit.label || 'GALLERY', '點擊放大欣賞', e.clientX, e.clientY);
  }
});

renderer.domElement.addEventListener('pointerleave', () => {
  hoveredProductId = null;
  hoveredGalleryArtIdx = null;
  hoveredWishTree = false;
  hoveredVinylPlayer = false;
  container.classList.remove('is-hovering-product');
  ui.hideHoverTooltip();
});

renderer.domElement.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('pointerup', (e) => {
  const dx = e.clientX - pointerDownPos.x;
  const dy = e.clientY - pointerDownPos.y;
  if (Math.hypot(dx, dy) < 6) {
    const hit = hitTestActiveScene(e.clientX, e.clientY);
    if (!hit) return;
    if (hit.type === 'product') {
      selectProduct(hit.id);
    } else if (hit.type === 'vinyl') {
      handleVinylToggle();
    } else if (hit.type === 'wishTree') {
      focusWishTreeCamera();
      ui.openWishDrawer();
    } else if (hit.type === 'galleryArt') {
      ui.openGalleryArtwork(hit.idx);
    }
  }
});

// ------------------------------------------------------------------
// 6. RESIZE & ANIMATION LOOP
// ------------------------------------------------------------------
window.addEventListener('resize', () => {
  const w = container.clientWidth || window.innerWidth;
  const h = container.clientHeight || window.innerHeight;
  camera.fov = getResponsiveFov();
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  if (!selectedProductId && !camTransition.active) {
    const cam = getSceneCamera(activeSceneId);
    camera.position.set(...cam.pos);
    controls.target.set(...cam.target);
    controls.update();
  }
});

const clock = new THREE.Clock();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  if (camTransition.active) {
    const rawT = Math.min(1, (now - camTransition.startTime) / camTransition.duration);
    const ease = 1 - Math.pow(1 - rawT, 3);
    camera.position.lerpVectors(camTransition.fromPos, camTransition.toPos, ease);
    controls.target.lerpVectors(camTransition.fromTarget, camTransition.toTarget, ease);
    if (rawT >= 1) camTransition.active = false;
  }

  controls.update();

  // Animate table products (Dining & Office scenes)
  if (activeSceneId !== 'gallery') {
    for (const entry of productEntries) {
      entry.root.position.lerp(entry.targetPos, Math.min(1, dt * 8));

      const isHovered = hoveredProductId === entry.product.id;
      const isSelected = selectedProductId === entry.product.id;
      const targetHover = isHovered || isSelected ? 1 : 0;
      entry.hoverAmount = THREE.MathUtils.lerp(entry.hoverAmount, targetHover, dt * 8);

      const bob = isSelected ? Math.sin(elapsed * 2.4) * 0.004 : 0;
      const liftHeight = entry.product.id === 'bundle' ? 0.012 : 0.018;
      entry.liftGroup.position.y = entry.baseLiftY + entry.hoverAmount * liftHeight + bob;

      const turnOffset =
        isHovered && entry.product.id !== 'bundle' ? Math.sin(elapsed * 3.0) * 0.06 : 0;
      entry.root.rotation.y = THREE.MathUtils.lerp(
        entry.root.rotation.y,
        entry.baseRotY + turnOffset,
        dt * 6
      );

      const pulse = 0.85 + Math.sin(elapsed * 3.2) * 0.15;
      entry.halo.material.opacity = entry.hoverAmount * (isSelected ? 0.85 : 0.6) * pulse;
      const haloScale = 1 + entry.hoverAmount * 0.05;
      if (entry.product.id === 'bundle') {
        entry.halo.scale.set(1.12 * haloScale, 0.62 * haloScale, 1);
      } else {
        entry.halo.scale.set(haloScale, haloScale, 1);
      }
    }
  } else {
    // Auto-cutaway front/back walls based on camera position so 360° viewing is never obstructed!
    galleryRefs.updateWallVisibility(camera.position);

    // Animate 3D Gallery wall frame hover halos & twinkling Christmas Wishing Tree!
    for (const f of galleryRefs.clickableFrames) {
      const target = hoveredGalleryArtIdx === f.artworkIdx ? 1 : 0;
      f.hoverAmt = THREE.MathUtils.lerp(f.hoverAmt, target, dt * 8);
      f.glowBorder.material.opacity = f.hoverAmt * 0.72;
    }

    galleryRefs.starMesh.rotation.y = elapsed * 0.75;
    galleryRefs.starMat.emissiveIntensity = 1.45 + Math.sin(elapsed * 3.2) * 0.45;
    galleryRefs.treeHalo.material.opacity = hoveredWishTree
      ? 0.85
      : 0.28 + Math.sin(elapsed * 2.4) * 0.12;

    for (const fl of galleryRefs.fairyLights) {
      fl.mat.emissiveIntensity = 1.0 + Math.sin(elapsed * 3.6 + fl.phase) * 0.65;
    }
  }

  // Animate 3D Christmas Vinyl Turntable (spin platter, swing tonearm, glow LED, float music notes!)
  const vinylPlaying = vinylAudio.getState().isPlaying;
  if (diningRefs.roomGroup.visible && diningRefs.platterGroup) {
    if (vinylPlaying) {
      diningRefs.platterGroup.rotation.y -= dt * 1.95; // Classic 33 1/3 RPM spin
    }
    const targetArmRot = vinylPlaying ? -0.44 : 0.05;
    diningRefs.tonearmPivot.rotation.y = THREE.MathUtils.lerp(
      diningRefs.tonearmPivot.rotation.y,
      targetArmRot,
      dt * 4.5
    );
    diningRefs.vinylLedMat.emissiveIntensity = THREE.MathUtils.lerp(
      diningRefs.vinylLedMat.emissiveIntensity,
      vinylPlaying ? 2.6 : 0.15,
      dt * 6
    );
    diningRefs.vinylHalo.material.opacity = THREE.MathUtils.lerp(
      diningRefs.vinylHalo.material.opacity,
      hoveredVinylPlayer ? 0.78 : vinylPlaying ? 0.42 : 0.0,
      dt * 6
    );
    for (const np of diningRefs.noteParticles) {
      if (vinylPlaying) {
        const cycle = (elapsed * 0.45 + np.phase) % 1;
        np.group.position.y = 0.15 + cycle * 0.36;
        np.group.position.x = -0.05 + Math.sin(elapsed * 2.2 + np.phase) * 0.06;
        np.group.rotation.y = elapsed * 1.2 + np.phase;
        np.mat.opacity = Math.sin(cycle * Math.PI) * 0.9;
      } else {
        np.mat.opacity = THREE.MathUtils.lerp(np.mat.opacity, 0, dt * 6);
      }
    }
  }

  if (diningRefs.dustMotes && diningRefs.roomGroup.visible) {
    const posAttr = diningRefs.dustMotes.geometry.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      let y = posAttr.getY(i) + dt * 0.018;
      if (y > 1.8) y = 0.15;
      posAttr.setY(i, y);
    }
    posAttr.needsUpdate = true;
  }

  renderer.render(scene, camera);
}

// Initialize Cozy Living-Room Theater, Daily Oracle & Quiz, Nordic Living Guide, and Pet/Pudding Counter
initStoryExperience({
  onJumpToScene: (sceneId, moodVal) => {
    ui.scrollToStageTop();
    if (sceneId && sceneId !== activeSceneId) {
      ui.applySceneUI(sceneId);
      switchScene(sceneId);
    }
    if (typeof moodVal === 'number') {
      ui.applyMoodUI(moodVal);
    }
  },
});

requestAnimationFrame(animate);

requestAnimationFrame(() => {
  setTimeout(() => ui.hideIntro(), 380);
});
