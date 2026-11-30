/**
 * LOADING SCREEN - Terminal Blueprint Kernel & Split-Shutter
 *
 * Establishes the OS/Terminal aesthetic shared across the entire site:
 * 1) Perimeter blueprint grid + counter rolls 00 -> 100% while 4 terminal module windows boot.
 * 2) Terminal windows merge into the offset The Sixth / SIXTH SENSES mark.
 * 3) Heavy split shutters open apart, revealing the page elements compiling as individual terminals.
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';

const MODULES = [
  {
    code: 'sys::web-01',
    title: 'KopiLoka',
    cmd: '> compiling ordering flow [✓]',
    color: '#FF5A2C',
    fromX: -140,
    fromY: -90,
  },
  {
    code: 'sys::web-02',
    title: 'JalurKampus',
    cmd: '> compiling mobility hub [✓]',
    color: '#2F6BEB',
    fromX: 140,
    fromY: -90,
  },
  {
    code: 'sys::docs',
    title: '2 Proposal',
    cmd: '> mounting gdrive viewer [✓]',
    color: '#FFC83D',
    fromX: -140,
    fromY: 90,
  },
  {
    code: 'sys::team',
    title: 'Kelompok 6',
    cmd: '> binding 4 team profiles [✓]',
    color: '#2EDBA8',
    fromX: 140,
    fromY: 90,
  },
];

export function LoadingScreen({ onRevealStart, onDone }) {
  const [stage, setStage] = useState('assemble'); // 'assemble' -> 'emblem' -> 'open'
  const [counter, setCounter] = useState(0);
  const finishedRef = useRef(false);
  const revealCalledRef = useRef(false);
  const onRevealRef = useRef(onRevealStart);
  const onDoneRef = useRef(onDone);
  onRevealRef.current = onRevealStart;
  onDoneRef.current = onDone;

  function triggerReveal() {
    if (revealCalledRef.current) return;
    revealCalledRef.current = true;
    onRevealRef.current?.();
  }

  function finishNow() {
    if (finishedRef.current) return;
    finishedRef.current = true;
    triggerReveal();
    onDoneRef.current?.();
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishNow();
      return undefined;
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setStage('open');
        triggerReveal();
        window.setTimeout(finishNow, 480);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const countCtrl = animate(0, 100, {
      duration: 1.55,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setCounter(Math.round(latest)),
    });

    const tEmblem = window.setTimeout(() => setStage('emblem'), 1820);
    const tOpen = window.setTimeout(() => {
      setStage('open');
    }, 2880);
    const tReveal = window.setTimeout(() => {
      triggerReveal();
    }, 3220);
    const tDone = window.setTimeout(() => finishNow(), 3850);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      countCtrl.stop();
      clearTimeout(tEmblem);
      clearTimeout(tOpen);
      clearTimeout(tReveal);
      clearTimeout(tDone);
    };
  }, []);

  function handleSkipClick() {
    setStage('open');
    triggerReveal();
    window.setTimeout(finishNow, 480);
  }

  const isOpen = stage === 'open';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: isOpen ? 'none' : 'auto',
        overflow: 'hidden',
      }}
    >
      {/* Top & Bottom Heavy Split Shutters */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpen ? '-103%' : '0%' }}
        transition={{ duration: 0.74, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50.5%',
          backgroundColor: '#070709',
          borderBottom: isOpen ? '3px solid #FF5A2C' : '0px solid transparent',
        }}
      />
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpen ? '103%' : '0%' }}
        transition={{ duration: 0.74, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50.5%',
          backgroundColor: '#070709',
          borderTop: isOpen ? '3px solid #2F6BEB' : '0px solid transparent',
        }}
      />

      {/* Center Terminal Kernel Stage */}
      <motion.div
        animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 1.06 : 1 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          padding: 'clamp(16px, 4vw, 48px)',
        }}
      >
        {/* Blueprint Perimeter Lines */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', top: 24, left: 24, right: 24, height: 1, backgroundColor: '#262632', transformOrigin: 'left center' }}
        />
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', bottom: 24, left: 24, right: 24, height: 1, backgroundColor: '#262632', transformOrigin: 'right center' }}
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', top: 24, bottom: 24, left: 24, width: 1, backgroundColor: '#262632', transformOrigin: 'top center' }}
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', top: 24, bottom: 24, right: 24, width: 1, backgroundColor: '#262632', transformOrigin: 'bottom center' }}
        />

        {/* Top Telemetry */}
        <div
          style={{
            position: 'absolute',
            top: 38,
            left: 38,
            right: 38,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: 11,
            color: '#A1A1AE',
            letterSpacing: '0.08em',
          }}
        >
          <span>THE-SIXTH // KERNEL INIT</span>
          <span style={{ color: '#2EDBA8' }}>ELEMENT RENDERER READY</span>
        </div>

        <AnimatePresence mode="wait">
          {stage === 'assemble' && (
            <motion.div
              key="assemble-stage"
              exit={{ scale: 0.25, opacity: 0, transition: { duration: 0.24, ease: [0.76, 0, 0.24, 1] } }}
              style={{
                width: '100%',
                maxWidth: 580,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
              }}
            >
              {/* Counter + Boot Command */}
              <div style={{ textAlign: 'center' }}>
                <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 8 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono, monospace)',
                      fontSize: 'clamp(48px, 10vw, 88px)',
                      fontWeight: 700,
                      lineHeight: 0.9,
                      color: '#FFFFFF',
                      letterSpacing: '-0.04em',
                    }}
                  >
                    {String(counter).padStart(2, '0')}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 16, fontWeight: 700, color: '#FF5A2C' }}>
                    %
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 11, color: '#A1A1AE', marginTop: 8 }}>
                  › assembling sixth-senses terminal nodes...
                </div>
              </div>

              {/* 4 Terminal Module Cards */}
              <div
                style={{
                  width: '100%',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: 12,
                }}
              >
                {MODULES.map((m, i) => (
                  <motion.div
                    key={m.code}
                    initial={{ opacity: 0, x: m.fromX, y: m.fromY, scale: 0.72 }}
                    animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1], delay: 0.12 + i * 0.15 }}
                    style={{
                      backgroundColor: '#0A0A0F',
                      border: `1px solid ${m.color}`,
                      borderRadius: 10,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '6px 10px',
                        backgroundColor: '#111118',
                        borderBottom: '1px solid #22222C',
                        fontFamily: 'var(--font-mono, monospace)',
                        fontSize: 10,
                        color: m.color,
                      }}
                    >
                      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#FF5A2C' }} />
                      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#FFC83D' }} />
                      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#2EDBA8' }} />
                      <span style={{ marginLeft: 4, fontWeight: 700 }}>{m.code}</span>
                    </div>
                    <div style={{ padding: '12px 12px 14px' }}>
                      <strong
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-display, sans-serif)',
                          fontSize: 'clamp(14px, 2.4vw, 18px)',
                          color: '#FFFFFF',
                          marginBottom: 4,
                        }}
                      >
                        {m.title}
                      </strong>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono, monospace)',
                          fontSize: 10,
                          color: m.color,
                        }}
                      >
                        {m.cmd}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {stage !== 'assemble' && (
            <motion.div
              key="emblem-stage"
              initial={{ opacity: 0, scale: 0.42, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <div style={{ position: 'relative' }}>
                <motion.div
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: -10, y: 10 }}
                  transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: '#FF5A2C',
                    borderRadius: 14,
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    backgroundColor: '#0A0A0E',
                    border: '2px solid #FFFFFF',
                    borderRadius: 14,
                    padding: '16px 34px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display, sans-serif)',
                      fontWeight: 800,
                      fontSize: 'clamp(30px, 6.5vw, 52px)',
                      color: '#FFFFFF',
                      lineHeight: 1,
                      letterSpacing: '-0.02em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    The Sixth
                  </div>
                </div>
              </div>

              <motion.span
                initial={{ letterSpacing: '0.58em', opacity: 0 }}
                animate={{ letterSpacing: '0.26em', opacity: 1 }}
                transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#FFC83D',
                  textTransform: 'uppercase',
                }}
              >
                SIXTH SENSES · KELOMPOK 6
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skip */}
        <button
          type="button"
          onClick={handleSkipClick}
          style={{
            position: 'absolute',
            bottom: 38,
            right: 38,
            backgroundColor: '#121218',
            border: '1px solid #2A2A36',
            color: '#F4F4F6',
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: 11,
            fontWeight: 700,
            padding: '7px 14px',
            borderRadius: 7,
            cursor: 'pointer',
          }}
        >
          Lewati →
        </button>
      </motion.div>
    </div>
  );
}
