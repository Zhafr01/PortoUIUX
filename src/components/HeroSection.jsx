import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { mountCaustics } from '../lib/caustics';
import { TextScramble } from './MotionPrimitives';
import { FuturisticInfoRail, HeroOrbitalHalo } from './FuturisticInfoRail';
import { TerminalRenderBox } from './TerminalRenderBox';

const HERO_WORDS = [
  { text: 'Ruang', accent: false, hoverColor: '#E07A5F', shadow: '#2A3347' },
  { text: 'Karya', accent: true, hoverColor: '#E5B95C', shadow: '#2A3347' },
  { text: '&', accent: false, hoverColor: '#52C4A0', shadow: '#2A3347' },
  { text: 'Riset', accent: false, hoverColor: '#6B94E8', shadow: '#2A3347' },
  { text: 'Antarmuka.', accent: false, hoverColor: '#E07A5F', shadow: '#2A3347' }
];

// Page 1 (Beranda): Clean, minimal, futuristic single-screen opening
export function HeroSection({ portfolio, onNavigate, ready = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return mountCaustics(canvasRef.current, { reducedMotion });
  }, []);

  return (
    <section className="hero-page">
      <canvas ref={canvasRef} className="caustics-canvas" aria-hidden="true" />
      <HeroOrbitalHalo />

      <div className="container container-wide hero-center-stage">
        <div className="hero-center-content">
          {/* Terminal Box 1: Metadata Badges */}
          <TerminalRenderBox
            ready={ready}
            delay={0}
            duration={280}
            compact
            accent="#52C4A0"
            label="sys::metadata"
            logs={[`loading ${portfolio.course} · Industri & Pendidikan...`]}
          >
            <div className="hero-badge-cluster">
              <div className="hero-eyebrow">
                <span className="eyebrow-dot" />
                <span>{portfolio.course} · {portfolio.semester}</span>
              </div>

              {/* #096 Floating animation chip */}
              <div className="hero-float-chip" aria-hidden="true">
                <span className="ornament-dot" style={{ backgroundColor: '#E07A5F' }} />
                <span>2 UI · 2 PROPOSAL · 4 ORANG</span>
              </div>
            </div>
          </TerminalRenderBox>

          {/* Terminal Box 2: TextScramble Module */}
          <TerminalRenderBox
            ready={ready}
            delay={60}
            duration={320}
            compact
            accent="#6B94E8"
            label="ui::scramble"
            logs={['decoding KELOMPOK 06 / SIXTH SENSES...']}
          >
            <TextScramble words={['KELOMPOK 06', 'SIXTH SENSES', 'PORTOFOLIO']} />
          </TerminalRenderBox>

          {/* Terminal Box 3: Main Editorial Headline */}
          <TerminalRenderBox
            ready={ready}
            delay={120}
            duration={380}
            accent="#E07A5F"
            label="hero::display-title"
            logs={[
              'compiling Space Grotesk display...',
              'binding per-letter hover spring [5 words]',
              'layout verified [OK]'
            ]}
          >
            <h1 className="hero-title hero-title-display" aria-label="Ruang Karya & Riset Antarmuka.">
              {HERO_WORDS.map((wordObj, wIdx) => (
                <span className="hero-word-wrap" key={`${wordObj.text}-${wIdx}`}>
                  {[...wordObj.text].map((ch, cIdx) => (
                    <motion.span
                      key={`${wIdx}-${cIdx}`}
                      className={`hero-char ${wordObj.accent ? 'accent-word' : ''}`}
                      whileHover={{
                        y: -8,
                        scale: 1.09,
                        rotate: cIdx % 2 === 0 ? -3 : 3,
                        color: wordObj.hoverColor,
                        textShadow: `3px 3px 0 ${wordObj.shadow}`
                      }}
                      transition={{ type: 'spring', stiffness: 460, damping: 20 }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                  {wIdx < HERO_WORDS.length - 1 && <span> </span>}
                </span>
              ))}
            </h1>
          </TerminalRenderBox>

          {/* Terminal Box 4: Tagline & CTAs */}
          <TerminalRenderBox
            ready={ready}
            delay={180}
            duration={360}
            accent="#E5B95C"
            label="hero::summary+actions"
            logs={[
              'hydrating Industri & Pendidikan showcase...',
              'binding routes -> [Karya, Anggota Tim]'
            ]}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <p className="hero-lead">{portfolio.tagline}</p>

              <div className="hero-page-actions">
                <motion.button
                  type="button"
                  className="btn btn-primary"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                  onClick={() => onNavigate('works')}
                >
                  Lihat 2 UI &amp; 2 Proposal <ArrowRight size={15} />
                </motion.button>

                <motion.button
                  type="button"
                  className="btn btn-outline"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                  onClick={() => onNavigate('team')}
                >
                  <Users size={15} /> Anggota Tim (4 Orang)
                </motion.button>
              </div>
            </div>
          </TerminalRenderBox>
        </div>
      </div>

      {/* Terminal Box 5: Sleek Futuristic 4-Node Info Rail */}
      <TerminalRenderBox
        ready={ready}
        delay={220}
        duration={360}
        compact
        accent="#E07A5F"
        label="stage::info-rail"
        logs={['mounting 4-node futuristic showcase rail [OK]']}
        className="hero-marquee-wrap"
      >
        <FuturisticInfoRail onNavigate={onNavigate} />
      </TerminalRenderBox>
    </section>
  );
}
