import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, Monitor, Smartphone, Tablet } from 'lucide-react';
import { ScaledPreviewFrame } from './ScaledPreviewFrame';
import { TerminalCurtain, TerminalRenderBox, useTerminalRender } from './TerminalRenderBox';

const DETAIL_VIEWPORTS = [
  { id: 'desktop', label: 'Desktop 1280px', Icon: Monitor },
  { id: 'tablet', label: 'Tablet', Icon: Tablet },
  { id: 'mobile', label: 'Mobile', Icon: Smartphone }
];

function DetailMetricCard({ metric, index, accent, ready }) {
  const cardRef = useRef(null);
  const term = useTerminalRender({
    ready,
    delay: 110 + index * 55,
    duration: 330,
  });

  function handleMove(e) {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
    el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
  }

  function handleLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '-280px');
    el.style.setProperty('--my', '-280px');
  }

  return (
    <motion.div
      ref={cardRef}
      className="spotlight-card"
      style={{ minHeight: 110, '--card-accent': accent }}
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 440, damping: 28 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div style={{ opacity: term.isDone ? 1 : 0, transition: 'opacity 0.2s ease' }}>
        <div className="spotlight-lit" aria-hidden="true">
          <div className="spotlight-inner-ring" />
        </div>
        <div className="spotlight-content">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
            {metric.label}
          </span>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: accent, display: 'block', marginTop: 8 }}>
            {metric.value}
          </strong>
        </div>
      </div>

      <AnimatePresence>
        {!term.isDone && (
          <TerminalCurtain
            key={`metric-curtain-${index}`}
            phase={term.phase}
            pct={term.pct}
            accent={accent}
            label={`metric::0${index + 1}`}
            logs={[`reading ${metric.label}...`, `parsed -> ${metric.value}`]}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Opened via #092 Page Transition left-to-right wipe
export function DetailView({ site, onBack, ready = true }) {
  const [vp, setVp] = useState('desktop');
  const highlightsTerm = useTerminalRender({ ready, delay: 190, duration: 370 });
  const previewTerm = useTerminalRender({ ready, delay: 240, duration: 430 });

  if (!site) return null;

  return (
    <main className="detail-main">
      <div className="container container-wide">
        <TerminalRenderBox
          ready={ready}
          delay={0}
          duration={270}
          compact
          accent="#6B94E8"
          label="detail::nav"
          logs={['binding return route & live url...']}
          style={{ marginBottom: 24 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <motion.button
              type="button"
              className="btn btn-outline"
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBack}
            >
              <ArrowLeft size={16} /> Kembali ke Karya &amp; Proposal
            </motion.button>
            <motion.a
              className="btn btn-primary"
              style={{ backgroundColor: site.accent }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={15} /> Kunjungi Website Langsung
            </motion.a>
          </div>
        </TerminalRenderBox>

        <TerminalRenderBox
          ready={ready}
          delay={60}
          duration={350}
          accent={site.accent}
          label={`case-study::web-${site.index}`}
          logs={[
            `loading ${site.title}...`,
            `rendering ${site.category}`,
            'case study summary ready [OK]'
          ]}
          style={{ marginBottom: 24 }}
        >
          <div>
            <span className="section-kicker" style={{ color: site.accent }}>
              STUDI KASUS WEB {site.index} · {site.category}
            </span>
            <h1 className="hero-title" style={{ marginBottom: 10 }}>
              {site.title}
            </h1>
            <p className="hero-desc">{site.summary}</p>
          </div>
        </TerminalRenderBox>

        <div className="metrics-grid" style={{ marginBottom: 28 }}>
          {site.metrics.map((m, idx) => (
            <DetailMetricCard
              key={m.label}
              metric={m}
              index={idx}
              accent={site.accent}
              ready={ready}
            />
          ))}
        </div>

        <div className="detail-highlights-card">
          <div style={{ opacity: highlightsTerm.isDone ? 1 : 0, transition: 'opacity 0.2s ease' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 12 }}>
              Poin Utama Perancangan UI/UX
            </h2>
            <ul style={{ paddingLeft: 20, display: 'grid', gap: 10, color: 'var(--text-muted)' }}>
              {site.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -8 }}
                  animate={highlightsTerm.isDone ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                  transition={{ duration: 0.26, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  {h}
                </motion.li>
              ))}
            </ul>
          </div>

          <AnimatePresence>
            {!highlightsTerm.isDone && (
              <TerminalCurtain
                key="detail-highlights-curtain"
                phase={highlightsTerm.phase}
                pct={highlightsTerm.pct}
                accent="#52C4A0"
                label="detail::highlights"
                logs={[
                  'compiling UX design highlights...',
                  `mounting ${site.highlights.length} insights [OK]`
                ]}
              />
            )}
          </AnimatePresence>
        </div>

        <div className="live-preview-shell">
          <div style={{ opacity: previewTerm.isDone ? 1 : 0, transition: 'opacity 0.2s ease' }}>
            <div className="preview-toolbar">
              <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                LIVE PREVIEW · {site.displayUrl}
              </strong>
              <div className="viewport-controls">
                {DETAIL_VIEWPORTS.map(({ id, label, Icon }) => {
                  const active = vp === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`vp-btn ${active ? 'is-active' : ''}`}
                      onClick={() => setVp(id)}
                    >
                      {active && (
                        <motion.span
                          layoutId="detailViewportBg"
                          className="vp-btn-bg"
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        />
                      )}
                      <span className="vp-btn-content">
                        <Icon size={13} /> {label}
                      </span>
                    </button>
                  );
                })}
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

          <AnimatePresence>
            {!previewTerm.isDone && (
              <TerminalCurtain
                key="detail-preview-curtain"
                phase={previewTerm.phase}
                pct={previewTerm.pct}
                accent={site.accent}
                label="detail::live-preview"
                logs={[
                  `booting ${site.displayUrl}...`,
                  'attaching viewport switcher [Desktop | Tablet | Mobile]',
                  'sandbox frame ready [OK]'
                ]}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
