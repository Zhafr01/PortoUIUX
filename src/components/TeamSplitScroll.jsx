import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUp, Camera, Edit3 } from 'lucide-react';
import { TerminalCurtain, TerminalRenderBox, useTerminalRender } from './TerminalRenderBox';

// Motion Prompt #244 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#244
// Page 3: Sticky Split-Scroll + Snappy Per-Element Terminal Renderer on entry
function MemberPhotoPanel({ member, index, s, ready }) {
  const y = useTransform(s, (val) => `${(index - val) * 100}%`);
  const term = useTerminalRender({
    ready: index === 0 ? ready : true,
    delay: index === 0 ? 100 : 0,
    duration: index === 0 ? 400 : 0,
  });
  const showOverlay = index === 0 && !term.isDone;

  return (
    <motion.div className="split-panel split-panel-photo" style={{ y }}>
      <motion.div
        className="photo-frame"
        style={{ borderColor: member.accent }}
        whileHover={{ y: -3 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'inherit',
            height: '100%',
            opacity: showOverlay ? 0 : 1,
            transition: 'opacity 0.2s ease',
          }}
        >
          <div className="photo-frame-top">
            <span style={{ color: member.accent }}>ANGGOTA {member.code}</span>
            <span>KELOMPOK 06 · UI/UX</span>
          </div>

          <div className="photo-box">
            {member.photoUrl ? (
              <img
                src={member.photoUrl}
                alt={member.name}
                className="member-photo-img"
                style={{ objectPosition: member.photoPosition || 'center 20%' }}
              />
            ) : (
              <div className="member-avatar-placeholder" aria-label={`Placeholder foto ${member.name}`}>
                <svg viewBox="0 0 240 260" width="190" height="206" aria-hidden="true">
                  <rect x="0" y="0" width="240" height="260" rx="16" fill="#14171E" />
                  <circle cx="120" cy="92" r="42" fill={member.accent} />
                  <path
                    d="M44 240 C44 176 80 150 120 150 C160 150 196 176 196 240 Z"
                    fill="#20242E"
                    stroke={member.accent}
                    strokeWidth="3.5"
                  />
                  <text
                    x="120"
                    y="102"
                    textAnchor="middle"
                    fill="#111318"
                    fontSize="28"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    {member.code}
                  </text>
                </svg>
                <span className="avatar-hint">
                  <Camera size={13} /> Belum ada foto. Klik &quot;Edit Tim&quot;
                </span>
              </div>
            )}
          </div>
        </div>

        <AnimatePresence>
          {showOverlay && (
            <TerminalCurtain
              key={`portrait-curtain-${member.code}`}
              phase={term.phase}
              pct={term.pct}
              accent={member.accent}
              label={`member-${member.code}::portrait`}
              logs={[
                `resolving portrait slot #${member.code}...`,
                'rendering avatar frame [OK]'
              ]}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function MemberInfoPanel({ member, index, s, onOpenConfig, ready }) {
  const y = useTransform(s, (val) => `${(val - index) * 100}%`);
  const cardRef = useRef(null);
  const term = useTerminalRender({
    ready: index === 0 ? ready : true,
    delay: index === 0 ? 180 : 0,
    duration: index === 0 ? 440 : 0,
  });
  const showOverlay = index === 0 && !term.isDone;

  // #154 Spotlight hover inside member bio card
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
    el.style.setProperty('--mx', '-260px');
    el.style.setProperty('--my', '-260px');
  }

  return (
    <motion.div className="split-panel split-panel-info" style={{ y }}>
      <div
        ref={cardRef}
        className="spotlight-card member-info-card"
        style={{ '--card-accent': member.accent }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <div
          style={{
            opacity: showOverlay ? 0 : 1,
            transition: 'opacity 0.2s ease',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div className="spotlight-lit" aria-hidden="true">
            <div className="spotlight-inner-ring" />
          </div>

          <div className="spotlight-content" style={{ gap: 16 }}>
            <span className="role-pill" style={{ color: member.accent, borderColor: member.accent }}>
              MEMBER {member.code} / 04
            </span>

            <div>
              <span className="member-nim-badge" style={{ backgroundColor: member.accent, color: '#111318' }}>
                NIM · {member.nim}
              </span>
            </div>

            <h3 className="member-name-display">{member.name}</h3>

            <strong style={{ fontSize: 16, color: member.accent }}>{member.role}</strong>

            <p style={{ color: 'var(--text-muted)', fontSize: 15, maxWidth: '42ch', lineHeight: 1.65 }}>
              {member.focus}
            </p>

            <div style={{ marginTop: 'auto', paddingTop: 12 }}>
              <motion.button
                type="button"
                className="btn btn-outline btn-sm"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenConfig}
              >
                <Edit3 size={13} /> Edit Nama, NIM &amp; Foto
              </motion.button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showOverlay && (
            <TerminalCurtain
              key={`profile-curtain-${member.code}`}
              phase={term.phase}
              pct={term.pct}
              accent={member.accent}
              label={`member-${member.code}::profile`}
              logs={[
                `fetching NIM · ${member.nim}...`,
                `hydrating ${member.role}`,
                'attaching spotlight sensor [OK]'
              ]}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function TeamSplitScroll({ members, onOpenConfig, ready = true }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dir, setDir] = useState(0);
  const prevSRoundedRef = useRef(0);

  const count = members.length;
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.0005
  });

  const s = useTransform(smoothProgress, [0, 1], [0, Math.max(0, count - 1)]);

  useMotionValueEvent(s, 'change', (latest) => {
    const rounded = Math.round(latest);
    if (rounded !== activeIndex) {
      setActiveIndex(rounded);
    }
    const delta = latest - prevSRoundedRef.current;
    if (Math.abs(delta) > 0.01) {
      setDir(delta > 0 ? 1 : -1);
      prevSRoundedRef.current = latest;
    }
  });

  function scrollToMember(idx) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(count - 1, idx));
    const rect = track.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetY = trackTop + (clamped / Math.max(1, count - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  return (
    <section
      ref={trackRef}
      className="team-split-track"
      style={{ height: `${count * 95}vh` }}
      aria-label="Anggota Tim Kelompok 6"
    >
      <div className="team-split-sticky">
        {/* Top bar inside sticky viewport */}
        <div className="team-sticky-topbar">
          <TerminalRenderBox
            ready={ready}
            delay={0}
            duration={300}
            compact
            accent="#E07A5F"
            label="team::sticky-topbar"
            logs={['binding sticky split-scroll #244 controls [01/04]...']}
            style={{ width: '100%' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', width: '100%' }}>
              <div>
                <span className="section-kicker" style={{ marginBottom: 2 }}>
                  KELOMPOK 6 · #244 STICKY SPLIT-SCROLL
                </span>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22 }}>
                  4 Orang Anggota Tim (Foto · Nama · NIM)
                </h1>
              </div>

              <div className="team-topbar-controls">
                <div className="team-mobile-dots" aria-label="Pilih Anggota">
                  {members.map((member, i) => (
                    <button
                      key={`top-dot-${member.code}`}
                      type="button"
                      className={`ms-dot ${activeIndex === i ? 'is-active' : ''}`}
                      onClick={() => scrollToMember(i)}
                      title={`${member.name} (${member.nim})`}
                    />
                  ))}
                </div>

                <span className="team-counter-label">
                  ANGGOTA {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => scrollToMember(activeIndex - 1)}
                  disabled={activeIndex === 0}
                >
                  <ArrowUp size={13} /> <span className="btn-label-text">Prev</span>
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => scrollToMember(activeIndex + 1)}
                  disabled={activeIndex === count - 1}
                >
                  <span className="btn-label-text">Next</span> <ArrowDown size={13} />
                </button>
              </div>
            </div>
          </TerminalRenderBox>
        </div>

        {/* 2-Column Opposite-Direction Split Viewport */}
        <div className="team-split-viewport">
          {/* Left Column: Foto (slides UP) */}
          <div className="team-split-col team-split-col-left">
            {members.map((member, i) => (
              <MemberPhotoPanel key={`photo-${member.code}`} member={member} index={i} s={s} ready={ready} />
            ))}
          </div>

          {/* Right Column: Nama + NIM (slides DOWN) */}
          <div className="team-split-col team-split-col-right">
            {members.map((member, i) => (
              <MemberInfoPanel
                key={`info-${member.code}`}
                member={member}
                index={i}
                s={s}
                ready={ready}
                onOpenConfig={onOpenConfig}
              />
            ))}
          </div>

          {/* Center Divider + Interactive Dots */}
          <div className="ms-divider" aria-label="Pilih Anggota Tim">
            {members.map((member, i) => (
              <button
                key={`ms-dot-${member.code}`}
                type="button"
                className={`ms-dot ${activeIndex === i ? 'is-active' : ''}`}
                onClick={() => scrollToMember(i)}
                title={`${member.name} (${member.nim})`}
              />
            ))}
          </div>

          {/* Opposite directional arrows while scrolling */}
          {dir !== 0 && (
            <div className="ms-arrows" aria-hidden="true">
              <span className="ms-arrow-pill">{dir > 0 ? '↑' : '↓'}</span>
              <span className="ms-arrow-pill">{dir > 0 ? '↓' : '↑'}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
