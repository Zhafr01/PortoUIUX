import React, { useRef, useState } from 'react';
import { MotionConfig, motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { loadPortfolioData } from './data/portfolioData';
import { HideOnScrollHeader, PageTransitionWipe } from './components/MotionPrimitives';
import { HeroSection } from './components/HeroSection';
import { WebsiteAndProposalSection } from './components/WebsiteAndProposalSection';
import { TeamSplitScroll } from './components/TeamSplitScroll';
import { DetailView } from './components/DetailView';
import { ConfigModal } from './components/ConfigModal';
import { LoadingScreen } from './components/LoadingScreen';

export default function App() {
  const [portfolio, setPortfolio] = useState(() => loadPortfolioData());
  const [view, setView] = useState('home'); // 'home' | 'works' | 'team' | 'web-01' | 'web-02'
  const [wipePhase, setWipePhase] = useState('idle'); // 'idle' | 'covering' | 'uncovering'
  const [configOpen, setConfigOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const wipeLockRef = useRef(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  function runPageTransition(targetView) {
    if (targetView === view) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (wipeLockRef.current) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setView(targetView);
      window.scrollTo(0, 0);
      return;
    }

    wipeLockRef.current = true;
    setWipePhase('covering');

    // #092: Enter over 0.4s -> swap page while covered -> exit over 0.45s
    window.setTimeout(() => {
      setView(targetView);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setWipePhase('uncovering');

      window.setTimeout(() => {
        setWipePhase('idle');
        wipeLockRef.current = false;
      }, 470);
    }, 430);
  }

  const activeDetailSite = portfolio.websites.find((w) => w.id === view);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && <>
      {view !== 'home' && <motion.div className="scroll-progress-bar" style={{ scaleX }} />}
      <PageTransitionWipe phase={wipePhase} />

      <HideOnScrollHeader
        activeView={view}
        onNavigate={(nextView) => runPageTransition(nextView)}
        onOpenConfig={() => setConfigOpen(true)}
      />

      {view === 'home' && (
        <main>
          <HeroSection portfolio={portfolio} onNavigate={(nextView) => runPageTransition(nextView)} />
        </main>
      )}

      {view === 'works' && (
        <main>
          <WebsiteAndProposalSection
            websites={portfolio.websites}
            documents={portfolio.documents}
            onOpenDetail={(webId) => runPageTransition(webId)}
            onOpenConfig={() => setConfigOpen(true)}
            onNavigate={(nextView) => runPageTransition(nextView)}
          />
        </main>
      )}

      {view === 'team' && (
        <main>
          <TeamSplitScroll
            members={portfolio.members}
            onOpenConfig={() => setConfigOpen(true)}
          />
        </main>
      )}

      {(view === 'web-01' || view === 'web-02') && (
        <DetailView site={activeDetailSite} onBack={() => runPageTransition('works')} />
      )}

      {view === 'works' && (
        <footer className="site-footer">
          <div className="container container-wide footer-wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <span>
                <strong style={{ color: 'var(--text-main)' }}>Kelompok 6</strong> · Portofolio Mata Kuliah UI/UX
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                React + Framer Motion · 10 Motion Prompt Picks · Solid Black Theme (0 Gradients)
              </span>
            </div>

            <div className="footer-motion-chips">
              {portfolio.motionInventory.map((m) => (
                <span className="footer-chip" key={m.id} title={`${m.name}: ${m.placement}`}>
                  <strong style={{ color: 'var(--acc-coral)' }}>{m.id}</strong> {m.name}
                </span>
              ))}
            </div>
          </div>
        </footer>
      )}

      <ConfigModal
        open={configOpen}
        portfolio={portfolio}
        onClose={() => setConfigOpen(false)}
        onSave={() => setPortfolio(loadPortfolioData())}
      />
      </>}
    </MotionConfig>
  );
}
