/**
 * TERMINAL RENDER BOX - Element-Level Render Placeholders
 *
 * Replaces traditional blur/skeleton loaders with crisp, solid, opaque
 * terminal boxes compiling each UI element sequentially before snapping
 * clean into the live component. Matches the LoadingScreen aesthetic
 * with zero CSS blur and zero gradients.
 */
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function useTerminalRender({ ready = true, delay = 0, duration = 680, triggerKey = 0 }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'queued';
  });
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done');
      setPct(100);
      return undefined;
    }

    if (!ready) {
      setPhase('queued');
      setPct(0);
      return undefined;
    }

    setPhase('queued');
    setPct(0);

    let rafId = 0;
    let tReady = 0;
    let tDone = 0;

    const tStart = window.setTimeout(() => {
      setPhase('compiling');
      const start = performance.now();

      const step = (now) => {
        const p = Math.min(1, (now - start) / Math.max(120, duration));
        setPct(Math.round(p * 100));
        if (p < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };
      rafId = window.requestAnimationFrame(step);

      tReady = window.setTimeout(() => {
        setPct(100);
        setPhase('ready');
      }, duration);

      tDone = window.setTimeout(() => {
        setPhase('done');
      }, duration + 110);
    }, Math.max(0, delay));

    return () => {
      clearTimeout(tStart);
      clearTimeout(tReady);
      clearTimeout(tDone);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [ready, delay, duration, triggerKey]);

  return { phase, pct, isDone: phase === 'done' };
}

export function TerminalCurtain({
  phase,
  pct,
  label = 'ui::node',
  logs = ['compiling element...', 'layout ready'],
  accent = '#FF5A2C',
  compact = false,
}) {
  if (phase === 'done') return null;

  const isCompiling = phase === 'compiling';
  const isReady = phase === 'ready';
  const activeCount = isReady
    ? logs.length
    : isCompiling
      ? Math.max(1, Math.min(logs.length, Math.ceil((pct / 100) * logs.length)))
      : 0;

  return (
    <motion.div
      className={`term-curtain ${compact ? 'is-compact' : ''} ${isCompiling ? 'is-compiling' : ''} ${isReady ? 'is-ready' : ''}`}
      style={{ '--term-accent': accent }}
      aria-hidden="true"
      initial={{ opacity: 1 }}
      exit={{
        clipPath: 'inset(0 0 100% 0)',
        opacity: 0,
        transition: { duration: 0.28, ease: [0.76, 0, 0.24, 1] },
      }}
    >
      {compact ? (
        <div className="term-compact-inner">
          <span className="term-dots">
            <i style={{ backgroundColor: '#FF5A2C' }} />
            <i style={{ backgroundColor: '#FFC83D' }} />
            <i style={{ backgroundColor: '#2EDBA8' }} />
          </span>
          <span className="term-label">{label}</span>
          <span className="term-compact-log">
            › {isReady ? 'ok' : isCompiling ? (logs[activeCount - 1] || 'rendering...') : 'queued'}
          </span>
          <span className="term-cursor" />
          <span className="term-pct" style={{ color: accent }}>
            {isReady ? '100%' : `${String(pct).padStart(2, '0')}%`}
          </span>
          <div className="term-bar-track">
            <div
              className="term-bar-fill"
              style={{ width: `${pct}%`, backgroundColor: accent }}
            />
          </div>
        </div>
      ) : (
        <div className="term-block-inner">
          <div className="term-chrome">
            <span className="term-dots">
              <i style={{ backgroundColor: '#FF5A2C' }} />
              <i style={{ backgroundColor: '#FFC83D' }} />
              <i style={{ backgroundColor: '#2EDBA8' }} />
            </span>
            <span className="term-label">{label}</span>
            <span className="term-pct" style={{ color: isReady ? '#2EDBA8' : accent }}>
              {isReady ? 'OK' : isCompiling ? `${String(pct).padStart(2, '0')}%` : 'WAIT'}
            </span>
          </div>

          <div className="term-logs">
            {phase === 'queued' ? (
              <div className="term-log-line is-muted">
                <span>›</span> awaiting render queue...
              </div>
            ) : (
              logs.slice(0, activeCount).map((line, i) => {
                const isLast = i === activeCount - 1 && !isReady;
                return (
                  <div
                    key={`${line}-${i}`}
                    className={`term-log-line ${i === activeCount - 1 ? 'is-current' : ''}`}
                  >
                    <span style={{ color: accent }}>›</span>
                    <span>{line}</span>
                    {isLast && <span className="term-cursor" />}
                  </div>
                );
              })
            )}
            {isReady && (
              <div className="term-log-line" style={{ color: '#2EDBA8' }}>
                <span>✓</span> mounted
              </div>
            )}
          </div>

          <div className="term-bar-track">
            <div
              className="term-bar-fill"
              style={{ width: `${pct}%`, backgroundColor: isReady ? '#2EDBA8' : accent }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function TerminalRenderBox({
  children,
  ready = true,
  delay = 0,
  duration = 680,
  triggerKey = 0,
  label = 'ui::component',
  logs = ['parsing layout...', 'rendering view'],
  accent = '#FF5A2C',
  compact = false,
  className = '',
  style = {},
}) {
  const { phase, pct, isDone } = useTerminalRender({ ready, delay, duration, triggerKey });

  return (
    <div
      className={`term-render-wrap ${className}`}
      style={{ position: 'relative', ...style }}
    >
      <div
        className="term-real-slot"
        style={{
          opacity: isDone ? 1 : 0,
          pointerEvents: isDone ? 'auto' : 'none',
          transition: 'opacity 0.24s ease-out',
          width: '100%',
          height: '100%',
        }}
      >
        {children}
      </div>

      <AnimatePresence>
        {!isDone && (
          <TerminalCurtain
            key={`curtain-${triggerKey}`}
            phase={phase}
            pct={pct}
            label={label}
            logs={logs}
            accent={accent}
            compact={compact}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
