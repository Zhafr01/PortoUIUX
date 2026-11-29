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

// Stagger container for children
const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

// Word: slides up from 40px below + fades in
const wordVariant = {
  hidden: { opacity: 0, y: 40, skewY: 3 },
  show: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

// Badge: drops from above with spring bounce
const badgeDrop = {
  hidden: { opacity: 0, y: -28, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 480, damping: 26, delay: 0.05 },
  },
};

// Lead text + CTA: gentle fade-up
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1], delay } },
});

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
        <div className="hero-center-content">
          {/* Badge cluster: drops in first */}
          <motion.div
            className="hero-badge-cluster"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <motion.div className="hero-eyebrow" variants={badgeDrop}>
              <span className="eyebrow-dot" />
              <span>{portfolio.course} · {portfolio.semester}</span>
            </motion.div>

            {/* #096 Floating animation chip */}
            <motion.div className="hero-float-chip" aria-hidden="true" variants={badgeDrop}>
              <span className="ornament-dot" style={{ backgroundColor: '#FF5A2C' }} />
              <span>2 UI · 2 PROPOSAL · 4 ORANG</span>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp(0.14)} initial="hidden" animate="show">
            <TextScramble words={['KELOMPOK 06', 'SIXTH SENSES', 'PORTOFOLIO']} />
          </motion.div>

          {/* Interactive big display headline: words stagger up centered */}
          <h1 className="hero-title hero-title-display" aria-label="Ruang Karya & Riset Antarmuka.">
            <motion.span
              style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 0.24em' }}
              variants={staggerContainer}
              initial="hidden"
              animate="show"
            >
              {HERO_WORDS.map((wordObj, wIdx) => (
                <motion.span
                  key={`${wordObj.text}-${wIdx}`}
                  className="hero-word-wrap"
                  variants={wordVariant}
                  style={{ display: 'inline-block', overflow: 'visible' }}
                >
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
                </motion.span>
              ))}
            </motion.span>
          </h1>

          <motion.p className="hero-lead" variants={fadeUp(0.52)} initial="hidden" animate="show">
            {portfolio.tagline}
          </motion.p>

          <motion.div className="hero-page-actions" variants={fadeUp(0.68)} initial="hidden" animate="show">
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
          </motion.div>
        </div>
      </div>

      {/* #094 3D Angled Marquee piercing through centered Kelompok 6 gate */}
      <motion.div
        className="hero-marquee-wrap"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
      >
        <MarqueeBand />
      </motion.div>
    </section>
  );
}
