/**
 * LOADING SCREEN - Fast Eye-Friendly Terminal Kernel & Split-Shutter
 *
 * Compact ~1.55s sequence responsive across mobile (360px), tablet (768px),
 * short laptops (640px height), and desktop.
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';

const MODULES = [
  {
    code: 'sys::web-01',
    title: 'Industri',
    cmd: '> mounting Wisata Kota Batu [✓]',
    color: '#E07A5F',
    fromX: -54,
    fromY: -36,
  },
  {
    code: 'sys::web-02',
    title: 'Pendidikan',
    cmd: '> mounting EkonLab UI [✓]',
    color: '#6B94E8',
    fromX: 54,
    fromY: -36,
  },
  {
    code: 'sys::docs',
    title: '2 Proposal',
    cmd: '> linking Google Drive [✓]',
    color: '#E5B95C',
    fromX: -54,
    fromY: 36,
  },
  {
    code: 'sys::team',
    title: 'Kelompok 6',
    cmd: '> binding 4 team profiles [✓]',
    color: '#52C4A0',
    fromX: 54,
    fromY: 36,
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
      className="loader-root"
      style={{ pointerEvents: isOpen ? 'none' : 'auto' }}
    >
      {/* Top & Bottom Eye-Friendly Slate Split Shutters */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpen ? '-103%' : '0%' }}
        transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
        className="loader-shutter loader-shutter-top"
        style={{ borderBottom: isOpen ? '2px solid #E07A5F' : '0px solid transparent' }}
      />
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpen ? '103%' : '0%' }}
        transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
        className="loader-shutter loader-shutter-bottom"
        style={{ borderTop: isOpen ? '2px solid #6B94E8' : '0px solid transparent' }}
      />

      {/* Center Terminal Kernel Stage */}
      <motion.div
        animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 1.03 : 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="loader-stage"
      >
        {/* Subtle Blueprint Perimeter Lines */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="loader-line loader-line-top"
        />
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="loader-line loader-line-bottom"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="loader-line loader-line-left"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="loader-line loader-line-right"
        />

        {/* Top Telemetry */}
        <div className="loader-telemetry">
          <span>THE-SIXTH // QUICK INIT</span>
          <span style={{ color: '#52C4A0' }}>READY</span>
        </div>

        <AnimatePresence mode="wait">
          {stage === 'assemble' && (
            <motion.div
              key="assemble-stage"
              exit={{ scale: 0.86, opacity: 0, transition: { duration: 0.16, ease: [0.76, 0, 0.24, 1] } }}
              className="loader-assemble-wrap"
            >
              {/* Counter + Boot Command */}
              <div style={{ textAlign: 'center' }}>
                <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 6 }}>
                  <span className="loader-counter">
                    {String(counter).padStart(2, '0')}
                  </span>
                  <span className="loader-counter-pct">%</span>
                </div>
                <div className="loader-boot-cmd">
                  › assembling sixth-senses portfolio nodes...
                </div>
              </div>

              {/* 4 Terminal Module Cards */}
              <div className="loader-modules-grid">
                {MODULES.map((m, i) => (
                  <motion.div
                    key={m.code}
                    initial={{ opacity: 0, x: m.fromX, y: m.fromY, scale: 0.85 }}
                    animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: 0.04 + i * 0.06 }}
                    className="loader-mod-card"
                    style={{ borderColor: m.color }}
                  >
                    <div className="loader-mod-chrome" style={{ color: m.color }}>
                      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#E07A5F', flexShrink: 0 }} />
                      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#E5B95C', flexShrink: 0 }} />
                      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#52C4A0', flexShrink: 0 }} />
                      <span className="loader-mod-code">{m.code}</span>
                    </div>
                    <div className="loader-mod-body">
                      <strong className="loader-mod-title">{m.title}</strong>
                      <span className="loader-mod-cmd" style={{ color: m.color }}>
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
                <div className="loader-emblem-box">
                  <div className="loader-emblem-title">The Sixth</div>
                </div>
              </div>

              <motion.span
                initial={{ letterSpacing: '0.36em', opacity: 0 }}
                animate={{ letterSpacing: '0.2em', opacity: 1 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
                className="loader-emblem-sub"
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
          className="loader-skip-btn"
        >
          Lewati →
        </button>
      </motion.div>
    </div>
  );
}
