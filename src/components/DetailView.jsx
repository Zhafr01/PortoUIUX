import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, Monitor, Smartphone, Tablet } from 'lucide-react';
import { ScaledPreviewFrame } from './ScaledPreviewFrame';
import { TerminalCurtain, TerminalRenderBox, useTerminalRender } from './TerminalRenderBox';

function DetailMetricCard({ metric, index, accent, ready }) {
  const term = useTerminalRender({
    ready,
    delay: 540 + index * 220,
    duration: 1050,
  });

  return (
    <div className="spotlight-card" style={{ minHeight: 110 }}>
      <div style={{ opacity: term.isDone ? 1 : 0, transition: 'opacity 0.22s ease' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
          {metric.label}
        </span>
        <strong style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: accent, display: 'block', marginTop: 8 }}>
          {metric.value}
        </strong>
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
    </div>
  );
}

// Opened via #092 Page Transition left-to-right wipe
export function DetailView({ site, onBack, ready = true }) {
  const [vp, setVp] = useState('desktop');
  const highlightsTerm = useTerminalRender({ ready, delay: 1160, duration: 1180 });
  const previewTerm = useTerminalRender({ ready, delay: 1420, duration: 1360 });

  if (!site) return null;

  return (
    <main className="detail-main">
      <div className="container container-wide">
        <TerminalRenderBox
          ready={ready}
          delay={60}
          duration={860}
          compact
          accent="#2F6BEB"
          label="detail::nav"
          logs={['binding return route & live url...']}
          style={{ marginBottom: 24 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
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
          </div>
        </TerminalRenderBox>

        <TerminalRenderBox
          ready={ready}
          delay={280}
          duration={1140}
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
          <div style={{ opacity: highlightsTerm.isDone ? 1 : 0, transition: 'opacity 0.24s ease' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 12 }}>
              Poin Utama Perancangan UI/UX
            </h2>
            <ul style={{ paddingLeft: 20, display: 'grid', gap: 8, color: 'var(--text-muted)' }}>
              {site.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <AnimatePresence>
            {!highlightsTerm.isDone && (
              <TerminalCurtain
                key="detail-highlights-curtain"
                phase={highlightsTerm.phase}
                pct={highlightsTerm.pct}
                accent="#2EDBA8"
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
          <div style={{ opacity: previewTerm.isDone ? 1 : 0, transition: 'opacity 0.24s ease' }}>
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

          <AnimatePresence>
            {!previewTerm.isDone && (
              <TerminalCurtain
                key="detail-preview-curtain"
                phase={previewTerm.phase}
                pct={previewTerm.pct}
                accent={site.accent}
                label={`detail::live-preview`}
                logs={[
                  `booting ${site.url}...`,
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
