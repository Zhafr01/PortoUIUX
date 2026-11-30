/**
 * LOADING SCREEN - Kinetic Blueprint Grid & Split-Shutter Slam
 *
 * Deliberately paced (~4.4s) so every visual phase is unmistakable:
 * 1) Blueprint perimeter rulers draw in while 00..100% rolls smoothly + 4 big colored modules slam in sequentially.
 * 2) Modules pull inward to center & launch the bold offset The Sixth / SIXTH SENSES stamp.
 * 3) Heavy top & bottom split shutters glow coral/cobalt at the seam and slide smoothly apart.
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';

const MODULES = [
  {
    code: 'UI 01',
    title: 'KopiLoka',
    meta: 'Ordering Flow',
    color: '#FF5A2C',
    text: '#070709',
    fromX: -200,
    fromY: -120,
    fromRot: -7,
  },
  {
    code: 'UI 02',
    title: 'JalurKampus',
    meta: 'Mobility Hub',
    color: '#2F6BEB',
    text: '#FFFFFF',
    fromX: 200,
    fromY: -120,
    fromRot: 7,
  },
  {
    code: 'DOC 01+02',
    title: '2 Proposal',
    meta: 'Google Drive',
    color: '#FFC83D',
    text: '#070709',
    fromX: -200,
    fromY: 120,
    fromRot: 6,
  },
  {
    code: 'TIM 04',
    title: 'Kelompok 6',
    meta: '4 Anggota',
    color: '#2EDBA8',
    text: '#070709',
    fromX: 200,
    fromY: 120,
    fromRot: -6,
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
        window.setTimeout(finishNow, 500);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // Roll numerical blueprint counter cleanly 00 -> 100 over 1.75s
    const countCtrl = animate(0, 100, {
      duration: 1.75,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setCounter(Math.round(latest)),
    });

    const tEmblem = window.setTimeout(() => setStage('emblem'), 2150);
    const tOpen = window.setTimeout(() => {
      setStage('open');
      triggerReveal();
    }, 3450);
    const tDone = window.setTimeout(() => finishNow(), 4450);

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
    window.setTimeout(finishNow, 500);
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
      {/* Top & Bottom Heavy Split Shutters opening slowly */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpen ? '-103%' : '0%' }}
        transition={{ duration: 0.92, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50.5%',
          backgroundColor: '#070709',
          borderBottom: isOpen ? '4px solid #FF5A2C' : '0px solid transparent',
        }}
      />
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpen ? '103%' : '0%' }}
        transition={{ duration: 0.92, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50.5%',
          backgroundColor: '#070709',
          borderTop: isOpen ? '4px solid #2F6BEB' : '0px solid transparent',
        }}
      />

      {/* Center Interactive Blueprint Stage */}
      <motion.div
        animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 1.1 : 1 }}
        transition={{ duration: 0.36, ease: 'easeOut' }}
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
        {/* Blueprint Perimeter Ruler Lines */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: 24,
            left: 24,
            right: 24,
            height: 1,
            backgroundColor: '#2E2E3C',
            transformOrigin: 'left center',
          }}
        />
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            bottom: 24,
            left: 24,
            right: 24,
            height: 1,
            backgroundColor: '#2E2E3C',
            transformOrigin: 'right center',
          }}
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: 24,
            bottom: 24,
            left: 24,
            width: 1,
            backgroundColor: '#2E2E3C',
            transformOrigin: 'top center',
          }}
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: 24,
            bottom: 24,
            right: 24,
            width: 1,
            backgroundColor: '#2E2E3C',
            transformOrigin: 'bottom center',
          }}
        />

        {/* Top Blueprint Telemetry Row */}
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
            letterSpacing: '0.1em',
          }}
        >
          <span>BLUEPRINT // SIXTH SENSES</span>
          <span style={{ color: '#2EDBA8' }}>0% GRADIENTS · SOLID UI</span>
        </div>

        {/* Central Choreography Stage */}
        <AnimatePresence mode="wait">
          {stage === 'assemble' && (
            <motion.div
              key="assemble-stage"
              exit={{
                scale: 0.18,
                opacity: 0,
                transition: { duration: 0.3, ease: [0.76, 0, 0.24, 1] },
              }}
              style={{
                width: '100%',
                maxWidth: 560,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 22,
              }}
            >
              {/* Huge live counter */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono, monospace)',
                    fontSize: 'clamp(56px, 12vw, 108px)',
                    fontWeight: 700,
                    lineHeight: 0.9,
                    color: '#FFFFFF',
                    letterSpacing: '-0.04em',
                  }}
                >
                  {String(counter).padStart(2, '0')}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono, monospace)',
                    fontSize: 18,
                    fontWeight: 700,
                    color: '#FF5A2C',
                  }}
                >
                  %
                </span>
              </div>

              {/* 4 Colored Modular Blocks Slamming into 2x2 Lock */}
              <div
                style={{
                  width: '100%',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: 14,
                }}
              >
                {MODULES.map((m, i) => (
                  <motion.div
                    key={m.code}
                    initial={{
                      opacity: 0,
                      x: m.fromX,
                      y: m.fromY,
                      rotate: m.fromRot,
                      scale: 0.65,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      rotate: 0,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.66,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.18 + i * 0.2,
                    }}
                    style={{
                      backgroundColor: m.color,
                      color: m.text,
                      borderRadius: 10,
                      padding: 'clamp(12px, 2.2vw, 18px)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      minHeight: 'clamp(78px, 12vw, 100px)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontFamily: 'var(--font-mono, monospace)',
                        fontSize: 10,
                        fontWeight: 700,
                        opacity: 0.88,
                      }}
                    >
                      <span>{m.code}</span>
                      <span>+</span>
                    </div>
                    <div>
                      <strong
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-display, sans-serif)',
                          fontSize: 'clamp(15px, 2.6vw, 20px)',
                          fontWeight: 800,
                          lineHeight: 1.1,
                        }}
                      >
                        {m.title}
                      </strong>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono, monospace)',
                          fontSize: 10,
                          opacity: 0.88,
                        }}
                      >
                        {m.meta}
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
              initial={{ opacity: 0, scale: 0.34, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
              }}
            >
              {/* Solid Offset-Shadow Portal Stamp */}
              <div style={{ position: 'relative' }}>
                <motion.div
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: -12, y: 12 }}
                  transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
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
                    padding: '18px 38px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display, sans-serif)',
                      fontWeight: 800,
                      fontSize: 'clamp(32px, 7vw, 58px)',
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
                initial={{ letterSpacing: '0.68em', opacity: 0 }}
                animate={{ letterSpacing: '0.26em', opacity: 1 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: 13,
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

        {/* Skip Intro Button */}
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
