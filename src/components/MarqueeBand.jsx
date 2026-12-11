import React from 'react';

// Motion Prompt #094 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#094
// 3D tilted kinetic ribbon passing cleanly through a centered solid "KELOMPOK 6" 3D gate.
const WORDS = [
  'KELOMPOK 06',
  'INDUSTRI · WISATA BATU',
  'PENDIDIKAN · EKONLAB',
  '2 UI WEBSITES',
  '2 PROPOSALS',
  'SIXTH SENSES'
];

export function MarqueeBand() {
  return (
    <div className="marquee-3d-stage" aria-label="Pita 3D Kelompok 6">
      {/* Main 3D tilted marquee ribbon */}
      <div className="marquee-ribbon-3d">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={`m-${dup}`} aria-hidden={dup === 1}>
              {WORDS.map((word) => (
                <span className="marquee-item marquee-item-3d" key={`${dup}-${word}`}>
                  <span>{word}</span>
                  <span className="marquee-dot" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Centered solid 3D gate ("KELOMPOK 6") occluding the ribbon cleanly */}
      <div className="portal-pillar-front" aria-hidden="true">
        <span className="portal-code">KELOMPOK 6</span>
        <span className="portal-sub">SIXTH SENSES</span>
      </div>
    </div>
  );
}
