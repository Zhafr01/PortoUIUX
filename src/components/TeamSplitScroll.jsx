import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUp, Camera, Edit3 } from 'lucide-react';

// Motion Prompt #244 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#244
// Page 3: Sticky Split-Scroll ("stay disitu" saat discroll!)
// Left Column = Foto Anggota (moves UP: (i - s) * 100%)
// Right Column = Nama, NIM, & Peran (moves DOWN: (s - i) * 100%)
function MemberPhotoPanel({ member, index, s, ready }) {
  const y = useTransform(s, (val) => `${(index - val) * 100}%`);

  return (
    <motion.div className="split-panel split-panel-photo" style={{ y }}>
      <motion.div
        className="photo-frame"
        style={{ borderColor: member.accent }}
        initial={index === 0 ? { opacity: 0, scale: 0.82 } : false}
        animate={index === 0 ? (ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.82 }) : false}
        transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.24 }}
      >
        <div className="photo-frame-top">
          <span style={{ color: member.accent }}>ANGGOTA {member.code}</span>
          <span>KELOMPOK 06 · UI/UX</span>
        </div>

        {/* Camera Iris Shutter opening deliberately on entry */}
        <motion.div
          className="photo-box"
          initial={index === 0 ? { clipPath: 'inset(46% 46% 46% 46%)' } : false}
          animate={
            index === 0
              ? (ready ? { clipPath: 'inset(0% 0% 0% 0%)' } : { clipPath: 'inset(46% 46% 46% 46%)' })
              : false
          }
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.52 }}
        >
          {member.photoUrl ? (
            <img src={member.photoUrl} alt={member.name} className="member-photo-img" />
          ) : (
            <div className="member-avatar-placeholder" aria-label={`Placeholder foto ${member.name}`}>
              <svg viewBox="0 0 240 260" width="190" height="206" aria-hidden="true">
                <rect x="0" y="0" width="240" height="260" rx="16" fill="#0B0B0F" />
                <circle cx="120" cy="92" r="42" fill={member.accent} />
                <path
                  d="M44 240 C44 176 80 150 120 150 C160 150 196 176 196 240 Z"
                  fill="#1E1E28"
                  stroke={member.accent}
                  strokeWidth="4"
                />
                <text
                  x="120"
                  y="102"
                  textAnchor="middle"
                  fill="#070709"
                  fontSize="28"
                  fontWeight="800"
                  fontFamily="monospace"
                >
                  {member.code}
                </text>
              </svg>
              <span className="avatar-hint">
                <Camera size={13} /> Belum ada foto. Klik &quot;Atur Link &amp; Tim&quot;
              </span>
            </div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function MemberInfoPanel({ member, index, s, onOpenConfig, ready }) {
  const y = useTransform(s, (val) => `${(val - index) * 100}%`);
  const cardRef = useRef(null);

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
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <div className="spotlight-lit" aria-hidden="true">
          <div className="spotlight-inner-ring" />
        </div>

        <div className="spotlight-content" style={{ gap: 16 }}>
          <motion.span
            className="role-pill"
            style={{ color: member.accent, borderColor: member.accent }}
            initial={index === 0 ? { opacity: 0, x: 48 } : false}
            animate={index === 0 ? (ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 48 }) : false}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
          >
            MEMBER {member.code} / 04
          </motion.span>

          <motion.div
            initial={index === 0 ? { opacity: 0, x: 56 } : false}
            animate={index === 0 ? (ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 56 }) : false}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1], delay: 0.56 }}
          >
            <span className="member-nim-badge" style={{ backgroundColor: member.accent, color: '#070709' }}>
              NIM · {member.nim}
            </span>
          </motion.div>

          <motion.h3
            className="member-name-display"
            initial={index === 0 ? { opacity: 0, y: 32 } : false}
            animate={index === 0 ? (ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }) : false}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: 0.66 }}
          >
            {member.name}
          </motion.h3>

          <strong style={{ fontSize: 16, color: member.accent }}>{member.role}</strong>

          <p style={{ color: 'var(--text-muted)', fontSize: 15, maxWidth: '42ch' }}>
            {member.focus}
          </p>

          <div style={{ marginTop: 'auto', paddingTop: 12 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={onOpenConfig}>
              <Edit3 size={13} /> Edit Nama, NIM & Foto
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function TeamSplitScroll({ members, onOpenConfig, ready = true }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dir, setDir] = useState(0);
  const prevSRef = useRef(0);

  const count = members.length;

  // True sticky scroll progress across the 4-member track
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.0005
  });

  const s = useTransform(smoothProgress, [0, 1], [0, Math.max(0, count - 1)]);

  useMotionValueEvent(s, 'change', (latest) => {
    const rounded = Math.round(latest);
    if (rounded !== activeIndex) {
      setActiveIndex(rounded);
    }
    const delta = latest - prevSRef.current;
    if (Math.abs(delta) > 0.004) {
      setDir(delta > 0 ? 1 : -1);
    } else if (Math.abs(latest - rounded) < 0.03) {
      setDir(0);
    }
    prevSRef.current = latest;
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
        {/* Top bar: stamps down slowly from top edge */}
        <motion.div
          className="team-sticky-topbar"
          initial={{ opacity: 0, y: -72 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -72 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
        >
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
        </motion.div>

        {/* 2-Column Full Opposite Mechanical Split Entry */}
        <div className="team-split-viewport">
          {/* Left Column: Foto slides UP from 105% bottom edge */}
          <motion.div
            className="team-split-col team-split-col-left"
            initial={{ y: '105%' }}
            animate={ready ? { y: '0%' } : { y: '105%' }}
            transition={{ duration: 1.04, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          >
            {members.map((member, i) => (
              <MemberPhotoPanel key={`photo-${member.code}`} member={member} index={i} s={s} ready={ready} />
            ))}
          </motion.div>

          {/* Right Column: Nama + NIM drops DOWN from -105% top edge */}
          <motion.div
            className="team-split-col team-split-col-right"
            initial={{ y: '-105%' }}
            animate={ready ? { y: '0%' } : { y: '-105%' }}
            transition={{ duration: 1.04, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          >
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
          </motion.div>

          {/* White Center Laser Divider shoots down vertically */}
          <motion.div
            className="ms-divider"
            aria-label="Pilih Anggota Tim"
            initial={{ scaleY: 0 }}
            animate={ready ? { scaleY: 1 } : { scaleY: 0 }}
            style={{ transformOrigin: 'top center' }}
            transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
          >
            {members.map((member, i) => (
              <button
                key={`ms-dot-${member.code}`}
                type="button"
                className={`ms-dot ${activeIndex === i ? 'is-active' : ''}`}
                onClick={() => scrollToMember(i)}
                title={`${member.name} (${member.nim})`}
              />
            ))}
          </motion.div>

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
