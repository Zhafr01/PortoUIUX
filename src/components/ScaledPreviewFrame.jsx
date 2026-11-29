import React, { useEffect, useRef, useState } from 'react';

const VIEWPORT_MIN_WIDTHS = {
  desktop: 1024,
  tablet: 768,
  mobile: 390
};

/**
 * Renders an iframe at desktop (min 1024px, or full 1:1 container width when >= 1024px),
 * tablet (768px), or mobile (390px), scaling cleanly only when the container is narrower.
 */
export function ScaledPreviewFrame({
  src,
  title,
  viewport = 'desktop',
  height = 580,
  loading = 'lazy'
}) {
  const stageRef = useRef(null);
  const [availWidth, setAvailWidth] = useState(740);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setAvailWidth(w);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const targetW = VIEWPORT_MIN_WIDTHS[viewport] || 1024;
  // In desktop mode, if the container is already >= 1024px (e.g. Fokus Web mode), fill 1:1 natively
  const virtualW = viewport === 'desktop' ? Math.max(targetW, availWidth) : targetW;
  const scale = Math.max(0.3, Math.min(1, availWidth / virtualW));
  const scaledW = Math.round(virtualW * scale);
  const virtualH = Math.round(height / scale);

  return (
    <div ref={stageRef} className="scaled-stage-outer">
      <div
        className="iframe-frame-wrap"
        style={{
          width: `${scaledW}px`,
          height: `${height}px`
        }}
      >
        <iframe
          title={title}
          src={src}
          loading={loading}
          style={{
            width: `${virtualW}px`,
            height: `${virtualH}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            border: 0,
            display: 'block',
            backgroundColor: '#070709'
          }}
        />
      </div>
    </div>
  );
}
