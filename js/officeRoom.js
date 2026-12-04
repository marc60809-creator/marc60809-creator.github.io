import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  createOakWoodTexture,
  createFeltMatTexture,
  createLaptopScreenTexture,
  createDeskCalendarTexture,
  createRugTexture,
} from './textures.js';

/**
 * Builds a warm, sunlit Japanese-inspired home office / creative studio desk scene.
 * Desk top sits flush at y = 0.0 so all store products rest cleanly on the surface.
 */
export function buildOfficeRoom(scene) {
  const officeGroup = new THREE.Group();
  officeGroup.name = 'CozyOfficeRoom';
  officeGroup.visible = false; // Shown when user switches to Office Desk scene

  const FLOOR_Y = -1.12;

  // Materials
  const deskWoodMat = new THREE.MeshStandardMaterial({
    map: createOakWoodTexture({
      baseHex: '#BC8C5D',
      grainHex: '#9A6B3E',
      darkHex: '#7A4F28',
      planks: 5,
    }),
    roughness: 0.42,
    metalness: 0.04,
  });

  const slatWoodMat = new THREE.MeshStandardMaterial({
    map: createOakWoodTexture({
      baseHex: '#C99B6D',
      grainHex: '#A7794B',
      darkHex: '#845930',
      planks: 3,
    }),
    roughness: 0.52,
  });

  const floorMat = new THREE.MeshStandardMaterial({
    map: createOakWoodTexture({
      baseHex: '#D5B896',
      grainHex: '#B89872',
      darkHex: '#987854',
      planks: 8,
      repeatX: 4,
      repeatY: 4,
    }),
    roughness: 0.65,
  });

  const wallMat = new THREE.MeshStandardMaterial({
    color: '#F1ECE3',
    roughness: 0.9,
  });

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: '#3B3631',
    roughness: 0.36,
    metalness: 0.65,
  });

  const aluminumMat = new THREE.MeshStandardMaterial({
    color: '#E3DFD8',
    roughness: 0.25,
    metalness: 0.72,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#C2A458',
    roughness: 0.28,
    metalness: 0.8,
  });

  const creamPlasticMat = new THREE.MeshStandardMaterial({
    color: '#FAF6EE',
    roughness: 0.4,
  });

  // ------------------------------------------------------------------
  // 1. FLOOR, RUG & STUDIO WALLS WITH WOODEN SLAT PANELING
  // ------------------------------------------------------------------
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR_Y;
  floor.receiveShadow = true;
  officeGroup.add(floor);

  const rug = new THREE.Mesh(
    new RoundedBoxGeometry(4.4, 0.016, 2.8, 2, 0.008),
    new THREE.MeshStandardMaterial({ map: createRugTexture(), roughness: 0.95 })
  );
  rug.position.set(0, FLOOR_Y + 0.008, 0.15);
  rug.receiveShadow = true;
  officeGroup.add(rug);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(14, 5.2, 0.18), wallMat);
  backWall.position.set(0, FLOOR_Y + 2.6, -1.92);
  backWall.receiveShadow = true;
  officeGroup.add(backWall);

  // Stylish vertical acoustic wood slat panel on left half of back wall
  const acousticBack = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 2.8, 0.03),
    new THREE.MeshStandardMaterial({ color: '#474038', roughness: 0.9 })
  );
  acousticBack.position.set(-1.35, 0.55, -1.82);
  officeGroup.add(acousticBack);

  for (let i = 0; i < 20; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.8, 0.045), slatWoodMat);
    slat.position.set(-2.35 + i * 0.105, 0.55, -1.8);
    slat.castShadow = true;
    slat.receiveShadow = true;
    officeGroup.add(slat);
  }

  // Right wall
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 5.2, 12), wallMat);
  rightWall.position.set(4.5, FLOOR_Y + 2.6, 0.5);
  rightWall.receiveShadow = true;
  officeGroup.add(rightWall);

  // Left wall with sunlit window + warm wooden Venetian blinds
  const leftX = -3.35;
  const lwBottom = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.12, 12), wallMat);
  lwBottom.position.set(leftX, FLOOR_Y + 0.56, 0.5);
  const lwTop = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.85, 12), wallMat);
  lwTop.position.set(leftX, 2.92, 0.5);
  const lwBack = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.25, 2.8), wallMat);
  lwBack.position.set(leftX, 1.0, -2.35);
  const lwFront = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.25, 5.2), wallMat);
  lwFront.position.set(leftX, 1.0, 3.6);
  officeGroup.add(lwBottom, lwTop, lwBack, lwFront);

  const windowSkyMat = new THREE.MeshBasicMaterial({ color: '#FFF7E4' });
  const winSky = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.1), windowSkyMat);
  winSky.rotation.y = Math.PI / 2;
  winSky.position.set(leftX - 0.18, 1.0, 0.0);
  officeGroup.add(winSky);

  // Wooden Venetian blind slats across upper window
  for (let b = 0; b < 9; b++) {
    const blind = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 2.12), slatWoodMat);
    blind.position.set(leftX + 0.08, 1.86 - b * 0.1, 0);
    blind.rotation.z = 0.25;
    officeGroup.add(blind);
  }

  // ------------------------------------------------------------------
  // 2. HERO SOLID WALNUT-OAK STUDIO DESK (Top exactly at y = 0)
  // ------------------------------------------------------------------
  const deskTop = new THREE.Mesh(
    new RoundedBoxGeometry(3.38, 0.078, 1.66, 5, 0.022),
    deskWoodMat
  );
  deskTop.position.set(0, -0.039, 0);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  officeGroup.add(deskTop);

  // Sleek charcoal steel T-legs (left side) & under-desk 3-drawer cabinet (right side)
  for (const lx of [-1.42, 1.42]) {
    const legCol = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.06, 0.06), darkMetalMat);
    legCol.position.set(lx, -0.58, 0);
    legCol.castShadow = true;
    const legFoot = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.035, 1.24, 2, 0.008), darkMetalMat);
    legFoot.position.set(lx, FLOOR_Y + 0.018, 0);
    officeGroup.add(legCol, legFoot);
  }
  const crossBar = new THREE.Mesh(new THREE.BoxGeometry(2.84, 0.045, 0.045), darkMetalMat);
  crossBar.position.set(0, -0.14, -0.45);
  officeGroup.add(crossBar);

  // 3-drawer cream/oak desk pedestal on right
  const drawerUnit = new THREE.Group();
  drawerUnit.position.set(1.1, FLOOR_Y + 0.46, 0.02);
  const drawerBody = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.88, 1.12, 3, 0.012), creamPlasticMat);
  drawerBody.castShadow = true;
  drawerBody.receiveShadow = true;
  drawerUnit.add(drawerBody);
  for (let d = 0; d < 3; d++) {
    const pull = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.014, 0.025, 2, 0.004), brassMat);
    pull.position.set(0, 0.28 - d * 0.28, 0.57);
    drawerUnit.add(pull);
  }
  officeGroup.add(drawerUnit);

  // Soft wool felt desk mat resting on top of the desk
  const deskMat = new THREE.Mesh(
    new RoundedBoxGeometry(1.94, 0.006, 0.8, 2, 0.002),
    new THREE.MeshStandardMaterial({ map: createFeltMatTexture(), roughness: 0.94 })
  );
  deskMat.position.set(-0.34, 0.003, 0.28);
  deskMat.receiveShadow = true;
  officeGroup.add(deskMat);

  // ------------------------------------------------------------------
  // 3. OPEN LAPTOP WITH WARM GLOWING CHIIKAWA WORKSPACE SCREEN
  // ------------------------------------------------------------------
  const laptopGroup = new THREE.Group();
  laptopGroup.position.set(-0.95, 0.004, -0.32);
  laptopGroup.rotation.y = 0.34;

  // Slim aluminum laptop base
  const lapBase = new THREE.Mesh(new RoundedBoxGeometry(0.68, 0.02, 0.45, 3, 0.006), aluminumMat);
  lapBase.position.y = 0.01;
  lapBase.castShadow = true;
  lapBase.receiveShadow = true;
  laptopGroup.add(lapBase);

  // Recessed laptop keyboard bed & trackpad
  const lapKeys = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.004, 0.21),
    new THREE.MeshStandardMaterial({ color: '#44403C', roughness: 0.65 })
  );
  lapKeys.position.set(0, 0.021, -0.05);
  const trackpad = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.003, 0.12),
    new THREE.MeshStandardMaterial({ color: '#D3CEC6', roughness: 0.35 })
  );
  trackpad.position.set(0, 0.021, 0.13);
  laptopGroup.add(lapKeys, trackpad);

  // Open display lid pivoted cleanly from rear hinge
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.018, -0.22);
  lidPivot.rotation.x = -0.22; // Comfortable working angle (~102°)

  const lidShell = new THREE.Mesh(new RoundedBoxGeometry(0.68, 0.44, 0.014, 3, 0.005), aluminumMat);
  lidShell.position.set(0, 0.22, 0);
  lidShell.castShadow = true;
  lidPivot.add(lidShell);

  const bezel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.65, 0.415),
    new THREE.MeshStandardMaterial({ color: '#262320', roughness: 0.3 })
  );
  bezel.position.set(0, 0.22, 0.008);
  lidPivot.add(bezel);

  const laptopScreenMat = new THREE.MeshStandardMaterial({
    map: createLaptopScreenTexture(),
    emissive: '#FFF6E8',
    emissiveMap: createLaptopScreenTexture(),
    emissiveIntensity: 0.38,
    roughness: 0.18,
  });
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.61, 0.375), laptopScreenMat);
  screenMesh.position.set(0, 0.224, 0.009);
  lidPivot.add(screenMesh);

  laptopGroup.add(lidPivot);
  officeGroup.add(laptopGroup);

  // ------------------------------------------------------------------
  // 4. CREAM MECHANICAL KEYBOARD, WIRELESS MOUSE & SPIRAL NOTEBOOK
  // ------------------------------------------------------------------
  const kbGroup = new THREE.Group();
  kbGroup.position.set(-0.96, 0.006, 0.28);
  kbGroup.rotation.y = 0.14;

  const kbCase = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.024, 0.21, 3, 0.008), creamPlasticMat);
  kbCase.position.y = 0.012;
  kbCase.castShadow = true;
  kbCase.receiveShadow = true;
  kbGroup.add(kbCase);

  const keyMat = new THREE.MeshStandardMaterial({ color: '#F2EBE0', roughness: 0.5 });
  const goldKeyMat = new THREE.MeshStandardMaterial({ color: '#AA9249', roughness: 0.45 });
  const keyGeo = new RoundedBoxGeometry(0.032, 0.012, 0.032, 2, 0.003);

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 13; c++) {
      // Skip middle bottom keys for spacebar
      if (r === 3 && c >= 4 && c <= 8) continue;
      const isAccent = (r === 0 && c === 0) || (r === 2 && c === 12);
      const key = new THREE.Mesh(keyGeo, isAccent ? goldKeyMat : keyMat);
      key.position.set(-0.238 + c * 0.0395, 0.028, -0.066 + r * 0.043);
      kbGroup.add(key);
    }
  }
  const spacebar = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.012, 0.032, 2, 0.003), keyMat);
  spacebar.position.set(0.0, 0.028, -0.066 + 3 * 0.043);
  kbGroup.add(spacebar);
  officeGroup.add(kbGroup);

  // Minimalist rounded wireless mouse
  const mouse = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 20, 14),
    creamPlasticMat
  );
  mouse.scale.set(0.85, 0.42, 1.3);
  mouse.position.set(-0.56, 0.018, 0.34);
  mouse.rotation.y = 0.1;
  mouse.castShadow = true;
  officeGroup.add(mouse);

  // Cream open notebook & brass pen on far left
  const notebook = new THREE.Mesh(
    new RoundedBoxGeometry(0.26, 0.016, 0.34, 2, 0.003),
    new THREE.MeshStandardMaterial({ color: '#FBF7EF', roughness: 0.82 })
  );
  notebook.position.set(-1.42, 0.008, 0.24);
  notebook.rotation.y = -0.14;
  notebook.castShadow = true;
  notebook.receiveShadow = true;
  officeGroup.add(notebook);

  const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.006, 0.24, 10), brassMat);
  pen.rotation.z = Math.PI / 2;
  pen.rotation.y = 0.48;
  pen.position.set(-1.38, 0.022, 0.24);
  pen.castShadow = true;
  officeGroup.add(pen);

  // ------------------------------------------------------------------
  // 5. ARCHITECT BRASS DESK LAMP (Right-Back, Linked to Mood Slider)
  // ------------------------------------------------------------------
  const lampGroup = new THREE.Group();
  lampGroup.position.set(1.28, 0, -0.44);

  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.125, 0.028, 28), brassMat);
  lampBase.position.y = 0.014;
  lampBase.castShadow = true;
  lampGroup.add(lampBase);

  const lowerArm = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.011, 0.5, 12), brassMat);
  lowerArm.position.set(0.05, 0.26, -0.02);
  lowerArm.rotation.z = -0.22;
  lowerArm.castShadow = true;
  lampGroup.add(lowerArm);

  const joint = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 12), brassMat);
  joint.position.set(0.1, 0.49, -0.02);
  lampGroup.add(joint);

  const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.01, 0.48, 12), brassMat);
  upperArm.position.set(-0.07, 0.65, 0.04);
  upperArm.rotation.z = 0.78;
  upperArm.rotation.x = 0.25;
  upperArm.castShadow = true;
  lampGroup.add(upperArm);

  const shadeGroup = new THREE.Group();
  shadeGroup.position.set(-0.24, 0.77, 0.1);
  shadeGroup.rotation.z = 0.32;
  shadeGroup.rotation.x = 0.18;

  const shadeMat = new THREE.MeshStandardMaterial({
    color: '#F6F0E4',
    roughness: 0.38,
    side: THREE.DoubleSide,
  });
  const deskShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.145, 0.17, 28, 1, true),
    shadeMat
  );
  deskShade.castShadow = true;
  shadeGroup.add(deskShade);

  const deskBulbMat = new THREE.MeshStandardMaterial({
    color: '#FFF9EC',
    emissive: '#FFCC7A',
    emissiveIntensity: 1.2,
    roughness: 0.2,
  });
  const deskBulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 16), deskBulbMat);
  deskBulb.position.y = -0.04;
  shadeGroup.add(deskBulb);

  lampGroup.add(shadeGroup);
  officeGroup.add(lampGroup);

  // ------------------------------------------------------------------
  // 6. CERAMIC PEN CUP, MINI DESK CALENDAR & BACK WALL FLOATING SHELF
  // ------------------------------------------------------------------
  // Ceramic pen cup with pastel pens on right side of desk
  const penCupGroup = new THREE.Group();
  penCupGroup.position.set(1.3, 0, 0.04);
  const penCup = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.05, 0.13, 22), creamPlasticMat);
  penCup.position.y = 0.065;
  penCup.castShadow = true;
  penCupGroup.add(penCup);

  const penColors = ['#E89EB6', '#8ABBE0', '#E5C665', '#7F9C72'];
  penColors.forEach((col, i) => {
    const p = new THREE.Mesh(
      new THREE.CylinderGeometry(0.007, 0.007, 0.18, 8),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 })
    );
    p.position.set((i - 1.5) * 0.015, 0.11, (i % 2 === 0 ? 1 : -1) * 0.012);
    p.rotation.z = (i - 1.5) * 0.14;
    penCupGroup.add(p);
  });
  officeGroup.add(penCupGroup);

  // Mini standing desk calendar on back-left
  const calGroup = new THREE.Group();
  calGroup.position.set(-1.38, 0, -0.46);
  calGroup.rotation.y = 0.42;
  const calStand = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.03, 0.08, 2, 0.005), slatWoodMat);
  calStand.position.y = 0.015;
  const calCard = new THREE.Mesh(
    new THREE.BoxGeometry(0.165, 0.21, 0.01),
    new THREE.MeshStandardMaterial({ map: createDeskCalendarTexture(), roughness: 0.65 })
  );
  calCard.position.set(0, 0.12, 0);
  calCard.rotation.x = -0.14;
  calCard.castShadow = true;
  calGroup.add(calStand, calCard);
  officeGroup.add(calGroup);

  // Back wall floating studio organizer shelf (above the boxes & desk lamp)
  const wallShelf = new THREE.Mesh(new RoundedBoxGeometry(1.8, 0.045, 0.24, 3, 0.01), deskWoodMat);
  wallShelf.position.set(0.55, 0.88, -1.7);
  wallShelf.castShadow = true;
  wallShelf.receiveShadow = true;
  officeGroup.add(wallShelf);

  // Vertical art books & small ceramic succulent pot on floating shelf
  const spineColors = ['#AA9249', '#E6D8C2', '#8D9D84', '#D7B9A8', '#F2E8D9'];
  spineColors.forEach((col, i) => {
    const h = 0.24 + (i % 3) * 0.035;
    const b = new THREE.Mesh(
      new RoundedBoxGeometry(0.038, h, 0.17, 2, 0.004),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.72 })
    );
    b.position.set(0.04 + i * 0.044, 0.902 + h / 2, -1.7);
    b.castShadow = true;
    officeGroup.add(b);
  });

  // Mini potted succulent on shelf
  const succPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.06, 0.11, 18),
    new THREE.MeshStandardMaterial({ color: '#E3D3BE', roughness: 0.7 })
  );
  succPot.position.set(1.06, 0.955, -1.7);
  officeGroup.add(succPot);

  const succMat = new THREE.MeshStandardMaterial({ color: '#789A68', roughness: 0.55 });
  for (let l = 0; l < 6; l++) {
    const ang = (l / 6) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), succMat);
    petal.scale.set(1.1, 0.35, 0.75);
    petal.position.set(1.06 + Math.cos(ang) * 0.038, 1.03, -1.7 + Math.sin(ang) * 0.038);
    petal.rotation.y = -ang;
    officeGroup.add(petal);
  }

  scene.add(officeGroup);

  return {
    officeGroup,
    deskBulbMat,
    laptopScreenMat,
    windowSkyMat,
  };
}
