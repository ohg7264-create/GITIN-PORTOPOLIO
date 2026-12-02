export type ProjectCategory = 'Semua' | 'Web App' | 'UI/UX' | 'Branding';

export interface PortfolioProject {
  id: string;
  indexNumber: string;
  title: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: string;
  client: string;
  role: string;
  summary: string;
  challenge: string;
  solution: string;
  impactMetric: string;
  techStack: string[];
  deliverables: string[];
  artworkVariant: 'portal' | 'commerce' | 'festival' | 'ritme';
  liveLabel: string;
}

export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  description: string;
  tools: string[];
}

export interface SocialLinkItem {
  id: string;
  name: string;
  handle: string;
  href: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  targetId: string;
}

export const PROFILE = {
  fullName: 'Gitin Arifysa Fadilah',
  shortBrand: 'GITIN ARIFYSA FADILAH',
  university: 'Mahasiswa Universitas Komputama Cilacap',
  location: 'Cilacap, Jawa Tengah',
  email: 'gitinstar@gmail.com',
  availabilityBadge: 'Tersedia untuk Proyek Freelance & Kolaborasi',
  heroHeadline:
    'Halo, Saya Gitin Arifysa Fadilah — Mahasiswa Universitas Komputama Cilacap',
  heroSubheadline:
    'Saya merancang dan membangun antarmuka web modern yang memadukan presisi rekayasa frontend dengan karakter visual yang kuat. Setiap produk digital saya ciptakan agar terasa intuitif, cepat, dan berkesan bagi penggunanya.',
  aboutBioPrimary:
    'Sebagai mahasiswa di Universitas Komputama Cilacap, saya mendalami perpaduan antara rekayasa perangkat lunak modern dan desain antarmuka berorientasi manusia. Ketertarikan saya berfokus pada bagaimana tipografi tegas, gerak yang terukur, dan arsitektur kode yang bersih dapat mengubah ide kompleks menjadi produk digital yang mudah dicintai.',
  aboutBioSecondary:
    'Mulai dari prototipe desain sistem hingga pengembangan aplikasi web interaktif penuh, saya terbiasa berkolaborasi dengan tim kreatif, komunitas kampus, dan pelaku usaha lokal untuk melahirkan solusi digital yang relevan dan tahan uji.',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Tentang', href: '#tentang', targetId: 'tentang' },
  { label: 'Karya', href: '#karya', targetId: 'karya' },
  { label: 'Keahlian', href: '#keahlian', targetId: 'keahlian' },
  { label: 'Kontak', href: '#kontak', targetId: 'kontak' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Web App',
  'UI/UX',
  'Branding',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'portal-komputama',
    indexNumber: '01',
    title: 'Portal Akademik Komputama',
    category: 'UI/UX',
    year: '2026',
    client: 'Inisiatif Desain Kampus',
    role: 'Lead UI/UX Designer & Prototyper',
    summary:
      'Redesain menyeluruh pengalaman portal akademik mahasiswa agar pengisian KRS, pantauan IPK, dan jadwal kuliah terasa ringkas serta bebas kebingungan.',
    challenge:
      'Antarmuka sistem akademik konvensional sering membanjiri mahasiswa dengan tabel padat dan navigasi berlapis yang menyulitkan saat periode pengisian KRS.',
    solution:
      'Menyusun arsitektur informasi berbasis tugas harian dengan hierarki tipografi yang tegas, ringkasan jadwal mingguan adaptif, dan validasi SKS instan.',
    impactMetric: 'Pemangkasan waktu pengisian KRS hingga 45% pada uji coba 40 mahasiswa',
    techStack: ['Figma', 'Design System', 'React', 'Tailwind CSS'],
    deliverables: ['Riset Pengguna', 'Arsitektur Informasi', 'Prototipe Interaktif'],
    artworkVariant: 'portal',
    liveLabel: 'Studi Kasus UI/UX',
  },
  {
    id: 'nusantara-craft',
    indexNumber: '02',
    title: 'Nusantara Craft Studio',
    category: 'Web App',
    year: '2026',
    client: 'Kolektif Kriya Jawa Tengah',
    role: 'Frontend Developer',
    summary:
      'Aplikasi web katalog kurasi dan pemesanan produk kerajinan lokal dengan transisi halus, filter kategori cepat, serta rincian material interaktif.',
    challenge:
      'Pengrajin lokal membutuhkan etalase digital yang menampilkan detail tekstur karya secara elegan tanpa mengorbankan kecepatan muat di jaringan seluler.',
    solution:
      'Membangun antarmuka SPA ringan dengan pemuatan progresif, kartu produk responsif beranimasi pegas, dan ringkasan pesanan satu halaman.',
    impactMetric: 'Skor performa Lighthouse 98/100 dengan peningkatan minat katalog 2,4x',
    techStack: ['React', 'TypeScript', 'Motion', 'Tailwind CSS'],
    deliverables: ['Aplikasi Web SPA', 'Komponen Katalog', 'Alur Pemesanan'],
    artworkVariant: 'commerce',
    liveLabel: 'Eksplorasi Web App',
  },
  {
    id: 'karsa-festival',
    indexNumber: '03',
    title: 'Identitas Visual Karsa Fest',
    category: 'Branding',
    year: '2025',
    client: 'Festival Seni & Teknologi',
    role: 'Creative Technologist',
    summary:
      'Sistem identitas visual ekspresif dan laman jadwal acara dinamis untuk festival inovasi mahasiswa, memadukan tipografi kinetik dan palet oranye hangat.',
    challenge:
      'Menciptakan wajah visual festival yang langsung mencuri perhatian generasi muda sekaligus mudah diadaptasi ke poster cetak, media sosial, dan situs web.',
    solution:
      'Merancang grid modular berbasis tipografi display tebal, elemen grafis geometris berlapis, serta animasi gulir berbasis GSAP ScrollTrigger.',
    impactMetric: 'Menjangkau lebih dari 1.800 pendaftar acara selama tiga minggu kampanye',
    techStack: ['GSAP', 'ScrollTrigger', 'Brand Identity', 'SVG Art'],
    deliverables: ['Panduan Identitas', 'Laman Acara Interaktif', 'Aset Publikasi'],
    artworkVariant: 'festival',
    liveLabel: 'Tinjau Identitas',
  },
  {
    id: 'ritme-studi',
    indexNumber: '04',
    title: 'Ritme — Perencana Studi',
    category: 'Web App',
    year: '2025',
    client: 'Proyek Eksplorasi Mandiri',
    role: 'Product Designer & Developer',
    summary:
      'Alat bantu manajemen waktu kuliah dan sesi fokus mendalam dengan penjadwalan blok waktu visual serta ringkasan konsistensi belajar mingguan.',
    challenge:
      'Banyak aplikasi pengatur tugas terasa kaku seperti lembar kerja kantor sehingga mahasiswa cepat merasa jenuh saat memakainya setiap hari.',
    solution:
      'Menghadirkan pengalaman fokus yang tenang dengan kontras warna tinggi, umpan balik interaksi di bawah 200ms, dan pengelompokan mata kuliah otomatis.',
    impactMetric: 'Digunakan aktif oleh 120+ rekan mahasiswa selama pekan ujian akhir',
    techStack: ['React', 'TypeScript', 'Lenis', 'GSAP'],
    deliverables: ['Desain Produk', 'Pengembangan Frontend', 'Mikro-Interaksi'],
    artworkVariant: 'ritme',
    liveLabel: 'Lihat Produk',
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'frontend-engineering',
    number: '01',
    title: 'Pengembangan Frontend Modern',
    shortLabel: 'Frontend & React',
    description:
      'Membangun aplikasi web berbasis React dan TypeScript dengan arsitektur komponen yang terstruktur, cepat, dan mudah dipelihara untuk jangka panjang.',
    tools: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'motion-interaction',
    number: '02',
    title: 'Animasi Web & Mikro-Interaksi',
    shortLabel: 'GSAP & Motion',
    description:
      'Merancang koreografi gerak berbasis guliran menggunakan GSAP ScrollTrigger, Lenis smooth scroll, dan Motion agar pengalaman menelusuri halaman terasa hidup namun tetap ringan.',
    tools: ['GSAP', 'ScrollTrigger', 'Lenis', 'Motion'],
  },
  {
    id: 'uiux-architecture',
    number: '03',
    title: 'Desain Antarmuka & Sistem Desain',
    shortLabel: 'UI/UX Design',
    description:
      'Mengubah kebutuhan pengguna menjadi wireframe, hierarki tipografi yang jelas, serta sistem komponen UI yang konsisten di layar desktop maupun seluler.',
    tools: ['Figma', 'Wireframing', 'Design System', 'Prototyping'],
  },
  {
    id: 'creative-branding',
    number: '04',
    title: 'Arah Kreatif & Identitas Digital',
    shortLabel: 'Creative Direction',
    description:
      'Menghadirkan karakter visual yang kuat melalui komposisi warna berani, ilustrasi vektor kustom, dan narasi produk yang relevan dengan audiens lokal maupun global.',
    tools: ['Art Direction', 'SVG Craft', 'Typography', 'Storytelling'],
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@gitinarifysa',
    href: 'https://github.com',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Gitin Arifysa Fadilah',
    href: 'https://linkedin.com',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@gitinarifysa',
    href: 'https://instagram.com',
  },
  {
    id: 'dribbble',
    name: 'Dribbble',
    handle: 'gitinarifysa',
    href: 'https://dribbble.com',
  },
];
