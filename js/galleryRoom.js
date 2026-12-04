import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createOakWoodTexture, createRugTexture } from './textures.js';
import { STORE_INFO, WEEKLY_UPDATES } from './data.js';

const WISH_COLORS = {
  gold: { hex: '#F4C95D', emissive: '#FFBE3B' },
  pink: { hex: '#F4A6BE', emissive: '#FF7FA5' },
  yellow: { hex: '#FBE88A', emissive: '#FFE066' },
  blue: { hex: '#8CC9F2', emissive: '#64B5F6' },
};

/**
 * Helper to create a crisp museum-matted CanvasTexture from an image URL.
 */
function loadFramedArtworkTexture(src, captionText, aspectW, aspectH) {
  const w = Math.round(512 * (aspectW / Math.max(aspectW, aspectH)));
  const h = Math.round(512 * (aspectH / Math.max(aspectW, aspectH)));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(320, w);
  canvas.height = Math.max(320, h);
  const ctx = canvas.getContext('2d');

  // Placeholder warm museum mat while image loads
  ctx.fillStyle = '#FBF7F0';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const cw = canvas.width;
    const ch = canvas.height;
    ctx.fillStyle = '#FBF7F0';
    ctx.fillRect(0, 0, cw, ch);

    const padX = Math.round(cw * 0.065);
    const padTop = Math.round(ch * 0.065);
    const padBottom = Math.round(ch * 0.125);
    const innerW = cw - padX * 2;
    const innerH = ch - padTop - padBottom;

    const scale = Math.max(innerW / img.width, innerH / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;

    ctx.save();
    ctx.beginPath();
    ctx.rect(padX, padTop, innerW, innerH);
    ctx.clip();
    ctx.drawImage(img, padX + (innerW - dw) / 2, padTop + (innerH - dh) / 2, dw, dh);
    ctx.restore();

    ctx.strokeStyle = 'rgba(170, 146, 73, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(padX, padTop, innerW, innerH);

    ctx.fillStyle = '#6E614C';
    ctx.font = '700 15px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionText, cw / 2, ch - Math.round(padBottom * 0.36));

    tex.needsUpdate = true;
  };
  img.src = src;

  return tex;
}

/**
 * Builds a complete 3D Boutique Art Gallery Room displaying ALL Mark & Pompompurin artworks
 * simultaneously across 3 gallery walls, plus an interactive glowing 3D Christmas Wishing Tree!
 */
export function buildGalleryRoom(scene) {
  const galleryGroup = new THREE.Group();
  galleryGroup.name = 'PompompurinArtGallery';
  galleryGroup.visible = false;

  const FLOOR_Y = -1.12;

  // Materials
  const floorMat = new THREE.MeshStandardMaterial({
    map: createOakWoodTexture({
      baseHex: '#D1AE83',
      grainHex: '#B28C5F',
      darkHex: '#8E6B42',
      planks: 8,
      repeatX: 4,
      repeatY: 4,
    }),
    roughness: 0.56,
  });

  const wallMat = new THREE.MeshStandardMaterial({
    color: '#F6F0E6',
    roughness: 0.88,
  });

  const frameWoodMat = new THREE.MeshStandardMaterial({
    map: createOakWoodTexture({
      baseHex: '#B68452',
      grainHex: '#946437',
      darkHex: '#734B24',
      planks: 3,
    }),
    roughness: 0.46,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#C9AA58',
    roughness: 0.28,
    metalness: 0.82,
  });

  // ------------------------------------------------------------------
  // 1. GALLERY ARCHITECTURE (PARQUET FLOOR, 3 WALLS, TRACK RAIL & BENCH)
  // ------------------------------------------------------------------
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR_Y;
  floor.receiveShadow = true;
  galleryGroup.add(floor);

  // Soft cream gallery runner rug
  const rug = new THREE.Mesh(
    new RoundedBoxGeometry(3.8, 0.016, 2.4, 2, 0.006),
    new THREE.MeshStandardMaterial({ map: createRugTexture(), roughness: 0.94 })
  );
  rug.position.set(-0.2, FLOOR_Y + 0.008, -0.35);
  rug.receiveShadow = true;
  galleryGroup.add(rug);

  // Back, Left & Right Gallery Walls (open warm room)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.4, 0.18), wallMat);
  backWall.position.set(0, FLOOR_Y + 2.2, -2.42);
  backWall.receiveShadow = true;
  galleryGroup.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.4, 6.2), wallMat);
  leftWall.position.set(-2.86, FLOOR_Y + 2.2, 0.5);
  leftWall.receiveShadow = true;
  galleryGroup.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.4, 6.2), wallMat);
  rightWall.position.set(2.86, FLOOR_Y + 2.2, 0.5);
  rightWall.receiveShadow = true;
  galleryGroup.add(rightWall);

  // Wooden wainscoting trim & baseboards
  const trimMat = new THREE.MeshStandardMaterial({ color: '#D4B68E', roughness: 0.55 });
  const backBase = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.16, 0.05), trimMat);
  backBase.position.set(0, FLOOR_Y + 0.08, -2.31);
  const leftBase = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 6.0), trimMat);
  leftBase.position.set(-2.75, FLOOR_Y + 0.08, 0.5);
  const rightBase = leftBase.clone();
  rightBase.position.x = 2.75;
  galleryGroup.add(backBase, leftBase, rightBase);

  // Sleek brass gallery picture-lighting rail along back wall
  const trackRail = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 4.6, 12), brassMat);
  trackRail.rotation.z = Math.PI / 2;
  trackRail.position.set(-0.2, 1.98, -1.86);
  galleryGroup.add(trackRail);

  for (const sx of [-1.75, -0.35, 1.05]) {
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.045, 0.12, 14), brassMat);
    can.position.set(sx, 1.92, -1.84);
    can.rotation.x = 0.55;
    galleryGroup.add(can);
  }

  // Cozy oak museum viewing bench in center-left foreground
  const benchGroup = new THREE.Group();
  benchGroup.position.set(-0.42, FLOOR_Y, 0.45);
  const benchSeat = new THREE.Mesh(new RoundedBoxGeometry(1.55, 0.065, 0.46, 4, 0.018), frameWoodMat);
  benchSeat.position.y = 0.44;
  benchSeat.castShadow = true;
  benchSeat.receiveShadow = true;
  benchGroup.add(benchSeat);

  const benchCushion = new THREE.Mesh(
    new RoundedBoxGeometry(1.44, 0.05, 0.38, 4, 0.02),
    new THREE.MeshStandardMaterial({ color: '#F6EFE4', roughness: 0.9 })
  );
  benchCushion.position.y = 0.49;
  benchCushion.castShadow = true;
  benchGroup.add(benchCushion);

  for (const [bx, bz] of [[-0.64, -0.15], [0.64, -0.15], [-0.64, 0.15], [0.64, 0.15]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.018, 0.43, 12), frameWoodMat);
    leg.position.set(bx, 0.215, bz);
    leg.castShadow = true;
    benchGroup.add(leg);
  }
  galleryGroup.add(benchGroup);

  // ------------------------------------------------------------------
  // 2. HANG ALL 9 MARK & POMPOMPURIN ARTWORKS SIMULTANEOUSLY ON THE WALLS!
  // ------------------------------------------------------------------
  const clickableFrames = [];

  const wallPlacements = [
    // Back Wall — Center Hero (Mark & Pompompurin personal portrait!)
    {
      artworkIdx: -1, // Mark & Pompompurin Avatar
      src: STORE_INFO.avatarImage,
      label: 'MARK & POMPOMPURIN',
      pos: [-0.36, 0.68, -2.31],
      rotY: 0,
      w: 1.06,
      h: 1.06,
    },
    // Back Wall — Left Top (WEEK 01 Yokohama Night)
    {
      artworkIdx: 0,
      src: WEEKLY_UPDATES[0].src,
      label: 'WEEK 01 · YOKOHAMA',
      pos: [-1.72, 1.06, -2.31],
      rotY: 0,
      w: 0.98,
      h: 0.72,
    },
    // Back Wall — Left Bottom (WEEK 02 Mt. Fuji Houtou)
    {
      artworkIdx: 1,
      src: WEEKLY_UPDATES[1].src,
      label: 'WEEK 02 · MT. FUJI',
      pos: [-1.72, 0.12, -2.31],
      rotY: 0,
      w: 0.84,
      h: 0.84,
    },
    // Back Wall — Right Top (WEEK 03 Autumn Kawaguchi)
    {
      artworkIdx: 2,
      src: WEEKLY_UPDATES[2].src,
      label: 'WEEK 03 · AUTUMN',
      pos: [0.98, 1.06, -2.31],
      rotY: 0,
      w: 0.98,
      h: 0.72,
    },
    // Back Wall — Right Bottom (WEEK 04 Christmas Market)
    {
      artworkIdx: 3,
      src: WEEKLY_UPDATES[3].src,
      label: 'WEEK 04 · CHRISTMAS',
      pos: [0.98, 0.14, -2.31],
      rotY: 0,
      w: 0.98,
      h: 0.72,
    },
    // Left Wall — Back (WEEK 05 Snow Village)
    {
      artworkIdx: 4,
      src: WEEKLY_UPDATES[4].src,
      label: 'WEEK 05 · SNOW TOWN',
      pos: [-2.74, 0.66, -1.2],
      rotY: Math.PI / 2,
      w: 0.96,
      h: 0.96,
    },
    // Left Wall — Front (WEEK 06 4-Panel Story)
    {
      artworkIdx: 5,
      src: WEEKLY_UPDATES[5].src,
      label: 'WEEK 06 · 4-PANEL',
      pos: [-2.74, 0.66, 0.18],
      rotY: Math.PI / 2,
      w: 1.14,
      h: 0.82,
    },
    // Right Wall — Front-Mid (WEEK 07 Cool Shades Peek)
    {
      artworkIdx: 6,
      src: WEEKLY_UPDATES[6].src,
      label: 'WEEK 07 · COOL PEEK',
      pos: [2.74, 0.68, 0.25],
      rotY: -Math.PI / 2,
      w: 0.72,
      h: 1.02,
    },
    // Right Wall — Front (WEEK 08 Cheeky Peek)
    {
      artworkIdx: 7,
      src: WEEKLY_UPDATES[7].src,
      label: 'WEEK 08 · SIDE-EYE',
      pos: [2.74, 0.68, 1.24],
      rotY: -Math.PI / 2,
      w: 0.72,
      h: 1.02,
    },
  ];

  for (const fp of wallPlacements) {
    const fGroup = new THREE.Group();
    fGroup.position.set(...fp.pos);
    fGroup.rotation.y = fp.rotY;

    const outerFrame = new THREE.Mesh(
      new RoundedBoxGeometry(fp.w + 0.09, fp.h + 0.09, 0.055, 3, 0.01),
      frameWoodMat
    );
    outerFrame.castShadow = true;
    outerFrame.receiveShadow = true;
    fGroup.add(outerFrame);

    const artTex = loadFramedArtworkTexture(fp.src, fp.label, fp.w, fp.h);
    const canvasMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(fp.w, fp.h),
      new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.48 })
    );
    canvasMesh.position.z = 0.029;
    fGroup.add(canvasMesh);

    // Subtle brass museum gallery plaque under each painting
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.042, 0.012), brassMat);
    plaque.position.set(0, -(fp.h / 2 + 0.095), 0.01);
    fGroup.add(plaque);

    // Subtle hover highlight ring around frame
    const glowBorder = new THREE.Mesh(
      new THREE.PlaneGeometry(fp.w + 0.14, fp.h + 0.14),
      new THREE.MeshBasicMaterial({
        color: '#D8BC6A',
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
    );
    glowBorder.position.z = -0.024;
    fGroup.add(glowBorder);

    fGroup.traverse((obj) => {
      if (obj.isMesh) {
        obj.userData.galleryArtworkIdx = fp.artworkIdx;
        obj.userData.galleryLabel = fp.label;
      }
    });

    galleryGroup.add(fGroup);
    clickableFrames.push({
      group: fGroup,
      glowBorder,
      artworkIdx: fp.artworkIdx,
      hoverAmt: 0,
    });
  }

  // ------------------------------------------------------------------
  // 3. INTERACTIVE 3D CHRISTMAS WISHING TREE (STANDING BESIDE THE GALLERY!)
  // ------------------------------------------------------------------
  const treeGroup = new THREE.Group();
  treeGroup.name = 'ChristmasWishTree';
  treeGroup.position.set(1.88, FLOOR_Y, -1.06);

  // Warm wooden stand & tree trunk
  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.12, 24), frameWoodMat);
  standBase.position.y = 0.06;
  standBase.castShadow = true;
  standBase.receiveShadow = true;
  treeGroup.add(standBase);

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.14, 0.44, 14),
    new THREE.MeshStandardMaterial({ color: '#6E4A2E', roughness: 0.88 })
  );
  trunk.position.y = 0.28;
  trunk.castShadow = true;
  treeGroup.add(trunk);

  // 5 Lush Sculpted Pine Foliage Tiers
  const pineColors = ['#2A593C', '#2F6443', '#356E4B', '#3D7A54', '#46865E'];
  const tiers = [
    { y: 0.68, r: 0.72, h: 0.66 },
    { y: 1.06, r: 0.60, h: 0.60 },
    { y: 1.42, r: 0.48, h: 0.54 },
    { y: 1.74, r: 0.36, h: 0.46 },
    { y: 2.02, r: 0.23, h: 0.38 },
  ];
  tiers.forEach((tr, i) => {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(tr.r, tr.h, 20),
      new THREE.MeshStandardMaterial({
        color: pineColors[i],
        roughness: 0.78,
      })
    );
    cone.position.y = tr.y;
    cone.castShadow = true;
    cone.receiveShadow = true;
    treeGroup.add(cone);

    // Soft warm-white snow/tinsel trim ring around each tier skirt
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(tr.r * 0.96, 0.015, 8, 28),
      new THREE.MeshStandardMaterial({ color: '#F5E7C4', roughness: 0.5 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = tr.y - tr.h * 0.45;
    treeGroup.add(rim);
  });

  // Glowing 3D Golden Star Topper
  const starShape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? 0.15 : 0.064;
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    const sx = Math.cos(a) * rad;
    const sy = Math.sin(a) * rad;
    if (i === 0) starShape.moveTo(sx, sy);
    else starShape.lineTo(sx, sy);
  }
  starShape.closePath();

  const starMat = new THREE.MeshStandardMaterial({
    color: '#FFE07A',
    emissive: '#FFBE3B',
    emissiveIntensity: 1.8,
    roughness: 0.22,
    metalness: 0.6,
  });
  const starMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(starShape, { depth: 0.036, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01 }),
    starMat
  );
  starMesh.position.set(0, 2.31, -0.018);
  treeGroup.add(starMesh);

  // Twinkling Fairy Lights spiraling around the pine tree
  const fairyLights = [];
  const lightCount = 30;
  for (let i = 0; i < lightCount; i++) {
    const frac = i / lightCount;
    const y = 0.52 + frac * 1.62;
    const radius = THREE.MathUtils.lerp(0.68, 0.14, frac);
    const angle = frac * Math.PI * 8.5;
    const fMat = new THREE.MeshStandardMaterial({
      color: '#FFF4C8',
      emissive: i % 3 === 0 ? '#FFD066' : i % 3 === 1 ? '#FFB6C8' : '#FFF1B5',
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), fMat);
    bulb.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    treeGroup.add(bulb);
    fairyLights.push({ mesh: bulb, mat: fMat, phase: i * 0.65 });
  }

  // Cozy Gift Boxes nestled around the Christmas Tree base
  const giftSpecs = [
    { pos: [-0.36, 0.13, 0.34], size: [0.24, 0.24, 0.24], col: '#D66B6B', rib: '#F6E0A4', rot: 0.3 },
    { pos: [0.34, 0.11, 0.36], size: [0.22, 0.20, 0.22], col: '#F5E4B2', rib: '#C95A5A', rot: -0.25 },
    { pos: [-0.02, 0.09, 0.46], size: [0.26, 0.16, 0.20], col: '#F4C2D2', rib: '#AA9249', rot: 0.12 },
    { pos: [-0.46, 0.10, -0.04], size: [0.20, 0.18, 0.20], col: '#A9D6F2', rib: '#FFFFFF', rot: 0.45 },
  ];
  for (const g of giftSpecs) {
    const gb = new THREE.Group();
    gb.position.set(...g.pos);
    gb.rotation.y = g.rot;
    const box = new THREE.Mesh(
      new RoundedBoxGeometry(g.size[0], g.size[1], g.size[2], 2, 0.012),
      new THREE.MeshStandardMaterial({ color: g.col, roughness: 0.55 })
    );
    box.castShadow = true;
    box.receiveShadow = true;
    const ribMat = new THREE.MeshStandardMaterial({ color: g.rib, roughness: 0.35 });
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(g.size[0] + 0.008, g.size[1] + 0.008, 0.028), ribMat);
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.028, g.size[1] + 0.008, g.size[2] + 0.008), ribMat);
    gb.add(box, r1, r2);
    treeGroup.add(gb);
  }

  // Golden Selection Halo on floor around the Wishing Tree
  const treeHalo = new THREE.Mesh(
    new THREE.RingGeometry(0.76, 0.81, 48),
    new THREE.MeshBasicMaterial({
      color: '#D8BC6A',
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  treeHalo.rotation.x = -Math.PI / 2;
  treeHalo.position.y = 0.012;
  treeGroup.add(treeHalo);

  // Dynamic 3D Hanging Wish Ornaments Container (populated from live wishes!)
  const wishOrnamentsGroup = new THREE.Group();
  treeGroup.add(wishOrnamentsGroup);

  function syncWishOrnaments(wishes) {
    while (wishOrnamentsGroup.children.length > 0) {
      wishOrnamentsGroup.remove(wishOrnamentsGroup.children[0]);
    }
    const maxShow = Math.min(wishes.length, 24);
    for (let i = 0; i < maxShow; i++) {
      const w = wishes[i];
      const pal = WISH_COLORS[w.color] || WISH_COLORS.gold;
      // Distribute glowing wish cards generously across the front-facing pine branches (+Z hemisphere)
      const frac = 0.14 + ((i * 0.6180339) % 0.72);
      const y = 0.64 + frac * 1.38;
      const r = THREE.MathUtils.lerp(0.65, 0.24, frac) + 0.04;
      const angle = Math.PI * 0.18 + ((i * 1.15) % (Math.PI * 0.72));

      const orn = new THREE.Group();
      orn.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      orn.rotation.y = Math.PI / 2 - angle;

      const cardMat = new THREE.MeshStandardMaterial({
        color: pal.hex,
        emissive: pal.emissive,
        emissiveIntensity: 0.55,
        roughness: 0.3,
      });
      // Cute glowing wish tag ornament + bauble bead
      const tagCard = new THREE.Mesh(new RoundedBoxGeometry(0.082, 0.105, 0.014, 2, 0.005), cardMat);
      tagCard.castShadow = true;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), brassMat);
      bead.position.y = 0.068;
      orn.add(tagCard, bead);
      orn.userData.isWishTree = true;
      orn.traverse((o) => {
        if (o.isMesh) o.userData.isWishTree = true;
      });
      wishOrnamentsGroup.add(orn);
    }
  }

  // Mark every tree mesh clickable as the Wishing Tree!
  treeGroup.traverse((obj) => {
    if (obj.isMesh) obj.userData.isWishTree = true;
  });

  galleryGroup.add(treeGroup);

  // Warm Christmas Tree PointLight (gives cozy festive glow inside the Gallery!)
  const treeGlowLight = new THREE.PointLight('#FFC970', 0.0, 6.0, 1.5);
  treeGlowLight.position.set(1.72, 0.55, -0.78);
  galleryGroup.add(treeGlowLight);

  scene.add(galleryGroup);

  return {
    galleryGroup,
    clickableFrames,
    treeGroup,
    treeHalo,
    starMesh,
    starMat,
    fairyLights,
    treeGlowLight,
    syncWishOrnaments,
  };
}
