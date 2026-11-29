// Motion Prompt #260 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#260
// Adapted into a razor-sharp HiDPI vector wave & caustic contour canvas on solid black (#070709)
// with ZERO pixelation, ZERO lifebuoy circle, and STRICTLY ZERO gradients.

const CYC = 4.7;
const TAU = Math.PI * 2;
const W1 = TAU / CYC;

export function mountCaustics(canvas, { reducedMotion = false } = {}) {
  if (!canvas) return () => { };
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => { };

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
    ctx.fillStyle = '#070709';
    ctx.fillRect(0, 0, W, H);

    // 1. Crisp architectural dot matrix grid at native resolution
    const spacing = Math.round(44 * dpr);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    for (let y = spacing * 0.5; y < H; y += spacing) {
      for (let x = spacing * 0.5; x < W; x += spacing) {
        ctx.fillRect(x, y, 1.5 * dpr, 1.5 * dpr);
      }
    }

    // 2. Crisp vector caustic wave ribbons driven by the 3 wave directions (0.35, 2.45, 4.15 rad)
    // Drawn as sharp smooth strokes at native DPR — never stretched or blurry, zero gradients.
    const layers = [
      { count: 14, amp: 28 * dpr, freq: 0.0075 / dpr, speed: 1, color: '#142654', lw: 1.4 * dpr, yBase: 0.25 },
      { count: 10, amp: 36 * dpr, freq: 0.0055 / dpr, speed: -1, color: '#2F6BEB', lw: 1.6 * dpr, yBase: 0.52 },
      { count: 5, amp: 24 * dpr, freq: 0.009 / dpr, speed: 2, color: '#FF5A2C', lw: 1.3 * dpr, yBase: 0.72 }
    ];

    const stepX = Math.max(8, Math.round(12 * dpr));
    for (let l = 0; l < layers.length; l++) {
      const layer = layers[l];
      ctx.strokeStyle = layer.color;
      ctx.lineWidth = layer.lw;
      ctx.globalAlpha = l === 2 ? 0.22 : l === 1 ? 0.34 : 0.45;

      for (let i = 0; i < layer.count; i++) {
        const ratio = (i + 0.5) / layer.count;
        const baseY = H * (layer.yBase - 0.28 + ratio * 0.62);
        ctx.beginPath();
        for (let x = 0; x <= W + stepX; x += stepX) {
          const w1 = Math.sin(x * layer.freq + layer.speed * ph + i * 0.55);
          const w2 = Math.sin(x * layer.freq * 1.65 - ph + i * 0.35);
          const w3 = Math.cos(x * layer.freq * 0.6 + 2 * ph + i * 0.8);
          const y = baseY + layer.amp * (0.55 * w1 + 0.3 * w2 + 0.15 * w3);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    // 3. Sharp diagonal vector caustic shimmer lines (secondary wave angle)
    ctx.globalAlpha = 0.28;
    ctx.strokeStyle = '#2F6BEB';
    ctx.lineWidth = 1.1 * dpr;
    for (let k = -4; k < 12; k++) {
      const xStart = (k / 10) * W;
      ctx.beginPath();
      for (let y = 0; y <= H; y += stepX) {
        const dx =
          Math.sin(y * (0.009 / dpr) + ph + k * 0.7) * 34 * dpr +
          Math.cos(y * (0.005 / dpr) - 2 * ph + k) * 18 * dpr;
        const x = xStart + y * 0.24 + dx;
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
