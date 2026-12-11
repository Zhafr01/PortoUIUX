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
    delay: 70 + idx * 65,
    duration: 340,
  });

  return (
    <motion.div
      className={`website-card spotlight-card pair-card ${isSelected ? 'is-selected' : ''}`}
      style={{ '--card-accent': site.accent }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 440, damping: 28 }}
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
          transition: 'opacity 0.2s ease',
        }}
      >
        <div className="spotlight-lit" aria-hidden="true">
          <div className="spotlight-inner-ring" />
        </div>

        <div className="spotlight-content pair-card-inner">
          <div style={{ minWidth: 0 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: site.accent, fontWeight: 700 }}>
              {isSelected && <span className="pair-active-dot" style={{ backgroundColor: site.accent }} />}
              UI {site.index} + PROPOSAL {site.index} {isSelected ? '· AKTIF' : ''}
            </span>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: 17, display: 'block', marginTop: 2, color: 'var(--text-main)' }}>
              {site.title}
            </strong>
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              {doc?.title}
            </span>
          </div>

          {/* Compact #155 Swap Pill (UI Akhir ↔ Proposal on hover) */}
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
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--acc-mint)', fontWeight: 700 }}>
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
            label={`pair-${site.index}::${site.domain?.toLowerCase() || site.id}`}
            logs={[
              `indexing ${site.title}...`,
              `linking Proposal ${site.index} [OK]`
            ]}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Page 2: Clean side-by-side comparison for Industri & Pendidikan UI + Proposals
export function WebsiteAndProposalSection({
  websites,
  documents,
  onOpenDetail,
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
  const [screenBucket, setScreenBucket] = useState(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth < 640) return 'mobile';
    if (window.innerWidth < 1060) return 'tablet';
    return 'desktop';
  });

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 640) setScreenBucket('mobile');
      else if (window.innerWidth < 1060) setScreenBucket('tablet');
      else setScreenBucket('desktop');
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const cardsWrapRef = useRef(null);
  const panelIframeHeight =
    screenBucket === 'mobile'
      ? 430
      : screenBucket === 'tablet'
        ? 520
        : layoutMode === 'split'
          ? 580
          : 640;

  const activeSite = websites[activeIndex] || websites[0];
  const activeDoc = documents[activeIndex] || documents[0];
  const resolvedDrive = parseDriveUrl(activeDoc?.driveUrl, activeDoc?.localFallbackUrl);

  const webPanelTerm = useTerminalRender({
    ready,
    delay: switchCount > 0 ? 0 : 165,
    duration: switchCount > 0 ? 220 : 420,
    triggerKey: `${activeSite?.id}-${switchCount}`,
  });

  const docPanelTerm = useTerminalRender({
    ready,
    delay: switchCount > 0 ? 50 : 230,
    duration: switchCount > 0 ? 240 : 450,
    triggerKey: `${activeDoc?.id}-${switchCount}`,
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
        {/* Top Header wrapped in fast compact Terminal Box */}
        <TerminalRenderBox
          ready={ready}
          delay={0}
          duration={290}
          compact
          accent="#6B94E8"
          label="works::toolbar"
          logs={['mounting Industri & Pendidikan workspace controls...']}
          style={{ marginBottom: 16 }}
        >
          <div className="works-top-header" style={{ marginBottom: 0 }}>
            <div>
              <h1 className="section-title" style={{ fontSize: 'clamp(21px, 2.5vw, 29px)' }}>
                2 UI Website &amp; 2 Proposal
              </h1>
            </div>
            <div className="works-top-actions">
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
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        />
                      )}
                      <span className="tab-pill-label">{m.label}</span>
                    </button>
                  );
                })}
              </div>
              <motion.button
                type="button"
                className="btn btn-outline btn-sm works-team-btn"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('team')}
              >
                4 Orang Tim →
              </motion.button>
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

        {/* Side-by-Side or Focused Full-Width Workspace */}
        <div className={`side-by-side-grid mode-${layoutMode}`}>
          {/* LEFT: UI WEBSITE PREVIEW */}
          {layoutMode !== 'doc' && (
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="side-panel-box"
            >
              <div
                style={{
                  opacity: webPanelTerm.isDone ? 1 : 0,
                  transition: 'opacity 0.2s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                <div className="preview-toolbar">
                  <div className="preview-toolbar-title">
                    <span className="panel-dot" style={{ backgroundColor: activeSite?.accent }} />
                    <strong className="preview-toolbar-label">
                      UI {activeSite?.index} · {activeSite?.domain} ({viewport === 'desktop' ? (layoutMode === 'web' ? 'Desktop 1:1' : 'Desktop') : viewport === 'tablet' ? 'Tablet 768px' : 'Mobile 390px'})
                    </strong>
                  </div>

                  <div className="viewport-controls">
                    <div className="vp-device-group">
                      {VIEWPORTS.map(({ id, label, Icon }) => {
                        const active = viewport === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            className={`vp-btn ${active ? 'is-active' : ''}`}
                            onClick={() => setViewport(id)}
                            title={label}
                            aria-label={`Viewport ${label}`}
                          >
                            {active && (
                              <motion.span
                                layoutId="worksViewportBg"
                                className="vp-btn-bg"
                                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                              />
                            )}
                            <span className="vp-btn-content">
                              <Icon size={13} />
                            </span>
                          </button>
                        );
                      })}
                      <motion.button
                        type="button"
                        className="vp-btn"
                        whileTap={{ rotate: 180 }}
                        transition={{ duration: 0.28 }}
                        onClick={() => setReloadNonce((n) => n + 1)}
                        title="Muat ulang preview"
                        aria-label="Muat ulang preview"
                      >
                        <RefreshCw size={13} />
                      </motion.button>
                    </div>

                    <div className="vp-action-group">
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
                </div>

                <div className="iframe-stage" style={{ padding: 10 }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeSite?.id}-${reloadNonce}-${layoutMode}`}
                      style={{ width: '100%' }}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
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
                    accent={activeSite?.accent || '#E07A5F'}
                    label={`viewport::ui-${activeSite?.index}`}
                    logs={[
                      `booting ${activeSite?.displayUrl}...`,
                      `calibrating ${viewport} scaled container`,
                      'rendering live preview [OK]'
                    ]}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* RIGHT: PROPOSAL GOOGLE DRIVE VIEWER */}
          {layoutMode !== 'web' && (
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="side-panel-box"
            >
              <div
                style={{
                  opacity: docPanelTerm.isDone ? 1 : 0,
                  transition: 'opacity 0.2s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                <div className="preview-toolbar">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="panel-dot" style={{ backgroundColor: 'var(--acc-amber)' }} />
                    <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-main)' }}>
                      {activeDoc?.index} · Google Drive
                    </strong>
                  </div>

                  <div className="viewport-controls">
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
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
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
                    accent="#E5B95C"
                    label={`viewer::${activeDoc?.id}`}
                    logs={[
                      `connecting ${activeDoc?.index}...`,
                      'mounting Google Drive preview',
                      'document stream ready [OK]'
                    ]}
                  />
                )}
              </AnimatePresence>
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
            transition={{ duration: 0.18 }}
            onClick={() => setFullscreenWeb(false)}
          >
            <motion.div
              className="modal-panel modal-panel-fullscreen"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-fullscreen-header">
                <div className="preview-toolbar-title">
                  <Globe size={18} color={activeSite?.accent} style={{ flexShrink: 0 }} />
                  <strong className="modal-fullscreen-title">{activeSite?.title}</strong>
                </div>
                <div className="modal-fullscreen-actions">
                  <a
                    className="btn btn-primary btn-sm"
                    style={{ backgroundColor: activeSite?.accent }}
                    href={activeSite?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={14} /> Buka di Tab Baru
                  </a>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setFullscreenWeb(false)}>
                    <X size={15} /> Tutup
                  </button>
                </div>
              </div>
              <iframe
                title={`Fullscreen Website ${activeSite?.title}`}
                src={activeSite?.url}
                style={{ width: '100%', flex: 1, minHeight: 0, border: '1px solid var(--border)', borderRadius: 10, backgroundColor: '#121418' }}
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
            transition={{ duration: 0.18 }}
            onClick={() => setFullscreenDoc(false)}
          >
            <motion.div
              className="modal-panel modal-panel-fullscreen"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-fullscreen-header">
                <div className="preview-toolbar-title">
                  <FileText size={18} color="var(--acc-amber)" style={{ flexShrink: 0 }} />
                  <strong className="modal-fullscreen-title">{activeDoc?.title}</strong>
                </div>
                <div className="modal-fullscreen-actions">
                  <a
                    className="btn btn-primary btn-sm"
                    href={resolvedDrive.openUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={14} /> Buka di Google Drive
                  </a>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setFullscreenDoc(false)}>
                    <X size={15} /> Tutup
                  </button>
                </div>
              </div>
              <iframe
                title={`Fullscreen Viewer ${activeDoc?.title}`}
                src={resolvedDrive.embedUrl}
                style={{ width: '100%', flex: 1, minHeight: 0, border: '1px solid var(--border)', borderRadius: 10, backgroundColor: '#121418' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
