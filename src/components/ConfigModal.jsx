import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Save, Upload, X } from 'lucide-react';
import { DEFAULT_PORTFOLIO, STORAGE_KEY } from '../data/portfolioData';

export function ConfigModal({ open, portfolio, onClose, onSave }) {
  const [membersDraft, setMembersDraft] = useState(portfolio.members);

  useEffect(() => {
    if (!open) return;
    setMembersDraft(portfolio.members.map((m) => ({ ...m })));
  }, [open, portfolio]);

  function updateMember(idx, field, value) {
    setMembersDraft((prev) => prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m)));
  }

  function handlePhotoUpload(idx, file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateMember(idx, 'photoUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      members: membersDraft.map((m) => ({
        name: m.name,
        nim: m.nim,
        role: m.role,
        photoUrl: m.photoUrl
      }))
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    onSave();
    onClose();
  }

  function handleReset() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('kelompok6_uiux_team_v4');
    localStorage.removeItem('kelompok6_uiux_portfolio_links_v3');
    setMembersDraft(DEFAULT_PORTFOLIO.members.map((m) => ({ ...m })));
    onSave();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <span className="section-kicker" style={{ marginBottom: 4 }}>DATA ANGGOTA KELOMPOK 6</span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22 }}>
                  Edit Profil 4 Anggota Tim
                </h2>
              </div>
              <button type="button" className="btn btn-outline" onClick={onClose} aria-label="Tutup modal">
                <X size={16} />
              </button>
            </div>

            <form className="form-grid" onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gap: 12 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--acc-amber)' }}>
                  4 ORANG ANGGOTA KELOMPOK 6 (NAMA, NIM &amp; FOTO)
                </span>
                {membersDraft.map((m, i) => (
                  <div
                    key={`mem-edit-${i}`}
                    style={{
                      backgroundColor: 'var(--bg-black)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      padding: 12,
                      display: 'grid',
                      gap: 8
                    }}
                  >
                    <div className="member-edit-row">
                      <div className="field-group">
                        <label>Nama Anggota 0{i + 1}</label>
                        <input
                          className="field-input"
                          value={m.name}
                          onChange={(e) => updateMember(i, 'name', e.target.value)}
                        />
                      </div>
                      <div className="field-group">
                        <label>NIM Anggota 0{i + 1}</label>
                        <input
                          className="field-input"
                          value={m.nim}
                          onChange={(e) => updateMember(i, 'nim', e.target.value)}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <input
                        className="field-input"
                        style={{ flex: 1 }}
                        placeholder="URL Foto (https://...) atau upload file"
                        value={m.photoUrl}
                        onChange={(e) => updateMember(i, 'photoUrl', e.target.value)}
                      />
                      <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                        <Upload size={13} /> Upload Foto
                        <input
                          type="file"
                          accept="image/*"
                          style={{ display: 'none' }}
                          onChange={(e) => handlePhotoUpload(i, e.target.files?.[0])}
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
                <button type="button" className="btn btn-outline" onClick={handleReset}>
                  <RotateCcw size={14} /> Reset Default
                </button>
                <button type="submit" className="btn btn-primary">
                  <Save size={14} /> Simpan Perubahan
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
