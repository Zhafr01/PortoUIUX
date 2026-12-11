import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, FileText, Globe, Layers, Sparkles, Users } from 'lucide-react';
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
  { code: '02', label: 'Proposal Drive', sub: 'Dokumen Riset & Wireframe', accent: '#E5B95C', target: 'works' },
  { code: '04', label: 'Anggota Tim', sub: 'Kelompok 6 · Sixth Senses', accent: '#52C4A0', target: 'team' },
  { code: '06', label: 'Sensor Interaksi', sub: 'Animasi Responsif & Cepat', accent: '#6B94E8', target: 'works' }
];

const UX_PROCESS = [
  {
    step: '01',
    title: 'Riset & Empati',
    desc: 'Wawancara pengguna, penyusunan persona, dan pemetaan kebutuhan di bidang Industri serta Pendidikan.',
    accent: '#E07A5F',
    Icon: Compass
  },
  {
    step: '02',
    title: 'Arsitektur & Alur',
    desc: 'Perancangan struktur navigasi, wireframe terukur, dan skenario tugas agar informasi mudah ditemukan.',
    accent: '#6B94E8',
    Icon: Layers
  },
  {
    step: '03',
    title: 'Desain UI Solid',
    desc: 'Sistem komponen modular rendah silau dengan hirarki tipografi tegas dan kontras ramah di mata.',
    accent: '#52C4A0',
    Icon: Sparkles
  },
  {
    step: '04',
    title: 'Validasi & Live UI',
    desc: 'Evaluasi kegunaan (SUS), penyesuaian lintas layar, serta publikasi website dan proposal siap uji.',
    accent: '#E5B95C',
    Icon: Globe
  }
];

// Page 1 (Beranda): Full, rich interactive overview with zero empty abyss on tall/portrait screens
export function HeroSection({ portfolio, onNavigate, ready = true }) {
  const canvasRef = useRef(null);
  const projectsGridRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return mountCaustics(canvasRef.current, { reducedMotion });
  }, []);

  function handleSpotlightMove(e) {
    const wrap = projectsGridRef.current;
    if (!wrap) return;
    wrap.querySelectorAll('.spotlight-card').forEach((card) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
    });
  }

  function handleSpotlightLeave() {
    const wrap = projectsGridRef.current;
    if (!wrap) return;
    wrap.querySelectorAll('.spotlight-card').forEach((card) => {
      card.style.setProperty('--mx', '-280px');
      card.style.setProperty('--my', '-280px');
    });
  }

  return (
    <div className="home-root">
      {/* HERO STAGE + 3D ORBITAL KINETIC DECK */}
      <section className="hero-page">
        <canvas ref={canvasRef} className="caustics-canvas" aria-hidden="true" />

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

            {/* Quick Telemetry Metrics Strip */}
            <div className="hero-stats-strip">
              {QUICK_STATS.map((st, idx) => (
                <motion.button
                  key={st.label}
                  type="button"
                  className="hero-stat-pill"
                  style={{ '--stat-accent': st.accent }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.3, delay: 0.28 + idx * 0.05 }}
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

      {/* SECTION 2: FEATURED PROJECTS (INDUSTRI & PENDIDIKAN) */}
      <section className="home-showcase-section" aria-label="Sorotan 2 Karya Utama">
        <div className="container container-wide">
          <div className="home-sec-head">
            <div>
              <span className="section-kicker">SOROTAN KARYA KELOMPOK 6</span>
              <h2 className="section-title">2 UI Website &amp; Proposal Terintegrasi</h2>
            </div>
            <motion.button
              type="button"
              className="btn btn-outline"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('works')}
            >
              Buka Workspace Split <ArrowRight size={15} />
            </motion.button>
          </div>

          <div
            ref={projectsGridRef}
            className="home-projects-grid"
            onPointerMove={handleSpotlightMove}
            onPointerLeave={handleSpotlightLeave}
          >
            {portfolio.websites.map((site, idx) => {
              const doc = portfolio.documents[idx];
              return (
                <motion.article
                  key={site.id}
                  className="spotlight-card home-project-card"
                  style={{ '--card-accent': site.accent }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.36, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="spotlight-lit" aria-hidden="true">
                    <div className="spotlight-inner-ring" />
                  </div>

                  <div className="spotlight-content home-project-inner">
                    <div className="home-project-top">
                      <span className="home-project-badge" style={{ color: site.accent, borderColor: site.accent }}>
                        {site.category}
                      </span>
                      <span className="home-project-url">{site.displayUrl}</span>
                    </div>

                    <h3 className="home-project-title">{site.title}</h3>
                    <p className="home-project-summary">{site.summary}</p>

                    <div className="home-project-metrics">
                      {site.metrics.map((m) => (
                        <div key={m.label} className="home-metric-chip">
                          <span>{m.label}</span>
                          <strong style={{ color: site.accent }}>{m.value}</strong>
                        </div>
                      ))}
                    </div>

                    <div className="home-project-doc-note">
                      <FileText size={14} color="#E5B95C" />
                      <span>{doc?.title}</span>
                    </div>

                    <div className="home-project-actions">
                      <motion.button
                        type="button"
                        className="btn btn-primary"
                        style={{ backgroundColor: site.accent }}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => onNavigate(site.id)}
                      >
                        Studi Kasus Detail <ArrowUpRight size={15} />
                      </motion.button>
                      <motion.button
                        type="button"
                        className="btn btn-outline"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => onNavigate('works')}
                      >
                        Live UI &amp; Proposal
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: TEAM PREVIEW (4 MEMBERS) */}
      <section className="home-showcase-section home-section-alt" aria-label="Tim Sixth Senses">
        <div className="container container-wide">
          <div className="home-sec-head">
            <div>
              <span className="section-kicker" style={{ color: 'var(--acc-mint)' }}>SIXTH SENSES · KELOMPOK 6</span>
              <h2 className="section-title">4 Orang Anggota Tim</h2>
            </div>
            <motion.button
              type="button"
              className="btn btn-outline"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('team')}
            >
              Lihat Profil Lengkap <ArrowRight size={15} />
            </motion.button>
          </div>

          <div className="home-team-grid">
            {portfolio.members.map((m, idx) => (
              <motion.button
                key={m.code}
                type="button"
                className="home-team-card"
                style={{ '--member-accent': m.accent }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.34, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('team')}
              >
                <div className="home-team-photo" style={{ borderColor: m.accent }}>
                  <img
                    src={m.photoUrl}
                    alt={m.name}
                    style={{ objectPosition: m.photoPosition || '50% 20%' }}
                  />
                  <span className="home-team-code" style={{ backgroundColor: m.accent }}>
                    {m.code}
                  </span>
                </div>
                <div className="home-team-meta">
                  <span className="home-team-nim">NIM · {m.nim}</span>
                  <strong className="home-team-name">{m.name}</strong>
                  <span className="home-team-role" style={{ color: m.accent }}>{m.role}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: 4-STEP UI/UX PROCESS */}
      <section className="home-showcase-section" aria-label="Tahapan Perancangan UI/UX">
        <div className="container container-wide">
          <div className="home-sec-head">
            <div>
              <span className="section-kicker" style={{ color: 'var(--acc-cobalt)' }}>ALUR STUDIO UI/UX</span>
              <h2 className="section-title">Pendekatan Perancangan Antarmuka</h2>
            </div>
          </div>

          <div className="home-process-grid">
            {UX_PROCESS.map(({ step, title, desc, accent, Icon }, idx) => (
              <motion.div
                key={step}
                className="home-process-card"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.32, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
              >
                <div className="home-process-top">
                  <span className="home-process-icon" style={{ borderColor: accent, color: accent }}>
                    <Icon size={17} />
                  </span>
                  <span className="home-process-step" style={{ color: accent }}>TAHAP {step}</span>
                </div>
                <h3 className="home-process-title">{title}</h3>
                <p className="home-process-desc">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
