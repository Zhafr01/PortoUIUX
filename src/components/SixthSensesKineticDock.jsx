import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

/**
 * SIXTH SENSES 3D KINETIC SHOWCASE DECK
 *
 * Replaces the common horizontal marquee with a unique, interactive 3D
 * perspective orbital showcase deck. Four live-animated mini-module cards
 * (Industri IoT telemetry, Pendidikan EkonLab curve, 2 Proposals blueprint
 * scanner, and 4 Team Members avatar ring) orbit smoothly in 3D space with
 * spring physics, direct click-to-focus, and instant navigation.
 * Strictly zero gradients and zero CSS blur.
 */

const IOT_BARS = [
  { base: 34, peak: 76, delay: 0 },
  { base: 52, peak: 88, delay: 0.18 },
  { base: 28, peak: 64, delay: 0.34 },
  { base: 60, peak: 94, delay: 0.1 },
  { base: 44, peak: 82, delay: 0.28 },
  { base: 70, peak: 98, delay: 0.42 },
  { base: 48, peak: 78, delay: 0.22 }
];

const WAVE_BARS = [10, 18, 26, 16, 28, 20];

function LiveCardVisual({ kind, accent, members }) {
  if (kind === 'industri') {
    return (
      <div className="kd-visual-stage" aria-hidden="true">
        <div className="kd-iot-bars">
          {IOT_BARS.map((bar, i) => (
            <motion.span
              key={`iot-${i}`}
              className="kd-iot-bar"
              style={{ backgroundColor: i % 2 === 0 ? accent : '#6B94E8' }}
              animate={{ height: [`${bar.base}%`, `${bar.peak}%`, `${bar.base}%`] }}
              transition={{
                duration: 2.2 + (i % 3) * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: bar.delay
              }}
            />
          ))}
        </div>
        <div className="kd-mini-footer">
          <span className="kd-live-pill" style={{ color: '#52C4A0' }}>
            <i style={{ backgroundColor: '#52C4A0' }} /> LIVE IOT · BATU
          </span>
          <span>+14% VISITS</span>
        </div>
      </div>
    );
  }

  if (kind === 'pendidikan') {
    return (
      <div className="kd-visual-stage" aria-hidden="true">
        <svg viewBox="0 0 180 62" className="kd-ekon-svg">
          <line x1="12" y1="54" x2="168" y2="54" stroke="#2F3646" strokeWidth="1.5" />
          <line x1="12" y1="8" x2="12" y2="54" stroke="#2F3646" strokeWidth="1.5" />
          <motion.path
            d="M 18 48 Q 76 42, 162 12"
            fill="none"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0.25 }}
            animate={{ pathLength: [0.35, 1, 0.35] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M 18 14 Q 88 26, 162 48"
            fill="none"
            stroke="#52C4A0"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={{ pathLength: 0.25 }}
            animate={{ pathLength: [1, 0.35, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="90"
            cy="31"
            r="4.5"
            fill="#E5B95C"
            animate={{ scale: [1, 1.45, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
        <div className="kd-mini-footer">
          <span className="kd-live-pill" style={{ color: accent }}>
            <i style={{ backgroundColor: accent }} /> KURVA EKONOMI
          </span>
          <span>SIMULATOR</span>
        </div>
      </div>
    );
  }

  if (kind === 'proposal') {
    return (
      <div className="kd-visual-stage kd-doc-stage" aria-hidden="true">
        <div className="kd-doc-lines">
          <span className="kd-doc-line" style={{ width: '58%', backgroundColor: accent }} />
          <span className="kd-doc-line" style={{ width: '92%' }} />
          <span className="kd-doc-line" style={{ width: '80%' }} />
          <span className="kd-doc-line" style={{ width: '68%' }} />
        </div>
        <motion.div
          className="kd-doc-scanner"
          style={{ backgroundColor: accent }}
          animate={{ top: ['10%', '82%', '10%'] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="kd-mini-footer">
          <span className="kd-live-pill" style={{ color: accent }}>
            <i style={{ backgroundColor: accent }} /> GOOGLE DRIVE
          </span>
          <span>2 DOKUMEN</span>
        </div>
      </div>
    );
  }

  return (
    <div className="kd-visual-stage" aria-hidden="true">
      <div className="kd-team-avatars">
        {(members || []).slice(0, 4).map((m, idx) => (
          <motion.div
            key={m.code}
            className="kd-avatar-ring"
            style={{ borderColor: m.accent }}
            animate={{ y: idx % 2 === 0 ? [0, -5, 0] : [0, 5, 0] }}
            transition={{
              duration: 2.6 + idx * 0.25,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            {m.photoUrl ? (
              <img
                src={m.photoUrl}
                alt={m.name}
                style={{ objectPosition: m.photoPosition || '50% 20%' }}
              />
            ) : (
              <span>{m.code}</span>
            )}
          </motion.div>
        ))}
      </div>
      <div className="kd-mini-footer">
        <span className="kd-live-pill" style={{ color: accent }}>
          <i style={{ backgroundColor: accent }} /> KELOMPOK 06
        </span>
        <span>4 ANGGOTA</span>
      </div>
    </div>
  );
}

export function SixthSensesKineticDock({ members = [], onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [compactViewport, setCompactViewport] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 640
  );

  useEffect(() => {
    const onResize = () => setCompactViewport(window.innerWidth <= 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const cards = [
    {
      id: 'industri',
      tag: 'UI 01 · INDUSTRI',
      title: 'Wisata Kota Batu',
      sub: 'Monitoring Real-Time & Sensor IoT',
      accent: '#E07A5F',
      target: 'web-01',
      cta: 'Lihat Detail'
    },
    {
      id: 'pendidikan',
      tag: 'UI 02 · PENDIDIKAN',
      title: 'EkonLab Interaktif',
      sub: 'Laboratorium Fenomena Ekonomi',
      accent: '#6B94E8',
      target: 'web-02',
      cta: 'Lihat Detail'
    },
    {
      id: 'proposal',
      tag: '02 DOKUMEN DRIVE',
      title: 'Proposal Industri & EdTech',
      sub: 'Riset UX, Wireframe & Evaluasi',
      accent: '#E5B95C',
      target: 'works',
      cta: 'Buka Karya'
    },
    {
      id: 'team',
      tag: 'SIXTH SENSES · TIM',
      title: '4 Anggota Kelompok 6',
      sub: 'Zhafier · Syarifatus · Ratu · Noval',
      accent: '#52C4A0',
      target: 'team',
      cta: 'Profil Tim'
    }
  ];

  const count = cards.length;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 3400);

    return () => window.clearInterval(timer);
  }, [paused, count]);

  function step(delta) {
    setActiveIdx((prev) => (prev + delta + count) % count);
  }

  // Relative offset in [-1, 0, 1, 2] around activeIdx for 4-card 3D orbit
  function getSlotStyle(idx) {
    let rel = (idx - activeIdx + count) % count;
    if (rel === count - 1) rel = -1; // wrap left neighbor cleanly

    const spreadX = compactViewport ? 148 : 265;

    if (rel === 0) {
      return {
        x: 0,
        y: 0,
        scale: 1,
        rotateY: 0,
        rotateZ: 0,
        opacity: 1,
        zIndex: 10
      };
    }
    if (rel === -1) {
      return {
        x: -spreadX,
        y: 12,
        scale: compactViewport ? 0.8 : 0.84,
        rotateY: 22,
        rotateZ: -2.5,
        opacity: compactViewport ? 0.45 : 0.72,
        zIndex: 5
      };
    }
    if (rel === 1) {
      return {
        x: spreadX,
        y: 12,
        scale: compactViewport ? 0.8 : 0.84,
        rotateY: -22,
        rotateZ: 2.5,
        opacity: compactViewport ? 0.45 : 0.72,
        zIndex: 5
      };
    }
    return {
      x: 0,
      y: 22,
      scale: 0.7,
      rotateY: 0,
      rotateZ: 0,
      opacity: 0,
      zIndex: 1
    };
  }

  const activeCard = cards[activeIdx];

  return (
    <div
      className="kinetic-dock-shell"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Deck 3D Interaktif Karya dan Tim Kelompok 6"
    >
      {/* Top Six-Sense Harmonic Sensor Bar + Controls */}
      <div className="container container-wide kd-topbar">
        <div className="kd-sensor-cluster">
          <div className="kd-six-waves" aria-hidden="true">
            {WAVE_BARS.map((h, i) => (
              <motion.span
                key={`wv-${i}`}
                className="kd-wave-bar"
                style={{ backgroundColor: activeCard.accent }}
                animate={{ height: paused ? 8 : [6, h, 8] }}
                transition={{
                  duration: 1.4 + i * 0.16,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
            ))}
          </div>
          <span className="kd-status-label">
            SIXTH SENSES · 0{activeIdx + 1}/0{count}
          </span>
        </div>

        <div className="kd-nav-controls">
          <button
            type="button"
            className="kd-ctrl-btn"
            onClick={() => step(-1)}
            aria-label="Kartu sebelumnya"
          >
            <ChevronLeft size={15} />
          </button>
          <div className="kd-dots" role="tablist" aria-label="Pilih sorotan">
            {cards.map((c, idx) => (
              <button
                key={`kd-dot-${c.id}`}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                aria-label={c.title}
                className={`kd-dot ${idx === activeIdx ? 'is-active' : ''}`}
                style={idx === activeIdx ? { backgroundColor: c.accent } : undefined}
                onClick={() => setActiveIdx(idx)}
              />
            ))}
          </div>
          <button
            type="button"
            className="kd-ctrl-btn"
            onClick={() => step(1)}
            aria-label="Kartu berikutnya"
          >
            <ChevronRight size={15} />
          </button>
          <button
            type="button"
            className="kd-ctrl-btn"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Lanjutkan rotasi' : 'Jeda rotasi'}
            title={paused ? 'Lanjutkan rotasi' : 'Jeda rotasi'}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      </div>

      {/* 3D Orbital Perspective Stage */}
      <div className="kd-orbit-stage">
        {cards.map((card, idx) => {
          const isFront = idx === activeIdx;
          const pose = getSlotStyle(idx);

          return (
            <motion.div
              key={card.id}
              className={`kd-orbit-card ${isFront ? 'is-front' : ''}`}
              style={{ '--kd-accent': card.accent }}
              animate={pose}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              onClick={() => {
                if (isFront) {
                  onNavigate?.(card.target);
                } else {
                  setActiveIdx(idx);
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isFront) onNavigate?.(card.target);
                  else setActiveIdx(idx);
                }
              }}
            >
              <div className="kd-card-head">
                <span className="kd-card-tag" style={{ color: card.accent }}>
                  <i style={{ backgroundColor: card.accent }} />
                  {card.tag}
                </span>
                <span className="kd-card-cta" style={isFront ? { color: card.accent } : undefined}>
                  {card.cta} <ArrowUpRight size={13} />
                </span>
              </div>

              <LiveCardVisual kind={card.id} accent={card.accent} members={members} />

              <div className="kd-card-meta">
                <strong className="kd-card-title">{card.title}</strong>
                <span className="kd-card-sub">{card.sub}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
