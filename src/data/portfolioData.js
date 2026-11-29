/**
 * Portfolio Configuration for Mata Kuliah UI/UX (The Sixth / Kelompok 6)
 * Format: 2 UI Websites + 2 Proposals (Google Drive) + 4 Anggota Tim
 */

export const STORAGE_KEY = 'kelompok6_uiux_portfolio_links_v3';

export const DEFAULT_PORTFOLIO = {
  course: 'Mata Kuliah UI/UX',
  group: 'The Sixth (Kelompok 6)',
  semester: '2026 · Studio Perancangan Antarmuka',
  tagline: '2 UI Website Akhir, 2 Dokumen Proposal Google Drive, dan 4 Anggota Kelompok 6.',
  members: [
    {
      code: '01',
      name: 'Anggota 01',
      nim: '2401010001',
      role: 'Lead UI & Design System',
      focus: 'Merancang sistem komponen modular, skala tipografi editorial, dan token warna solid tanpa gradien.',
      photoUrl: '',
      accent: '#FF5A2C'
    },
    {
      code: '02',
      name: 'Anggota 02',
      nim: '2401010002',
      role: 'UX Researcher',
      focus: 'Memimpin wawancara pengguna, penyusunan User Persona, Empathy Map, serta Information Architecture.',
      photoUrl: '',
      accent: '#2F6BEB'
    },
    {
      code: '03',
      name: 'Anggota 03',
      nim: '2401010003',
      role: 'Interaction Designer',
      focus: 'Mengembangkan alur prototipe interaktif, micro-interactions, dan sinkronisasi transisi halaman.',
      photoUrl: '',
      accent: '#2EDBA8'
    },
    {
      code: '04',
      name: 'Anggota 04',
      nim: '2401010004',
      role: 'Usability & Frontend',
      focus: 'Melakukan Usability Testing (SUS), validasi kontras aksesibilitas, dan integrasi live web preview.',
      photoUrl: '',
      accent: '#FFC83D'
    }
  ],
  websites: [
    {
      id: 'web-01',
      index: '01',
      title: 'KopiLoka: Digital Ordering UI',
      category: 'UI 01 · E-Commerce Web',
      year: '2026',
      role: 'UX Research · Design System · Responsive Web',
      accent: '#FF5A2C',
      url: './projects/web-01/index.html',
      displayUrl: 'kopiloka.kelompok6.uiux',
      isSampleLocal: true,
      summary:
        'Implementasi UI website pemesanan kopi spesialti dengan alur checkout 3 langkah dan hierarki visual hitam-coral solid.',
      metrics: [
        { label: 'Task Completion', value: '96%' },
        { label: 'Avg. Checkout', value: '24 dtk' },
        { label: 'SUS Score', value: '88 / 100' }
      ],
      highlights: [
        'Arsitektur informasi kategori minuman dengan filter cepat satu sentuhan.',
        'Kartu produk interaktif dengan ringkasan kustomisasi ukuran & tingkat gula.',
        'Hierarki visual hitam solid beraksen vermilion tanpa dekorasi berlebihan.'
      ],
      previewFront: {
        badge: 'UI AKHIR 01',
        headline: 'Menu & Express Pickup',
        blocks: ['Kopi Susu Gula Aren', 'Checkout 3 Langkah']
      },
      previewAlt: {
        badge: 'WIREFRAME 01',
        headline: 'Alur Pemesanan',
        blocks: ['Pilih → Kustomisasi', 'Ringkasan → Ambil']
      }
    },
    {
      id: 'web-02',
      index: '02',
      title: 'JalurKampus: Campus Mobility UI',
      category: 'UI 02 · Campus Utility',
      year: '2026',
      role: 'Information Architecture · Prototyping · Accessibility',
      accent: '#2F6BEB',
      url: './projects/web-02/index.html',
      displayUrl: 'jalurkampus.kelompok6.uiux',
      isSampleLocal: true,
      summary:
        'Implementasi UI platform jadwal shuttle kampus dan ketersediaan ruang belajar berbasis grid modular kontras tinggi.',
      metrics: [
        { label: 'Error Rate', value: '-64%' },
        { label: 'Findability', value: '94%' },
        { label: 'WCAG Contrast', value: 'AAA' }
      ],
      highlights: [
        'Jadwal real-time antar-halte dengan indikator kepadatan warna solid.',
        'Pencarian ruang diskusi kosong berdasarkan kapasitas dan lantai gedung.',
        'Struktur grid modular yang responsif di desktop maupun ponsel.'
      ],
      previewFront: {
        badge: 'UI AKHIR 02',
        headline: 'Shuttle & Ruang Belajar',
        blocks: ['Jadwal Shuttle Kampus', 'Status Ruang Kosong']
      },
      previewAlt: {
        badge: 'WIREFRAME 02',
        headline: 'Arsitektur Informasi',
        blocks: ['Rute Halte ↔ Interval', 'Filter Gedung & Kapasitas']
      }
    }
  ],
  documents: [
    {
      id: 'doc-01',
      index: 'PROPOSAL 01',
      pairedWebId: 'web-01',
      title: 'Proposal 01: KopiLoka (Google Drive)',
      docType: 'Proposal untuk UI 01',
      updated: 'November 2026',
      pages: 'Proposal 01',
      driveUrl: 'https://drive.google.com/drive/my-drive',
      localFallbackUrl: './docs/proposal-01.html',
      useCustomDriveUrl: false,
      summary: 'Proposal perancangan UI Website 01 (KopiLoka).'
    },
    {
      id: 'doc-02',
      index: 'PROPOSAL 02',
      pairedWebId: 'web-02',
      title: 'Proposal 02: JalurKampus (Google Drive)',
      docType: 'Proposal untuk UI 02',
      updated: 'November 2026',
      pages: 'Proposal 02',
      driveUrl: 'https://drive.google.com/drive/my-drive',
      localFallbackUrl: './docs/proposal-02.html',
      useCustomDriveUrl: false,
      summary: 'Proposal perancangan UI Website 02 (JalurKampus).'
    }
  ],
  motionInventory: [
    { id: '#260', name: 'Caustics', placement: 'Beranda Background Vector' },
    { id: '#129', name: 'Text scramble', placement: 'Beranda Dekoder Judul' },
    { id: '#096', name: 'Floating animation', placement: 'Beranda Badge 2 UI · 2 Proposal · 4 Orang' },
    { id: '#094', name: 'Marquee', placement: 'Beranda Pita 3D Menembus Gate Kelompok 6' },
    { id: '#155', name: 'Image swap on hover', placement: 'Karya Kartu Proyek (UI ↔ Wireframe)' },
    { id: '#154', name: 'Spotlight hover', placement: 'Karya & Tim Kartu Interaktif' },
    { id: '#092', name: 'Page transition', placement: 'Transisi Beranda / Karya / Tim / Detail' },
    { id: '#244', name: 'Multi-scroll (split scrolling)', placement: 'Tim Sticky Split-Scroll (Foto | Nama & NIM)' },
    { id: '#149', name: 'Hide-on-scroll header', placement: 'Navbar Utama Fixed' },
    { id: '#156', name: 'Text roll on hover', placement: 'Link Navigasi Navbar' }
  ]
};

/**
 * Converts a standard Google Drive / Docs / Slides / Sheets / Folder link
 * into an embeddable `/preview` or `embeddedfolderview` URL.
 */
export function parseDriveUrl(rawUrl, fallbackLocalUrl = '') {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) {
    return { embedUrl: fallbackLocalUrl, openUrl: 'https://drive.google.com', isGoogleDrive: false };
  }

  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) {
    const id = fileMatch[1];
    return {
      embedUrl: `https://drive.google.com/file/d/${id}/preview`,
      openUrl: trimmed,
      isGoogleDrive: true
    };
  }

  const openIdMatch = trimmed.match(/drive\.google\.com\/(?:open|uc)\?[^#]*\bid=([a-zA-Z0-9_-]+)/);
  if (openIdMatch) {
    const id = openIdMatch[1];
    return {
      embedUrl: `https://drive.google.com/file/d/${id}/preview`,
      openUrl: `https://drive.google.com/file/d/${id}/view`,
      isGoogleDrive: true
    };
  }

  const docsMatch = trimmed.match(
    /docs\.google\.com\/(document|presentation|spreadsheets)\/d\/([a-zA-Z0-9_-]+)/
  );
  if (docsMatch) {
    const [, kind, id] = docsMatch;
    return {
      embedUrl: `https://docs.google.com/${kind}/d/${id}/preview`,
      openUrl: trimmed,
      isGoogleDrive: true
    };
  }

  const folderMatch = trimmed.match(
    /drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([a-zA-Z0-9_-]+)/
  );
  if (folderMatch) {
    const id = folderMatch[1];
    return {
      embedUrl: `https://drive.google.com/embeddedfolderview?id=${id}#list`,
      openUrl: trimmed,
      isGoogleDrive: true
    };
  }

  if (/drive\.google\.com\/drive\/my-drive/i.test(trimmed)) {
    return {
      embedUrl: fallbackLocalUrl,
      openUrl: trimmed,
      isGoogleDrive: false
    };
  }

  return { embedUrl: trimmed, openUrl: trimmed, isGoogleDrive: /google\.com/.test(trimmed) };
}

export function loadPortfolioData() {
  const data = structuredClone(DEFAULT_PORTFOLIO);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return data;
    const saved = JSON.parse(raw);

    if (Array.isArray(saved.websites)) {
      data.websites.forEach((site, idx) => {
        const override = saved.websites[idx];
        if (override && typeof override.url === 'string' && override.url.trim()) {
          site.url = override.url.trim();
          site.displayUrl = site.url.replace(/^https?:\/\//, '').split('/')[0] || site.url;
          site.isSampleLocal = site.url.startsWith('./projects/');
          if (override.title?.trim()) site.title = override.title.trim();
        }
      });
    }

    if (Array.isArray(saved.documents)) {
      data.documents.forEach((doc, idx) => {
        const override = saved.documents[idx];
        if (override && typeof override.driveUrl === 'string' && override.driveUrl.trim()) {
          doc.driveUrl = override.driveUrl.trim();
          doc.useCustomDriveUrl = true;
          if (override.title?.trim()) doc.title = override.title.trim();
        }
      });
    }

    if (Array.isArray(saved.members)) {
      data.members.forEach((m, idx) => {
        const ov = saved.members[idx];
        if (!ov) return;
        if (ov.name?.trim()) m.name = ov.name.trim();
        if (ov.nim?.trim()) m.nim = ov.nim.trim();
        if (ov.role?.trim()) m.role = ov.role.trim();
        if (typeof ov.photoUrl === 'string') m.photoUrl = ov.photoUrl.trim();
      });
    }
  } catch {
    // Ignore storage corruption
  }
  return data;
}
