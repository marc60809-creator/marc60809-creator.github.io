import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  createCupBodyTexture,
  createCupBaseTexture,
  createCharacterFaceTexture,
  createGiftBoxTextures,
  createPlushFurTexture,
  createPlushFaceTexture,
  createRainbowFleeceTexture,
  createPouchFrontTexture,
} from './textures.js';
import { PRODUCTS } from './data.js';

/**
 * Creates a soft woven cork/rattan coaster beneath each cup on the wooden table.
 */
function createCoaster() {
  const coaster = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.148, 0.01, 32),
    new THREE.MeshStandardMaterial({
      color: '#D9BC91',
      roughness: 0.88,
      metalness: 0.02,
    })
  );
  coaster.position.y = 0.005;
  coaster.receiveShadow = true;
  coaster.castShadow = true;
  return coaster;
}

/**
 * Subtle golden Kettle-inspired selection halo ring resting on the table surface.
 */
function createSelectionHalo(radius = 0.175) {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(radius, radius + 0.016, 48),
    new THREE.MeshBasicMaterial({
      color: '#AA9249',
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.008;
  return ring;
}

/**
 * Sculpts one authentic 500ml Chiikawa / Usagi / Hachiware Mini Milk Tea Tumbler.
 */
function buildChiikawaCup(variant) {
  const palette = {
    chiikawa: {
      lid: '#F4C2D2',
      handle: '#F4C2D2',
      straw: '#F3B8CB',
      headBase: '#FCFBF9',
      earColor: '#FCFBF9',
    },
    usagi: {
      lid: '#F5E190',
      handle: '#F5E190',
      straw: '#F2DC84',
      headBase: '#FAF0B8',
      earColor: '#FAF0B8',
    },
    hachiware: {
      lid: '#A6D5F2',
      handle: '#A6D5F2',
      straw: '#9ACCEB',
      headBase: '#FCFBF9',
      earColor: '#4075BC',
    },
  }[variant];

  const cupRoot = new THREE.Group();
  cupRoot.add(createCoaster());

  // Movable inner body so hover can lift the cup gently off its coaster
  const liftGroup = new THREE.Group();
  liftGroup.position.y = 0.01; // Rests flush on top of coaster
  cupRoot.add(liftGroup);

  // 1. Stepped cylindrical insulated body with distortion-free 1:1 cylindrical UVs!
  // Upper printed cylindrical body wall (u=0.5 faces exact +Z when rotation.y = Math.PI)
  const bodyMat = new THREE.MeshStandardMaterial({
    map: createCupBodyTexture(variant),
    roughness: 0.42,
    metalness: 0.05,
  });
  const upperBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.117, 0.113, 0.194, 48, 1, false),
    bodyMat
  );
  upperBody.position.y = 0.088 + 0.194 / 2;
  upperBody.rotation.y = Math.PI;
  upperBody.castShadow = true;
  upperBody.receiveShadow = true;
  liftGroup.add(upperBody);

  // Smooth tapered shoulder connecting upper body to narrower stepped base
  const solidBaseCol = {
    chiikawa: '#F5D3DD',
    usagi: '#F5F0E2',
    hachiware: '#F0F4F9',
  }[variant];
  const shoulderMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.113, 0.097, 0.022, 48),
    new THREE.MeshStandardMaterial({ color: solidBaseCol, roughness: 0.42, metalness: 0.05 })
  );
  shoulderMesh.position.y = 0.077;
  shoulderMesh.castShadow = true;
  liftGroup.add(shoulderMesh);

  // Narrower stepped lower base with crisp CHIIKAWA / ©nagano logo facing +Z
  const baseMat = new THREE.MeshStandardMaterial({
    map: createCupBaseTexture(variant),
    roughness: 0.42,
    metalness: 0.05,
  });
  const lowerBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.097, 0.091, 0.068, 48),
    baseMat
  );
  lowerBase.position.y = 0.034;
  lowerBase.rotation.y = Math.PI;
  lowerBase.castShadow = true;
  lowerBase.receiveShadow = true;
  liftGroup.add(lowerBase);

  // Brushed SUS316 stainless steel top collar rim peek
  const steelRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.11, 0.005, 10, 36),
    new THREE.MeshStandardMaterial({ color: '#D8DCE0', roughness: 0.24, metalness: 0.85 })
  );
  steelRim.rotation.x = Math.PI / 2;
  steelRim.position.y = 0.283;
  liftGroup.add(steelRim);

  // 2. Ergonomic chunky C-shaped tubular handle on the right (+X)
  const lidHandleMat = new THREE.MeshStandardMaterial({
    color: palette.handle,
    roughness: 0.34,
    metalness: 0.03,
  });
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.108, 0.242, 0),
    new THREE.Vector3(0.172, 0.245, 0),
    new THREE.Vector3(0.206, 0.185, 0),
    new THREE.Vector3(0.186, 0.116, 0),
    new THREE.Vector3(0.105, 0.105, 0),
  ]);
  const handleMesh = new THREE.Mesh(
    new THREE.TubeGeometry(handleCurve, 28, 0.022, 16, false),
    lidHandleMat
  );
  handleMesh.castShadow = true;
  handleMesh.receiveShadow = true;
  liftGroup.add(handleMesh);

  // 3. Domed screw-on lid with thick rolled lip
  const lidProfile = [
    new THREE.Vector2(0.114, 0.282),
    new THREE.Vector2(0.132, 0.292),
    new THREE.Vector2(0.134, 0.308),
    new THREE.Vector2(0.124, 0.324),
    new THREE.Vector2(0.102, 0.346),
    new THREE.Vector2(0.068, 0.362),
    new THREE.Vector2(0.0, 0.366),
  ];
  const lidMesh = new THREE.Mesh(new THREE.LatheGeometry(lidProfile, 48), lidHandleMat);
  lidMesh.castShadow = true;
  lidMesh.receiveShadow = true;
  liftGroup.add(lidMesh);

  // 4. Sculpted 3D Character Head Topper sitting cleanly on lid
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.415, 0.01);

  const headMat = new THREE.MeshStandardMaterial({
    map: createCharacterFaceTexture(variant),
    roughness: 0.36,
    metalness: 0.02,
  });
  const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.072, 36, 28), headMat);
  // Slightly chubby horizontal oval + rotate so u=0.5 (face!) points straight to +Z
  headSphere.scale.set(1.12, 0.94, 0.96);
  headSphere.rotation.y = -Math.PI / 2;
  headSphere.castShadow = true;
  headSphere.receiveShadow = true;
  headGroup.add(headSphere);

  const earMat = new THREE.MeshStandardMaterial({
    color: palette.earColor,
    roughness: 0.36,
  });

  if (variant === 'chiikawa') {
    for (const sx of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.023, 18, 16), earMat);
      ear.scale.set(1.0, 1.02, 0.72);
      ear.position.set(sx * 0.058, 0.052, 0.003);
      ear.castShadow = true;
      headGroup.add(ear);
    }
  } else if (variant === 'usagi') {
    const innerEarMat = new THREE.MeshStandardMaterial({ color: '#F4A6B5', roughness: 0.42 });
    for (const sx of [-1, 1]) {
      const earHolder = new THREE.Group();
      earHolder.position.set(sx * 0.025, 0.062, -0.002);
      earHolder.rotation.z = -sx * 0.09;

      const outerEar = new THREE.Mesh(new THREE.CapsuleGeometry(0.015, 0.064, 10, 16), earMat);
      outerEar.scale.set(1.0, 1.0, 0.68);
      outerEar.position.y = 0.044;
      outerEar.castShadow = true;
      earHolder.add(outerEar);

      const innerEar = new THREE.Mesh(new THREE.CapsuleGeometry(0.0075, 0.044, 8, 12), innerEarMat);
      innerEar.scale.set(1.0, 1.0, 0.45);
      innerEar.position.set(0, 0.042, 0.0075);
      earHolder.add(innerEar);

      headGroup.add(earHolder);
    }
  } else {
    // Hachiware pointed blue cat ears
    for (const sx of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.027, 0.056, 20), earMat);
      ear.scale.set(1.05, 1.0, 0.65);
      ear.position.set(sx * 0.05, 0.056, 0.003);
      ear.rotation.z = -sx * 0.34;
      ear.castShadow = true;
      headGroup.add(ear);
    }
  }

  liftGroup.add(headGroup);

  // 5. Angled matching silicone straw + tethered dust cap rising behind the character head
  const strawMat = new THREE.MeshStandardMaterial({
    color: palette.straw,
    roughness: 0.42,
    metalness: 0.02,
  });
  const strawCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.012, 0.345, -0.042),
    new THREE.Vector3(0.032, 0.445, -0.038),
    new THREE.Vector3(0.068, 0.545, -0.028),
  ]);
  const strawMesh = new THREE.Mesh(
    new THREE.TubeGeometry(strawCurve, 18, 0.013, 12, false),
    strawMat
  );
  strawMesh.castShadow = true;
  liftGroup.add(strawMesh);

  // Silicone dust cap snugly covering straw tip
  const dustCap = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.024, 8, 14), strawMat);
  dustCap.position.set(0.072, 0.556, -0.026);
  dustCap.rotation.z = -0.34;
  dustCap.castShadow = true;
  liftGroup.add(dustCap);

  // Cute hanging tether loop attached to the straw
  const tetherLoop = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.0035, 8, 22), strawMat);
  tetherLoop.position.set(0.088, 0.515, -0.026);
  tetherLoop.rotation.y = 0.25;
  liftGroup.add(tetherLoop);

  const halo = createSelectionHalo(0.17);
  cupRoot.add(halo);

  return { root: cupRoot, liftGroup, halo };
}

/**
 * Builds the 3-pack Authentic ©nagano Retail Gift Box Set (clickable bundle product).
 */
function buildGiftBoxBundle() {
  const bundleRoot = new THREE.Group();
  const liftGroup = new THREE.Group();
  liftGroup.position.y = 0.006; // Rests flush on top of linen table runner
  bundleRoot.add(liftGroup);

  const variants = [
    { key: 'chiikawa', x: -0.27, z: 0.02, rotY: 0.14 },
    { key: 'usagi', x: 0.0, z: -0.02, rotY: -0.02 },
    { key: 'hachiware', x: 0.27, z: 0.02, rotY: -0.16 },
  ];

  const boxW = 0.225;
  const boxH = 0.36;
  const boxD = 0.215;

  for (const v of variants) {
    const { frontTex, sideTex, topTex } = createGiftBoxTextures(v.key);
    const sideMat = new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.58 });
    const frontMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.54 });
    const topMat = new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.58 });
    const bottomMat = new THREE.MeshStandardMaterial({ color: '#F5EFE6', roughness: 0.7 });

    // Three.js BoxGeometry material order: [+x, -x, +y, -y, +z, -z]
    const materials = [sideMat, sideMat, topMat, bottomMat, frontMat, frontMat];
    const box = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH, boxD), materials);
    box.position.set(v.x, boxH / 2, v.z);
    box.rotation.y = v.rotY;
    box.castShadow = true;
    box.receiveShadow = true;
    liftGroup.add(box);
  }

  // Subtle golden Kettle-style ribbon band & tiny wooden price-tag charm in front of center box
  const ribbonMat = new THREE.MeshStandardMaterial({
    color: '#AA9249',
    roughness: 0.35,
    metalness: 0.45,
  });
  const tagPlaque = new THREE.Mesh(
    new RoundedBoxGeometry(0.16, 0.055, 0.012, 2, 0.004),
    ribbonMat
  );
  tagPlaque.position.set(0, 0.032, 0.125);
  tagPlaque.rotation.x = -0.35;
  tagPlaque.castShadow = true;
  liftGroup.add(tagPlaque);

  const halo = createSelectionHalo(0.42);
  halo.scale.set(1.12, 0.62, 1);
  bundleRoot.add(halo);

  return { root: bundleRoot, liftGroup, halo };
}

/**
 * Sculpts a 10cm Japan-exclusive FuRyu Fluffy Sanrio Puppy Plush Charm
 * (Pompompurin / Cinnamoroll / Pochacco) with shaggy fleece texture, satin bow & hanging cord!
 */
function buildSanrioPlush(variant) {
  const palette = {
    purin: {
      furBase: '#F7E39D',
      furLight: '#FFF5CA',
      furShadow: '#DEC16B',
      bow: '#F0AE68',
      cord: '#EEA773',
    },
    cinna: {
      furBase: '#CDE3F3',
      furLight: '#EDF6FD',
      furShadow: '#A2C2DC',
      bow: '#9BD4DB',
      cord: '#8BC0E4',
    },
    pochacco: {
      furBase: '#CBEAD5',
      furLight: '#E9FAF0',
      furShadow: '#9ACBA9',
      bow: '#79CC96',
      cord: '#8EDB9E',
    },
  }[variant];

  const plushRoot = new THREE.Group();
  const liftGroup = new THREE.Group();
  liftGroup.position.y = 0.0;
  plushRoot.add(liftGroup);

  const furMat = new THREE.MeshStandardMaterial({
    map: createPlushFurTexture(palette.furBase, palette.furLight, palette.furShadow),
    roughness: 0.96,
    metalness: 0.0,
  });

  const satinBowMat = new THREE.MeshStandardMaterial({
    color: palette.bow,
    roughness: 0.28,
    metalness: 0.08,
  });

  const cordMat = new THREE.MeshStandardMaterial({
    color: palette.cord,
    roughness: 0.55,
  });

  // 1. Seated chubby fluffy torso + stubby seated legs & arms
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.068, 28, 22), furMat);
  body.scale.set(1.08, 0.94, 0.95);
  body.position.set(0, 0.064, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  liftGroup.add(body);

  // Two seated chubby plush feet sticking slightly forward
  for (const sx of [-1, 1]) {
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 18, 16), furMat);
    foot.scale.set(0.95, 0.85, 1.15);
    foot.position.set(sx * 0.044, 0.024, 0.048);
    foot.castShadow = true;
    liftGroup.add(foot);

    // Little seated side arm
    const arm = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 14), furMat);
    arm.scale.set(0.85, 1.12, 0.9);
    arm.position.set(sx * 0.066, 0.08, 0.024);
    arm.rotation.z = sx * 0.32;
    arm.castShadow = true;
    liftGroup.add(arm);
  }

  // 2. Fluffy shaggy plush hood head + smooth embroidered face panel
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.075, 30, 24), furMat);
  head.scale.set(1.12, 0.96, 0.96);
  head.position.set(0, 0.156, 0);
  head.castShadow = true;
  head.receiveShadow = true;
  liftGroup.add(head);

  const faceMat = new THREE.MeshStandardMaterial({
    map: createPlushFaceTexture(variant),
    roughness: 0.68,
    metalness: 0.0,
  });
  const facePanel = new THREE.Mesh(new THREE.SphereGeometry(0.062, 32, 24), faceMat);
  // Note: rotation.y = -PI/2 maps local X -> parent +Z (depth) and local Z -> parent -X (width)
  facePanel.scale.set(0.42, 0.86, 1.12);
  facePanel.position.set(0, 0.154, 0.056);
  facePanel.rotation.y = -Math.PI / 2; // u=0.5 faces exact +Z!
  liftGroup.add(facePanel);

  // 3. Character-specific floppy fluffy ears & Pompompurin's brown beret!
  if (variant === 'purin') {
    // Classic dark-brown velvet beret + stem nub on top
    const beretMat = new THREE.MeshStandardMaterial({ color: '#6E3B20', roughness: 0.82 });
    const beret = new THREE.Mesh(new THREE.SphereGeometry(0.04, 22, 16), beretMat);
    beret.scale.set(1.16, 0.48, 1.05);
    beret.position.set(0, 0.232, 0.004);
    beret.castShadow = true;
    const stem = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 10), beretMat);
    stem.position.set(0, 0.252, 0.004);
    liftGroup.add(beret, stem);

    for (const sx of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.023, 0.056, 8, 14), furMat);
      ear.scale.set(1.0, 1.0, 0.72);
      ear.position.set(sx * 0.088, 0.145, 0.002);
      ear.rotation.z = sx * 0.24;
      ear.castShadow = true;
      liftGroup.add(ear);
    }
  } else if (variant === 'cinna') {
    // Wide outstretched fluffy baby-blue Cinnamoroll ears!
    for (const sx of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.086, 10, 16), furMat);
      ear.scale.set(1.0, 1.0, 0.72);
      ear.position.set(sx * 0.118, 0.146, -0.004);
      ear.rotation.z = sx * 1.04;
      ear.castShadow = true;
      liftGroup.add(ear);
    }
  } else {
    // Pochacco fluffy drooping mint-green puppy ears
    for (const sx of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.06, 8, 14), furMat);
      ear.scale.set(1.0, 1.0, 0.74);
      ear.position.set(sx * 0.092, 0.142, 0.002);
      ear.rotation.z = sx * 0.44;
      ear.castShadow = true;
      liftGroup.add(ear);
    }
  }

  // 4. Glossy Satin Ribbon Bow at neck
  const bowGroup = new THREE.Group();
  bowGroup.position.set(0, 0.098, 0.066);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.014, 14, 12), satinBowMat);
  bowGroup.add(knot);
  for (const sx of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), satinBowMat);
    loop.scale.set(1.25, 0.72, 0.45);
    loop.position.set(sx * 0.024, 0.002, 0);
    loop.rotation.z = sx * 0.22;
    bowGroup.add(loop);

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.036, 0.004), satinBowMat);
    tail.position.set(sx * 0.015, -0.022, -0.002);
    tail.rotation.z = sx * 0.32;
    bowGroup.add(tail);
  }
  liftGroup.add(bowGroup);

  // 5. Delicate Top Hanging Elastic Cord Loop
  const cordTopY = variant === 'purin' ? 0.345 : 0.335;
  const cordBaseY = variant === 'purin' ? 0.248 : 0.224;
  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.006, cordBaseY, 0),
    new THREE.Vector3(-0.012, cordTopY - 0.01, 0),
    new THREE.Vector3(0.0, cordTopY, 0),
    new THREE.Vector3(0.012, cordTopY - 0.01, 0),
    new THREE.Vector3(0.006, cordBaseY, 0),
  ]);
  const cordMesh = new THREE.Mesh(
    new THREE.TubeGeometry(cordCurve, 20, 0.0032, 8, false),
    cordMat
  );
  liftGroup.add(cordMesh);

  const halo = createSelectionHalo(0.115);
  plushRoot.add(halo);

  return { root: plushRoot, liftGroup, halo };
}

/**
 * Sculpts a Palm-Sized Japan Sanrio Winter Rainbow Fluffy Mini Vanity Pouch
 * (10.5 x 8 x 8.5 cm, Model 17205-8) with pastel rainbow shaggy fleece,
 * embroidered bear-hoodie character front, color-matched zipper track,
 * and signature glossy metallic heart-shaped carabiner on top!
 */
function buildRainbowPouch(variant) {
  const palette = {
    kitty: { zipper: '#EE4D45', carabiner: '#D93B34' },
    melody: { zipper: '#F482B9', carabiner: '#DF5D9D' },
    kuromi: { zipper: '#B37CE0', carabiner: '#9A57D1' },
    cinna: { zipper: '#5DB2F2', carabiner: '#3B97E0' },
  }[variant] || { zipper: '#EE4D45', carabiner: '#D93B34' };

  const pouchRoot = new THREE.Group();
  const liftGroup = new THREE.Group();
  liftGroup.position.y = 0.004;
  pouchRoot.add(liftGroup);

  const fleeceTex = createRainbowFleeceTexture(variant);
  const fleeceMat = new THREE.MeshStandardMaterial({
    map: fleeceTex,
    roughness: 0.94,
    metalness: 0.0,
  });

  // 1. Puffy Rounded Rectangular Lower Vanity Body (10.5cm W x 8.5cm D proportion)
  const bodyMesh = new THREE.Mesh(
    new RoundedBoxGeometry(0.198, 0.114, 0.156, 5, 0.036),
    fleeceMat
  );
  bodyMesh.position.y = 0.058;
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  liftGroup.add(bodyMesh);

  // Seamless feathered embroidered character emblem flush on the rounded front face
  const frontTex = createPouchFrontTexture(variant);
  const frontMat = new THREE.MeshStandardMaterial({
    map: frontTex,
    transparent: true,
    roughness: 0.9,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const frontPatch = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.082), frontMat);
  frontPatch.position.set(0, 0.056, 0.0792);
  liftGroup.add(frontPatch);

  // 2. Color-Matched Zipper Track & Metallic Puller wrapping around the upper rim
  const zipperMat = new THREE.MeshStandardMaterial({
    color: palette.zipper,
    roughness: 0.56,
    metalness: 0.05,
  });
  const zipperBand = new THREE.Mesh(
    new RoundedBoxGeometry(0.194, 0.018, 0.152, 4, 0.008),
    zipperMat
  );
  zipperBand.position.y = 0.116;
  zipperBand.castShadow = true;
  liftGroup.add(zipperBand);

  // Tiny metallic zipper pull tab on the right side
  const pullTab = new THREE.Mesh(
    new RoundedBoxGeometry(0.01, 0.022, 0.005, 2, 0.002),
    new THREE.MeshStandardMaterial({ color: '#EAEFF4', roughness: 0.22, metalness: 0.88 })
  );
  pullTab.position.set(0.099, 0.106, 0.024);
  pullTab.rotation.z = 0.18;
  liftGroup.add(pullTab);

  // 3. Puffy Fluffy Dome Lid on top of zipper
  const lidMesh = new THREE.Mesh(
    new RoundedBoxGeometry(0.186, 0.044, 0.144, 5, 0.021),
    fleeceMat
  );
  lidMesh.position.y = 0.141;
  lidMesh.castShadow = true;
  lidMesh.receiveShadow = true;
  liftGroup.add(lidMesh);

  // 4. Glossy Anodized Metallic Heart-Shaped Carabiner (カラビナ付き!) standing on top of lid
  const heartPts = [
    new THREE.Vector3(0.0, 0.0, 0),
    new THREE.Vector3(-0.026, 0.014, 0),
    new THREE.Vector3(-0.032, 0.036, 0),
    new THREE.Vector3(-0.017, 0.047, 0),
    new THREE.Vector3(0.0, 0.035, 0),
    new THREE.Vector3(0.017, 0.047, 0),
    new THREE.Vector3(0.032, 0.036, 0),
    new THREE.Vector3(0.026, 0.014, 0),
  ];
  const heartCurve = new THREE.CatmullRomCurve3(heartPts, true);
  const carabinerMat = new THREE.MeshStandardMaterial({
    color: palette.carabiner,
    roughness: 0.2,
    metalness: 0.84,
  });
  const carabinerMesh = new THREE.Mesh(
    new THREE.TubeGeometry(heartCurve, 36, 0.0044, 10, true),
    carabinerMat
  );
  carabinerMesh.position.set(0, 0.156, 0);
  carabinerMesh.castShadow = true;
  liftGroup.add(carabinerMesh);

  // Tiny silver spring gate on left lower curve of heart carabiner
  const gateBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0038, 0.0038, 0.018, 8),
    new THREE.MeshStandardMaterial({ color: '#E2E7EC', roughness: 0.22, metalness: 0.9 })
  );
  gateBar.position.set(-0.019, 0.166, 0);
  gateBar.rotation.z = 0.95;
  liftGroup.add(gateBar);

  const halo = createSelectionHalo(0.128);
  pouchRoot.add(halo);

  return { root: pouchRoot, liftGroup, halo };
}

/**
 * Places all interactive store products onto the active surface (dining table / office desk).
 * Returns an array of product controller entries for raycasting & animations.
 */
export function buildStoreProducts(scene, initialSceneId = 'dining') {
  const entries = [];

  for (const product of PRODUCTS) {
    let built;
    if (product.id === 'bundle') {
      built = buildGiftBoxBundle();
    } else if (product.type === 'plush') {
      built = buildSanrioPlush(product.plushVariant);
    } else if (product.type === 'pouch') {
      built = buildRainbowPouch(product.pouchVariant);
    } else {
      built = buildChiikawaCup(product.id);
    }

    const placement = product.scenes[initialSceneId];
    built.root.position.set(...placement.position);
    built.root.rotation.y = placement.rotationY;
    built.root.userData.productId = product.id;

    // Tag all child meshes for instant raycast hit resolution
    built.root.traverse((obj) => {
      if (obj.isMesh) {
        obj.userData.productId = product.id;
      }
    });

    scene.add(built.root);

    entries.push({
      product,
      root: built.root,
      liftGroup: built.liftGroup,
      halo: built.halo,
      baseLiftY: built.liftGroup.position.y,
      targetPos: new THREE.Vector3(...placement.position),
      baseRotY: placement.rotationY,
      hoverAmount: 0,
    });
  }

  return entries;
}
