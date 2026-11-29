import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Monitor, Smartphone, Tablet } from 'lucide-react';
import { ScaledPreviewFrame } from './ScaledPreviewFrame';

// Stagger cascade (starts cleanly as #092 wipe uncovers)
const CASCADE = {
  hidden: {},
  show: { transition: { delayChildren: 0.24, staggerChildren: 0.09 } },
};

// Clip-path scan: sweeps left-to-right like a scanner
const SCAN_IN = {
  hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
  show: {
    opacity: 1,
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

// Slide up: individual blocks
const SLIDE_UP = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.46, ease: [0.22, 1, 0.36, 1] } },
};

// Scale in: metric cards
const SCALE_IN = {
  hidden: { opacity: 0, scale: 0.88, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
};

// Opened via #092 Page Transition left-to-right wipe
export function DetailView({ site, onBack }) {
  const [vp, setVp] = useState('desktop');

  if (!site) return null;

  return (
    <main className="detail-main">
      <div className="container container-wide">
        {/* Top nav: slides down */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}
        >
          <button type="button" className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Kembali ke Karya &amp; Proposal
          </button>
          <a
            className="btn btn-primary"
            style={{ backgroundColor: site.accent }}
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={15} /> Kunjungi Website Langsung
          </a>
        </motion.div>

        {/* Stagger body */}
        <motion.div variants={CASCADE} initial="hidden" animate="show">

          {/* Title block: clip scan from left */}
          <motion.div variants={SCAN_IN} style={{ marginBottom: 24 }}>
            <span className="section-kicker" style={{ color: site.accent }}>
              STUDI KASUS WEB {site.index} · {site.category}
            </span>
            <h1 className="hero-title" style={{ marginBottom: 10 }}>
              {site.title}
            </h1>
            <p className="hero-desc">{site.summary}</p>
          </motion.div>

          {/* Metrics: each card scales in */}
          <motion.div className="metrics-grid" variants={CASCADE} style={{ marginBottom: 28 }}>
            {site.metrics.map((m) => (
              <motion.div
                className="spotlight-card"
                key={m.label}
                style={{ minHeight: 110 }}
                variants={SCALE_IN}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                  {m.label}
                </span>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: site.accent, display: 'block', marginTop: 8 }}>
                  {m.value}
                </strong>
              </motion.div>
            ))}
          </motion.div>

          {/* Highlights card: slides up */}
          <motion.div className="detail-highlights-card" variants={SLIDE_UP}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 12 }}>
              Poin Utama Perancangan UI/UX
            </h2>
            <ul style={{ paddingLeft: 20, display: 'grid', gap: 8, color: 'var(--text-muted)' }}>
              {site.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </motion.div>

          {/* Live preview: fades up last */}
          <motion.div className="live-preview-shell" variants={SLIDE_UP}>
            <div className="preview-toolbar">
              <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                LIVE PREVIEW · {site.url}
              </strong>
              <div className="viewport-controls">
                <button type="button" className={`vp-btn ${vp === 'desktop' ? 'is-active' : ''}`} onClick={() => setVp('desktop')}>
                  <Monitor size={13} /> Desktop 1280px
                </button>
                <button type="button" className={`vp-btn ${vp === 'tablet' ? 'is-active' : ''}`} onClick={() => setVp('tablet')}>
                  <Tablet size={13} /> Tablet
                </button>
                <button type="button" className={`vp-btn ${vp === 'mobile' ? 'is-active' : ''}`} onClick={() => setVp('mobile')}>
                  <Smartphone size={13} /> Mobile
                </button>
              </div>
            </div>
            <div className="iframe-stage">
              <ScaledPreviewFrame
                src={site.url}
                title={`Detail Preview ${site.title}`}
                viewport={vp}
                height={580}
              />
            </div>
          </motion.div>

        </motion.div>
      </div>
    </main>
  );
}
