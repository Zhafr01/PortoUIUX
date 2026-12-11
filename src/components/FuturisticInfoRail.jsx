import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/**
 * FUTURISTIC MINIMAL HERO DECORATION & 4-NODE KINETIC INFO RAIL
 *
 * 1) HeroOrbitalHalo: Ultra-clean, slow-revolving geometric hairline rings behind
 *    the Hero to give calm futuristic depth to negative space without clutter.
 * 2) FuturisticInfoRail: Sleek 4-node horizontal/2x2 architectural info bar
 *    carrying concise portfolio highlights (Industri, Pendidikan, Proposal, Tim)
 *    with a spring-gliding active accent beam and smooth progress hairline.
 * Strictly zero gradients and zero CSS blur.
 */

const RAIL_NODES = [
  {
    code: '01',
    kicker: 'INDUSTRI',
    title: 'Wisata Kota Batu',
    meta: 'Monitoring Real-Time & IoT',
    accent: '#E07A5F',
    target: 'web-01'
  },
  {
    code: '02',
    kicker: 'PENDIDIKAN',
    title: 'EkonLab',
    meta: 'Lab Fenomena Ekonomi',
    accent: '#6B94E8',
    target: 'web-02'
  },
  {
    code: '03',
    kicker: 'PROPOSAL',
    title: '02 Dokumen Drive',
    meta: 'Riset UX & Wireframe',
    accent: '#E5B95C',
    target: 'works'
  },
  {
    code: '04',
    kicker: 'KELOMPOK 6',
    title: '04 Anggota Tim',
    meta: 'Sixth Senses Studio',
    accent: '#52C4A0',
    target: 'team'
  }
];

export function HeroOrbitalHalo() {
  return (
    <div className="hero-halo-layer" aria-hidden="true">
      <svg viewBox="0 0 800 800" className="hero-halo-svg">
        {/* Whisper-quiet architectural axes & outer reference circle */}
        <line x1="400" y1="8" x2="400" y2="792" stroke="#1E2331" strokeWidth="1" strokeDasharray="3 9" />
        <line x1="8" y1="400" x2="792" y2="400" stroke="#1E2331" strokeWidth="1" strokeDasharray="3 9" />
        <circle cx="400" cy="400" r="392" fill="none" stroke="#1E2433" strokeWidth="1" />

        {/* Outer ultra-thin geometric ring with 2 quiet orbital dots */}
        <motion.g
          style={{ transformOrigin: '400px 400px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="400"
            cy="400"
            r="356"
            fill="none"
            stroke="#323B52"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <line x1="400" y1="36" x2="400" y2="52" stroke="#3F4966" strokeWidth="1" />
          <line x1="400" y1="748" x2="400" y2="764" stroke="#3F4966" strokeWidth="1" />
          <line x1="36" y1="400" x2="52" y2="400" stroke="#3F4966" strokeWidth="1" />
          <line x1="748" y1="400" x2="764" y2="400" stroke="#3F4966" strokeWidth="1" />
          <circle cx="400" cy="44" r="3.5" fill="#E07A5F" opacity="0.82" />
          <circle cx="400" cy="756" r="3.5" fill="#6B94E8" opacity="0.82" />
        </motion.g>

        {/* Inner counter-rotating minimal ring with 2 subtle accent markers */}
        <motion.g
          style={{ transformOrigin: '400px 400px' }}
          animate={{ rotate: -360 }}
          transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="400"
            cy="400"
            r="258"
            fill="none"
            stroke="#293044"
            strokeWidth="1"
          />
          <circle cx="658" cy="400" r="3" fill="#52C4A0" opacity="0.78" />
          <circle cx="142" cy="400" r="3" fill="#E5B95C" opacity="0.78" />
        </motion.g>
      </svg>
    </div>
  );
}

export function FuturisticInfoRail({ onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % RAIL_NODES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [paused]);

  const activeNode = RAIL_NODES[activeIdx];

  return (
    <div
      className="futuristic-rail-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Sorotan ringkas portofolio Kelompok 6"
    >
      <div className="container container-wide">
        <div className="frail-header">
          <span className="frail-header-label">
            <i className="frail-header-dot" style={{ backgroundColor: activeNode.accent }} />
            SIXTH SENSES · RINGKASAN PORTOFOLIO
          </span>
          <span className="frail-header-count" style={{ color: activeNode.accent }}>
            {activeNode.code} / 0{RAIL_NODES.length}
          </span>
        </div>

        <div className="futuristic-rail-grid">
          {RAIL_NODES.map((node, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.button
                key={node.code}
                type="button"
                className={`frail-node ${isActive ? 'is-active' : ''}`}
                style={{ '--node-accent': node.accent }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 440, damping: 30 }}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => onNavigate?.(node.target)}
              >
                {isActive && (
                  <motion.span
                    layoutId="frailTopBeam"
                    className="frail-top-beam"
                    style={{ backgroundColor: node.accent }}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}

                <div className="frail-node-head">
                  <span className="frail-code" style={{ color: isActive ? node.accent : undefined }}>
                    {node.code}
                  </span>
                  <span className="frail-kicker">{node.kicker}</span>
                  <ArrowUpRight
                    size={14}
                    className="frail-arrow"
                    style={{ color: isActive ? node.accent : undefined }}
                  />
                </div>

                <strong className="frail-title">{node.title}</strong>
                <span className="frail-meta">{node.meta}</span>

                <div className="frail-progress-track" aria-hidden="true">
                  {isActive && !paused && (
                    <motion.span
                      key={`prog-${activeIdx}`}
                      className="frail-progress-fill"
                      style={{ backgroundColor: node.accent }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 2.75, ease: 'linear' }}
                    />
                  )}
                  {isActive && paused && (
                    <span
                      className="frail-progress-fill"
                      style={{ backgroundColor: node.accent, transform: 'scaleX(1)' }}
                    />
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
