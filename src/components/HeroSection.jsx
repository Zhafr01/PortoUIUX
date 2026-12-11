import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { mountCaustics } from '../lib/caustics';
import { TextScramble } from './MotionPrimitives';
import { SixthSensesKineticDock } from './SixthSensesKineticDock';
import { TerminalRenderBox } from './TerminalRenderBox';

const HERO_WORDS = [
  { text: 'Ruang', accent: false, hoverColor: '#E07A5F', shadow: '#2A3347' },
  { text: 'Karya', accent: true, hoverColor: '#E5B95C', shadow: '#2A3347' },
  { text: '&', accent: false, hoverColor: '#52C4A0', shadow: '#2A3347' },
  { text: 'Riset', accent: false, hoverColor: '#6B94E8', shadow: '#2A3347' },
  { text: 'Antarmuka.', accent: false, hoverColor: '#E07A5F', shadow: '#2A3347' }
];

const QUICK_STATS = [
  { code: '02', label: 'UI Website Live', sub: 'Industri & Pendidikan', accent: '#E07A5F', target: 'works' },
  { code: '02', label: 'Proposal Drive', sub: 'Dokumen Riset & UX', accent: '#E5B95C', target: 'works' },
  { code: '04', label: 'Anggota Tim', sub: 'Kelompok 6 · Sixth Senses', accent: '#52C4A0', target: 'team' },
  { code: '06', label: 'Sensor Interaksi', sub: 'Deck 3D & Animasi Cepat', accent: '#6B94E8', target: 'works' }
];

// Page 1 (Beranda): Focused single-screen opening with balanced framing + 3D Orbital Kinetic Deck
export function HeroSection({ portfolio, onNavigate, ready = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return mountCaustics(canvasRef.current, { reducedMotion });
  }, []);

  return (
    <section className="hero-page">
      <canvas ref={canvasRef} className="caustics-canvas" aria-hidden="true" />

      {/* Subtle Blueprint Corner Telemetry (echoes intro aesthetic, frames tall screens cleanly) */}
      <div className="hero-hud-corners" aria-hidden="true">
        <span className="hero-hud-tag hero-hud-tl">06 // SIXTH SENSES</span>
        <span className="hero-hud-tag hero-hud-tr">UI/UX STUDIO · 2026</span>
      </div>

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
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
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

          {/* Quick Interactive Navigation Telemetry Strip */}
          <div className="hero-stats-strip">
            {QUICK_STATS.map((st, idx) => (
              <motion.button
                key={st.label}
                type="button"
                className="hero-stat-pill"
                style={{ '--stat-accent': st.accent }}
                initial={{ opacity: 0, y: 10 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.28, delay: 0.24 + idx * 0.04 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(st.target)}
              >
                <span className="hero-stat-num" style={{ color: st.accent }}>{st.code}</span>
                <span className="hero-stat-text">
                  <strong>{st.label}</strong>
                  <small>{st.sub}</small>
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Terminal Box 5: Interactive 3D Kinetic Showcase Deck */}
      <TerminalRenderBox
        ready={ready}
        delay={230}
        duration={380}
        accent="#E07A5F"
        label="stage::kinetic-orbit-3d"
        logs={[
          'calibrating 3D orbital perspective deck [4 nodes]...',
          'mounting live IoT, EkonLab, Drive & Team previews [OK]'
        ]}
        className="hero-marquee-wrap"
      >
        <SixthSensesKineticDock members={portfolio.members} onNavigate={onNavigate} />
      </TerminalRenderBox>
    </section>
  );
}
