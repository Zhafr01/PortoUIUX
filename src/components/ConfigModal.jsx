import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Save, Upload, X } from 'lucide-react';
import { DEFAULT_PORTFOLIO, STORAGE_KEY } from '../data/portfolioData';

export function ConfigModal({ open, portfolio, onClose, onSave }) {
  const [web1Title, setWeb1Title] = useState(portfolio.websites[0].title);
  const [web1Url, setWeb1Url] = useState(portfolio.websites[0].url);
  const [web2Title, setWeb2Title] = useState(portfolio.websites[1].title);
  const [web2Url, setWeb2Url] = useState(portfolio.websites[1].url);
  const [doc1Title, setDoc1Title] = useState(portfolio.documents[0].title);
  const [doc1Url, setDoc1Url] = useState(portfolio.documents[0].driveUrl);
  const [doc2Title, setDoc2Title] = useState(portfolio.documents[1].title);
  const [doc2Url, setDoc2Url] = useState(portfolio.documents[1].driveUrl);
  const [membersDraft, setMembersDraft] = useState(portfolio.members);

  useEffect(() => {
    if (!open) return;
    setWeb1Title(portfolio.websites[0].title);
    setWeb1Url(portfolio.websites[0].url);
    setWeb2Title(portfolio.websites[1].title);
    setWeb2Url(portfolio.websites[1].url);
    setDoc1Title(portfolio.documents[0].title);
    setDoc1Url(portfolio.documents[0].driveUrl);
    setDoc2Title(portfolio.documents[1].title);
    setDoc2Url(portfolio.documents[1].driveUrl);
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
      websites: [
        { title: web1Title, url: web1Url },
        { title: web2Title, url: web2Url }
      ],
      documents: [
        { title: doc1Title, driveUrl: doc1Url },
        { title: doc2Title, driveUrl: doc2Url }
      ],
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
    setWeb1Title(DEFAULT_PORTFOLIO.websites[0].title);
    setWeb1Url(DEFAULT_PORTFOLIO.websites[0].url);
    setWeb2Title(DEFAULT_PORTFOLIO.websites[1].title);
    setWeb2Url(DEFAULT_PORTFOLIO.websites[1].url);
    setDoc1Title(DEFAULT_PORTFOLIO.documents[0].title);
    setDoc1Url(DEFAULT_PORTFOLIO.documents[0].driveUrl);
    setDoc2Title(DEFAULT_PORTFOLIO.documents[1].title);
    setDoc2Url(DEFAULT_PORTFOLIO.documents[1].driveUrl);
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
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span className="section-kicker" style={{ marginBottom: 4 }}>KONFIGURASI PORTOFOLIO</span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22 }}>
                  Atur Link 2 Website, Proposal Drive & Tim
                </h2>
              </div>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                <X size={16} />
              </button>
            </div>

            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="field-group">
                <label>Judul UI Website 01</label>
                <input className="field-input" value={web1Title} onChange={(e) => setWeb1Title(e.target.value)} />
              </div>
              <div className="field-group">
                <label>URL UI Website 01</label>
                <input className="field-input" value={web1Url} onChange={(e) => setWeb1Url(e.target.value)} />
              </div>

              <div className="field-group">
                <label>Judul Proposal 01 (Google Drive)</label>
                <input className="field-input" value={doc1Title} onChange={(e) => setDoc1Title(e.target.value)} />
              </div>
              <div className="field-group">
                <label>Link Google Drive Proposal 01</label>
                <input
                  className="field-input"
                  placeholder="https://drive.google.com/file/d/.../view"
                  value={doc1Url}
                  onChange={(e) => setDoc1Url(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label>Judul UI Website 02</label>
                <input className="field-input" value={web2Title} onChange={(e) => setWeb2Title(e.target.value)} />
              </div>
              <div className="field-group">
                <label>URL UI Website 02</label>
                <input className="field-input" value={web2Url} onChange={(e) => setWeb2Url(e.target.value)} />
              </div>

              <div className="field-group">
                <label>Judul Proposal 02 (Google Drive)</label>
                <input className="field-input" value={doc2Title} onChange={(e) => setDoc2Title(e.target.value)} />
              </div>
              <div className="field-group">
                <label>Link Google Drive Proposal 02</label>
                <input
                  className="field-input"
                  placeholder="https://drive.google.com/file/d/.../view"
                  value={doc2Url}
                  onChange={(e) => setDoc2Url(e.target.value)}
                />
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'grid', gap: 12 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#FFC83D' }}>
                  4 ORANG ANGGOTA KELOMPOK 6 (NAMA, NIM &amp; FOTO)
                </span>
                {membersDraft.map((m, i) => (
                  <div
                    key={`mem-edit-${i}`}
                    style={{
                      backgroundColor: 'var(--bg-black)',
                      border: '1px solid var(--border)',
                      borderRadius: 8,
                      padding: 12,
                      display: 'grid',
                      gap: 8
                    }}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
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
