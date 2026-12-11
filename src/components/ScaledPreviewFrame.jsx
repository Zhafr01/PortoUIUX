import React, { useEffect, useRef, useState } from 'react';

const VIEWPORT_MIN_WIDTHS = {
  desktop: 1024,
  tablet: 768,
  mobile: 390
};

/**
 * Renders an iframe at desktop (min 1024px, or full 1:1 container width when >= 1024px),
 * tablet (768px), or mobile (390px), scaling cleanly when the container is narrower.
 */
export function ScaledPreviewFrame({
  src,
  title,
  viewport = 'desktop',
  height = 580,
  loading = 'eager'
}) {
  const stageRef = useRef(null);
  const [availWidth, setAvailWidth] = useState(740);
  const [winWidth, setWinWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setAvailWidth(w);
      setWinWidth(window.innerWidth);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const responsiveHeight = winWidth <= 640 ? Math.min(height, 420) : winWidth <= 960 ? Math.min(height, 500) : height;
  const targetW = VIEWPORT_MIN_WIDTHS[viewport] || 1024;
  const virtualW = viewport === 'desktop' ? Math.max(targetW, availWidth) : targetW;
  const scale = Math.max(0.28, Math.min(1, availWidth / virtualW));
  const scaledW = Math.round(virtualW * scale);
  const virtualH = Math.round(responsiveHeight / scale);

  return (
    <div ref={stageRef} className="scaled-stage-outer">
      <div
        className="iframe-frame-wrap"
        style={{
          width: `${scaledW}px`,
          height: `${responsiveHeight}px`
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
            backgroundColor: '#121418'
          }}
        />
      </div>
    </div>
  );
}
