import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, FileText, Globe, Maximize2, Monitor, RefreshCw, Smartphone, Tablet, X } from 'lucide-react';
import { parseDriveUrl } from '../data/portfolioData';
import { TextRollLink } from './MotionPrimitives';
import { ScaledPreviewFrame } from './ScaledPreviewFrame';

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', Icon: Monitor },
  { id: 'tablet', label: 'Tablet', Icon: Tablet },
  { id: 'mobile', label: 'Mobile', Icon: Smartphone }
];

const LAYOUT_MODES = [
  { id: 'split', label: 'Split' },
  { id: 'web', label: 'Fokus Web (1:1)' },
  { id: 'doc', label: 'Fokus Proposal' }
];

// Page 2: Clean side-by-side comparison for 2 UI + 2 Proposals
// Supports Split (wider 1024px desktop beside proposal) or 1:1 Fokus Web / Fokus Proposal.
export function WebsiteAndProposalSection({
  websites,
  documents,
  onOpenDetail,
  onOpenConfig,
  onNavigate,
  ready = true
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [layoutMode, setLayoutMode] = useState('split');
  const [viewport, setViewport] = useState('desktop');
  const [reloadNonce, setReloadNonce] = useState(0);
  const [fullscreenDoc, setFullscreenDoc] = useState(false);
  const [fullscreenWeb, setFullscreenWeb] = useState(false);
  const [isMobileScreen, setIsMobileScreen] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  );

  useEffect(() => {
    const onResize = () => setIsMobileScreen(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const cardsWrapRef = useRef(null);
  const panelIframeHeight = isMobileScreen ? 420 : layoutMode === 'split' ? 580 : 640;

  const activeSite = websites[activeIndex] || websites[0];
  const activeDoc = documents[activeIndex] || documents[0];
  const resolvedDrive = parseDriveUrl(activeDoc?.driveUrl, activeDoc?.localFallbackUrl);

  // #154 Spotlight hover tracking (zero gradients, uses clip-path: circle)
  function handleCardsPointerMove(e) {
    const wrap = cardsWrapRef.current;
    if (!wrap) return;
    wrap.querySelectorAll('.spotlight-card').forEach((card) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
    });
  }

  function handleCardsPointerLeave() {
    const wrap = cardsWrapRef.current;
    if (!wrap) return;
    wrap.querySelectorAll('.spotlight-card').forEach((card) => {
      card.style.setProperty('--mx', '-280px');
      card.style.setProperty('--my', '-280px');
    });
  }

  return (
    <section className="works-page">
      <div className="container container-wide">
        {/* 4-Color Blueprint Accent Rule drawing slowly across top */}
        <motion.div
          className="works-accent-rule"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        >
          <span style={{ backgroundColor: '#FF5A2C', borderRadius: 999 }} />
          <span style={{ backgroundColor: '#2F6BEB', borderRadius: 999 }} />
          <span style={{ backgroundColor: '#2EDBA8', borderRadius: 999 }} />
          <span style={{ backgroundColor: '#FFC83D', borderRadius: 999 }} />
        </motion.div>

        {/* Compact Page Header */}
        <div className="works-top-header">
          <motion.div
            initial={{ opacity: 0, x: -72 }}
            animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -72 }}
            transition={{ duration: 0.74, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <h1 className="section-title" style={{ fontSize: 'clamp(22px, 2.6vw, 30px)' }}>
              2 UI Website &amp; 2 Proposal
            </h1>
          </motion.div>
          <motion.div
            style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}
            initial={{ opacity: 0, x: 72 }}
            animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 72 }}
            transition={{ duration: 0.74, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
          >
            <div className="layout-mode-group" role="group" aria-label="Mode tampilan">
              {LAYOUT_MODES.map((m) => {
                const active = layoutMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`tab-pill ${active ? 'is-active' : ''}`}
                    onClick={() => setLayoutMode(m.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="layoutModeBg"
                        className="tab-pill-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="tab-pill-label">{m.label}</span>
                  </button>
                );
              })}
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={onOpenConfig}>
              Atur Link &amp; Tim
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('team')}>
              4 Orang Tim →
            </button>
          </motion.div>
        </div>

        {/* Clean 2-Pair Selector Strip with 3D Hinged Card Flip-In */}
        <div
          ref={cardsWrapRef}
          className="pair-switcher-grid"
          onPointerMove={handleCardsPointerMove}
          onPointerLeave={handleCardsPointerLeave}
        >
          {websites.map((site, idx) => {
            const doc = documents[idx];
            const isSelected = idx === activeIndex;
            return (
              <motion.div
                key={site.id}
                className={`website-card spotlight-card pair-card ${isSelected ? 'is-selected' : ''}`}
                style={{ '--card-accent': site.accent, transformPerspective: 900 }}
                initial={{ opacity: 0, rotateX: -54, y: 58, scale: 0.88 }}
                animate={ready ? { opacity: 1, rotateX: 0, y: 0, scale: 1 } : { opacity: 0, rotateX: -54, y: 58, scale: 0.88 }}
                transition={{ duration: 0.76, ease: [0.22, 1, 0.36, 1], delay: 0.18 + idx * 0.2 }}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
              >
                <div className="spotlight-lit" aria-hidden="true">
                  <div className="spotlight-inner-ring" />
                </div>

                <div className="spotlight-content pair-card-inner">
                  <div style={{ minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: site.accent, fontWeight: 700 }}>
                      UI {site.index} + PROPOSAL {site.index} {isSelected ? '· AKTIF' : ''}
                    </span>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: 17, display: 'block', marginTop: 2 }}>
                      {site.title}
                    </strong>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      {doc?.title}
                    </span>
                  </div>

                  {/* Compact #155 Swap Pill (UI Akhir ↔ Wireframe on hover) */}
                  <div className="pair-swap-box">
                    <div className="swap-stage swap-stage-mini">
                      <div className="swap-layer swap-layer-front" style={{ padding: '8px 10px' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: site.accent, fontWeight: 700 }}>
                          {site.previewFront.badge}
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--text-main)', fontWeight: 600 }}>
                          {site.previewFront.headline}
                        </span>
                      </div>
                      <div className="swap-layer swap-layer-back" style={{ padding: '8px 10px' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#2EDBA8', fontWeight: 700 }}>
                          {site.previewAlt.badge}
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--text-main)', fontWeight: 600 }}>
                          {site.previewAlt.headline}
                        </span>
                      </div>
                    </div>
                    <div className="swap-dots" aria-hidden="true" style={{ marginTop: 5 }}>
                      <span className="swap-dot swap-dot-front" />
                      <span className="swap-dot swap-dot-back" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Side-by-Side or Focused Full-Width Workspace with Colored Shutter Peel */}
        <div className={`side-by-side-grid mode-${layoutMode}`}>
          {/* LEFT: UI WEBSITE PREVIEW */}
          {layoutMode !== 'doc' && (
            <motion.div
              className="side-panel-box"
              initial={{ opacity: 0, x: -96 }}
              animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -96 }}
              transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
            >
              <motion.div
                key={`web-shutter-${activeSite?.id}`}
                className="panel-shutter"
                style={{ backgroundColor: activeSite?.accent || '#FF5A2C' }}
                aria-hidden="true"
                initial={{ scaleY: 1 }}
                animate={ready ? { scaleY: 0 } : { scaleY: 1 }}
                transition={{ duration: 1.02, ease: [0.76, 0, 0.24, 1], delay: 0.42 }}
              >
                <span className="panel-shutter-tag">
                  UI {activeSite?.index} · LIVE PREVIEW
                </span>
              </motion.div>
              <div className="preview-toolbar">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="panel-dot" style={{ backgroundColor: activeSite?.accent }} />
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    UI {activeSite?.index} · {viewport === 'desktop' ? (layoutMode === 'web' ? 'Desktop 1:1' : 'Desktop') : viewport === 'tablet' ? 'Tablet 768px' : 'Mobile 390px'}
                  </strong>
                </div>

                <div className="viewport-controls">
                  {VIEWPORTS.map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      className={`vp-btn ${viewport === id ? 'is-active' : ''}`}
                      onClick={() => setViewport(id)}
                      title={label}
                    >
                      <Icon size={13} />
                    </button>
                  ))}
                  <button
                    type="button"
                    className="vp-btn"
                    onClick={() => setReloadNonce((n) => n + 1)}
                    title="Muat ulang preview"
                  >
                    <RefreshCw size={13} />
                  </button>
                  <button type="button" className="vp-btn" onClick={() => setFullscreenWeb(true)}>
                    <Maximize2 size={12} /> Penuh
                  </button>
                  <button
                    type="button"
                    className="vp-btn"
                    onClick={() => onOpenDetail(activeSite?.id)}
                  >
                    <TextRollLink label="DETAIL" asSpan />
                  </button>
                  <a
                    className="btn btn-primary btn-sm"
                    style={{ backgroundColor: activeSite?.accent }}
                    href={activeSite?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={12} /> Buka
                  </a>
                </div>
              </div>

              <div className="iframe-stage" style={{ padding: 10 }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeSite?.id}-${reloadNonce}-${layoutMode}`}
                    style={{ width: '100%' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <ScaledPreviewFrame
                      src={activeSite?.url}
                      title={`Live preview ${activeSite?.title}`}
                      viewport={viewport}
                      height={panelIframeHeight}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* RIGHT: PROPOSAL GOOGLE DRIVE VIEWER */}
          {layoutMode !== 'web' && (
            <motion.div
              className="side-panel-box"
              initial={{ opacity: 0, x: 96 }}
              animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 96 }}
              transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1], delay: 0.38 }}
            >
              <motion.div
                key={`doc-shutter-${activeDoc?.id}`}
                className="panel-shutter"
                style={{ backgroundColor: '#FFC83D' }}
                aria-hidden="true"
                initial={{ scaleY: 1 }}
                animate={ready ? { scaleY: 0 } : { scaleY: 1 }}
                transition={{ duration: 1.02, ease: [0.76, 0, 0.24, 1], delay: 0.56 }}
              >
                <span className="panel-shutter-tag">
                  {activeDoc?.index} · GOOGLE DRIVE
                </span>
              </motion.div>
              <div className="preview-toolbar">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="panel-dot" style={{ backgroundColor: '#FFC83D' }} />
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    {activeDoc?.index} · {resolvedDrive.isGoogleDrive ? 'Google Drive' : 'Contoh Lokal'}
                  </strong>
                </div>

                <div className="viewport-controls">
                  <button type="button" className="vp-btn" onClick={onOpenConfig}>
                    Link Drive
                  </button>
                  <button type="button" className="vp-btn" onClick={() => setFullscreenDoc(true)}>
                    <Maximize2 size={12} /> Penuh
                  </button>
                  <a
                    className="btn btn-primary btn-sm"
                    href={resolvedDrive.openUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={12} /> Buka Drive
                  </a>
                </div>
              </div>

              <div className="iframe-stage" style={{ padding: 10 }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={resolvedDrive.embedUrl}
                    className="iframe-frame-wrap"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <iframe
                      title={`Viewer ${activeDoc?.title}`}
                      src={resolvedDrive.embedUrl}
                      className="side-iframe-tall"
                      style={{ height: `${panelIframeHeight}px` }}
                      allow="autoplay"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Fullscreen 1:1 Desktop Website Modal */}
      <AnimatePresence>
        {fullscreenWeb && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenWeb(false)}
          >
            <motion.div
              className="modal-panel modal-panel-fullscreen"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 12, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Globe size={18} color={activeSite?.accent} />
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>{activeSite?.title}</strong>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <a
                    className="btn btn-primary"
                    style={{ backgroundColor: activeSite?.accent }}
                    href={activeSite?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={14} /> Buka di Tab Baru
                  </a>
                  <button type="button" className="btn btn-outline" onClick={() => setFullscreenWeb(false)}>
                    <X size={15} /> Tutup
                  </button>
                </div>
              </div>
              <iframe
                title={`Fullscreen Website ${activeSite?.title}`}
                src={activeSite?.url}
                style={{ width: '100%', flex: 1, minHeight: 0, border: '1px solid var(--border)', borderRadius: 10 }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Google Drive Reader Modal */}
      <AnimatePresence>
        {fullscreenDoc && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenDoc(false)}
          >
            <motion.div
              className="modal-panel modal-panel-fullscreen"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 12, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <FileText size={18} color="#FFC83D" />
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>{activeDoc?.title}</strong>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <a
                    className="btn btn-primary"
                    href={resolvedDrive.openUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={14} /> Buka di Google Drive
                  </a>
                  <button type="button" className="btn btn-outline" onClick={() => setFullscreenDoc(false)}>
                    <X size={15} /> Tutup
                  </button>
                </div>
              </div>
              <iframe
                title={`Fullscreen Viewer ${activeDoc?.title}`}
                src={resolvedDrive.embedUrl}
                style={{ width: '100%', flex: 1, minHeight: 0, border: '1px solid var(--border)', borderRadius: 10 }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
