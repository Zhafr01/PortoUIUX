import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

// Motion Prompt #156 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#156
export function TextRollLink({ label, href, onClick, isActive = false, className = '', asSpan = false }) {
  const chars = [...label];
  const content = (
    <>
      {chars.map((ch, idx) => (
        <span
          className="text-roll-char"
          key={`${ch}-${idx}`}
          style={{ '--char-i': idx }}
          aria-hidden="true"
        >
          <span className="roll-top">{ch === ' ' ? '\u00A0' : ch}</span>
          <span className="roll-bottom">{ch === ' ' ? '\u00A0' : ch}</span>
        </span>
      ))}
      <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)' }}>
        {label}
      </span>
    </>
  );

  if (asSpan) {
    return (
      <span className={`text-roll ${isActive ? 'is-active' : ''} ${className}`}>
        {content}
      </span>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`text-roll ${isActive ? 'is-active' : ''} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-roll ${isActive ? 'is-active' : ''} ${className}`}
    >
      {content}
    </button>
  );
}

// Motion Prompt #129 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#129
const SCRAMBLE_GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&@?';

function hash01(n) {
  let x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

export function TextScramble({ words = ['KELOMPOK 06', 'SIXTH SENSES'] }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [tick, setTick] = useState(0);
  const startRef = useRef(performance.now());
  const wordsKey = words.join('|');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    startRef.current = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = (performance.now() - startRef.current) / 1000;
      if (elapsed >= 4.2) {
        startRef.current = performance.now();
        setWordIndex((prev) => (prev + 1) % words.length);
      }
      setTick((t) => t + 1);
    }, 62); // ~76 ticks per 4.7s from #129 spec

    return () => window.clearInterval(timer);
  }, [wordsKey, words.length]);

  const target = words[wordIndex] || words[0];
  const elapsed = (performance.now() - startRef.current) / 1000;
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const chars = [...target];

  return (
    <div
      className="scramble-box"
      onClick={() => {
        startRef.current = performance.now();
        setWordIndex((prev) => (prev + 1) % words.length);
        setTick((t) => t + 1);
      }}
      title="Klik untuk decode ulang (#129 Text Scramble)"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          startRef.current = performance.now();
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }}
    >
      <div className="scramble-row" aria-label={target}>
        {chars.map((ch, i) => {
          if (ch === ' ') {
            return <span key={`sp-${i}`} style={{ width: 12 }} />;
          }

          const lockTime = 0.25 + i * 0.12;
          const unlockTime = 3.2 + (chars.length - 1 - i) * 0.05;
          const locked = reduced || (elapsed >= lockTime && elapsed < unlockTime);
          const age = elapsed - lockTime;
          const isNext = !locked && elapsed < lockTime && (i === 0 || elapsed >= 0.25 + (i - 1) * 0.12);

          let displayChar = ch;
          let color = '#2EDBA8';
          let scale = 1;
          let opacity = 0.75;

          if (locked) {
            displayChar = ch;
            color = !reduced && age < 0.22 ? '#FFC83D' : '#F4F4F6';
            scale = reduced ? 1 : 1 + 0.2 * Math.exp(-Math.max(0, age) * 14);
            opacity = 1;
          } else {
            const idx = Math.floor(hash01(tick * 131 + i * 977 + wordIndex * 31) * SCRAMBLE_GLYPHS.length);
            displayChar = SCRAMBLE_GLYPHS[idx];
          }

          return (
            <span className="scramble-slot" key={`slot-${i}`}>
              <span
                className="scramble-char"
                style={{
                  color,
                  opacity,
                  transform: `scale(${scale.toFixed(3)})`
                }}
              >
                {displayChar}
              </span>
              <span
                className={`scramble-bar ${locked ? 'is-locked' : isNext ? 'is-next' : ''}`}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}

// Motion Prompt #149 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#149
export function HideOnScrollHeader({ onNavigate, onOpenConfig, activeView }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    lastYRef.current = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 6);
      if (mobileMenuOpen) {
        setHidden(false);
        lastYRef.current = y;
        return;
      }
      if (y < 34) {
        setHidden(false);
      } else if (y > lastYRef.current + 2) {
        setHidden(true);
      } else if (y < lastYRef.current - 2) {
        setHidden(false);
      }
      lastYRef.current = y;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileMenuOpen]);

  const isWorksActive = activeView === 'works' || activeView === 'web-01' || activeView === 'web-02';

  function handleNav(target) {
    setMobileMenuOpen(false);
    onNavigate(target);
  }

  return (
    <header className={`site-header ${hidden ? 'is-hidden' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container container-wide header-inner">
        <button
          type="button"
          className="brand-mark"
          onClick={() => handleNav('home')}
        >
          <span className="brand-cube">The Sixth</span>
          <span className="brand-subtitle">KELOMPOK 6 · UI/UX</span>
        </button>

        <nav className="header-nav" aria-label="Navigasi Utama">
          <TextRollLink
            label="Beranda"
            isActive={activeView === 'home'}
            onClick={() => handleNav('home')}
          />
          <TextRollLink
            label="Karya & Proposal"
            isActive={isWorksActive}
            onClick={() => handleNav('works')}
          />
          <TextRollLink
            label="Anggota Tim"
            isActive={activeView === 'team'}
            onClick={() => handleNav('team')}
          />
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline btn-sm header-config-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenConfig();
            }}
          >
            Atur Link &amp; Tim
          </button>

          <button
            type="button"
            className="btn btn-outline btn-sm mobile-menu-btn"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu navigasi"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="container container-wide mobile-nav-list">
              <button
                type="button"
                className={`mobile-nav-item ${activeView === 'home' ? 'is-active' : ''}`}
                onClick={() => handleNav('home')}
              >
                Beranda
              </button>
              <button
                type="button"
                className={`mobile-nav-item ${isWorksActive ? 'is-active' : ''}`}
                onClick={() => handleNav('works')}
              >
                Karya &amp; Proposal
              </button>
              <button
                type="button"
                className={`mobile-nav-item ${activeView === 'team' ? 'is-active' : ''}`}
                onClick={() => handleNav('team')}
              >
                Anggota Tim
              </button>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 4 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConfig();
                }}
              >
                Atur Link &amp; Tim
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// Motion Prompt #092 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#092
// Left-to-right viewport wipe: enters -100% -> 0% over 0.4s, swaps view while covered, exits 0% -> 100% over 0.45s.
export function PageTransitionWipe({ phase }) {
  return (
    <AnimatePresence>
      {phase !== 'idle' && (
        <motion.div
          className="page-wipe-overlay"
          initial={{ x: '-100%' }}
          animate={
            phase === 'covering'
              ? { x: '0%', transition: { duration: 0.48, ease: [0.645, 0.045, 0.355, 1] } }
              : { x: '100%', transition: { duration: 0.62, ease: [0.645, 0.045, 0.355, 1] } }
          }
          exit={{ x: '100%' }}
        >
          <div className="page-wipe-brand">
            <span className="page-wipe-tag">The Sixth</span>
            <span>KELOMPOK 6</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
