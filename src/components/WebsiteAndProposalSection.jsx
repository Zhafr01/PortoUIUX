import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, FileText, Globe, Maximize2, Monitor, RefreshCw, Smartphone, Tablet, X } from 'lucide-react';
import { parseDriveUrl } from '../data/portfolioData';
import { TextRollLink } from './MotionPrimitives';
import { ScaledPreviewFrame } from './ScaledPreviewFrame';
import { TerminalCurtain, TerminalRenderBox, useTerminalRender } from './TerminalRenderBox';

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

function PairCardItem({ site, doc, idx, isSelected, onSelect, ready }) {
  const term = useTerminalRender({
    ready,
    delay: 320 + idx * 260,
    duration: 1120,
  });

  return (
    <div
      className={`website-card spotlight-card pair-card ${isSelected ? 'is-selected' : ''}`}
      style={{ '--card-accent': site.accent }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <div
        style={{
          opacity: term.isDone ? 1 : 0,
          transition: 'opacity 0.24s ease',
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
      </div>

      <AnimatePresence>
        {!term.isDone && (
          <TerminalCurtain
            key={`pair-curtain-${site.id}`}
            phase={term.phase}
            pct={term.pct}
            accent={site.accent}
            label={`pair-${site.index}::${site.id}`}
            logs={[
              `indexing ${site.title}...`,
              `linking Proposal ${site.index} + #155 swap [OK]`
            ]}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Page 2: Clean side-by-side comparison for 2 UI + 2 Proposals with per-element terminal renderers
export function WebsiteAndProposalSection({
  websites,
  documents,
  onOpenDetail,
  onOpenConfig,
  onNavigate,
  ready = true
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [switchCount, setSwitchCount] = useState(0);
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

  const webPanelTerm = useTerminalRender({
    ready,
    delay: switchCount > 0 ? 0 : 820,
    duration: switchCount > 0 ? 780 : 1420,
    triggerKey: `${activeSite?.id}-${layoutMode}-${switchCount}`,
  });

  const docPanelTerm = useTerminalRender({
    ready,
    delay: switchCount > 0 ? 180 : 1100,
    duration: switchCount > 0 ? 820 : 1420,
    triggerKey: `${activeDoc?.id}-${layoutMode}-${switchCount}`,
  });

  function handleSelectPair(idx) {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    setSwitchCount((c) => c + 1);
  }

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
        {/* Top Header wrapped in compact Terminal Box */}
        <TerminalRenderBox
          ready={ready}
          delay={60}
          duration={920}
          compact
          accent="#2F6BEB"
          label="works::toolbar"
          logs={['mounting Split / Fokus Web / Fokus Proposal controls...']}
          style={{ marginBottom: 16 }}
        >
          <div className="works-top-header" style={{ marginBottom: 0 }}>
            <div>
              <h1 className="section-title" style={{ fontSize: 'clamp(22px, 2.6vw, 30px)' }}>
                2 UI Website &amp; 2 Proposal
              </h1>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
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
            </div>
          </div>
        </TerminalRenderBox>

        {/* Clean 2-Pair Selector Strip with Individual Terminal Placeholders */}
        <div
          ref={cardsWrapRef}
          className="pair-switcher-grid"
          onPointerMove={handleCardsPointerMove}
          onPointerLeave={handleCardsPointerLeave}
        >
          {websites.map((site, idx) => (
            <PairCardItem
              key={site.id}
              site={site}
              doc={documents[idx]}
              idx={idx}
              isSelected={idx === activeIndex}
              onSelect={() => handleSelectPair(idx)}
              ready={ready}
            />
          ))}
        </div>

        {/* Side-by-Side or Focused Full-Width Workspace with Terminal Renders */}
        <div className={`side-by-side-grid mode-${layoutMode}`}>
          {/* LEFT: UI WEBSITE PREVIEW */}
          {layoutMode !== 'doc' && (
            <div className="side-panel-box">
              <div
                style={{
                  opacity: webPanelTerm.isDone ? 1 : 0,
                  transition: 'opacity 0.24s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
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
              </div>

              <AnimatePresence>
                {!webPanelTerm.isDone && (
                  <TerminalCurtain
                    key={`web-curtain-${activeSite?.id}-${switchCount}`}
                    phase={webPanelTerm.phase}
                    pct={webPanelTerm.pct}
                    accent={activeSite?.accent || '#FF5A2C'}
                    label={`viewport::ui-${activeSite?.index}`}
                    logs={[
                      `booting ${activeSite?.displayUrl}...`,
                      `calibrating ${viewport} scaled container`,
                      'rendering interactive preview [OK]'
                    ]}
                  />
                )}
              </AnimatePresence>
            </div>
          )}

          {/* RIGHT: PROPOSAL GOOGLE DRIVE VIEWER */}
          {layoutMode !== 'web' && (
            <div className="side-panel-box">
              <div
                style={{
                  opacity: docPanelTerm.isDone ? 1 : 0,
                  transition: 'opacity 0.24s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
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
              </div>

              <AnimatePresence>
                {!docPanelTerm.isDone && (
                  <TerminalCurtain
                    key={`doc-curtain-${activeDoc?.id}-${switchCount}`}
                    phase={docPanelTerm.phase}
                    pct={docPanelTerm.pct}
                    accent="#FFC83D"
                    label={`viewer::${activeDoc?.id}`}
                    logs={[
                      `connecting ${activeDoc?.index}...`,
                      resolvedDrive.isGoogleDrive ? 'mounting Google Drive preview' : 'loading local fallback doc',
                      'document stream ready [OK]'
                    ]}
                  />
                )}
              </AnimatePresence>
            </div>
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
