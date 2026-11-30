import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { mountCaustics } from '../lib/caustics';
import { TextScramble } from './MotionPrimitives';
import { MarqueeBand } from './MarqueeBand';

const HERO_WORDS = [
  { text: 'Ruang', accent: false, hoverColor: '#FF5A2C', shadow: '#2F6BEB', wipeColor: '#FF5A2C' },
  { text: 'Karya', accent: true, hoverColor: '#FFC83D', shadow: '#FF5A2C', wipeColor: '#FFC83D' },
  { text: '&', accent: false, hoverColor: '#2EDBA8', shadow: '#2F6BEB', wipeColor: '#2EDBA8' },
  { text: 'Riset', accent: false, hoverColor: '#2F6BEB', shadow: '#FF5A2C', wipeColor: '#2F6BEB' },
  { text: 'Antarmuka.', accent: false, hoverColor: '#FF5A2C', shadow: '#FFC83D', wipeColor: '#FF5A2C' }
];

// Page 1 (Beranda): Deliberate, slow-enough-to-read editorial block-wipe & expanding viewfinder
export function HeroSection({ portfolio, onNavigate, ready = true }) {
  const canvasRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 90, damping: 18 });
  const parallaxY = useSpring(rawY, { stiffness: 90, damping: 18 });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return mountCaustics(canvasRef.current, { reducedMotion });
  }, []);

  function handlePointerMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 24;
    const ny = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 18;
    rawX.set(nx);
    rawY.set(ny);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <section
      className="hero-page"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <canvas ref={canvasRef} className="caustics-canvas" aria-hidden="true" />

      <div className="container container-wide hero-center-stage">
        {/* Expanding Viewfinder Frame: shoots outward from center to corners over 1.1s + cursor parallax */}
        <motion.div
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', x: parallaxX, y: parallaxY }}
          aria-hidden="true"
        >
          <motion.div
            style={{ position: 'absolute', inset: 0 }}
            initial={{ scale: 0.42, opacity: 0 }}
            animate={ready ? { scale: 1, opacity: 1 } : { scale: 0.42, opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            <span className="hero-corner-bracket hero-corner-tl" />
            <span className="hero-corner-bracket hero-corner-tr" />
            <span className="hero-corner-bracket hero-corner-bl" />
            <span className="hero-corner-bracket hero-corner-br" />
          </motion.div>
        </motion.div>

        <div className="hero-center-content">
          {/* Badges drop crisply from top */}
          <div className="hero-badge-cluster">
            <motion.div
              className="hero-eyebrow"
              initial={{ opacity: 0, y: -56, scale: 0.72 }}
              animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -56, scale: 0.72 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
            >
              <span className="eyebrow-dot" />
              <span>{portfolio.course} · {portfolio.semester}</span>
            </motion.div>

            {/* #096 Floating animation chip */}
            <motion.div
              className="hero-float-chip"
              aria-hidden="true"
              initial={{ opacity: 0, y: -56, scale: 0.72 }}
              animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -56, scale: 0.72 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            >
              <span className="ornament-dot" style={{ backgroundColor: '#FF5A2C' }} />
              <span>2 UI · 2 PROPOSAL · 4 ORANG</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, rotateX: -75, y: -20, scale: 0.82 }}
            animate={ready ? { opacity: 1, rotateX: 0, y: 0, scale: 1 } : { opacity: 0, rotateX: -75, y: -20, scale: 0.82 }}
            style={{ transformPerspective: 800 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
          >
            <TextScramble words={['KELOMPOK 06', 'SIXTH SENSES', 'PORTOFOLIO']} />
          </motion.div>

          {/* Slow Deliberate Sequential Block-Wipe Editorial Reveal */}
          <h1 className="hero-title hero-title-display" aria-label="Ruang Karya & Riset Antarmuka.">
            <span style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.06em 0.24em' }}>
              {HERO_WORDS.map((wordObj, wIdx) => {
                const wordDelay = 0.28 + wIdx * 0.18;
                return (
                  <span className="hero-word-mask" key={`${wordObj.text}-${wIdx}`}>
                    <motion.span
                      className="hero-word-wiper"
                      style={{ backgroundColor: wordObj.wipeColor }}
                      aria-hidden="true"
                      initial={{ x: '-106%' }}
                      animate={ready ? { x: ['-106%', '0%', '106%'] } : { x: '-106%' }}
                      transition={{
                        duration: 0.88,
                        times: [0, 0.45, 1],
                        ease: [0.65, 0, 0.35, 1],
                        delay: wordDelay,
                      }}
                    />

                    <motion.span
                      className="hero-word-wrap"
                      initial={{ opacity: 0, y: '115%', rotate: 6 }}
                      animate={ready ? { opacity: 1, y: '0%', rotate: 0 } : { opacity: 0, y: '115%', rotate: 6 }}
                      transition={{
                        duration: 0.74,
                        ease: [0.22, 1, 0.36, 1],
                        delay: wordDelay + 0.24,
                      }}
                    >
                      {[...wordObj.text].map((ch, cIdx) => (
                        <motion.span
                          key={`${wIdx}-${cIdx}`}
                          className={`hero-char ${wordObj.accent ? 'accent-word' : ''}`}
                          whileHover={{
                            y: -12,
                            scale: 1.15,
                            rotate: cIdx % 2 === 0 ? -5 : 5,
                            color: wordObj.hoverColor,
                            textShadow: `4px 4px 0 ${wordObj.shadow}`
                          }}
                          transition={{ type: 'spring', stiffness: 460, damping: 16 }}
                        >
                          {ch}
                        </motion.span>
                      ))}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          </h1>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 36 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: 1.18 }}
          >
            {portfolio.tagline}
          </motion.p>

          <motion.div
            className="hero-page-actions"
            initial={{ opacity: 0, y: 44, scale: 0.88 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 44, scale: 0.88 }}
            transition={{ duration: 0.74, ease: [0.22, 1, 0.36, 1], delay: 1.36 }}
          >
            <motion.button
              type="button"
              className="btn btn-primary"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onNavigate('works')}
            >
              Lihat 2 UI &amp; 2 Proposal <ArrowRight size={15} />
            </motion.button>

            <motion.button
              type="button"
              className="btn btn-outline"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onNavigate('team')}
            >
              <Users size={15} /> Anggota Tim (4 Orang)
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* #094 3D Angled Marquee rises dramatically from bottom */}
      <motion.div
        className="hero-marquee-wrap"
        initial={{ opacity: 0, y: 120, rotateX: 34 }}
        animate={ready ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 120, rotateX: 34 }}
        style={{ transformPerspective: 900 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.78 }}
      >
        <MarqueeBand />
      </motion.div>
    </section>
  );
}
