/**
 * LOADING SCREEN - Fast Eye-Friendly Terminal Kernel & Split-Shutter
 *
 * Compact ~1.55s sequence so users never wait long while still feeling dynamic:
 * 1) Blueprint perimeter + 00 -> 100% counter & 4 terminal cards (Industri, Pendidikan, Proposal, Tim).
 * 2) Clean snap into The Sixth / SIXTH SENSES mark in low-glare charcoal-slate tones.
 * 3) Split shutters part smoothly while triggering the Hero terminal wave right away.
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';

const MODULES = [
  {
    code: 'sys::web-01',
    title: 'Industri',
    cmd: '> mounting Wisata Kota Batu [✓]',
    color: '#E07A5F',
    fromX: -72,
    fromY: -46,
  },
  {
    code: 'sys::web-02',
    title: 'Pendidikan',
    cmd: '> mounting EkonLab UI [✓]',
    color: '#6B94E8',
    fromX: 72,
    fromY: -46,
  },
  {
    code: 'sys::docs',
    title: '2 Proposal',
    cmd: '> linking Google Drive [✓]',
    color: '#E5B95C',
    fromX: -72,
    fromY: 46,
  },
  {
    code: 'sys::team',
    title: 'Kelompok 6',
    cmd: '> binding 4 team profiles [✓]',
    color: '#52C4A0',
    fromX: 72,
    fromY: 46,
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
        window.setTimeout(finishNow, 260);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const countCtrl = animate(0, 100, {
      duration: 0.66,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setCounter(Math.round(latest)),
    });

    const tEmblem = window.setTimeout(() => setStage('emblem'), 720);
    const tOpen = window.setTimeout(() => {
      setStage('open');
      triggerReveal();
    }, 1140);
    const tDone = window.setTimeout(() => finishNow(), 1580);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      countCtrl.stop();
      clearTimeout(tEmblem);
      clearTimeout(tOpen);
      clearTimeout(tDone);
    };
  }, []);

  function handleSkipClick() {
    setStage('open');
    triggerReveal();
    window.setTimeout(finishNow, 260);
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
      {/* Top & Bottom Eye-Friendly Slate Split Shutters */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpen ? '-103%' : '0%' }}
        transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50.5%',
          backgroundColor: '#121418',
          borderBottom: isOpen ? '2px solid #E07A5F' : '0px solid transparent',
        }}
      />
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpen ? '103%' : '0%' }}
        transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50.5%',
          backgroundColor: '#121418',
          borderTop: isOpen ? '2px solid #6B94E8' : '0px solid transparent',
        }}
      />

      {/* Center Terminal Kernel Stage */}
      <motion.div
        animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 1.03 : 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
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
        {/* Subtle Blueprint Perimeter Lines */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', top: 24, left: 24, right: 24, height: 1, backgroundColor: '#2A2F3D', transformOrigin: 'left center' }}
        />
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', bottom: 24, left: 24, right: 24, height: 1, backgroundColor: '#2A2F3D', transformOrigin: 'right center' }}
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', top: 24, bottom: 24, left: 24, width: 1, backgroundColor: '#2A2F3D', transformOrigin: 'top center' }}
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', top: 24, bottom: 24, right: 24, width: 1, backgroundColor: '#2A2F3D', transformOrigin: 'bottom center' }}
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
            color: '#A3AAB8',
            letterSpacing: '0.08em',
          }}
        >
          <span>THE-SIXTH // QUICK INIT</span>
          <span style={{ color: '#52C4A0' }}>READY</span>
        </div>

        <AnimatePresence mode="wait">
          {stage === 'assemble' && (
            <motion.div
              key="assemble-stage"
              exit={{ scale: 0.86, opacity: 0, transition: { duration: 0.16, ease: [0.76, 0, 0.24, 1] } }}
              style={{
                width: '100%',
                maxWidth: 560,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
              }}
            >
              {/* Counter + Boot Command */}
              <div style={{ textAlign: 'center' }}>
                <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 8 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono, monospace)',
                      fontSize: 'clamp(44px, 9vw, 76px)',
                      fontWeight: 700,
                      lineHeight: 0.9,
                      color: '#E6E8EE',
                      letterSpacing: '-0.04em',
                    }}
                  >
                    {String(counter).padStart(2, '0')}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 15, fontWeight: 700, color: '#E07A5F' }}>
                    %
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 11, color: '#A3AAB8', marginTop: 6 }}>
                  › assembling sixth-senses portfolio nodes...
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
                    initial={{ opacity: 0, x: m.fromX, y: m.fromY, scale: 0.85 }}
                    animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: 0.04 + i * 0.06 }}
                    style={{
                      backgroundColor: '#181B22',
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
                        backgroundColor: '#1F2430',
                        borderBottom: '1px solid #2A2F3D',
                        fontFamily: 'var(--font-mono, monospace)',
                        fontSize: 10,
                        color: m.color,
                      }}
                    >
                      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#E07A5F' }} />
                      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#E5B95C' }} />
                      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#52C4A0' }} />
                      <span style={{ marginLeft: 4, fontWeight: 700 }}>{m.code}</span>
                    </div>
                    <div style={{ padding: '11px 12px 13px' }}>
                      <strong
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-display, sans-serif)',
                          fontSize: 'clamp(14px, 2.2vw, 17px)',
                          color: '#E6E8EE',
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
              initial={{ opacity: 0, scale: 0.72, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <div style={{ position: 'relative' }}>
                <motion.div
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: -7, y: 7 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: '#E07A5F',
                    borderRadius: 14,
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    backgroundColor: '#181B22',
                    border: '1.5px solid #3B4254',
                    borderRadius: 14,
                    padding: '15px 32px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display, sans-serif)',
                      fontWeight: 800,
                      fontSize: 'clamp(28px, 6vw, 48px)',
                      color: '#E6E8EE',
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
                initial={{ letterSpacing: '0.42em', opacity: 0 }}
                animate={{ letterSpacing: '0.24em', opacity: 1 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#E5B95C',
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
            backgroundColor: '#181B22',
            border: '1px solid #3B4254',
            color: '#E6E8EE',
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
