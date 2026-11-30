import React, { useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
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
  const [loaderMounted, setLoaderMounted] = useState(true);
  const [pageReady, setPageReady] = useState(false);
  const [visitKey, setVisitKey] = useState(0);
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
      setVisitKey((k) => k + 1);
      setPageReady(true);
      window.scrollTo(0, 0);
      return;
    }

    wipeLockRef.current = true;
    setWipePhase('covering');

    // #092: Enter over 0.48s -> brief cover beat -> uncover over 0.62s while terminal blocks render visibly
    window.setTimeout(() => {
      setPageReady(false);
      setView(targetView);
      setVisitKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setWipePhase('uncovering');

      window.setTimeout(() => {
        setPageReady(true);
      }, 210);

      window.setTimeout(() => {
        setWipePhase('idle');
        wipeLockRef.current = false;
      }, 620);
    }, 500);
  }

  const activeDetailSite = portfolio.websites.find((w) => w.id === view);

  return (
    <MotionConfig reducedMotion="user">
      {loaderMounted && (
        <LoadingScreen
          onRevealStart={() => setPageReady(true)}
          onDone={() => {
            setPageReady(true);
            setLoaderMounted(false);
          }}
        />
      )}

      {view !== 'home' && <motion.div className="scroll-progress-bar" style={{ scaleX }} />}
      <PageTransitionWipe phase={wipePhase} />

      <HideOnScrollHeader
        activeView={view}
        onNavigate={(nextView) => runPageTransition(nextView)}
        onOpenConfig={() => setConfigOpen(true)}
      />

      {view === 'home' && (
        <main>
          <HeroSection
            key={`home-${visitKey}`}
            portfolio={portfolio}
            ready={pageReady}
            onNavigate={(nextView) => runPageTransition(nextView)}
          />
        </main>
      )}

      {view === 'works' && (
        <main>
          <WebsiteAndProposalSection
            key={`works-${visitKey}`}
            websites={portfolio.websites}
            documents={portfolio.documents}
            ready={pageReady}
            onOpenDetail={(webId) => runPageTransition(webId)}
            onOpenConfig={() => setConfigOpen(true)}
            onNavigate={(nextView) => runPageTransition(nextView)}
          />
        </main>
      )}

      {view === 'team' && (
        <main>
          <TeamSplitScroll
            key={`team-${visitKey}`}
            members={portfolio.members}
            ready={pageReady}
            onOpenConfig={() => setConfigOpen(true)}
          />
        </main>
      )}

      {(view === 'web-01' || view === 'web-02') && (
        <DetailView
          key={`detail-${view}-${visitKey}`}
          site={activeDetailSite}
          ready={pageReady}
          onBack={() => runPageTransition('works')}
        />
      )}

      <ConfigModal
        open={configOpen}
        portfolio={portfolio}
        onClose={() => setConfigOpen(false)}
        onSave={() => setPortfolio(loadPortfolioData())}
      />
    </MotionConfig>
  );
}
