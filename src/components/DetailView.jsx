import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Monitor, Smartphone, Tablet } from 'lucide-react';
import { ScaledPreviewFrame } from './ScaledPreviewFrame';

// Opened via #092 Page Transition left-to-right wipe
export function DetailView({ site, onBack }) {
  const [vp, setVp] = useState('desktop');

  if (!site) return null;

  return (
    <main style={{ paddingTop: 108, paddingBottom: 72 }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          <button type="button" className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Kembali ke Karya & Proposal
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
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-kicker" style={{ color: site.accent }}>
            STUDI KASUS WEB {site.index} · {site.category}
          </span>
          <h1 className="hero-title" style={{ marginBottom: 12 }}>
            {site.title}
          </h1>
          <p className="hero-desc" style={{ marginBottom: 24 }}>
            {site.summary}
          </p>

          <div className="metrics-grid">
            {site.metrics.map((m) => (
              <div className="spotlight-card" key={m.label} style={{ minHeight: 110 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                  {m.label}
                </span>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: site.accent, display: 'block', marginTop: 8 }}>
                  {m.value}
                </strong>
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: 'var(--surface-1)', border: '1px solid var(--border-strong)', borderRadius: 14, padding: 22, marginBottom: 28 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 12 }}>
              Poin Utama Perancangan UI/UX
            </h2>
            <ul style={{ paddingLeft: 20, display: 'grid', gap: 8, color: 'var(--text-muted)' }}>
              {site.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="live-preview-shell">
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
          </div>
        </motion.div>
      </div>
    </main>
  );
}
