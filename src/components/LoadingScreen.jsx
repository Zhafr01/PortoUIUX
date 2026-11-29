/**
 * LOADING SCREEN - Design System Assembler
 *
 * Concept: Instead of a spinner or progress bar, we "assemble" the
 * design system live - solid color tokens flash in, a fake terminal
 * logs tokens being parsed, then everything collapses into the brand
 * mark and the page wipes in. Pure solid colours, zero gradients.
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
  { delay: 0,    text: 'initialising design system…' },
  { delay: 320,  text: 'loading colour tokens [6/6] ✓' },
  { delay: 640,  text: 'resolving typography scale ✓' },
  { delay: 920,  text: 'binding motion primitives [10/10] ✓' },
  { delay: 1180, text: 'compiling components…' },
  { delay: 1540, text: 'ready · launch SIXTH SENSES' },
];

// ─── Colour-Token Tile ───────────────────────────────────────────────────────
function TokenTile({ hex, name, label, index, totalTokens }) {
  const colDelay = (index * 110) / 1000;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: colDelay,
        duration: 0.38,
        ease: [0.25, 0, 0, 1],
      }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        width: 'clamp(72px, 11vw, 110px)',
      }}
    >
      {/* colour swatch */}
      <div
        style={{
          backgroundColor: hex,
          border: hex === '#070709' ? '1px solid rgba(255,255,255,0.14)' : 'none',
          borderRadius: 8,
          height: 'clamp(52px, 8vw, 80px)',
        }}
      />
      {/* labels */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: 10,
            fontWeight: 700,
            color: hex === '#FFFFFF' ? '#fff' : hex,
            letterSpacing: '0.08em',
          }}
        >
          {hex}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: 9,
            color: 'rgba(255,255,255,0.35)',
            letterSpacing: '0.04em',
          }}
        >
          {label}
        </span>
      </div>
    </motion.div>
  );
}

// ─── Fake Terminal Log ───────────────────────────────────────────────────────
function TerminalLog({ lines, started }) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    const timers = lines.map((l, i) =>
      window.setTimeout(() => setVisibleCount(i + 1), l.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [started, lines]);

  return (
    <div
      style={{
        fontFamily: 'var(--font-mono, monospace)',
        fontSize: 11,
        lineHeight: 1.9,
        color: 'rgba(255,255,255,0.4)',
        letterSpacing: '0.03em',
        minHeight: lines.length * 1.9 * 11,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
    >
      {lines.slice(0, visibleCount).map((l, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.22 }}
          style={{ color: i === visibleCount - 1 ? '#fff' : undefined }}
        >
          <span style={{ color: 'var(--acc-coral, #FF5A2C)', marginRight: 8 }}>›</span>
          {l.text}
        </motion.div>
      ))}
      {/* blinking cursor */}
      {visibleCount > 0 && visibleCount < lines.length && (
        <span
          style={{
            display: 'inline-block',
            width: 7,
            height: 13,
            backgroundColor: 'var(--acc-coral, #FF5A2C)',
            verticalAlign: 'text-bottom',
            animation: 'blink 0.9s step-end infinite',
          }}
        />
      )}
    </div>
  );
}

// ─── Assembler Progress Bar ──────────────────────────────────────────────────
function AssemblerBar({ progress }) {
  return (
    <div
      style={{
        width: '100%',
        height: 2,
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderRadius: 2,
        overflow: 'hidden',
      }}
    >
      <motion.div
        style={{
          height: '100%',
          backgroundColor: 'var(--acc-coral, #FF5A2C)',
          borderRadius: 2,
          transformOrigin: 'left',
        }}
        animate={{ scaleX: progress }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      />
    </div>
  );
}

// ─── Main Loading Screen ─────────────────────────────────────────────────────
export function LoadingScreen({ onDone }) {
  const [scope, animate] = useAnimate();
  const [phase, setPhase] = useState('tokens');   // tokens → terminal → collapse → done
  const [progress, setProgress] = useState(0);
  const calledDone = useRef(false);

  // Phase timing
  useEffect(() => {
    // ramp progress bar in parallel
    const steps = [
      [200,  0.15],
      [480,  0.42],
      [820,  0.68],
      [1150, 0.84],
      [1550, 1.00],
    ];
    const timers = steps.map(([delay, val]) =>
      window.setTimeout(() => setProgress(val), delay)
    );

    // Phase: tokens (show palette) → terminal → collapse
    const t1 = window.setTimeout(() => setPhase('terminal'), 820);
    const t2 = window.setTimeout(() => setPhase('collapse'), 2050);
    const t3 = window.setTimeout(async () => {
      if (calledDone.current) return;
      // Brand mark scale-out
      if (scope.current) {
        await animate(scope.current, { scale: [1, 1.08, 0], opacity: [1, 1, 0] }, { duration: 0.46, ease: [0.4, 0, 1, 1] });
      }
      calledDone.current = true;
      onDone();
    }, 2600);

    return () => {
      [...timers, t1, t2, t3].forEach(clearTimeout);
    };
  }, []);

  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#070709',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(24px, 5vw, 60px)',
        gap: 32,
        overflow: 'hidden',
      }}
    >
      {/* ── Tokens palette ── */}
      <AnimatePresence>
        {phase === 'tokens' && (
          <motion.div
            key="palette"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.28 }}
            style={{ display: 'flex', gap: 'clamp(12px, 2.5vw, 24px)', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            {TOKENS.map((t, i) => (
              <TokenTile key={t.name} {...t} index={i} totalTokens={TOKENS.length} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Terminal log ── */}
      <AnimatePresence>
        {(phase === 'terminal' || phase === 'collapse') && (
          <motion.div
            key="terminal"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              width: '100%',
              maxWidth: 480,
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
              padding: '14px 18px',
            }}
          >
            {/* terminal title bar */}
            <div style={{ display: 'flex', gap: 7, marginBottom: 12 }}>
              {['#FF5A2C', '#FFC83D', '#2EDBA8'].map((c) => (
                <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: c }} />
              ))}
              <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 10, color: 'rgba(255,255,255,0.25)', marginLeft: 8 }}>
                design-system-assembler
              </span>
            </div>
            <TerminalLog lines={LOG_LINES} started={phase === 'terminal' || phase === 'collapse'} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Collapse: brand mark ── */}
      <AnimatePresence>
        {phase === 'collapse' && (
          <motion.div
            ref={scope}
            key="brand"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.38, ease: [0.25, 0, 0, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div
              style={{
                backgroundColor: 'var(--acc-coral, #FF5A2C)',
                color: '#fff',
                fontFamily: 'var(--font-display, sans-serif)',
                fontWeight: 900,
                fontSize: 'clamp(28px, 6vw, 52px)',
                letterSpacing: '-0.02em',
                padding: '10px 24px',
                borderRadius: 10,
              }}
            >
              The Sixth
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.22em',
                color: 'rgba(255,255,255,0.45)',
                textTransform: 'uppercase',
              }}
            >
              SIXTH SENSES
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Progress bar ── */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 0 2px' }}>
        <AssemblerBar progress={progress} />
      </div>

      {/* ── Percentage label ── */}
      <motion.span
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.4 }}
        style={{
          position: 'absolute',
          bottom: 14,
          right: 20,
          fontFamily: 'var(--font-mono, monospace)',
          fontSize: 10,
          color: 'rgba(255,255,255,0.3)',
          letterSpacing: '0.08em',
        }}
      >
        {Math.round(progress * 100)}%
      </motion.span>

      {/* blink keyframe */}
      <style>{`@keyframes blink { 0%,100% { opacity: 1 } 50% { opacity: 0 } }`}</style>
    </motion.div>
  );
}
