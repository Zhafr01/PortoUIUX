import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { mountCaustics } from '../lib/caustics';
import { TextScramble } from './MotionPrimitives';
import { MarqueeBand } from './MarqueeBand';
import { TerminalRenderBox } from './TerminalRenderBox';

const HERO_WORDS = [
  { text: 'Ruang', accent: false, hoverColor: '#FF5A2C', shadow: '#2F6BEB' },
  { text: 'Karya', accent: true, hoverColor: '#FFC83D', shadow: '#FF5A2C' },
  { text: '&', accent: false, hoverColor: '#2EDBA8', shadow: '#2F6BEB' },
  { text: 'Riset', accent: false, hoverColor: '#2F6BEB', shadow: '#FF5A2C' },
  { text: 'Antarmuka.', accent: false, hoverColor: '#FF5A2C', shadow: '#FFC83D' }
];

// Page 1 (Beranda): Every UI element enters as a solid compiling Terminal Box before revealing itself
export function HeroSection({ portfolio, onNavigate, ready = true }) {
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
          {/* Terminal Box 1: Metadata Badges */}
          <TerminalRenderBox
            ready={ready}
            delay={80}
            duration={920}
            compact
            accent="#2EDBA8"
            label="sys::metadata"
            logs={[`loading ${portfolio.course} + 2 UI · 2 Proposal...`]}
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
          </TerminalRenderBox>

          {/* Terminal Box 2: TextScramble Module */}
          <TerminalRenderBox
            ready={ready}
            delay={340}
            duration={1050}
            compact
            accent="#2F6BEB"
            label="ui::scramble"
            logs={['decoding KELOMPOK 06 / SIXTH SENSES...']}
          >
            <TextScramble words={['KELOMPOK 06', 'SIXTH SENSES', 'PORTOFOLIO']} />
          </TerminalRenderBox>

          {/* Terminal Box 3: Main Editorial Headline */}
          <TerminalRenderBox
            ready={ready}
            delay={620}
            duration={1350}
            accent="#FF5A2C"
            label="hero::display-title"
            logs={[
              'compiling Space Grotesk display...',
              'binding per-letter hover spring [5 words]',
              'layout metrics verified [OK]'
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
          </TerminalRenderBox>

          {/* Terminal Box 4: Tagline & CTAs */}
          <TerminalRenderBox
            ready={ready}
            delay={960}
            duration={1180}
            accent="#FFC83D"
            label="hero::summary+actions"
            logs={[
              'hydrating portfolio summary...',
              'binding routes -> [Karya, Anggota Tim]'
            ]}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <p className="hero-lead">{portfolio.tagline}</p>

              <div className="hero-page-actions">
                <motion.button
                  type="button"
                  className="btn btn-primary"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onNavigate('works')}
                >
                  Lihat 2 UI &amp; 2 Proposal <ArrowRight size={15} />
                </motion.button>

                <motion.button
                  type="button"
                  className="btn btn-outline"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onNavigate('team')}
                >
                  <Users size={15} /> Anggota Tim (4 Orang)
                </motion.button>
              </div>
            </div>
          </TerminalRenderBox>
        </div>
      </div>

      {/* Terminal Box 5: #094 3D Marquee Gate */}
      <TerminalRenderBox
        ready={ready}
        delay={1280}
        duration={1220}
        compact
        accent="#FF5A2C"
        label="stage::marquee-3d"
        logs={['mounting 3D kinetic ribbon [KELOMPOK 6 / SIXTH SENSES]...']}
        className="hero-marquee-wrap"
      >
        <MarqueeBand />
      </TerminalRenderBox>
    </section>
  );
}
