/**
 * LOADING SCREEN - Design System Assembler
 *
 * Concept: Instead of a spinner or progress bar, we assemble the
 * design system live: solid color tokens flash in, a terminal compiles
 * tokens + motion primitives, then cleanly collapses into the centered
 * The Sixth / SIXTH SENSES mark and reveals the portfolio. Zero gradients.
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useAnimate } from 'framer-motion';

const TOKENS = [
  { name: '--acc-coral',  hex: '#FF5A2C', label: 'Coral / CTA' },
  { name: '--acc-cobalt', hex: '#2F6BEB', label: 'Cobalt / Info' },
  { name: '--acc-mint',   hex: '#2EDBA8', label: 'Mint / Success' },
  { name: '--acc-amber',  hex: '#FFC83D', label: 'Amber / Warn' },
  { name: '--bg-black',   hex: '#070709', label: 'BG Black' },
  { name: '--text-main',  hex: '#FFFFFF', label: 'Text Main' },
];

const LOG_LINES = [
  { delay: 0,    text: 'initialising design system...' },
  { delay: 220,  text: 'loading colour tokens [6/6] ✓' },
  { delay: 440,  text: 'resolving typography scale ✓' },
  { delay: 660,  text: 'binding motion primitives [10/10] ✓' },
  { delay: 880,  text: 'compiling The Sixth workspace...' },
  { delay: 1080, text: 'ready · launch SIXTH SENSES ✓' },
];

function TokenTile({ hex, label, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.65, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: index * 0.075,
        duration: 0.34,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        width: 'clamp(74px, 11vw, 108px)',
      }}
    >
      <div
        style={{
          backgroundColor: hex,
          border: hex === '#070709' ? '1px solid rgba(255,255,255,0.16)' : 'none',
          borderRadius: 8,
          height: 'clamp(50px, 7.5vw, 76px)',
        }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: 10,
            fontWeight: 700,
            color: hex === '#FFFFFF' ? '#FFFFFF' : hex,
            letterSpacing: '0.07em',
          }}
        >
          {hex}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: 9,
            color: 'rgba(255,255,255,0.44)',
            letterSpacing: '0.04em',
          }}
        >
          {label}
        </span>
      </div>
    </motion.div>
  );
}

function TerminalLog({ lines, started }) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!started) return undefined;
    const timers = lines.map((line, i) =>
      window.setTimeout(() => setVisibleCount(i + 1), line.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [started, lines]);

  return (
    <div
      style={{
        fontFamily: 'var(--font-mono, monospace)',
        fontSize: 11.5,
        lineHeight: 1.85,
        color: 'rgba(255,255,255,0.48)',
        letterSpacing: '0.03em',
        minHeight: lines.length * 1.85 * 11.5,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
    >
      {lines.slice(0, visibleCount).map((l, i) => (
        <motion.div
          key={l.text}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          style={{ color: i === visibleCount - 1 ? '#FFFFFF' : undefined }}
        >
          <span style={{ color: '#FF5A2C', marginRight: 8 }}>›</span>
          {l.text}
        </motion.div>
      ))}
      {visibleCount > 0 && visibleCount < lines.length && (
        <span
          style={{
            display: 'inline-block',
            width: 7,
            height: 13,
            backgroundColor: '#FF5A2C',
            verticalAlign: 'text-bottom',
            animation: 'loaderBlink 0.9s step-end infinite',
          }}
        />
      )}
    </div>
  );
}

export function LoadingScreen({ onDone }) {
  const [scope, animate] = useAnimate();
  const [phase, setPhase] = useState('tokens'); // 'tokens' -> 'terminal' -> 'collapse'
  const [progress, setProgress] = useState(0);
  const calledDone = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  function finishNow() {
    if (calledDone.current) return;
    calledDone.current = true;
    onDoneRef.current?.();
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishNow();
      return undefined;
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') finishNow();
    };
    window.addEventListener('keydown', onKeyDown);

    const steps = [
      [120, 0.18],
      [420, 0.42],
      [840, 0.62],
      [1280, 0.82],
      [1820, 1.0],
    ];
    const timers = steps.map(([delay, val]) =>
      window.setTimeout(() => setProgress(val), delay)
    );

    const t1 = window.setTimeout(() => setPhase('terminal'), 780);
    const t2 = window.setTimeout(() => setPhase('collapse'), 2080);
    const t3 = window.setTimeout(async () => {
      if (calledDone.current) return;
      try {
        if (scope.current) {
          await animate(
            scope.current,
            { scale: [1, 1.07, 0], opacity: [1, 1, 0] },
            { duration: 0.36, ease: [0.4, 0, 1, 1] }
          );
        }
      } catch {
        // Unmounted early (e.g. skipped)
      }
      finishNow();
    }, 2680);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      [...timers, t1, t2, t3].forEach(clearTimeout);
    };
  }, [animate, scope]);

  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#070709',
        display: 'grid',
        placeItems: 'center',
        padding: 'clamp(20px, 5vw, 56px)',
        overflow: 'hidden',
      }}
    >
      {/* Centered Single-Stage Presenter (prevents overlap or off-center transform shifts) */}
      <div
        style={{
          width: '100%',
          maxWidth: 640,
          minHeight: 240,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <AnimatePresence mode="wait">
          {phase === 'tokens' && (
            <motion.div
              key="palette"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.18 } }}
              style={{
                display: 'flex',
                gap: 'clamp(12px, 2.2vw, 22px)',
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}
            >
              {TOKENS.map((t, i) => (
                <TokenTile key={t.name} {...t} index={i} />
              ))}
            </motion.div>
          )}

          {phase === 'terminal' && (
            <motion.div
              key="terminal"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.18 } }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '100%',
                maxWidth: 480,
                backgroundColor: '#0E0E13',
                border: '1px solid #23232D',
                borderRadius: 12,
                padding: '16px 20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12 }}>
                {['#FF5A2C', '#FFC83D', '#2EDBA8'].map((c) => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: c }} />
                ))}
                <span
                  style={{
                    fontFamily: 'var(--font-mono, monospace)',
                    fontSize: 10,
                    color: 'rgba(255,255,255,0.42)',
                    marginLeft: 8,
                  }}
                >
                  the-sixth-assembler
                </span>
              </div>
              <TerminalLog lines={LOG_LINES} started />
            </motion.div>
          )}

          {phase === 'collapse' && (
            <motion.div
              ref={scope}
              key="brand"
              initial={{ opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div
                style={{
                  backgroundColor: '#FF5A2C',
                  color: '#070709',
                  fontFamily: 'var(--font-display, sans-serif)',
                  fontWeight: 800,
                  fontSize: 'clamp(28px, 6vw, 48px)',
                  letterSpacing: '-0.02em',
                  padding: '10px 26px',
                  borderRadius: 12,
                  whiteSpace: 'nowrap',
                }}
              >
                The Sixth
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.24em',
                  color: '#A1A1AE',
                  textTransform: 'uppercase',
                }}
              >
                SIXTH SENSES
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom progress bar */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          backgroundColor: '#14141A',
        }}
      >
        <motion.div
          style={{
            height: '100%',
            backgroundColor: '#FF5A2C',
            transformOrigin: 'left',
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progress }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
        />
      </div>

      {/* Skip control + percentage */}
      <button
        type="button"
        onClick={finishNow}
        style={{
          position: 'fixed',
          bottom: 16,
          left: 20,
          backgroundColor: '#121218',
          border: '1px solid #262632',
          color: '#A1A1AE',
          fontFamily: 'var(--font-mono, monospace)',
          fontSize: 11,
          padding: '6px 12px',
          borderRadius: 6,
          cursor: 'pointer',
        }}
      >
        Lewati →
      </button>

      <span
        style={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          fontFamily: 'var(--font-mono, monospace)',
          fontSize: 11,
          fontWeight: 700,
          color: '#71717A',
          letterSpacing: '0.08em',
        }}
      >
        {Math.round(progress * 100)}%
      </span>

      <style>{`@keyframes loaderBlink { 0%,100% { opacity: 1 } 50% { opacity: 0 } }`}</style>
    </motion.div>
  );
}
