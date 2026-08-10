export const portfolioProfile = {
  name: "Raka Febrian Ardi Pratama",
  firstName: "Raka",
  role: "Junior Front-End Developer",
  focus: ["Front-End Development", "Web Development", "UI/UX"],
  location: "Sidoarjo, Jawa Timur, Indonesia",
  githubUrl: "https://github.com/rakaa-star",
};

export const navigationItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const techGroups = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Backend",
    items: ["PHP", "Laravel", "MySQL / SQLite"],
  },
  {
    title: "Design",
    items: ["Figma"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
] as const;

export type PortfolioProject = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  role: string;
  year: string;
  stack: string[];
  focusAreas: string[];
  keyFeatures: string[];
  overview: string;
  problem: string;
  solution: string;
  myRole: string;
  result: string;
  previewNote: string;
  accent: string;
  accentSoft: string;
  liveDemo?: string;
  sourceCode?: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: "sawotratap-connected",
    title: "Sawotratap Connected",
    subtitle: "Smart service and information platform",
    summary:
      "Website layanan dan informasi yang dirancang untuk membuat akses konten lebih terpusat, rapi, dan mudah dipahami di perangkat mobile.",
    role: "Front-End / UI Implementation",
    year: "2025",
    stack: ["HTML", "CSS", "JavaScript", "Figma"],
    focusAreas: ["Information hierarchy", "Service discovery", "Responsive layout"],
    keyFeatures: ["Struktur layanan yang ringkas", "CTA yang mudah ditemukan", "Tampilan mobile-first"],
    overview:
      "Project ini menekankan pengalaman yang cepat dipahami, supaya pengunjung bisa menemukan informasi dan layanan tanpa harus membaca terlalu banyak lapisan visual.",
    problem:
      "Informasi penting sering kali terasa tersebar, sehingga pengguna perlu waktu lebih lama untuk menemukan tujuan utama mereka.",
    solution:
      "Saya menata ulang hierarki konten, merampingkan section, dan memberi penekanan visual yang jelas pada tindakan utama.",
    myRole:
      "Saya fokus pada penyusunan layout, styling responsif, dan penyelarasan UI agar hasil akhirnya tetap sederhana tetapi terasa profesional.",
    result:
      "Hasilnya adalah tampilan yang lebih terarah, lebih mudah dipindai, dan terasa cocok untuk kebutuhan layanan publik atau komunitas.",
    previewNote: "Preview ini menampilkan struktur visual, bukan screenshot palsu.",
    accent: "#5EEAD4",
    accentSoft: "rgba(94, 234, 212, 0.16)",
  },
  {
    slug: "upt-sdn-kragan",
    title: "Website UPT SDN Kragan",
    subtitle: "School website profile and information",
    summary:
      "Website sekolah yang menata profil, informasi, dan akses publik dengan tampilan yang lebih jelas serta nyaman dijelajahi.",
    role: "Front-End / Website Structure",
    year: "2025",
    stack: ["HTML", "CSS", "JavaScript"],
    focusAreas: ["School profile", "Easy navigation", "Readable content"],
    keyFeatures: ["Konten profil yang rapi", "Navigasi yang mudah dipahami", "Layout responsif untuk mobile"],
    overview:
      "Project ini dibuat untuk membantu pengguna melihat informasi sekolah dengan alur yang lebih jelas, terutama pada bagian profil dan informasi utama.",
    problem:
      "Tampilan yang kurang terstruktur membuat informasi sekolah tidak langsung terbaca, terutama saat dibuka dari layar kecil.",
    solution:
      "Saya memprioritaskan pemisahan konten, spacing yang lega, dan blok informasi yang mudah dipindai agar pengalaman lebih tenang.",
    myRole:
      "Saya mengerjakan tampilan depan, memastikan hierarchy visual terbaca dengan baik, dan menjaga setiap section tetap konsisten.",
    result:
      "Website menjadi lebih clean, terasa lebih formal tanpa kaku, dan lebih nyaman untuk pengunjung yang butuh informasi cepat.",
    previewNote: "Preview ini dibuat sebagai representasi visual project.",
    accent: "#60A5FA",
    accentSoft: "rgba(96, 165, 250, 0.16)",
  },
  {
    slug: "gesture-ai",
    title: "GestureAI",
    subtitle: "Gesture-driven AI interaction concept",
    summary:
      "Eksplorasi interface berbasis gesture dan AI dengan fokus pada interaksi yang sederhana, informatif, dan mudah dipresentasikan.",
    role: "UI Exploration / Front-End Concept",
    year: "2025",
    stack: ["JavaScript", "Figma", "UI/UX"],
    focusAreas: ["Interaction concept", "Visual feedback", "Modern interface"],
    keyFeatures: ["Komponen visual yang ekspresif", "Feedback interaksi yang ringan", "Konsep yang mudah dipahami"],
    overview:
      "Project ini dipakai untuk mengeksplorasi bagaimana gesture dan AI dapat diterjemahkan menjadi interface yang tetap jelas bagi pengguna baru.",
    problem:
      "Konsep interaksi yang terlalu teknis bisa terasa sulit dibaca jika tidak disusun dengan bahasa visual yang sederhana.",
    solution:
      "Saya menyederhanakan presentasi interaksi dan menempatkan feedback visual di titik yang paling membantu pengguna memahami aksi.",
    myRole:
      "Saya fokus pada struktur visual, kejelasan flow, dan penyusunan layar yang membantu ide ini dipahami dengan cepat.",
    result:
      "Project ini menjadi contoh bahwa konsep yang eksperimental tetap bisa dibungkus dengan UI yang bersih dan profesional.",
    previewNote: "Preview ini menekankan konsep dan flow, bukan screenshot final.",
    accent: "#F59E0B",
    accentSoft: "rgba(245, 158, 11, 0.14)",
  },
];

export const activities = [
  {
    title: "Project sekolah",
    detail: "Mengerjakan website latihan dan tugas sekolah dengan fokus pada responsive layout dan kerapian struktur halaman.",
  },
  {
    title: "Eksplorasi UI/UX",
    detail: "Membiasakan diri menyusun hierarchy, spacing, dan flow sebelum masuk ke implementasi visual.",
  },
  {
    title: "Kolaborasi tim",
    detail: "Terbiasa berdiskusi soal tampilan, pembagian tugas, dan review hasil ketika mengerjakan project bersama.",
  },
  {
    title: "Kegiatan teknologi",
    detail: "Detail seminar, lomba, atau program tambahan akan ditambahkan ketika dokumentasinya tersedia di repo.",
  },
] as const;

export const education = {
  school: "SMK Telkom Sidoarjo",
  major: "SIJA",
  location: "Sidoarjo, Jawa Timur",
};

export const certifications: Array<{
  title: string;
  issuer: string;
  year: string;
  link?: string;
}> = [];

export const contactChannels = [
  {
    label: "GitHub",
    value: "rakaa-star",
    href: portfolioProfile.githubUrl,
  },
  {
    label: "Email",
    value: "Belum dipublikasikan di repo ini",
  },
  {
    label: "LinkedIn",
    value: "Belum dipublikasikan di repo ini",
  },
  {
    label: "WhatsApp",
    value: "Belum dipublikasikan di repo ini",
  },
] as const;
