import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * HERO AMBIENT ELEMENTS - Pure Visual & Kinetic Framing for Beranda
 *
 * Adds cohesive Sixth Senses architectural elements around the Hero perimeter
 * so wide desktops and tall portrait viewports feel rich, framed, and alive
 * without adding extra text sections or merging pages.
 * Strictly zero gradients and zero CSS blur.
 */

const TOKEN_SWATCHES = [
  { hex: '#E07A5F', code: 'T1' },
  { hex: '#6B94E8', code: 'T2' },
  { hex: '#52C4A0', code: 'T3' },
  { hex: '#E5B95C', code: 'T4' }
];

const RULER_TICKS = ['00', '16', '32', '48', '64', '80', '96'];
const PULSE_HEIGHTS = [10, 22, 14, 28, 18, 24, 12, 20];

export function HeroAmbientElements() {
  const [coords, setCoords] = useState({ x: 640, y: 360 });
  const [activeToken, setActiveToken] = useState(0);

  useEffect(() => {
    const onMove = (e) => {
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const t = window.setInterval(() => {
      setActiveToken((prev) => (prev + 1) % TOKEN_SWATCHES.length);
    }, 1800);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div className="hero-ambient-layer" aria-hidden="true">
      {/* 4 Solid Colored Architectural L-Corner Brackets */}
      <span className="ha-corner ha-corner-tl" />
      <span className="ha-corner ha-corner-tr" />
      <span className="ha-corner ha-corner-bl" />
      <span className="ha-corner ha-corner-br" />

      {/* Top Blueprint Vernier Ruler with Gliding Indicator */}
      <div className="ha-ruler-bar">
        <span className="ha-ruler-code">06 // SIXTH SENSES</span>
        <div className="ha-ruler-track">
          {RULER_TICKS.map((tk) => (
            <span key={tk} className="ha-ruler-tick">
              <i />
              <em>{tk}</em>
            </span>
          ))}
          <motion.span
            className="ha-ruler-needle"
            animate={{ left: ['6%', '92%', '6%'] }}
            transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <span className="ha-ruler-code ha-ruler-right">UI/UX · 2026</span>
      </div>

      {/* Left Ambient Widget: Rotating 6-Sensor Geometric Orbital Compass */}
      <motion.div
        className="ha-side-widget ha-widget-left"
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.25 }}
      >
        <div className="ha-widget-head">
          <span className="ha-widget-dot" style={{ backgroundColor: '#52C4A0' }} />
          <span>SENSOR ORBIT</span>
          <span className="ha-widget-idx">06</span>
        </div>

        <div className="ha-radar-wrap">
          <svg viewBox="0 0 140 140" className="ha-radar-svg">
            <circle cx="70" cy="70" r="56" fill="none" stroke="#2A2F3D" strokeWidth="1" />
            <circle cx="70" cy="70" r="38" fill="none" stroke="#313849" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="70" cy="70" r="19" fill="none" stroke="#3B4254" strokeWidth="1" />
            <line x1="10" y1="70" x2="130" y2="70" stroke="#232836" strokeWidth="1" />
            <line x1="70" y1="10" x2="70" y2="130" stroke="#232836" strokeWidth="1" />

            {/* Outer counter-clockwise orbiting nodes */}
            <motion.g
              style={{ transformOrigin: '70px 70px' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            >
              <circle cx="70" cy="14" r="4" fill="#E07A5F" />
              <circle cx="118.5" cy="42" r="3.2" fill="#6B94E8" />
              <circle cx="118.5" cy="98" r="4" fill="#52C4A0" />
              <circle cx="70" cy="126" r="3.2" fill="#E5B95C" />
              <circle cx="21.5" cy="98" r="3.5" fill="#6B94E8" />
              <circle cx="21.5" cy="42" r="3.5" fill="#E07A5F" />
            </motion.g>

            {/* Inner reverse-rotating pointer arm */}
            <motion.g
              style={{ transformOrigin: '70px 70px' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            >
              <line x1="70" y1="70" x2="70" y2="22" stroke="#52C4A0" strokeWidth="1.4" />
              <circle cx="70" cy="32" r="3" fill="#E5B95C" />
            </motion.g>

            <circle cx="70" cy="70" r="5" fill="#181B22" stroke="#E07A5F" strokeWidth="2" />
          </svg>
        </div>

        <div className="ha-widget-foot">
          <span>AXIS · 360°</span>
          <span style={{ color: '#52C4A0' }}>SYNC</span>
        </div>
      </motion.div>

      {/* Right Ambient Widget: Live Cursor Coordinates + Palette Token Matrix + Pulse */}
      <motion.div
        className="ha-side-widget ha-widget-right"
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.32 }}
      >
        <div className="ha-widget-head">
          <span className="ha-widget-dot" style={{ backgroundColor: '#E07A5F' }} />
          <span>GRID MATRIX</span>
          <span className="ha-widget-idx">UI</span>
        </div>

        <div className="ha-coord-grid">
          <div className="ha-coord-cell">
            <span>POS X</span>
            <strong>{String(coords.x).padStart(4, '0')}</strong>
          </div>
          <div className="ha-coord-cell">
            <span>POS Y</span>
            <strong>{String(coords.y).padStart(4, '0')}</strong>
          </div>
        </div>

        {/* Live solid waveform bars */}
        <div className="ha-eq-box">
          {PULSE_HEIGHTS.map((h, i) => (
            <motion.span
              key={`eq-${i}`}
              className="ha-eq-bar"
              style={{ backgroundColor: TOKEN_SWATCHES[i % TOKEN_SWATCHES.length].hex }}
              animate={{ height: [6, h, 8] }}
              transition={{
                duration: 1.8 + (i % 3) * 0.35,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.12
              }}
            />
          ))}
        </div>

        {/* 4 Solid Design Tokens cycling active ring */}
        <div className="ha-swatch-row">
          {TOKEN_SWATCHES.map((sw, idx) => (
            <span
              key={sw.code}
              className={`ha-swatch-chip ${idx === activeToken ? 'is-active' : ''}`}
              style={{ '--sw-color': sw.hex }}
            >
              <i style={{ backgroundColor: sw.hex }} />
              {sw.code}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Mid-Flank Registration Crosshairs */}
      <span className="ha-cross ha-cross-ml">+</span>
      <span className="ha-cross ha-cross-mr">+</span>
    </div>
  );
}
