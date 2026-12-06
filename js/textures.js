import * as THREE from 'three';

function createCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

/**
 * High-resolution warm honey-oak wood plank texture for the dining table & floor.
 */
export function createOakWoodTexture({
  baseHex = '#C99B6B',
  grainHex = '#A8784A',
  darkHex = '#8A5E35',
  planks = 5,
  repeatX = 1,
  repeatY = 1,
} = {}) {
  const canvas = createCanvas(1024, 1024);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 1024, 1024);

  const plankH = 1024 / planks;

  // Deterministic pseudo-random helper
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let p = 0; p < planks; p++) {
    const y0 = p * plankH;
    // Slight warm tone variation per plank
    const toneShift = (rand() - 0.5) * 18;
    ctx.fillStyle = toneShift > 0 ? `rgba(255, 240, 215, ${toneShift / 140})` : `rgba(85, 50, 20, ${-toneShift / 150})`;
    ctx.fillRect(0, y0, 1024, plankH);

    // Flowing horizontal wood fibers
    for (let i = 0; i < 85; i++) {
      const y = y0 + rand() * plankH;
      const amp = 2 + rand() * 8;
      const freq = 0.004 + rand() * 0.009;
      const phase = rand() * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= 1024; x += 24) {
        const yy = y + Math.sin(x * freq + phase) * amp;
        ctx.lineTo(x, yy);
      }
      ctx.strokeStyle = i % 4 === 0 ? darkHex : grainHex;
      ctx.globalAlpha = 0.06 + rand() * 0.14;
      ctx.lineWidth = 0.8 + rand() * 2.2;
      ctx.stroke();
    }

    // Subtle organic wood knot
    if (rand() > 0.35) {
      const kx = 140 + rand() * 740;
      const ky = y0 + plankH * (0.28 + rand() * 0.44);
      const rx = 28 + rand() * 32;
      const ry = 7 + rand() * 7;
      for (let r = 3; r >= 1; r--) {
        ctx.beginPath();
        ctx.ellipse(kx, ky, rx * (r / 3), ry * (r / 3), (rand() - 0.5) * 0.12, 0, Math.PI * 2);
        ctx.strokeStyle = darkHex;
        ctx.globalAlpha = 0.11;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    // Subtle plank seam
    ctx.globalAlpha = 0.24;
    ctx.fillStyle = '#5D3C1E';
    ctx.fillRect(0, y0, 1024, 1.5);
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = '#FFEED8';
    ctx.fillRect(0, y0 + 2, 1024, 1.2);
  }

  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  return tex;
}

/**
 * Woven natural linen fabric texture for table runner and curtains.
 */
export function createLinenTexture({
  baseHex = '#F6F0E6',
  threadHex = '#E4DACB',
  trimHex = '#C6AE6A',
  withTrim = true,
} = {}) {
  const canvas = createCanvas(512, 512);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Fine crosshatch weave
  ctx.strokeStyle = threadHex;
  ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 4) {
    ctx.globalAlpha = i % 8 === 0 ? 0.35 : 0.18;
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  if (withTrim) {
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = trimHex;
    ctx.fillRect(0, 18, 512, 4);
    ctx.fillRect(0, 490, 512, 4);
  }

  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Woven cream area rug texture.
 */
export function createRugTexture() {
  const canvas = createCanvas(512, 512);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#EFE7DA';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle knitted horizontal ridges
  for (let y = 0; y < 512; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(182, 162, 134, 0.24)' : 'rgba(255, 252, 245, 0.35)';
    ctx.fillRect(0, y, 512, 3);
  }
  // Minimal Nordic border lines
  ctx.strokeStyle = '#C9B79C';
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, 464, 464);
  ctx.strokeStyle = '#AA9249';
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 440, 440);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Minimalist Kettle-inspired framed botanical wall art.
 */
export function createWallArtTexture() {
  const canvas = createCanvas(512, 640);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FBF8F1';
  ctx.fillRect(0, 0, 512, 640);

  // Soft warm ochre sun circle
  ctx.fillStyle = 'rgba(218, 193, 132, 0.32)';
  ctx.beginPath();
  ctx.arc(276, 250, 128, 0, Math.PI * 2);
  ctx.fill();

  // Organic minimalist branch
  ctx.strokeStyle = '#8E7944';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(185, 510);
  ctx.quadraticCurveTo(235, 360, 295, 160);
  ctx.stroke();

  const leaves = [
    [224, 405, -0.7, 36, 15],
    [244, 355, 0.55, 38, 16],
    [252, 300, -0.65, 34, 14],
    [275, 245, 0.5, 34, 14],
    [278, 195, -0.55, 28, 12],
  ];
  ctx.fillStyle = '#AA9249';
  for (const [lx, ly, rot, rx, ry] of leaves) {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(rx * 0.7, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Subtle editorial typography
  ctx.fillStyle = '#6E6252';
  ctx.font = '600 18px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARM MORNING · HOME TABLE', 256, 578);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Soft woven wool felt texture for the cozy office desk mat.
 */
export function createFeltMatTexture() {
  const canvas = createCanvas(512, 512);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#EAE2D6';
  ctx.fillRect(0, 0, 512, 512);

  let seed = 4242;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 4200; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 116, 98, 0.08)' : 'rgba(255, 252, 246, 0.14)';
    ctx.fillRect(x, y, 2.2, 2.2);
  }

  // Subtle stitched edge detail
  ctx.strokeStyle = 'rgba(170, 146, 73, 0.35)';
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 5]);
  ctx.strokeRect(14, 14, 484, 484);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Minimalist warm aesthetic laptop screen UI texture for the office desk scene.
 */
export function createLaptopScreenTexture() {
  const canvas = createCanvas(1024, 640);
  const ctx = canvas.getContext('2d');

  // Warm cream desktop wallpaper
  const bg = ctx.createLinearGradient(0, 0, 1024, 640);
  bg.addColorStop(0, '#FBF7F0');
  bg.addColorStop(1, '#F1E6D6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 640);

  // Top macOS-like minimal bar
  ctx.fillStyle = 'rgba(255,255,255,0.78)';
  ctx.fillRect(0, 0, 1024, 34);
  ctx.fillStyle = '#7A7064';
  ctx.font = '600 15px "Segoe UI", sans-serif';
  ctx.fillText('CHIIKAWA WORKSPACE', 24, 22);
  ctx.textAlign = 'right';
  ctx.fillText('FRI DEC 4  ·  14:20', 1000, 22);
  ctx.textAlign = 'left';

  // Left card: Today's Cozy Schedule
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(48, 66, 440, 490, 24);
  ctx.fill();
  ctx.strokeStyle = 'rgba(170, 146, 73, 0.32)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#AA9249';
  ctx.font = '700 16px "Segoe UI", sans-serif';
  ctx.fillText('TODAY · DESK NOTES', 82, 114);

  ctx.fillStyle = '#2F2A24';
  ctx.font = '700 32px "Segoe UI", sans-serif';
  ctx.fillText('14:20', 82, 166);
  ctx.fillStyle = '#7D7468';
  ctx.font = '500 17px "Segoe UI", sans-serif';
  ctx.fillText('Afternoon Tea & Focus Time', 180, 164);

  const tasks = [
    ['✓', 'Prepare Chiikawa 500ml orders', true],
    ['✓', 'Reply LINE OpenChat photos', true],
    ['○', 'Milk tea break with Usagi cup', false],
    ['○', 'Pack 3-piece collector bundle', false],
  ];
  tasks.forEach(([mark, label, done], idx) => {
    const ty = 228 + idx * 72;
    ctx.fillStyle = done ? '#FAF6EE' : '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(78, ty - 26, 380, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(170, 146, 73, 0.25)';
    ctx.stroke();

    ctx.fillStyle = done ? '#AA9249' : '#B5AA9C';
    ctx.font = '700 20px "Segoe UI", sans-serif';
    ctx.fillText(mark, 98, ty + 7);
    ctx.fillStyle = done ? '#7A7064' : '#2F2A24';
    ctx.font = '600 17px "Segoe UI", sans-serif';
    ctx.fillText(label, 132, ty + 6);
  });

  // Right card: Pastel Break-Time Widget
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.roundRect(524, 66, 452, 490, 24);
  ctx.fill();
  ctx.strokeStyle = 'rgba(170, 146, 73, 0.32)';
  ctx.stroke();

  // Warm soft sun badge
  ctx.fillStyle = '#F9E6EC';
  ctx.beginPath();
  ctx.roundRect(556, 102, 388, 220, 20);
  ctx.fill();
  drawChibiSticker(ctx, 646, 214, 1.35, 'chiikawa', -0.06);
  drawChibiSticker(ctx, 750, 210, 1.35, 'usagi', 0.04);
  drawChibiSticker(ctx, 854, 214, 1.35, 'hachiware', 0.08);

  ctx.fillStyle = '#AA9249';
  ctx.font = '700 18px "Segoe UI", sans-serif';
  ctx.fillText('HYDRATION REMINDER', 558, 372);
  ctx.fillStyle = '#2F2A24';
  ctx.font = '700 26px "Segoe UI", sans-serif';
  ctx.fillText('Take a sip from your', 558, 416);
  ctx.fillText('500ml Chiikawa Tumbler', 558, 452);

  // Golden progress bar
  ctx.fillStyle = '#EFE7D8';
  ctx.beginPath();
  ctx.roundRect(558, 488, 380, 18, 9);
  ctx.fill();
  ctx.fillStyle = '#AA9249';
  ctx.beginPath();
  ctx.roundRect(558, 488, 265, 18, 9);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Crisp minimalist desk calendar texture for the office shelf.
 */
export function createDeskCalendarTexture() {
  const canvas = createCanvas(256, 320);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFFDF9';
  ctx.fillRect(0, 0, 256, 320);

  ctx.fillStyle = '#AA9249';
  ctx.fillRect(0, 0, 256, 76);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = '700 22px "Segoe UI", sans-serif';
  ctx.fillText('2026 · DEC', 128, 48);

  ctx.fillStyle = '#2F2A24';
  ctx.font = '700 92px "Segoe UI", sans-serif';
  ctx.fillText('04', 128, 198);

  ctx.fillStyle = '#8C8174';
  ctx.font = '600 18px "Segoe UI", sans-serif';
  ctx.fillText('FRIDAY · WORK DAY', 128, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Vintage Christmas LP Vinyl Disc texture (concentric grooves + crimson/gold holiday label).
 */
export function createVinylDiscTexture() {
  const canvas = createCanvas(512, 512);
  const ctx = canvas.getContext('2d');
  const cx = 256;
  const cy = 256;

  // Deep glossy vinyl black
  ctx.fillStyle = '#171514';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concentric micro-grooves catching light
  for (let r = 98; r < 248; r += 3.2) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = r % 6.4 < 3.2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.28)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  // Subtle specular sheen wedges (gives authentic LP vinyl luster!)
  const sheen = ctx.createLinearGradient(0, 0, 512, 512);
  sheen.addColorStop(0, 'rgba(255,245,220,0.12)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.55, 'rgba(255,245,220,0.1)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.arc(cx, cy, 246, 0, Math.PI * 2);
  ctx.fill();

  // Warm Christmas Crimson & Gold center record label
  ctx.fillStyle = '#B84040';
  ctx.beginPath();
  ctx.arc(cx, cy, 88, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#E8C975';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#FFF5D6';
  ctx.textAlign = 'center';
  ctx.font = '700 17px "Segoe UI", sans-serif';
  ctx.fillText('MERRY XMAS', cx, cy - 28);
  ctx.font = '600 12px "Segoe UI", sans-serif';
  ctx.fillText('MARC & POMPOMPURIN', cx, cy + 44);

  // Spindle hole
  ctx.fillStyle = '#E5C675';
  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Draw a cute chibi character sticker on 2D canvas (for cup wrap & box art).
 */
function drawChibiSticker(ctx, x, y, scale, type, tilt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(scale, scale);

  const outline = '#5B433B';
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = outline;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (type === 'chiikawa') {
    // Ears
    ctx.fillStyle = '#FFFFFF';
    for (const ex of [-22, 22]) {
      ctx.beginPath();
      ctx.arc(ex, -25, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    // Chubby body/head
    ctx.beginPath();
    ctx.ellipse(0, 2, 30, 27, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Blush
    ctx.fillStyle = '#F7A8BE';
    ctx.beginPath();
    ctx.ellipse(-16, 4, 6.5, 3.6, 0, 0, Math.PI * 2);
    ctx.ellipse(16, 4, 6.5, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    // Eyes
    ctx.fillStyle = outline;
    ctx.beginPath();
    ctx.arc(-9, -3, 3.5, 0, Math.PI * 2);
    ctx.arc(9, -3, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-10, -4.3, 1.3, 0, Math.PI * 2);
    ctx.arc(8, -4.3, 1.3, 0, Math.PI * 2);
    ctx.fill();
    // Smile
    ctx.beginPath();
    ctx.arc(0, 4, 3.5, 0, Math.PI);
    ctx.stroke();
  } else if (type === 'usagi') {
    // Tall bunny ears
    ctx.fillStyle = '#FBF0B6';
    for (const ex of [-9, 9]) {
      ctx.beginPath();
      ctx.ellipse(ex, -34, 6.5, 19, ex < 0 ? -0.08 : 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F6B1BE';
      ctx.beginPath();
      ctx.ellipse(ex, -34, 3.2, 12, ex < 0 ? -0.08 : 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FBF0B6';
    }
    // Round cream-yellow head
    ctx.beginPath();
    ctx.ellipse(0, 2, 29, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Blush
    ctx.fillStyle = '#F7A5B5';
    ctx.beginPath();
    ctx.ellipse(-16, 5, 6.5, 3.5, 0, 0, Math.PI * 2);
    ctx.ellipse(16, 5, 6.5, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Eyes
    ctx.fillStyle = outline;
    ctx.beginPath();
    ctx.arc(-9, -2, 3.6, 0, Math.PI * 2);
    ctx.arc(9, -2, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-10, -3.2, 1.2, 0, Math.PI * 2);
    ctx.arc(8, -3.2, 1.2, 0, Math.PI * 2);
    ctx.fill();
    // Playful w mouth
    ctx.beginPath();
    ctx.moveTo(-5, 5);
    ctx.quadraticCurveTo(-2.5, 8.5, 0, 5.5);
    ctx.quadraticCurveTo(2.5, 8.5, 5, 5);
    ctx.stroke();
  } else {
    // Hachiware
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(0, 3, 29, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    // Blue cat ears & bangs
    ctx.fillStyle = '#4B7EC2';
    ctx.beginPath();
    ctx.moveTo(-25, -8);
    ctx.lineTo(-22, -29);
    ctx.lineTo(-7, -18);
    ctx.lineTo(0, -14);
    ctx.lineTo(7, -18);
    ctx.lineTo(22, -29);
    ctx.lineTo(25, -8);
    ctx.quadraticCurveTo(10, -10, 0, -4);
    ctx.quadraticCurveTo(-10, -10, -25, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Re-stroke face
    ctx.beginPath();
    ctx.ellipse(0, 3, 29, 25, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Blush
    ctx.fillStyle = '#F7A8BE';
    ctx.beginPath();
    ctx.ellipse(-16, 6, 6.2, 3.5, 0, 0, Math.PI * 2);
    ctx.ellipse(16, 6, 6.2, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Happy curved eyes
    ctx.beginPath();
    ctx.arc(-9, 0, 4.2, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(9, 0, 4.2, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    // Open happy mouth
    ctx.fillStyle = '#F28CA0';
    ctx.beginPath();
    ctx.arc(0, 6, 4.2, 0, Math.PI);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

function drawTinyRibbon(ctx, x, y, color, rot = 0, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-12, -7);
  ctx.lineTo(-10, 7);
  ctx.closePath();
  ctx.moveTo(0, 0);
  ctx.lineTo(12, -7);
  ctx.lineTo(10, 7);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTinyStar(ctx, x, y, color, r = 5) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.42;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Generates wrap texture for the main cylindrical wall of the Chiikawa / Usagi / Hachiware cup.
 * Aspect ratio matches circumference (2*pi*0.116 = 0.728) vs height (0.195) ≈ 3.7 : 1 -> 1024 x 280!
 */
export function createCupBodyTexture(variant) {
  const canvas = createCanvas(1024, 300);
  const ctx = canvas.getContext('2d');

  const palette = {
    chiikawa: { bg: '#F7D8E1', ribbon: '#EAA1B9', star: '#F2B8C9' },
    usagi: { bg: '#F8F4E7', ribbon: '#EED479', star: '#F1DD93' },
    hachiware: { bg: '#F4F7FB', ribbon: '#A1CBEA', star: '#BADAF2' },
  }[variant];

  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, 1024, 300);

  // Subtle soft matte micro-gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, 'rgba(255,255,255,0.16)');
  grad.addColorStop(0.75, 'rgba(255,255,255,0)');
  grad.addColorStop(1, 'rgba(120,90,80,0.06)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 300);

  // Scatter chibi characters evenly with natural 1:1 proportions around cylinder
  const spots = [
    [90, 115, 1.05, -0.1],
    [235, 205, 1.0, 0.12],
    [390, 105, 0.96, -0.06],
    [512, 165, 1.15, -0.04], // Front hero sticker at u=0.5!
    [655, 108, 1.02, 0.1],
    [785, 205, 1.0, -0.1],
    [930, 125, 1.02, 0.08],
  ];
  for (const [x, y, s, t] of spots) {
    drawChibiSticker(ctx, x, y, s, variant, t);
  }

  // Cute ribbons and tiny stars filling negative space
  const ribbons = [
    [165, 160, 0.2],
    [315, 150, -0.22],
    [445, 218, 0.18],
    [590, 215, -0.2],
    [720, 158, 0.15],
    [860, 180, -0.18],
    [35, 210, 0.12],
  ];
  for (const [rx, ry, rot] of ribbons) {
    drawTinyRibbon(ctx, rx, ry, palette.ribbon, rot, 1.05);
  }
  const stars = [
    [155, 70], [310, 75], [450, 70], [585, 78], [725, 72], [860, 78], [512, 260],
  ];
  for (const [sx, sy] of stars) {
    drawTinyStar(ctx, sx, sy, palette.star, 7);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates crisp wrap texture for the stepped lower cup base with authentic CHIIKAWA / ©nagano logo.
 */
export function createCupBaseTexture(variant) {
  const canvas = createCanvas(1024, 160);
  const ctx = canvas.getContext('2d');
  const bg = {
    chiikawa: '#F5D3DD',
    usagi: '#F5F0E2',
    hachiware: '#F0F4F9',
  }[variant];
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 160);

  ctx.fillStyle = '#54433C';
  ctx.textAlign = 'center';
  ctx.font = '700 34px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText('CHIIKAWA', 512, 82);
  ctx.font = '600 18px "Segoe UI", sans-serif';
  ctx.globalAlpha = 0.78;
  ctx.fillText('©nagano', 512, 114);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates crisp face texture for the 3D character head figurine sitting on the lid.
 */
export function createCharacterFaceTexture(variant) {
  const canvas = createCanvas(512, 512);
  const ctx = canvas.getContext('2d');

  const bg = variant === 'usagi' ? '#FAF0B8' : '#FCFBF9';
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Hachiware iconic blue V-shaped forehead hair across upper hemisphere
  if (variant === 'hachiware') {
    ctx.fillStyle = '#4075BC';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(512, 0);
    ctx.lineTo(512, 206);
    // Curve into V bangs centered at u=0.5 (x=256)
    ctx.quadraticCurveTo(380, 198, 312, 162);
    ctx.quadraticCurveTo(278, 184, 256, 202);
    ctx.quadraticCurveTo(234, 184, 200, 162);
    ctx.quadraticCurveTo(132, 198, 0, 206);
    ctx.closePath();
    ctx.fill();
  }

  // Face features centered right around equator (y=252) so they look forward clearly!
  const cx = 256;
  const cy = 252;
  const ink = '#3B2922';

  // Pink oval cheeks with diagonal cute hash marks
  for (const dx of [-64, 64]) {
    ctx.fillStyle = '#F598B1';
    ctx.beginPath();
    ctx.ellipse(cx + dx, cy + 20, 25, 13.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#D96A88';
    ctx.lineWidth = 3;
    for (let h = -9; h <= 9; h += 6) {
      ctx.beginPath();
      ctx.moveTo(cx + dx + h - 2.5, cy + 27);
      ctx.lineTo(cx + dx + h + 2.5, cy + 13);
      ctx.stroke();
    }
  }

  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (variant === 'chiikawa') {
    // Eyebrows
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.arc(cx - 35, cy - 34, 11, Math.PI * 1.15, Math.PI * 1.8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 35, cy - 34, 11, Math.PI * 1.2, Math.PI * 1.85);
    ctx.stroke();

    // Big glossy eyes
    for (const dx of [-35, 35]) {
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.ellipse(cx + dx, cy - 4, 13.5, 15.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx + dx - 4, cy - 10, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + dx + 4, cy + 2, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    // Cute small smile with tiny pink tongue
    ctx.lineWidth = 4.8;
    ctx.beginPath();
    ctx.moveTo(cx - 13, cy + 17);
    ctx.quadraticCurveTo(cx - 6, cy + 26, cx, cy + 18);
    ctx.quadraticCurveTo(cx + 6, cy + 26, cx + 13, cy + 17);
    ctx.stroke();
    ctx.fillStyle = '#F07D95';
    ctx.beginPath();
    ctx.arc(cx, cy + 25, 8.5, 0, Math.PI);
    ctx.fill();
    ctx.stroke();
  } else if (variant === 'usagi') {
    // High expressive brows
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.arc(cx - 34, cy - 36, 12, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 34, cy - 36, 12, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();

    // Wide sparkly eyes
    for (const dx of [-34, 34]) {
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.ellipse(cx + dx, cy - 4, 14, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx + dx - 4, cy - 10.5, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + dx + 4, cy + 2, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    // Signature Usagi 'w' grin
    ctx.lineWidth = 4.8;
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy + 19);
    ctx.quadraticCurveTo(cx - 8, cy + 31, cx, cy + 20);
    ctx.quadraticCurveTo(cx + 8, cy + 31, cx + 16, cy + 19);
    ctx.stroke();
  } else {
    // Hachiware happy smiling curved eyes
    ctx.lineWidth = 6.2;
    for (const dx of [-36, 36]) {
      ctx.beginPath();
      ctx.arc(cx + dx, cy + 4, 15, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
    // Joyful open mouth
    ctx.lineWidth = 4.8;
    ctx.fillStyle = '#EE7E96';
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy + 19);
    ctx.quadraticCurveTo(cx - 7, cy + 26, cx, cy + 19);
    ctx.quadraticCurveTo(cx + 7, cy + 26, cx + 14, cy + 19);
    ctx.arc(cx, cy + 23, 11.5, 0, Math.PI);
    ctx.fill();
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates retail packaging box front & side textures matching the real ©nagano boxes.
 */
export function createGiftBoxTextures(variant) {
  const palette = {
    chiikawa: { bg: '#FCF2F5', accent: '#E89EB6', text: '#5D443D' },
    usagi: { bg: '#FBF7EA', accent: '#DFBE57', text: '#5D443D' },
    hachiware: { bg: '#F1F6FC', accent: '#75AEE0', text: '#42526B' },
  }[variant];

  // Front face
  const fCanvas = createCanvas(512, 768);
  const fctx = fCanvas.getContext('2d');
  fctx.fillStyle = palette.bg;
  fctx.fillRect(0, 0, 512, 768);

  // Subtle card border
  fctx.strokeStyle = 'rgba(0,0,0,0.06)';
  fctx.lineWidth = 6;
  fctx.strokeRect(10, 10, 492, 748);

  // Header CHIIKAWA
  fctx.fillStyle = palette.text;
  fctx.textAlign = 'center';
  fctx.font = '700 44px "Trebuchet MS", "Segoe UI", sans-serif';
  fctx.fillText('CHIIKAWA', 256, 98);

  // Cute pattern grid (matches real retail box)
  const grid = [
    [138, 225, 1.35, -0.08],
    [372, 238, 1.32, 0.08],
    [256, 385, 1.4, -0.04],
    [135, 520, 1.28, 0.1],
    [375, 530, 1.3, -0.1],
  ];
  for (const [gx, gy, gs, gt] of grid) {
    drawChibiSticker(fctx, gx, gy, gs, variant, gt);
  }
  drawTinyRibbon(fctx, 256, 215, palette.accent, 0.12, 1.35);
  drawTinyRibbon(fctx, 130, 380, palette.accent, -0.2, 1.2);
  drawTinyRibbon(fctx, 388, 380, palette.accent, 0.22, 1.2);
  drawTinyRibbon(fctx, 256, 565, palette.accent, -0.1, 1.3);

  // Bottom Chinese title
  fctx.fillStyle = palette.text;
  fctx.font = '600 22px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
  fctx.fillText('吉伊卡哇迷你奶茶冰霸保溫杯', 256, 688);
  fctx.font = '500 16px "Segoe UI", sans-serif';
  fctx.globalAlpha = 0.7;
  fctx.fillText('500ml  ·  ©nagano', 256, 720);

  const frontTex = new THREE.CanvasTexture(fCanvas);
  frontTex.colorSpace = THREE.SRGBColorSpace;
  frontTex.anisotropy = 8;

  // Side face with minimalist line-art cup silhouette + 500ml
  const sCanvas = createCanvas(512, 768);
  const sctx = sCanvas.getContext('2d');
  sctx.fillStyle = palette.bg;
  sctx.fillRect(0, 0, 512, 768);

  sctx.strokeStyle = palette.accent;
  sctx.lineWidth = 7;
  sctx.lineJoin = 'round';
  sctx.lineCap = 'round';
  // Cup silhouette
  sctx.strokeRect(150, 305, 180, 235);
  // Handle arc
  sctx.beginPath();
  sctx.arc(330, 415, 58, -Math.PI * 0.45, Math.PI * 0.45);
  sctx.stroke();
  // Lid dome
  sctx.beginPath();
  sctx.ellipse(240, 305, 95, 36, 0, Math.PI, 0);
  sctx.stroke();
  // Character head circle
  sctx.beginPath();
  sctx.arc(240, 230, 46, 0, Math.PI * 2);
  sctx.stroke();
  // Straw line
  sctx.beginPath();
  sctx.moveTo(255, 186);
  sctx.lineTo(295, 115);
  sctx.stroke();

  sctx.fillStyle = palette.text;
  sctx.textAlign = 'center';
  sctx.font = '700 28px "Segoe UI", sans-serif';
  sctx.fillText('500ml', 256, 645);

  const sideTex = new THREE.CanvasTexture(sCanvas);
  sideTex.colorSpace = THREE.SRGBColorSpace;
  sideTex.anisotropy = 4;

  // Top face
  const tCanvas = createCanvas(512, 512);
  const tctx = tCanvas.getContext('2d');
  tctx.fillStyle = palette.bg;
  tctx.fillRect(0, 0, 512, 512);
  tctx.fillStyle = palette.text;
  tctx.textAlign = 'center';
  tctx.font = '700 42px "Trebuchet MS", sans-serif';
  tctx.fillText('CHIIKAWA', 256, 270);
  const topTex = new THREE.CanvasTexture(tCanvas);
  topTex.colorSpace = THREE.SRGBColorSpace;

  return { frontTex, sideTex, topTex };
}

/**
 * Soft fluffy shaggy plush fleece texture for the 10cm FuRyu Sanrio Puppy charms.
 */
export function createPlushFurTexture(baseHex, lightHex, shadowHex) {
  const canvas = createCanvas(512, 512);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  let seed = 9001;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 2600; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const len = 8 + rand() * 14;
    const ang = (rand() - 0.5) * 1.1 + Math.PI * 0.5;
    ctx.strokeStyle = i % 3 === 0 ? lightHex : shadowHex;
    ctx.globalAlpha = 0.14 + rand() * 0.2;
    ctx.lineWidth = 1.6 + rand() * 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(ang + 0.4) * len * 0.5,
      y + Math.sin(ang + 0.4) * len * 0.5,
      x + Math.cos(ang) * len,
      y + Math.sin(ang) * len
    );
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Embroidered smooth face cushion texture for Pompompurin / Cinnamoroll / Pochacco plushies.
 */
export function createPlushFaceTexture(variant) {
  const canvas = createCanvas(512, 512);
  const ctx = canvas.getContext('2d');

  const bgMap = {
    purin: '#FFF4CE',
    cinna: '#FCFDFE',
    pochacco: '#FFFDF9',
  };
  ctx.fillStyle = bgMap[variant] || '#FFFDF9';
  ctx.fillRect(0, 0, 512, 512);

  const cx = 256;
  const cy = 262;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const dx of [-66, 66]) {
    const grad = ctx.createRadialGradient(cx + dx, cy + 16, 4, cx + dx, cy + 16, 28);
    grad.addColorStop(0, 'rgba(245, 152, 168, 0.72)');
    grad.addColorStop(1, 'rgba(245, 152, 168, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx + dx, cy + 16, 28, 0, Math.PI * 2);
    ctx.fill();
  }

  if (variant === 'purin') {
    const brown = '#5C341D';
    ctx.fillStyle = brown;
    ctx.strokeStyle = brown;
    for (const dx of [-46, 46]) {
      ctx.beginPath();
      ctx.arc(cx + dx, cy - 8, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(cx + dx - 2, cy - 10, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = brown;
    }
    ctx.beginPath();
    ctx.ellipse(cx, cy + 2, 8.5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 7);
    ctx.lineTo(cx, cy + 16);
    ctx.moveTo(cx - 20, cy + 16);
    ctx.quadraticCurveTo(cx - 10, cy + 28, cx, cy + 16);
    ctx.quadraticCurveTo(cx + 10, cy + 28, cx + 20, cy + 16);
    ctx.stroke();
  } else if (variant === 'cinna') {
    const blue = '#7BA8CE';
    ctx.fillStyle = '#9BC6E8';
    ctx.strokeStyle = blue;
    for (const dx of [-52, 52]) {
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(cx + dx, cy - 2, 11, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx + dx - 3, cy - 7, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#9BC6E8';
    }
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(cx - 19, cy + 16);
    ctx.quadraticCurveTo(cx - 9.5, cy + 25, cx, cy + 17);
    ctx.quadraticCurveTo(cx + 9.5, cy + 25, cx + 19, cy + 16);
    ctx.stroke();
  } else {
    const ink = '#322824';
    ctx.fillStyle = ink;
    for (const dx of [-46, 46]) {
      ctx.beginPath();
      ctx.ellipse(cx + dx, cy - 4, 8, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx + dx - 2.2, cy - 8, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
    }
    ctx.beginPath();
    ctx.ellipse(cx, cy + 12, 11, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}


/**
 * Generates a dreamy pastel tie-dye rainbow shaggy fleece texture for the
 * Japan Sanrio Winter Rainbow Mini Vanity Pouches (17205-8).
 */
export function createRainbowFleeceTexture(variant = 'kitty') {
  const palettes = {
    kitty: ['#FCE6EE', '#F9CDE0', '#D9F1F2', '#FCF3D3', '#E8D9F6'],
    melody: ['#FFFDF6', '#FCEBF2', '#F8D4E6', '#E4F1FA', '#FFF8E8'],
    kuromi: ['#F0DDF9', '#F8D4EB', '#DACDF8', '#D8ECF8', '#F9E6F4'],
    cinna: ['#FFFDF4', '#EDF7FC', '#D6ECFA', '#FCE8EE', '#FFF9E6'],
  };
  const cols = palettes[variant] || palettes.kitty;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Base pastel diagonal rainbow cloud gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0.0, cols[0]);
  grad.addColorStop(0.28, cols[1]);
  grad.addColorStop(0.55, cols[2]);
  grad.addColorStop(0.8, cols[3]);
  grad.addColorStop(1.0, cols[4]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft tie-dye pastel cloud blobs
  const blobs = [
    [110, 120, 165, cols[1]],
    [390, 140, 175, cols[2]],
    [260, 290, 180, cols[0]],
    [120, 410, 155, cols[4]],
    [410, 390, 165, cols[3]],
  ];
  for (const [bx, by, br, col] of blobs) {
    const rg = ctx.createRadialGradient(bx, by, 10, bx, by, br);
    rg.addColorStop(0, col);
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(bx - br, by - br, br * 2, br * 2);
  }

  // Shaggy winter fleece brush strokes for tactile fluffiness
  ctx.lineCap = 'round';
  for (let i = 0; i < 3400; i++) {
    const x = (i * 197.3) % 512;
    const y = (i * 311.7) % 512;
    const len = 6 + (i % 9);
    const angle = (Math.sin(x * 0.03 + y * 0.02) * 0.65) + Math.PI / 2;
    ctx.strokeStyle =
      i % 3 === 0
        ? 'rgba(255, 255, 255, 0.42)'
        : i % 3 === 1
          ? 'rgba(190, 168, 185, 0.14)'
          : 'rgba(255, 248, 236, 0.28)';
    ctx.lineWidth = 1.1 + (i % 2) * 0.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Generates the front embroidered face texture of each Sanrio Winter Rainbow Plush Pouch
 * by softly feather-blending the official product embroidery photo onto matching pastel fleece.
 */
export function createPouchFrontTexture(variant = 'kitty') {
  const srcMap = {
    kitty: 'assets/images/pouch-kitty.jpg',
    melody: 'assets/images/pouch-melody.jpg',
    kuromi: 'assets/images/pouch-kuromi.jpg',
    cinna: 'assets/images/pouch-cinna.jpg',
  };

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');

  // Transparent background so the embroidered character blends seamlessly onto the curved 3D plush body!
  ctx.clearRect(0, 0, 512, 384);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    // Crop the embroidered Sanrio character cleanly (above the pink label pill & below the zipper)
    const sx = img.width * 0.14;
    const sy = img.height * 0.43;
    const sw = img.width * 0.72;
    const sh = img.height * 0.42;

    const patchCanvas = document.createElement('canvas');
    patchCanvas.width = 512;
    patchCanvas.height = 384;
    const pCtx = patchCanvas.getContext('2d');
    pCtx.drawImage(img, sx, sy, sw, sh, 16, 12, 480, 360);

    // Smooth elliptical feather mask so zero rectangular borders ever appear on the 3D pouch
    pCtx.globalCompositeOperation = 'destination-in';
    pCtx.save();
    pCtx.translate(256, 192);
    pCtx.scale(1.22, 0.92);
    const maskGrad = pCtx.createRadialGradient(0, 0, 105, 0, 0, 192);
    maskGrad.addColorStop(0, 'rgba(0,0,0,1)');
    maskGrad.addColorStop(0.72, 'rgba(0,0,0,0.96)');
    maskGrad.addColorStop(1, 'rgba(0,0,0,0)');
    pCtx.fillStyle = maskGrad;
    pCtx.beginPath();
    pCtx.arc(0, 0, 196, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.restore();

    ctx.clearRect(0, 0, 512, 384);
    ctx.drawImage(patchCanvas, 0, 0);
    tex.needsUpdate = true;
  };
  img.src = srcMap[variant] || srcMap.kitty;

  return tex;
}
