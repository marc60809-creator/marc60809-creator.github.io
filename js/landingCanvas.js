/**
 * Kettle.co.jp-inspired pure-white minimalist interactive canvas:
 * A clean floating grid of thick golden-ochre (#AA9249) line-art Pompompurin silhouettes
 * that softly tumble and playfully repel/spin around the visitor's pointer!
 */
export function initLandingCanvas(canvasEl) {
  if (!canvasEl) return;
  const ctx = canvasEl.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = 1;
  let items = [];
  let pointer = { x: -9999, y: -9999, active: false };
  let isVisible = true;
  let rafId = 0;

  function buildGrid() {
    items = [];
    const spacingX = width < 700 ? 112 : 144;
    const spacingY = width < 700 ? 104 : 126;
    const cols = Math.ceil(width / spacingX) + 2;
    const rows = Math.ceil(height / spacingY) + 2;

    for (let r = -1; r < rows; r++) {
      for (let c = -1; c < cols; c++) {
        const offsetX = r % 2 === 0 ? 0 : spacingX * 0.5;
        const bx = c * spacingX + offsetX;
        const by = r * spacingY;
        items.push({
          bx,
          by,
          x: bx,
          y: by,
          vx: 0,
          vy: 0,
          angle: ((r * 7 + c * 13) % 10 - 5) * 0.14,
          vAngle: 0,
          phase: (r * 0.7 + c * 1.1) % (Math.PI * 2),
          scale: width < 700 ? 0.76 : 0.94,
        });
      }
    }
  }

  function resize() {
    const rect = canvasEl.parentElement.getBoundingClientRect();
    width = rect.width || window.innerWidth;
    height = rect.height || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasEl.width = Math.round(width * dpr);
    canvasEl.height = Math.round(height * dpr);
    canvasEl.style.width = `${width}px`;
    canvasEl.style.height = `${height}px`;
    buildGrid();
  }

  /**
   * Draws a minimalist thick golden-outline Pompompurin silhouette
   * (beret + round chubby head + two floppy ears) echoing Kettle's crisp graphic icon aesthetic!
   */
  function drawPompompurinIcon(x, y, angle, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(s, s);

    ctx.strokeStyle = '#AA9249';
    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Left floppy ear
    ctx.beginPath();
    ctx.ellipse(-26, 6, 9, 15, 0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Right floppy ear
    ctx.beginPath();
    ctx.ellipse(26, 6, 9, 15, -0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Chubby rounded head
    ctx.beginPath();
    ctx.ellipse(0, 4, 24, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Iconic little beret on top
    ctx.beginPath();
    ctx.ellipse(0, -15, 16, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tiny beret stem nub
    ctx.beginPath();
    ctx.arc(0, -23, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Minimalist cute nose/smile mark
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-3.5, 6, 3.5, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(3.5, 6, 3.5, 0, Math.PI);
    ctx.stroke();

    ctx.restore();
  }

  function frame(now) {
    rafId = requestAnimationFrame(frame);
    if (!isVisible) return;

    const time = now * 0.001;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    const repelRadius = 155;

    for (const it of items) {
      const floatX = Math.sin(time * 0.9 + it.phase) * 5;
      const floatY = Math.cos(time * 1.1 + it.phase) * 6;
      const targetX = it.bx + floatX;
      const targetY = it.by + floatY;

      // Gentle spring back toward grid anchor
      it.vx += (targetX - it.x) * 0.045;
      it.vy += (targetY - it.y) * 0.045;

      // Playful Kettle-style pointer repulsion & tumble
      if (pointer.active) {
        const dx = it.x - pointer.x;
        const dy = it.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < repelRadius) {
          const force = (1 - dist / repelRadius) * 2.9;
          it.vx += (dx / dist) * force;
          it.vy += (dy / dist) * force;
          it.vAngle += ((dx > 0 ? 1 : -1) * force) * 0.02;
        }
      }

      it.vx *= 0.86;
      it.vy *= 0.86;
      it.x += it.vx;
      it.y += it.vy;

      const baseAng = Math.sin(time * 0.7 + it.phase) * 0.28;
      it.vAngle += (baseAng - it.angle) * 0.03;
      it.vAngle *= 0.88;
      it.angle += it.vAngle;

      drawPompompurinIcon(it.x, it.y, it.angle, it.scale);
    }

    // Subtle Kettle golden custom pointer dot on the landing canvas
    if (pointer.active) {
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#AA9249';
      ctx.fill();
    }
  }

  const hostSection = canvasEl.parentElement;
  hostSection.addEventListener('pointermove', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  });
  hostSection.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(hostSection);
  }

  window.addEventListener('resize', resize);
  resize();
  rafId = requestAnimationFrame(frame);

  return () => cancelAnimationFrame(rafId);
}
