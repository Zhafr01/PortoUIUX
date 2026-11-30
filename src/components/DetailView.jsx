import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Monitor, Smartphone, Tablet } from 'lucide-react';
import { ScaledPreviewFrame } from './ScaledPreviewFrame';

// Opened via #092 Page Transition left-to-right wipe
export function DetailView({ site, onBack, ready = true }) {
  const [vp, setVp] = useState('desktop');

  if (!site) return null;

  return (
    <main className="detail-main">
      <div className="container container-wide">
        {/* Top bar slides slowly down from top */}
        <motion.div
          initial={{ opacity: 0, y: -48 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -48 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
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

        {/* Accent Banner Block Sweep across Case Study Headline */}
        <div className="detail-headline-wrap" style={{ marginBottom: 24 }}>
          <motion.div
            className="detail-title-wipe"
            style={{ backgroundColor: site.accent }}
            aria-hidden="true"
            initial={{ x: '-106%' }}
            animate={ready ? { x: ['-106%', '0%', '106%'] } : { x: '-106%' }}
            transition={{ duration: 0.96, times: [0, 0.44, 1], ease: [0.65, 0, 0.35, 1], delay: 0.12 }}
          />
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            animate={ready ? { opacity: 1, clipPath: 'inset(0 0% 0 0)' } : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: 0.38 }}
          >
            <span className="section-kicker" style={{ color: site.accent }}>
              STUDI KASUS WEB {site.index} · {site.category}
            </span>
            <h1 className="hero-title" style={{ marginBottom: 10 }}>
              {site.title}
            </h1>
            <p className="hero-desc">{site.summary}</p>
          </motion.div>
        </div>

        {/* Metrics: Deliberate Sequential 1-2-3 3D Flip-Up Cards */}
        <div className="metrics-grid" style={{ marginBottom: 28 }}>
          {site.metrics.map((m, idx) => (
            <motion.div
              className="spotlight-card"
              key={m.label}
              style={{ minHeight: 110, transformPerspective: 900 }}
              initial={{ opacity: 0, y: 56, rotateX: 46, scale: 0.8 }}
              animate={ready ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : { opacity: 0, y: 56, rotateX: 46, scale: 0.8 }}
              transition={{ duration: 0.76, ease: [0.22, 1, 0.36, 1], delay: 0.44 + idx * 0.18 }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                {m.label}
              </span>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: site.accent, display: 'block', marginTop: 8 }}>
                {m.value}
              </strong>
            </motion.div>
          ))}
        </div>

        {/* Highlights card slides in from left */}
        <motion.div
          className="detail-highlights-card"
          initial={{ opacity: 0, x: -72 }}
          animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -72 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.85 }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 12 }}>
            Poin Utama Perancangan UI/UX
          </h2>
          <ul style={{ paddingLeft: 20, display: 'grid', gap: 8, color: 'var(--text-muted)' }}>
            {site.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </motion.div>

        {/* Live preview stage unfolds downward slowly like a shutter */}
        <motion.div
          className="live-preview-shell"
          initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          animate={ready ? { opacity: 1, clipPath: 'inset(0 0 0% 0)' } : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.94, ease: [0.22, 1, 0.36, 1], delay: 1.02 }}
        >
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
      </div>
    </main>
  );
}
