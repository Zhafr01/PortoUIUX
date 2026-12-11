/**
 * Portfolio Configuration for Mata Kuliah UI/UX (The Sixth / Kelompok 6)
 * Format: 2 UI Websites (Industri & Pendidikan) + 2 Proposals (Google Drive) + 4 Anggota Tim
 */

export const STORAGE_KEY = 'kelompok6_uiux_team_v5';

export const DEFAULT_PORTFOLIO = {
  course: 'Mata Kuliah UI/UX',
  group: 'The Sixth (Kelompok 6)',
  semester: '2026 · Studio Perancangan Antarmuka',
  tagline: '2 UI Website Akhir (Industri & Pendidikan), 2 Proposal Google Drive, dan 4 Anggota Kelompok 6.',
  members: [
    {
      code: '01',
      name: 'Muhammad Zhafier Ardine Yudhistira',
      nim: '240533608306',
      role: 'Lead UI & Design System',
      focus: 'Merancang sistem komponen modular, skala tipografi editorial, dan token warna solid tanpa gradien.',
      photoUrl: './team/member-01.jpg',
      photoPosition: '50% 8%',
      accent: '#E07A5F'
    },
    {
      code: '02',
      name: 'Syarifatus Sholihah',
      nim: '240533602750',
      role: 'UX Researcher',
      focus: 'Memimpin wawancara pengguna, penyusunan User Persona, Empathy Map, serta Information Architecture.',
      photoUrl: './team/member-02.jpg',
      photoPosition: '50% 22%',
      accent: '#6B94E8'
    },
    {
      code: '03',
      name: 'Ratu Amelia',
      nim: '240533601379',
      role: 'Interaction Designer',
      focus: 'Mengembangkan alur prototipe interaktif, micro-interactions, dan sinkronisasi transisi halaman.',
      photoUrl: './team/member-03.jpg',
      photoPosition: '48% 58%',
      accent: '#52C4A0'
    },
    {
      code: '04',
      name: 'Noval Nur Fadhilah',
      nim: '240533603476',
      role: 'Usability & Frontend',
      focus: 'Melakukan Usability Testing (SUS), validasi kontras aksesibilitas, dan integrasi live web preview.',
      photoUrl: './team/member-04.jpg',
      photoPosition: '50% 56%',
      accent: '#E5B95C'
    }
  ],
  websites: [
    {
      id: 'web-01',
      index: '01',
      domain: 'Industri',
      title: 'Industri: Monitoring Wisata Kota Batu',
      category: 'UI 01 · Bidang Industri',
      year: '2026',
      role: 'UX Research · Dashboard UI · IoT Monitoring',
      accent: '#E07A5F',
      url: 'https://zhafr01.github.io/PortofolioIndustri/',
      displayUrl: 'zhafr01.github.io/PortofolioIndustri',
      isSampleLocal: false,
      summary:
        'Sistem monitoring destinasi wisata terpadu untuk pengunjung, pengelola, dan pemerintah Kota Batu. Memantau kunjungan real-time, sensor IoT, dan pengelolaan ekspansi berbasis data.',
      metrics: [
        { label: 'Bidang Proyek', value: 'Industri' },
        { label: 'Pemangku Peran', value: '3 Peran' },
        { label: 'Mode Data', value: 'Real-Time' }
      ],
      highlights: [
        'Antarmuka monitoring destinasi wisata terpadu untuk pengunjung, pengelola, dan pemerintah Kota Batu.',
        'Visualisasi data kunjungan real-time dan integrasi status sensor IoT yang mudah dipindai.',
        'Struktur navigasi operasional berbasis data untuk mendukung evaluasi dan ekspansi destinasi.'
      ],
      previewFront: {
        badge: 'UI 01 · INDUSTRI',
        headline: 'Monitoring Wisata Batu',
        blocks: ['Kunjungan Real-Time', 'Sensor IoT Terpadu']
      },
      previewAlt: {
        badge: 'PROPOSAL 01',
        headline: 'Bidang Industri',
        blocks: ['Pengunjung · Pengelola', 'Pemerintah Kota Batu']
      }
    },
    {
      id: 'web-02',
      index: '02',
      domain: 'Pendidikan',
      title: 'Pendidikan: EkonLab',
      category: 'UI 02 · Bidang Pendidikan',
      year: '2026',
      role: 'Information Architecture · EdTech UI · Interactive Lab',
      accent: '#6B94E8',
      url: 'https://ifaifaifa2006-jpg.github.io/EkonLab/',
      displayUrl: 'ifaifaifa2006-jpg.github.io/EkonLab',
      isSampleLocal: false,
      summary:
        'EkonLab: Laboratorium Fenomena Ekonomi di bidang pendidikan yang menghadirkan pengalaman belajar interaktif untuk memahami dinamika dan fenomena ekonomi secara visual.',
      metrics: [
        { label: 'Bidang Proyek', value: 'Pendidikan' },
        { label: 'Konsep Utama', value: 'Lab Ekonomi' },
        { label: 'Pendekatan UI', value: 'Interaktif' }
      ],
      highlights: [
        'Laboratorium fenomena ekonomi interaktif yang membantu memahami konsep abstrak secara visual.',
        'Alur eksplorasi materi yang ramah pelajar dengan hierarki bacaan yang bersih dan nyaman di mata.',
        'Tata letak responsif yang mendukung eksplorasi belajar di layar desktop, tablet, maupun ponsel.'
      ],
      previewFront: {
        badge: 'UI 02 · PENDIDIKAN',
        headline: 'EkonLab Interaktif',
        blocks: ['Laboratorium Ekonomi', 'Eksplorasi Fenomena']
      },
      previewAlt: {
        badge: 'PROPOSAL 02',
        headline: 'Bidang Pendidikan',
        blocks: ['Visualisasi Konsep', 'Pembelajaran Aktif']
      }
    }
  ],
  documents: [
    {
      id: 'doc-01',
      index: 'PROPOSAL 01',
      pairedWebId: 'web-01',
      title: 'Proposal 01: Bidang Industri (Google Drive)',
      docType: 'Proposal Industri · Google Drive',
      updated: 'Desember 2026',
      pages: 'Proposal 01',
      driveUrl: 'https://drive.google.com/file/d/1vaP4Jz2_jywIl48N0S7cV55BUpe3gZdw/view?usp=sharing',
      localFallbackUrl: './docs/proposal-01.html',
      useCustomDriveUrl: true,
      summary: 'Dokumen proposal perancangan UI/UX Bidang Industri (Platform Monitoring Wisata Kota Batu).'
    },
    {
      id: 'doc-02',
      index: 'PROPOSAL 02',
      pairedWebId: 'web-02',
      title: 'Proposal 02: Bidang Pendidikan (Google Drive)',
      docType: 'Proposal Pendidikan · Google Drive',
      updated: 'Desember 2026',
      pages: 'Proposal 02',
      driveUrl: 'https://drive.google.com/file/d/1V8DX1El2_PI45ReZH9c_8RQWwTmNm0qI/view?usp=drive_link',
      localFallbackUrl: './docs/proposal-02.html',
      useCustomDriveUrl: true,
      summary: 'Dokumen proposal perancangan UI/UX Bidang Pendidikan (EkonLab: Laboratorium Fenomena Ekonomi).'
    }
  ],
  motionInventory: [
    { id: '#260', name: 'Caustics', placement: 'Beranda Background Vector' },
    { id: '#129', name: 'Text scramble', placement: 'Beranda Dekoder Judul' },
    { id: '#096', name: 'Floating animation', placement: 'Beranda Badge 2 UI · 2 Proposal · 4 Orang' },
    { id: '#094', name: 'Marquee', placement: 'Beranda Pita 3D Menembus Gate Kelompok 6' },
    { id: '#155', name: 'Image swap on hover', placement: 'Karya Kartu Proyek (UI ↔ Proposal)' },
    { id: '#154', name: 'Spotlight hover', placement: 'Karya, Detail & Tim Kartu Interaktif' },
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

/**
 * Loads portfolio data. Website UI & Google Drive Proposal links are fixed to
 * DEFAULT_PORTFOLIO; only team member overrides (name, nim, role, photoUrl)
 * are persisted in localStorage.
 */
export function loadPortfolioData() {
  const data = structuredClone(DEFAULT_PORTFOLIO);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return data;
    const saved = JSON.parse(raw);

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
