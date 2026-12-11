// Motion Prompt #260 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#260
// Eye-friendly soft charcoal vector wave & caustic contour canvas (#121418)
// with calm ambient drift, low visual noise, and strictly zero gradients.

const CYC = 11.0;
const TAU = Math.PI * 2;
const W1 = TAU / CYC;

export function mountCaustics(canvas, { reducedMotion = false } = {}) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let rafId = 0;
  let paused = reducedMotion;
  const t0 = performance.now();

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  function renderFrame(u) {
    resize();
    const W = canvas.width;
    const H = canvas.height;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const ph = W1 * u;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#121418';
    ctx.fillRect(0, 0, W, H);

    // 1. Subtle architectural dot grid with soft low glare
    const spacing = Math.round(48 * dpr);
    ctx.fillStyle = 'rgba(230, 232, 238, 0.045)';
    for (let y = spacing * 0.5; y < H; y += spacing) {
      for (let x = spacing * 0.5; x < W; x += spacing) {
        ctx.fillRect(x, y, 1.4 * dpr, 1.4 * dpr);
      }
    }

    // 2. Calm, eye-friendly ambient vector caustic ribbons (zero gradients)
    const layers = [
      { count: 10, amp: 24 * dpr, freq: 0.0068 / dpr, speed: 1, color: '#394D73', lw: 1.2 * dpr, yBase: 0.28, alpha: 0.24 },
      { count: 8, amp: 30 * dpr, freq: 0.0052 / dpr, speed: -1, color: '#6B94E8', lw: 1.25 * dpr, yBase: 0.54, alpha: 0.16 },
      { count: 4, amp: 20 * dpr, freq: 0.0078 / dpr, speed: 1, color: '#E07A5F', lw: 1.1 * dpr, yBase: 0.72, alpha: 0.13 }
    ];

    const stepX = Math.max(10, Math.round(14 * dpr));
    for (let l = 0; l < layers.length; l++) {
      const layer = layers[l];
      ctx.strokeStyle = layer.color;
      ctx.lineWidth = layer.lw;
      ctx.globalAlpha = layer.alpha;

      for (let i = 0; i < layer.count; i++) {
        const ratio = (i + 0.5) / layer.count;
        const baseY = H * (layer.yBase - 0.26 + ratio * 0.58);
        ctx.beginPath();
        for (let x = 0; x <= W + stepX; x += stepX) {
          const w1 = Math.sin(x * layer.freq + layer.speed * ph + i * 0.55);
          const w2 = Math.sin(x * layer.freq * 1.55 - ph + i * 0.35);
          const w3 = Math.cos(x * layer.freq * 0.58 + ph + i * 0.75);
          const y = baseY + layer.amp * (0.55 * w1 + 0.3 * w2 + 0.15 * w3);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    // 3. Soft diagonal ambient contours
    ctx.globalAlpha = 0.12;
    ctx.strokeStyle = '#52C4A0';
    ctx.lineWidth = 1.0 * dpr;
    for (let k = -3; k < 10; k++) {
      const xStart = (k / 9) * W;
      ctx.beginPath();
      for (let y = 0; y <= H; y += stepX) {
        const dx =
          Math.sin(y * (0.0075 / dpr) + ph + k * 0.7) * 26 * dpr +
          Math.cos(y * (0.0045 / dpr) - ph + k) * 14 * dpr;
        const x = xStart + y * 0.22 + dx;
        if (y === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
  }

  function loop(now) {
    const u = (((now - t0) / 1000) % CYC + CYC) % CYC;
    renderFrame(u);
    if (!paused) {
      rafId = requestAnimationFrame(loop);
    }
  }

  renderFrame(0.6);
  if (!paused) {
    rafId = requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);

  return () => {
    paused = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
  };
}
