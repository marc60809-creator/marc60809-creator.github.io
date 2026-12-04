import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  createOakWoodTexture,
  createLinenTexture,
  createRugTexture,
  createWallArtTexture,
  createVinylDiscTexture,
} from './textures.js';

/**
 * Builds the warm Japanese/Nordic cozy home dining room & hero solid oak table.
 * Table top sits cleanly at y = 0.
 */
export function buildCozyRoom(scene) {
  const roomGroup = new THREE.Group();
  roomGroup.name = 'CozyHomeRoom';

  const FLOOR_Y = -1.12;

  // Shared materials
  const tableWoodTex = createOakWoodTexture({
    baseHex: '#C99864',
    grainHex: '#A77443',
    darkHex: '#84552B',
    planks: 6,
    repeatX: 1,
    repeatY: 1,
  });
  const tableWoodMat = new THREE.MeshStandardMaterial({
    map: tableWoodTex,
    roughness: 0.44,
    metalness: 0.04,
  });

  const legWoodTex = createOakWoodTexture({
    baseHex: '#BA8855',
    grainHex: '#966638',
    darkHex: '#7A4F28',
    planks: 3,
  });
  const legWoodMat = new THREE.MeshStandardMaterial({
    map: legWoodTex,
    roughness: 0.5,
    metalness: 0.03,
  });

  const floorWoodTex = createOakWoodTexture({
    baseHex: '#D8BA96',
    grainHex: '#BD9B74',
    darkHex: '#9E7D58',
    planks: 8,
    repeatX: 4,
    repeatY: 4,
  });
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorWoodTex,
    roughness: 0.65,
    metalness: 0.02,
  });

  const wallMat = new THREE.MeshStandardMaterial({
    color: '#F5EFE4',
    roughness: 0.9,
    metalness: 0.0,
  });

  const trimWoodMat = new THREE.MeshStandardMaterial({
    color: '#D5B893',
    roughness: 0.58,
    metalness: 0.02,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#C3A65A',
    roughness: 0.3,
    metalness: 0.78,
  });

  const ceramicCreamMat = new THREE.MeshStandardMaterial({
    color: '#FAF6EE',
    roughness: 0.36,
    metalness: 0.04,
  });

  // ------------------------------------------------------------------
  // 1. FLOOR & WOVEN AREA RUG
  // ------------------------------------------------------------------
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR_Y;
  floor.receiveShadow = true;
  roomGroup.add(floor);

  const rug = new THREE.Mesh(
    new RoundedBoxGeometry(4.8, 0.018, 3.2, 2, 0.008),
    new THREE.MeshStandardMaterial({
      map: createRugTexture(),
      roughness: 0.95,
    })
  );
  rug.position.set(0, FLOOR_Y + 0.009, 0.05);
  rug.receiveShadow = true;
  roomGroup.add(rug);

  // ------------------------------------------------------------------
  // 2. BACK WALL & LEFT WINDOW WALL
  // ------------------------------------------------------------------
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(14, 5.2, 0.18), wallMat);
  backWall.position.set(0, FLOOR_Y + 2.6, -2.55);
  backWall.receiveShadow = true;
  roomGroup.add(backWall);

  // Baseboard along back wall
  const backBaseboard = new THREE.Mesh(new THREE.BoxGeometry(14, 0.14, 0.04), trimWoodMat);
  backBaseboard.position.set(0, FLOOR_Y + 0.07, -2.44);
  roomGroup.add(backBaseboard);

  // Right wall (warm plaster, far enough to never block orbit)
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 5.2, 12), wallMat);
  rightWall.position.set(4.6, FLOOR_Y + 2.6, 0.5);
  rightWall.receiveShadow = true;
  roomGroup.add(rightWall);

  // Left wall constructed around a sunlit window opening (x = -3.4)
  const leftWallX = -3.45;
  const wallBottom = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.12, 12), wallMat);
  wallBottom.position.set(leftWallX, FLOOR_Y + 0.56, 0.5);
  wallBottom.receiveShadow = true;
  roomGroup.add(wallBottom);

  const wallTop = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.85, 12), wallMat);
  wallTop.position.set(leftWallX, 2.92, 0.5);
  roomGroup.add(wallTop);

  const wallBackSide = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.25, 3.2), wallMat);
  wallBackSide.position.set(leftWallX, 1.0, -2.7);
  wallBackSide.receiveShadow = true;
  roomGroup.add(wallBackSide);

  const wallFrontSide = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.25, 5.4), wallMat);
  wallFrontSide.position.set(leftWallX, 1.0, 3.8);
  wallFrontSide.receiveShadow = true;
  roomGroup.add(wallFrontSide);

  // Sunlit Window Frame, Mullions, Sky Backing & Sheer Linen Curtains
  const windowGroup = new THREE.Group();
  windowGroup.position.set(leftWallX + 0.04, 1.0, 0.0);

  const windowSkyMat = new THREE.MeshBasicMaterial({ color: '#FFF7E4' });
  const windowSky = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 2.15), windowSkyMat);
  windowSky.rotation.y = Math.PI / 2;
  windowSky.position.set(-0.22, 0, 0);
  windowGroup.add(windowSky);

  // Wooden outer frame & mullions
  const frameDepth = 0.24;
  const frameThick = 0.065;
  const topFrame = new THREE.Mesh(new THREE.BoxGeometry(frameDepth, frameThick, 2.3), trimWoodMat);
  topFrame.position.set(0, 1.02, 0);
  const sillFrame = new THREE.Mesh(new THREE.BoxGeometry(frameDepth + 0.08, 0.055, 2.38), trimWoodMat);
  sillFrame.position.set(0.04, -1.0, 0);
  const leftFrame = new THREE.Mesh(new THREE.BoxGeometry(frameDepth, 2.08, frameThick), trimWoodMat);
  leftFrame.position.set(0, 0, -1.12);
  const rightFrame = new THREE.Mesh(new THREE.BoxGeometry(frameDepth, 2.08, frameThick), trimWoodMat);
  rightFrame.position.set(0, 0, 1.12);
  const midV = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.0, 0.045), trimWoodMat);
  const midH = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, 2.2), trimWoodMat);
  midH.position.set(0, 0.14, 0);
  windowGroup.add(topFrame, sillFrame, leftFrame, rightFrame, midV, midH);

  // Sheer linen curtain rod & soft pleated curtains
  const curtainRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.016, 2.85, 16),
    brassMat
  );
  curtainRod.rotation.x = Math.PI / 2;
  curtainRod.position.set(0.18, 1.16, 0);
  windowGroup.add(curtainRod);

  const curtainMat = new THREE.MeshStandardMaterial({
    map: createLinenTexture({ baseHex: '#FBF7F0', threadHex: '#EAE0D0', withTrim: false }),
    roughness: 0.92,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
  });

  for (const side of [-1, 1]) {
    const curtainGroup = new THREE.Group();
    for (let f = 0; f < 5; f++) {
      const fold = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.075, 2.55, 12, 1, true),
        curtainMat
      );
      fold.scale.set(0.55, 1, 1);
      fold.position.set(0.18 + (f % 2) * 0.025, -0.1, side * (0.94 + f * 0.095));
      curtainGroup.add(fold);
    }
    windowGroup.add(curtainGroup);
  }
  roomGroup.add(windowGroup);

  // ------------------------------------------------------------------
  // 3. HERO SOLID OAK WOODEN DINING TABLE (Top exactly at y = 0)
  // ------------------------------------------------------------------
  const tableGroup = new THREE.Group();
  tableGroup.name = 'WoodenDiningTable';

  const tableTop = new THREE.Mesh(
    new RoundedBoxGeometry(3.26, 0.088, 1.82, 5, 0.026),
    tableWoodMat
  );
  tableTop.position.set(0, -0.044, 0);
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  tableGroup.add(tableTop);

  // Recessed apron frame under the table
  const apronLong1 = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.085, 0.04), legWoodMat);
  apronLong1.position.set(0, -0.125, -0.7);
  const apronLong2 = apronLong1.clone();
  apronLong2.position.z = 0.7;
  const apronShort1 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.085, 1.4), legWoodMat);
  apronShort1.position.set(-1.35, -0.125, 0);
  const apronShort2 = apronShort1.clone();
  apronShort2.position.x = 1.35;
  tableGroup.add(apronLong1, apronLong2, apronShort1, apronShort2);

  // Four gently splayed tapered wooden legs
  const legGeo = new THREE.CylinderGeometry(0.042, 0.028, 1.07, 18);
  const legCoords = [
    [-1.34, -0.69, 0.06, -0.05],
    [1.34, -0.69, -0.06, -0.05],
    [-1.34, 0.69, 0.06, 0.05],
    [1.34, 0.69, -0.06, 0.05],
  ];
  for (const [lx, lz, rz, rx] of legCoords) {
    const leg = new THREE.Mesh(legGeo, legWoodMat);
    leg.position.set(lx, -0.6, lz);
    leg.rotation.set(rx, 0, rz);
    leg.castShadow = true;
    leg.receiveShadow = true;
    tableGroup.add(leg);

    // Subtle brass foot cap
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.029, 0.045, 16), brassMat);
    cap.position.set(lx + Math.sin(rz) * 0.52, FLOOR_Y + 0.024, lz - Math.sin(rx) * 0.52);
    tableGroup.add(cap);
  }

  // Natural linen table runner across the middle-back of the wooden table
  const runnerMat = new THREE.MeshStandardMaterial({
    map: createLinenTexture({ baseHex: '#F7F1E7', threadHex: '#E5DAC8', trimHex: '#BFA560', withTrim: true }),
    roughness: 0.92,
  });
  const runner = new THREE.Mesh(
    new RoundedBoxGeometry(2.92, 0.006, 0.64, 2, 0.002),
    runnerMat
  );
  runner.position.set(0, 0.003, -0.34);
  runner.receiveShadow = true;
  tableGroup.add(runner);

  roomGroup.add(tableGroup);

  // ------------------------------------------------------------------
  // 4. COZY DINING CHAIRS (Framed behind & left of table)
  // ------------------------------------------------------------------
  function buildWoodenChair() {
    const chair = new THREE.Group();
    const cushionMat = new THREE.MeshStandardMaterial({
      color: '#F3ECE0',
      roughness: 0.9,
    });

    // Seat cushion
    const seat = new THREE.Mesh(new RoundedBoxGeometry(0.54, 0.06, 0.52, 4, 0.022), cushionMat);
    seat.position.y = 0.52;
    seat.castShadow = true;
    seat.receiveShadow = true;
    chair.add(seat);

    // Wooden seat frame
    const frame = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.045, 0.54, 3, 0.012), legWoodMat);
    frame.position.y = 0.48;
    chair.add(frame);

    // Legs
    const cLegGeo = new THREE.CylinderGeometry(0.021, 0.016, 0.49, 12);
    for (const [cx, cz] of [[-0.22, -0.21], [0.22, -0.21], [-0.22, 0.21], [0.22, 0.21]]) {
      const l = new THREE.Mesh(cLegGeo, legWoodMat);
      l.position.set(cx, 0.245, cz);
      l.castShadow = true;
      chair.add(l);
    }

    // Backrest posts & curved wooden back rail
    for (const bx of [-0.22, 0.22]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.54, 12), legWoodMat);
      post.position.set(bx, 0.76, -0.22);
      post.rotation.x = -0.1;
      post.castShadow = true;
      chair.add(post);
    }
    const backRail = new THREE.Mesh(
      new RoundedBoxGeometry(0.54, 0.14, 0.04, 4, 0.016),
      legWoodMat
    );
    backRail.position.set(0, 0.96, -0.25);
    backRail.rotation.x = -0.08;
    backRail.castShadow = true;
    chair.add(backRail);

    return chair;
  }

  const chair1 = buildWoodenChair();
  chair1.position.set(-0.92, FLOOR_Y, -1.04);
  chair1.rotation.y = 0.14;
  roomGroup.add(chair1);

  const chair2 = buildWoodenChair();
  chair2.position.set(0.92, FLOOR_Y, -1.04);
  chair2.rotation.y = -0.16;
  roomGroup.add(chair2);

  const chair3 = buildWoodenChair();
  chair3.position.set(-1.98, FLOOR_Y, 0.22);
  chair3.rotation.y = Math.PI / 2 + 0.18;
  roomGroup.add(chair3);

  // ------------------------------------------------------------------
  // 5. BACK WALL SIDEBOARD, SHELF, FRAMED BOTANICAL ART & DECOR
  // ------------------------------------------------------------------
  const sideboard = new THREE.Group();
  sideboard.position.set(-0.75, FLOOR_Y, -2.12);

  const sbBody = new THREE.Mesh(new RoundedBoxGeometry(2.1, 0.72, 0.48, 3, 0.015), legWoodMat);
  sbBody.position.y = 0.52;
  sbBody.castShadow = true;
  sbBody.receiveShadow = true;
  sideboard.add(sbBody);

  for (const [sx, sz] of [[-0.92, -0.18], [0.92, -0.18], [-0.92, 0.18], [0.92, 0.18]]) {
    const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.015, 0.18, 10), legWoodMat);
    sl.position.set(sx, 0.09, sz);
    sideboard.add(sl);
  }
  // Brass cabinet handles
  for (const hx of [-0.35, 0.35]) {
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 12), brassMat);
    knob.position.set(hx, 0.56, 0.255);
    sideboard.add(knob);
  }

  // Ceramic vase + dried eucalyptus on sideboard
  const vase = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, 0),
        new THREE.Vector2(0.065, 0),
        new THREE.Vector2(0.095, 0.12),
        new THREE.Vector2(0.055, 0.25),
        new THREE.Vector2(0.042, 0.32),
        new THREE.Vector2(0.052, 0.34),
      ],
      24
    ),
    ceramicCreamMat
  );
  vase.position.set(-0.62, 0.88, 0.02);
  vase.castShadow = true;
  sideboard.add(vase);

  const stemMat = new THREE.MeshStandardMaterial({ color: '#70845D', roughness: 0.75 });
  const leafMat = new THREE.MeshStandardMaterial({ color: '#8EA376', roughness: 0.7 });
  for (let s = 0; s < 3; s++) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.006, 0.44, 6), stemMat);
    stem.position.set(-0.62 + (s - 1) * 0.03, 1.32, 0.02 + (s % 2) * 0.02);
    stem.rotation.z = (s - 1) * 0.22;
    sideboard.add(stem);

    for (let l = 0; l < 4; l++) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), leafMat);
      leaf.scale.set(1, 0.28, 1.3);
      leaf.position.set(
        -0.62 + (s - 1) * 0.06 + (l % 2 === 0 ? 0.035 : -0.035),
        1.24 + l * 0.065,
        0.02
      );
      sideboard.add(leaf);
    }
  }

  // Warm ceramic table accent lamp on right side of sideboard
  const accentLampBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.085, 0.22, 20),
    ceramicCreamMat
  );
  accentLampBase.position.set(0.66, 0.99, 0.02);
  const accentLampShadeMat = new THREE.MeshStandardMaterial({
    color: '#FFF4DE',
    emissive: '#FFBE6B',
    emissiveIntensity: 0.35,
    roughness: 0.85,
  });
  const accentLampShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.16, 0.19, 24, 1, true),
    accentLampShadeMat
  );
  accentLampShade.position.set(0.66, 1.18, 0.02);
  sideboard.add(accentLampBase, accentLampShade);

  roomGroup.add(sideboard);

  // Floating oak wall shelf above sideboard
  const shelf = new THREE.Mesh(new RoundedBoxGeometry(1.45, 0.045, 0.24, 3, 0.01), tableWoodMat);
  shelf.position.set(-0.85, 0.92, -2.33);
  shelf.castShadow = true;
  shelf.receiveShadow = true;
  roomGroup.add(shelf);

  // Cute stacked hardcover books on floating shelf
  const bookColors = ['#E3D4BC', '#C7B08A', '#8F9B7E'];
  bookColors.forEach((col, i) => {
    const book = new THREE.Mesh(
      new RoundedBoxGeometry(0.24, 0.042, 0.17, 2, 0.005),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.78 })
    );
    book.position.set(-1.18 + i * 0.01, 0.964 + i * 0.043, -2.33);
    book.rotation.y = (i - 1) * 0.08;
    roomGroup.add(book);
  });

  // Framed Gallery Artwork on right side of back wall (positioned cleanly below floating header!)
  const frameGroup = new THREE.Group();
  frameGroup.position.set(1.22, 0.6, -2.44);
  const artFrame = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.92, 0.045, 3, 0.008), legWoodMat);
  artFrame.castShadow = true;
  const wallArtMat = new THREE.MeshStandardMaterial({
    map: createWallArtTexture(),
    roughness: 0.52,
  });
  const artCanvas = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.82), wallArtMat);
  artCanvas.position.z = 0.024;
  frameGroup.add(artFrame, artCanvas);
  roomGroup.add(frameGroup);

  function setWallArtwork(imageSrc, captionLabel = 'MARC & POMPOMPURIN') {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 768;
      c.height = 768;
      const ctx = c.getContext('2d');
      // Warm museum cream mat background
      ctx.fillStyle = '#FBF7F0';
      ctx.fillRect(0, 0, 768, 768);

      // Cover-crop cleanly inside inner matted frame
      const pad = 42;
      const inner = 768 - pad * 2;
      const scale = Math.max(inner / img.width, inner / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad, pad, inner, inner - 32);
      ctx.clip();
      ctx.drawImage(img, pad + (inner - dw) / 2, pad + (inner - 32 - dh) / 2, dw, dh);
      ctx.restore();

      // Subtle hairline border & editorial caption under artwork
      ctx.strokeStyle = 'rgba(170, 146, 73, 0.45)';
      ctx.lineWidth = 3;
      ctx.strokeRect(pad, pad, inner, inner - 32);
      ctx.fillStyle = '#7A6C55';
      ctx.font = '700 18px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(captionLabel, 384, 742);

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      if (wallArtMat.map) wallArtMat.map.dispose();
      wallArtMat.map = tex;
      wallArtMat.needsUpdate = true;
    };
    img.src = imageSrc;
  }

  // Default: hang Marc & Pompompurin's personal avatar artwork on the 3D home wall!
  setWallArtwork('assets/weekly/mark-purin-avatar.jpg', 'MARC & POMPOMPURIN · HOME GALLERY');

  // ------------------------------------------------------------------
  // 6. OVERHEAD WARM CERAMIC & BRASS PENDANT LAMP
  // ------------------------------------------------------------------
  const pendantGroup = new THREE.Group();
  pendantGroup.position.set(0, 1.88, -0.05);

  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 1.3, 8), brassMat);
  cord.position.y = 0.76;
  const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.08, 16), brassMat);
  socket.position.y = 0.12;

  const shadePoints = [
    new THREE.Vector2(0.045, 0.11),
    new THREE.Vector2(0.14, 0.09),
    new THREE.Vector2(0.25, 0.02),
    new THREE.Vector2(0.32, -0.09),
    new THREE.Vector2(0.30, -0.095),
    new THREE.Vector2(0.23, 0.01),
    new THREE.Vector2(0.045, 0.09),
  ];
  const shade = new THREE.Mesh(
    new THREE.LatheGeometry(shadePoints, 36),
    new THREE.MeshStandardMaterial({
      color: '#F8F2E7',
      roughness: 0.42,
      side: THREE.DoubleSide,
    })
  );
  shade.castShadow = true;

  const bulbMat = new THREE.MeshStandardMaterial({
    color: '#FFF9EC',
    emissive: '#FFCC7A',
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 18), bulbMat);
  bulb.position.y = -0.03;

  pendantGroup.add(cord, socket, shade, bulb);
  roomGroup.add(pendantGroup);

  // ------------------------------------------------------------------
  // 7. VINTAGE 3D VINYL RECORD PLAYER (CHRISTMAS LP!) + TABLE PROPS
  // ------------------------------------------------------------------
  // Sculpted Vintage Walnut & Brass Turntable on left side of the living/dining table!
  const vinylGroup = new THREE.Group();
  vinylGroup.name = 'ChristmasVinylPlayer';
  vinylGroup.position.set(-1.18, 0, -0.2);
  vinylGroup.rotation.y = 0.24;

  const walnutMat = new THREE.MeshStandardMaterial({
    map: createOakWoodTexture({
      baseHex: '#8E5B34',
      grainHex: '#6F4322',
      darkHex: '#512E15',
      planks: 3,
    }),
    roughness: 0.38,
    metalness: 0.06,
  });

  // 4 little brass feet
  for (const [fx, fz] of [[-0.2, -0.15], [0.2, -0.15], [-0.2, 0.15], [0.2, 0.15]]) {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.015, 0.016, 12), brassMat);
    foot.position.set(fx, 0.008, fz);
    vinylGroup.add(foot);
  }

  // Walnut plinth box
  const plinth = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.072, 0.4, 4, 0.014), walnutMat);
  plinth.position.y = 0.048;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  vinylGroup.add(plinth);

  // Dark recessed top deck plate
  const deckPlate = new THREE.Mesh(
    new RoundedBoxGeometry(0.46, 0.012, 0.36, 2, 0.004),
    new THREE.MeshStandardMaterial({ color: '#2B2622', roughness: 0.45, metalness: 0.35 })
  );
  deckPlate.position.y = 0.086;
  vinylGroup.add(deckPlate);

  // Brushed metallic platter & spinning Christmas Vinyl LP disc
  const platterGroup = new THREE.Group();
  platterGroup.position.set(-0.045, 0.098, 0.0);

  const metalPlatter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.158, 0.162, 0.014, 36),
    new THREE.MeshStandardMaterial({ color: '#CFC9BE', roughness: 0.26, metalness: 0.8 })
  );
  platterGroup.add(metalPlatter);

  const vinylDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.152, 0.152, 0.005, 42),
    new THREE.MeshStandardMaterial({
      map: createVinylDiscTexture(),
      roughness: 0.22,
      metalness: 0.24,
    })
  );
  vinylDisc.position.y = 0.0095;
  vinylDisc.castShadow = true;
  platterGroup.add(vinylDisc);

  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.022, 12), brassMat);
  spindle.position.y = 0.016;
  platterGroup.add(spindle);
  vinylGroup.add(platterGroup);

  // Articulated Brass Tonearm (swings onto record when playing!)
  const tonearmPivot = new THREE.Group();
  tonearmPivot.position.set(0.168, 0.115, -0.105);

  const armBase = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.032, 18), brassMat);
  armBase.position.y = -0.012;
  tonearmPivot.add(armBase);

  const armRod = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.23, 10), brassMat);
  armRod.rotation.x = Math.PI / 2;
  armRod.position.set(0, 0.008, 0.105);
  tonearmPivot.add(armRod);

  const counterweight = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.026, 12), brassMat);
  counterweight.rotation.x = Math.PI / 2;
  counterweight.position.set(0, 0.008, -0.025);
  tonearmPivot.add(counterweight);

  const headshell = new THREE.Mesh(
    new RoundedBoxGeometry(0.022, 0.014, 0.04, 2, 0.003),
    new THREE.MeshStandardMaterial({ color: '#B84040', roughness: 0.35 })
  );
  headshell.position.set(-0.012, 0.004, 0.22);
  headshell.rotation.y = 0.32;
  tonearmPivot.add(headshell);

  tonearmPivot.rotation.y = 0.05; // Resting angle off the record
  vinylGroup.add(tonearmPivot);

  // Front Brass Volume Knob + Warm Power LED indicator
  const volKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.016, 18), brassMat);
  volKnob.position.set(0.175, 0.098, 0.125);
  vinylGroup.add(volKnob);

  const vinylLedMat = new THREE.MeshStandardMaterial({
    color: '#FFCC66',
    emissive: '#FFAA33',
    emissiveIntensity: 0.15,
    roughness: 0.2,
  });
  const vinylLed = new THREE.Mesh(new THREE.SphereGeometry(0.008, 10, 10), vinylLedMat);
  vinylLed.position.set(0.125, 0.095, 0.145);
  vinylGroup.add(vinylLed);

  // Subtle golden halo ring on the wooden table under the vinyl player
  const vinylHalo = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.30, 40),
    new THREE.MeshBasicMaterial({
      color: '#AA9249',
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  vinylHalo.rotation.x = -Math.PI / 2;
  vinylHalo.position.y = 0.006;
  vinylGroup.add(vinylHalo);

  // Floating 3D Golden Music Notes rising gently while vinyl is playing!
  const noteParticles = [];
  const noteMat = new THREE.MeshStandardMaterial({
    color: '#E5C365',
    emissive: '#D4A842',
    emissiveIntensity: 0.65,
    roughness: 0.3,
    transparent: true,
    opacity: 0,
  });
  for (let n = 0; n < 5; n++) {
    const noteG = new THREE.Group();
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), noteMat.clone());
    head.scale.set(1.2, 0.85, 0.7);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.06, 6), head.material);
    stem.position.set(0.014, 0.028, 0);
    const flag = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.008, 0.004), head.material);
    flag.position.set(0.024, 0.052, 0);
    flag.rotation.z = -0.35;
    noteG.add(head, stem, flag);
    noteG.position.set(-0.04 + (n - 2) * 0.04, 0.16, 0);
    vinylGroup.add(noteG);
    noteParticles.push({ group: noteG, mat: head.material, phase: n * 1.25 });
  }

  // Mark every turntable mesh clickable!
  vinylGroup.traverse((obj) => {
    if (obj.isMesh) obj.userData.isVinylPlayer = true;
  });
  roomGroup.add(vinylGroup);

  // Move small potted houseplant neatly onto the back sideboard left corner
  const plantGroup = new THREE.Group();
  plantGroup.position.set(-1.55, FLOOR_Y + 0.88, -2.06);

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.085, 0.18, 22),
    new THREE.MeshStandardMaterial({ color: '#E8DAC8', roughness: 0.72 })
  );
  pot.position.y = 0.09;
  pot.castShadow = true;
  pot.receiveShadow = true;
  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.1, 0.02, 18),
    new THREE.MeshStandardMaterial({ color: '#5A4636', roughness: 0.95 })
  );
  soil.position.y = 0.175;
  plantGroup.add(pot, soil);

  const plantLeafMat = new THREE.MeshStandardMaterial({ color: '#6E8F5B', roughness: 0.52 });
  const leafConfigs = [
    [0.0, 0.26, 0.02, 0.2, 0.0, 0.2],
    [0.07, 0.24, 0.05, 0.5, 0.6, -0.5],
    [-0.07, 0.25, 0.04, 0.4, -0.6, 0.55],
    [0.04, 0.29, -0.06, -0.5, 0.3, -0.35],
    [-0.05, 0.28, -0.05, -0.45, -0.4, 0.42],
    [0.01, 0.33, 0.0, 0.1, 0.9, -0.15],
  ];
  for (const [lx, ly, lz, rx, ry, rz] of leafConfigs) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.006, ly - 0.15, 6), stemMat);
    stem.position.set(lx * 0.45, 0.17 + (ly - 0.17) * 0.5, lz * 0.45);
    stem.rotation.set(rx * 0.5, 0, rz * 0.5);
    plantGroup.add(stem);

    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), plantLeafMat);
    leaf.scale.set(0.95, 0.16, 1.3);
    leaf.position.set(lx, ly, lz);
    leaf.rotation.set(rx, ry, rz);
    leaf.castShadow = true;
    plantGroup.add(leaf);
  }
  roomGroup.add(plantGroup);

  // Small ceramic afternoon-tea plate with golden croissant pastries at back-right of table
  const plateGroup = new THREE.Group();
  plateGroup.position.set(1.18, 0.006, -0.34);

  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.185, 0.14, 0.022, 28),
    new THREE.MeshStandardMaterial({ color: '#DECBB2', roughness: 0.55, metalness: 0.04 })
  );
  plate.position.y = 0.011;
  plate.castShadow = true;
  plate.receiveShadow = true;
  plateGroup.add(plate);

  const pastryMat = new THREE.MeshStandardMaterial({ color: '#D3944C', roughness: 0.62 });
  // Stylized golden croissant roll
  const croissant = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.028, 12, 20, Math.PI * 1.15), pastryMat);
  croissant.rotation.x = Math.PI / 2;
  croissant.rotation.z = 0.5;
  croissant.position.set(-0.02, 0.045, 0.01);
  croissant.castShadow = true;
  plateGroup.add(croissant);

  // Little round butter cookie beside it
  const cookie = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.042, 0.018, 16),
    new THREE.MeshStandardMaterial({ color: '#E0AE6A', roughness: 0.72 })
  );
  cookie.position.set(0.068, 0.032, -0.04);
  cookie.castShadow = true;
  plateGroup.add(cookie);

  roomGroup.add(plateGroup);

  // ------------------------------------------------------------------
  // 8. FLOATING WARM SUNLIT DUST MOTES
  // ------------------------------------------------------------------
  const moteCount = 48;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = -2.4 + Math.random() * 4.4;
    motePositions[i * 3 + 1] = 0.15 + Math.random() * 1.65;
    motePositions[i * 3 + 2] = -1.2 + Math.random() * 2.2;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteMat = new THREE.PointsMaterial({
    color: '#FFECC2',
    size: 0.024,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const dustMotes = new THREE.Points(moteGeo, moteMat);
  roomGroup.add(dustMotes);

  scene.add(roomGroup);

  return {
    roomGroup,
    dustMotes,
    bulbMat,
    accentLampShadeMat,
    windowSkyMat,
    setWallArtwork,
    vinylGroup,
    platterGroup,
    tonearmPivot,
    vinylLedMat,
    vinylHalo,
    noteParticles,
  };
}
