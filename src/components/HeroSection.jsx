import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { mountCaustics } from '../lib/caustics';
import { TextScramble } from './MotionPrimitives';
import { MarqueeBand } from './MarqueeBand';

const HERO_WORDS = [
  { text: 'Ruang', accent: false, hoverColor: '#FF5A2C', shadow: '#2F6BEB' },
  { text: 'Karya', accent: true, hoverColor: '#FFC83D', shadow: '#FF5A2C' },
  { text: '&', accent: false, hoverColor: '#2EDBA8', shadow: '#2F6BEB' },
  { text: 'Riset', accent: false, hoverColor: '#2F6BEB', shadow: '#FF5A2C' },
  { text: 'Antarmuka.', accent: false, hoverColor: '#FF5A2C', shadow: '#FFC83D' }
];

// Page 1 (Beranda): Focused 100vh opening showcase
export function HeroSection({ portfolio, onNavigate }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return mountCaustics(canvasRef.current, { reducedMotion });
  }, []);

  return (
    <section className="hero-page">
      <canvas ref={canvasRef} className="caustics-canvas" aria-hidden="true" />

      <div className="container container-wide hero-center-stage">
        <motion.div
          className="hero-center-content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-badge-cluster">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              <span>{portfolio.course} · {portfolio.semester}</span>
            </div>

            {/* #096 Floating animation chip */}
            <div className="hero-float-chip" aria-hidden="true">
              <span className="ornament-dot" style={{ backgroundColor: '#FF5A2C' }} />
              <span>2 UI · 2 PROPOSAL · 4 ORANG</span>
            </div>
          </div>

          <TextScramble words={['KELOMPOK 06', 'THE SIXTH TEAM', 'PORTOFOLIO']} />

          {/* Interactive big display headline with per-word & per-letter hover spring */}
          <h1 className="hero-title hero-title-display" aria-label="Ruang Karya & Riset Antarmuka.">
            {HERO_WORDS.map((wordObj, wIdx) => (
              <span className="hero-word-wrap" key={`${wordObj.text}-${wIdx}`}>
                {[...wordObj.text].map((ch, cIdx) => (
                  <motion.span
                    key={`${wIdx}-${cIdx}`}
                    className={`hero-char ${wordObj.accent ? 'accent-word' : ''}`}
                    whileHover={{
                      y: -10,
                      scale: 1.12,
                      rotate: cIdx % 2 === 0 ? -4 : 4,
                      color: wordObj.hoverColor,
                      textShadow: `4px 4px 0 ${wordObj.shadow}`
                    }}
                    transition={{ type: 'spring', stiffness: 520, damping: 18 }}
                  >
                    {ch}
                  </motion.span>
                ))}
                {wIdx < HERO_WORDS.length - 1 && <span> </span>}
              </span>
            ))}
          </h1>

          <p className="hero-lead">
            {portfolio.tagline}
          </p>

          <div className="hero-page-actions">
            <motion.button
              type="button"
              className="btn btn-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('works')}
            >
              Lihat 2 UI &amp; 2 Proposal <ArrowRight size={15} />
            </motion.button>

            <motion.button
              type="button"
              className="btn btn-outline"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('team')}
            >
              <Users size={15} /> Anggota Tim (4 Orang)
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* #094 3D Angled Marquee piercing through centered Kelompok 6 gate */}
      <div className="hero-marquee-wrap">
        <MarqueeBand />
      </div>
    </section>
  );
}
