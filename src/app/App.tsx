import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Compass,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MoveRight,
  Sparkles,
  X,
} from "lucide-react";
import Lenis from "lenis";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { supabase } from "../lib/supabase";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

const projects = [
  {
    slug: "school-curriculum-portal",
    title: "Sekolah Pintar Portal",
    category: "Product Design",
    year: "2025",
    role: "Lead UI/UX & Front-End",
    featured: true,
    summary:
      "Portal pembelajaran interaktif untuk sekolah menengah yang menggabungkan desain premium, aksesibilitas, dan performa tinggi.",
    stack: ["React", "TypeScript", "Tailwind", "Figma"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    metrics: ["+38% engagement", "3x faster navigation", "100% responsive"],
    problem: "Siswa dan orang tua kesulitan menemukan informasi akademik dan kegiatan sekolah dalam satu ekosistem yang intuitif.",
    research: "Saya melakukan riset dengan guru, siswa, dan orang tua untuk memetakan masalah paling sering muncul saat mengakses informasi sekolah.",
    painPoints: ["Informasi tersebar di banyak kanal", "Alur pencarian terasa tidak jelas", "Antarmuka terasa berat di perangkat mobile"],
    wireframe: "Wireframe dibuat dengan fokus pada hierarki informasi yang sederhana, prioritas konten, dan navigasi yang cepat.",
    userFlow: "Siswa bisa masuk menuju jadwal, tugas, dan pengumuman dalam tiga klik; orang tua bisa melihat perkembangan anak melalui dashboard ringkas.",
    designSystem: "Saya membangun sistem visual yang konsisten dengan tone warna biru, spacing yang lapang, dan komponen modular.",
    uiScreens: "Desain utama mencakup halaman beranda, dashboard siswa, halaman berita, dan profil sekolah dengan pola visual yang seragam.",
    developmentProcess: "Saya menggabungkan desain, validasi, dan implementasi front-end secara paralel agar hasil tetap konsisten dari awal hingga release.",
    challenges: "Perlu menyeimbangkan kebutuhan sekolah yang formal dengan angka yang jelas dan pengalaman digital yang modern.",
    solutions: "Saya memecah konten menjadi modul, menonjolkan CTA utama, dan memastikan semua halaman bisa diakses dengan nyaman di perangkat apapun.",
    results: "Portal terbaru menghasilkan pengalaman yang jauh lebih ringan, lebih cepat dipahami, dan lebih siap dipakai dalam operasional harian.",
    lessonsLearned: "Desain yang baik harus memudahkan pengguna menemukan apa yang penting, bukan sekadar terlihat cantik di layar.",
    gallery: [
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    ],
    liveDemo: "https://example.com",
    github: "https://github.com",
  },
  {
    slug: "urban-living-brand",
    title: "Urban Living Platform",
    category: "Brand & Web",
    year: "2024",
    role: "Visual Designer",
    featured: true,
    summary:
      "Platform properti kota yang menggabungkan presentasi premium, pencarian cepat, dan pengalaman mobile-first yang halus.",
    stack: ["Framer Motion", "React", "CSS", "Figma"],
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    metrics: ["+24% conversion", "92 Lighthouse", "Mobile-first"],
    problem: "Brand properti lama terasa kaku dan tidak memaksimalkan alur pencarian calon pembeli.",
    research: "Saya mempelajari perilaku pencari properti, pola konsumsi visual, dan kebutuhan brand yang ingin terasa mewah namun mudah dipahami.",
    painPoints: ["Brand tidak cukup emotional", "Konten sering terasa berat", "Pencarian unit tidak terasa intuitif"],
    wireframe: "Saya merancang perjalanan pencarian dari landing page, daftar properti, hingga detail unit dengan fokus pada keputusan cepat.",
    userFlow: "Pengguna bisa memfilter, membandingkan, dan menghubungi tim penjualan dengan hanya beberapa langkah.",
    designSystem: "Sistem visual dibuat dengan ruang yang lega, kontras tinggi, dan elemen interaktif yang halus.",
    uiScreens: "Beberapa layar utama meliputi hero, daftar properti, halaman detail, dan formulir kontak yang lebih terarah.",
    developmentProcess: "Proses desain dan pengembangan disinkronkan lewat iterasi kecil yang fokus pada perilaku pengguna.",
    challenges: "Menghadirkan kesan premium tanpa membuat pengalaman terasa berat di perangkat mobile.",
    solutions: "Saya memadukan storytelling visual dengan layout yang lebih bersih dan animasi ringan untuk menjaga nuansa premium.",
    results: "Brand kini terasa lebih percaya diri dan mampu mendorong calon pembeli untuk melanjutkan perjalanan mereka dengan lebih nyaman.",
    lessonsLearned: "Interaksi yang ringan seringkali lebih kuat daripada efek visual yang terlalu ramai.",
    gallery: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    ],
    liveDemo: "https://example.com",
    github: "https://github.com",
  },
  {
    slug: "fintech-dashboard",
    title: "Fintech Insight Dashboard",
    category: "Dashboard",
    year: "2023",
    role: "UI Engineer",
    featured: false,
    summary:
      "Dashboard industri keuangan yang memadukan data kompleks, visual yang tajam, dan alur kerja yang sangat efisien.",
    stack: ["React", "Chart.js", "Tailwind", "Accessibility"],
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    metrics: ["-45% task time", "Real-time charts", "WCAG-ready"],
    problem: "Tim operasional kesulitan membaca laporan karena antarmuka terlalu padat dan tidak fokus pada keputusan.",
    research: "Saya mengamati alur kerja tim operasional dan mengidentifikasi metrik yang paling sering dibutuhkan dalam keputusan harian.",
    painPoints: ["Terlalu banyak data tanpa prioritas", "Visualisasi kurang jelas", "Alur kerja terasa lambat"],
    wireframe: "Saya memetakan dashboard menjadi area pantau, insight utama, dan aksi cepat berdasarkan kebutuhan tim.",
    userFlow: "Pengguna bisa melihat kondisi saat ini, membaca tren, dan mengeksekusi tindakan dengan lebih sedikit tahapan.",
    designSystem: "Saya menggunakan layout modular yang memudahkan tim menyesuaikan informasi dan menjaga konsistensi visual.",
    uiScreens: "Layar utama terdiri dari keseluruhan performa, panel insight, dan bagian tindakan yang sangat mudah diakses.",
    developmentProcess: "Implementasi front-end dibuat dengan pendekatan modular, komponen reusable, serta fokus performa saat merender data real-time.",
    challenges: "Menjaga kejelasan visual saat data sangat padat dan dinamis.",
    solutions: "Saya memprioritaskan metrik inti, mengurangi noise, dan memanfaatkan visualisasi yang lebih terarah.",
    results: "Dashboard kini membantu tim mengambil keputusan lebih cepat tanpa mengurangi ketelitian.",
    lessonsLearned: "Dalam dashboard, kejelasan informasi lebih penting daripada banyaknya informasi yang ditampilkan.",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    ],
    liveDemo: "https://example.com",
    github: "https://github.com",
  },
];

const services = [
  {
    title: "UI/UX Design",
    description: "Merancang pengalaman digital yang mudah dipahami, konsisten, dan terasa premium di setiap titik sentuh.",
    process: ["Research", "Wireframe", "Design system", "Prototype"],
    deliverables: ["User flow", "High-fidelity UI", "Prototype interactive"],
    price: "Mulai dari Rp 8 juta",
  },
  {
    title: "Front-End Development",
    description: "Membangun antarmuka modern dengan performa tinggi, aksesibilitas, dan transisi yang halus.",
    process: ["Component architecture", "Implementation", "Performance tuning", "Launch"],
    deliverables: ["Responsive website", "Reusable components", "SEO-ready code"],
    price: "Mulai dari Rp 12 juta",
  },
  {
    title: "Dashboard Development",
    description: "Membuat dashboard kompleks menjadi jelas, cepat dipakai, dan nyaman untuk keputusan harian.",
    process: ["Data mapping", "Information hierarchy", "Visual system", "Testing"],
    deliverables: ["Dashboard utama", "Data visualization", "Admin workflow"],
    price: "Mulai dari Rp 15 juta",
  },
  {
    title: "Landing Page Design",
    description: "Membangun landing page yang fokus pada satu pesan, satu ajakan, dan satu tujuan konversi.",
    process: ["Messaging", "Structure", "Visual design", "Conversion review"],
    deliverables: ["Hero section", "CTA system", "Mobile-first layout"],
    price: "Mulai dari Rp 6 juta",
  },
  {
    title: "Company Profile Website",
    description: "Website perusahaan yang terasa profesional, kredibel, dan siap mewakili brand di dunia digital.",
    process: ["Content audit", "Layout strategy", "Visual refinement", "Deployment"],
    deliverables: ["Corporate website", "Content hierarchy", "SEO structure"],
    price: "Mulai dari Rp 10 juta",
  },
  {
    title: "Website Desa",
    description: "Membuat website desa yang informatif, mudah dikelola, dan nyaman untuk masyarakat luas.",
    process: ["Content mapping", "Information design", "Implementation", "Training"],
    deliverables: ["Informational website", "CMS-ready pages", "Mobile-friendly UI"],
    price: "Mulai dari Rp 7 juta",
  },
  {
    title: "Website UMKM",
    description: "Membantu bisnis kecil dan menengah tampil modern dengan website yang sederhana namun berdampak.",
    process: ["Brand review", "Page structure", "UI polish", "Launch support"],
    deliverables: ["Business website", "Service sections", "Contact & CTA flow"],
    price: "Mulai dari Rp 5 juta",
  },
];

const timeline = [
  { year: "2025", title: "Senior Front-End Engineer", detail: "Fokus pada produk digital berkelas premium dan pengalaman yang sangat responsif." },
  { year: "2024", title: "UI/UX Specialist", detail: "Menyusun design system dan prototype interaktif untuk brand dan aplikasi digital." },
  { year: "2023", title: "Web Developer", detail: "Mengembangkan website sekolah, profil UMKM, dan sistem administrasi berbasis web." },
];

const blogPosts = [
  {
    title: "Mendesain sistem visual yang terasa konsisten, bukan monoton",
    excerpt: "Cara menjaga identitas visual tetap hidup tanpa membuat interface terasa kaku.",
    category: "Design",
    readTime: "4 min read",
  },
  {
    title: "Kenapa front-end yang rapi mempercepat pemahaman pengguna",
    excerpt: "Pentingnya arsitektur komponen yang jelas untuk pengalaman digital yang lebih baik.",
    category: "Development",
    readTime: "5 min read",
  },
  {
    title: "Case study: mengubah website sekolah menjadi pengalaman yang lebih percaya diri",
    excerpt: "Bagaimana informasi yang terstruktur bisa meningkatkan kepercayaan orang tua dan siswa.",
    category: "Case Study",
    readTime: "6 min read",
  },
];

const education = [
  "S1 Informatika dengan fokus Human-Computer Interaction",
  "Pelatihan intensif UI/UX dan design systems",
  "Kursus Front-End modern dengan React dan TypeScript",
];

const certificates = [
  "Google UX Design Certificate",
  "Frontend Development Professional Track",
  "Accessibility and Inclusive Design",
];

const processSteps = [
  "Menggali kebutuhan bisnis, audiens, dan konteks produk.",
  "Membuat struktur informasi yang jelas sebelum visualisasi dimulai.",
  "Mengembangkan sistem visual dan komponen yang dapat tumbuh bersama produk.",
  "Melakukan iterasi berdasarkan test, feedback, dan performa nyata.",
];

const values = [
  "Design yang bermakna, bukan sekadar cantik.",
  "Kecepatan dan kenyamanan pengguna selalu menjadi prioritas.",
  "Kode yang bersih, terstruktur, dan mudah dikembangkan.",
];

const skillCards = [
  { title: "Motion systems", text: "Transisi yang diarahkan dengan timing yang presisi." },
  { title: "UI systems", text: "Komponen yang konsisten, bersih, dan ekspresif." },
  { title: "Performance", text: "Interaksi ringan yang tetap cepat di perangkat apa pun." },
];

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const duration = 900;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * p));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [prefersReducedMotion, value]);

  return <span>{display}{suffix}</span>;
}

function Reveal({ children, className = "", delay = 0, direction = "up" }: { children: React.ReactNode; className?: string; delay?: number; direction?: "up" | "left" | "right" }) {
  const offset = direction === "left" ? -24 : direction === "right" ? 24 : 16;
  return (
    <motion.div
      initial={{ opacity: 0, y: offset, x: direction === "left" ? -12 : direction === "right" ? 12 : 0, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.06 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function PageShell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  return (
    <motion.div
      key={location.pathname}
      className="relative overflow-hidden"
      initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -12, filter: "blur(10px)" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-sky-500/10 via-transparent to-cyan-400/10"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 1.06, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }} className="max-w-2xl">
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-400">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-8 text-zinc-400">{description}</p> : null}
    </motion.div>
  );
}

function AppShell() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState<"default" | "active">("default");
  const [cursorLabel, setCursorLabel] = useState("");
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setIsLoaded(true);
      return;
    }
    const seen = sessionStorage.getItem("portfolio-loaded");
    if (seen) {
      setIsLoaded(true);
      return;
    }
    const timer = window.setTimeout(() => {
      setIsLoaded(true);
      sessionStorage.setItem("portfolio-loaded", "true");
    }, 850);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), wheelMultiplier: 1.05, touchMultiplier: 1.6, smoothTouch: true });
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, [reducedMotion]);

  useEffect(() => {
    const update = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      setScrollProgress(progress);
      setNavHidden(window.scrollY > 90 && window.scrollY > (window as Window & { lastScrollY?: number }).lastScrollY!);
      (window as Window & { lastScrollY?: number }).lastScrollY = window.scrollY;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (event: MouseEvent) => {
      setCursorPosition({ x: event.clientX, y: event.clientY });
    };
    const reset = () => {
      setCursorVariant("default");
      setCursorLabel("");
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", reset);

    const interactive = document.querySelectorAll("a, button, input, textarea, select, .interactive-card");
    interactive.forEach((element) => {
      const enter = () => {
        setCursorVariant("active");
        if (element instanceof HTMLAnchorElement && element.getAttribute("href")?.includes("mailto")) {
          setCursorLabel("Open");
        } else if (element instanceof HTMLButtonElement || element instanceof HTMLAnchorElement) {
          setCursorLabel("View");
        }
      };
      const leave = () => {
        setCursorVariant("default");
        setCursorLabel("");
      };
      element.addEventListener("mouseenter", enter);
      element.addEventListener("mouseleave", leave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", reset);
      interactive.forEach((element) => {
        element.removeEventListener("mouseenter", () => {});
        element.removeEventListener("mouseleave", () => {});
      });
    };
  }, [reducedMotion]);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  }, [location.pathname, reducedMotion]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05070b] text-zinc-100">
      {!isLoaded ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#05070b]"
          initial={{ opacity: 1 }}
          animate={{ opacity: isLoaded ? 0 : 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-300 backdrop-blur-xl">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
              <Sparkles className="h-4 w-4 text-sky-400" />
            </motion.div>
            Preparing your experience...
          </motion.div>
        </motion.div>
      ) : null}

      {/* Custom cursor removed to avoid circular overlay visual. */}

      <motion.div className="fixed inset-x-0 top-0 z-[100] h-1 bg-white/10" initial={false}>
        <motion.div className="h-full bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-400" style={{ scaleX: scrollProgress, transformOrigin: "0% 50%" }} />
      </motion.div>

      <motion.header initial={false} animate={{ y: navHidden ? -90 : 0 }} transition={{ type: "spring", stiffness: 200, damping: 26 }} className="sticky top-0 z-[90] border-b border-white/10 bg-[#05070b]/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.24em] text-white">
            <motion.span whileHover={{ rotate: 8, scale: 1.05 }} className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/40 bg-sky-500/10 text-base text-sky-300">
              RF
            </motion.span>
            <span className="hidden sm:block">Raka Febrian</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-zinc-400 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `${isActive ? "text-white" : "hover:text-white"} relative transition`}> 
                {({ isActive }) => (
                  <span className="relative inline-flex items-center">
                    {item.label}
                    <motion.span layoutId="nav-underline" className="absolute -bottom-1 left-0 h-[1px] w-full bg-sky-400" initial={false} animate={{ opacity: isActive ? 1 : 0, scaleX: isActive ? 1 : 0.6 }} transition={{ duration: 0.2 }} />
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/contact" className="hidden rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20 sm:inline-flex">Let�s talk</Link>
            <button className="rounded-full border border-white/10 bg-white/5 p-2 text-zinc-200 lg:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">
              <motion.div animate={{ rotate: menuOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.div>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-white/10 bg-[#05070b] px-5 py-4 lg:hidden">
              <div className="flex flex-col gap-3 text-sm text-zinc-400">
                {navItems.map((item, index) => (
                  <motion.div key={item.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                    <NavLink to={item.to} className={({ isActive }) => (isActive ? "text-white" : "hover:text-white")}>{item.label}</NavLink>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.header>

      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageShell><HomePage /></PageShell>} />
            <Route path="/about" element={<PageShell><AboutPage /></PageShell>} />
            <Route path="/projects" element={<PageShell><ProjectsPage /></PageShell>} />
            <Route path="/projects/:slug" element={<PageShell><ProjectDetailPage /></PageShell>} />
            <Route path="/blog" element={<PageShell><BlogPage /></PageShell>} />
            <Route path="/services" element={<PageShell><ServicesPage /></PageShell>} />
            <Route path="/contact" element={<PageShell><ContactPage /></PageShell>} />
            <Route path="/404" element={<PageShell><NotFoundPage /></PageShell>} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <footer className="border-t border-white/10 bg-[#030508]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.7fr_0.6fr_0.6fr] lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Raka Febrian</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-zinc-400">UI/UX Designer dan Front-End Developer yang membangun pengalaman digital premium, cepat, dan terasa manusiawi.</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">Available for select collaborations</div>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Quick Links</p>
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <Link to="/about" className="block hover:text-white">About</Link>
              <Link to="/projects" className="block hover:text-white">Projects</Link>
              <Link to="/blog" className="block hover:text-white">Blog</Link>
              <Link to="/contact" className="block hover:text-white">Contact</Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Services</p>
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <p>UI/UX Design</p>
              <p>Front-End Development</p>
              <p>Dashboard Development</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Social</p>
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="block hover:text-white">GitHub</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="block hover:text-white">LinkedIn</a>
              <a href="mailto:hello@rakafebrian.com" className="block hover:text-white">hello@rakafebrian.com</a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-4 text-center text-sm text-zinc-500 sm:px-6 lg:px-8">
          © 2026 Raka Febrian. Crafted with intention.
        </div>
      </footer>
    </div>
  );
}

function HomePage() {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const heroWords = ["Membuat", "produk", "digital", "terasa", "premium,", "cepat,", "dan", "mudah", "dipahami."];

  return (
    <>
      <section className="relative overflow-hidden">
        <motion.div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.22),_transparent_42%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.16),_transparent_35%)]" animate={reducedMotion ? undefined : { scale: [1, 1.04, 1], opacity: [0.85, 1, 0.85] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:56px_56px]" />
        <motion.div className="absolute left-10 top-20 h-32 w-32 rounded-full bg-sky-500/20 blur-3xl" animate={reducedMotion ? undefined : { y: [0, -18, 0], x: [0, 16, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-16 right-20 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" animate={reducedMotion ? undefined : { y: [0, 20, 0], x: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }} className="relative z-10">
            <motion.div whileHover={{ y: -3, scale: 1.01 }} className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              UI/UX Designer � Front-End Developer
            </motion.div>
            <h1 className="mt-8 max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {heroWords.map((word, index) => (
                <motion.span key={word + index} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.12 * index, ease: [0.16, 1, 0.3, 1] }} className="mr-3 inline-block">{word}</motion.span>
              ))}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">Saya membantu brand dan perusahaan mengubah ide menjadi website dan produk digital yang elegan, performa tinggi, serta berfokus pada kebutuhan pengguna.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <motion.div whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/projects" className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
                  Lihat karya <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-white/10">
                  Tentang saya <MoveRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
            <div className="mt-12 flex flex-wrap gap-4 border-t border-white/10 pt-8 text-sm text-zinc-400">
              {[
                { value: 5, suffix: "+", label: "Proyek berhasil" },
                { value: 3, suffix: "+", label: "Tahun fokus" },
                { value: 100, suffix: "%", label: "Responsive" },
              ].map((item) => (
                <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-2xl font-semibold text-white"><AnimatedCounter value={item.value} suffix={item.suffix} /></p>
                  <p>{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }} className="relative z-10">
            <motion.div
              className="parallax-card rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-[0_30px_120px_rgba(59,130,246,0.16)] backdrop-blur-xl"
              onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                setTilt({ x: y * 6, y: x * 6 });
              }}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              animate={reducedMotion ? undefined : { rotateX: tilt.x, rotateY: tilt.y, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 140, damping: 16 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="parallax-layer rounded-[24px] border border-white/10 bg-[#0b1018]/90 p-6">
                <div className="decorative-glow" style={{ width: 220, height: 220, left: -40, top: -60, background: 'radial-gradient(circle at 30% 30%, rgba(59,130,246,0.18), transparent 30%)' }} />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Current focus</p>
                    <p className="mt-2 text-xl font-semibold text-white">Crafting digital products with clarity</p>
                  </div>
                  <motion.div animate={reducedMotion ? undefined : { scale: [1, 1.04, 1] }} transition={{ duration: 2.2, repeat: Infinity }} className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs text-emerald-300">Available</motion.div>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { title: "Premium interfaces", detail: "Refined systems for modern brands" },
                    { title: "Fast delivery", detail: "Clean code with measurable outcomes" },
                  ].map((item) => (
                    <motion.div key={item.title} whileHover={{ y: -4, scale: 1.01 }} className="rounded-2xl border border-white/10 bg-white/5 p-4 interactive-card">
                      <p className="font-medium text-white">{item.title}</p>
                      <p className="mt-2 text-sm leading-7 text-zinc-400">{item.detail}</p>
                    </motion.div>
                  ))}
                </div>
                <motion.div whileHover={{ y: -3, scale: 1.01 }} className="mt-8 rounded-[22px] border border-sky-400/20 bg-gradient-to-br from-sky-500/10 to-cyan-400/10 p-5 interactive-card">
                  <p className="text-sm text-zinc-300">Featured this month</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-lg font-semibold text-white">School Portal Redesign</p>
                      <p className="mt-1 text-sm text-zinc-400">Refined navigation and accessibility.</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-sky-300" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#090d13]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:px-6 lg:grid-cols-3 lg:px-8">
          {[
            { title: "Design systems", text: "Visual language that scales across every touchpoint." },
            { title: "Fast front-end", text: "Responsive interactions with minimal friction." },
            { title: "Thoughtful UX", text: "Clear hierarchy, calm interfaces, real impact." },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <motion.div whileHover={{ y: -3, scale: 1.01 }} className="rounded-2xl border border-white/10 bg-white/5 p-5 interactive-card">
                <p className="font-medium text-white">{item.title}</p>
                <p className="mt-2 text-sm leading-7 text-zinc-400">{item.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Selected work" title="Karya yang dibuat untuk terasa modern dan terasa manusiawi." description="Setiap proyek saya fokus pada arti dari pengalaman — bukan hanya tampilan, tetapi alur, kepercayaan, dan tujuan bisnis." />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.slice(0, 3).map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <motion.article whileHover={{ y: -8, rotateX: 4, rotateY: -4, scale: 1.01 }} transition={{ type: "spring", stiffness: 220, damping: 18 }} className="parallax-card group overflow-hidden rounded-[24px] border border-white/10 bg-white/5 interactive-card">
                <div className="relative overflow-hidden">
                  <div className="parallax-layer">
                    <img loading="lazy" src={project.image} alt={project.title} className="parallax-image h-48 w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                  </div>
                  <motion.div className="absolute inset-0 bg-gradient-to-t from-[#05070b]/70 via-transparent to-transparent" initial={{ opacity: 0.2 }} whileHover={{ opacity: 0.8 }} transition={{ duration: 0.25 }} />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-zinc-500">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{project.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech, techIndex) => (
                      <motion.span key={tech} initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.04 * techIndex }} className="rounded-full border border-white/10 bg-[#0b1018] px-3 py-1 text-xs text-zinc-300">{tech}</motion.span>
                    ))}
                  </div>
                  <motion.div whileHover={{ x: 4 }} className="mt-5">
                    <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-sky-300">View case study <ArrowRight className="h-4 w-4" /></Link>
                  </motion.div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal direction="left">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-400">Services Preview</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">Layanan yang menjaga kualitas dari ide sampai launch.</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Saya membantu brand dan bisnis membangun website yang tidak hanya terlihat modern, tetapi juga terasa jelas dan mudah diakses.</p>
              <div className="mt-6 space-y-3 text-sm text-zinc-300">
                {services.slice(0, 3).map((service) => (
                  <div key={service.title} className="rounded-2xl border border-white/10 bg-[#0b1018] px-4 py-3">{service.title}</div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal direction="right">
            <div className="rounded-[24px] border border-white/10 bg-[#0b1018] p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-400">About Preview</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">Saya menyatukan desain, teknologi, dan storytelling dalam satu alur kerja.</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Karya saya dibangun dengan pendekatan yang fokus pada pengguna, hasil yang terlihat, dan pengalaman yang membentuk kepercayaan.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/about" className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white">Read more</Link>
                <Link to="/contact" className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-zinc-300">Start a project</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[28px] border border-sky-400/20 bg-gradient-to-br from-sky-500/10 via-transparent to-cyan-400/10 p-8 text-center sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sky-300">Call to action</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Siap mengangkat website Anda menjadi pengalaman yang terasa premium?</h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-400">Saya terbuka untuk proyek desain, pengembangan, dan kolaborasi yang membutuhkan kualitas, ketelitian, dan hasil yang serius.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white">Start a conversation</Link>
              <Link to="/projects" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-200">Explore projects</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <Reveal direction="left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-400">About</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Saya membangun antarmuka yang terasa jelas, elegan, dan penuh pertimbangan.</h1>
          <p className="mt-6 text-lg leading-8 text-zinc-400">Saya adalah seorang UI/UX Designer dan Front-End Developer yang berfokus pada pengalaman digital yang membantu orang menyelesaikan pekerjaan mereka dengan lebih mudah.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.a whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }} href="/Raka-CV.pdf" download className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
              <Download className="h-4 w-4" /> Download CV
            </motion.a>
            <motion.div whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-white/10">Hubungi saya <ArrowRight className="h-4 w-4" /></Link>
            </motion.div>
          </div>
        </Reveal>

        <Reveal direction="right">
          <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl interactive-card">
            <div className="grid gap-4 sm:grid-cols-2">
              {values.map((value) => (
                <motion.div key={value} whileHover={{ y: -3, scale: 1.01 }} className="rounded-2xl border border-white/10 bg-[#0b1018] p-4 text-sm leading-7 text-zinc-400">{value}</motion.div>
              ))}
            </div>
            <div className="mt-8 rounded-[22px] border border-sky-400/20 bg-gradient-to-br from-sky-500/10 to-cyan-400/10 p-5">
              <p className="text-sm text-zinc-300">Working approach</p>
              <p className="mt-3 text-lg font-semibold text-white">Desain, bangun, uji, dan sempurnakan � dengan setiap detail punya alasan.</p>
            </div>
          </motion.div>
        </Reveal>
      </div>

      <section className="mt-20">
        <SectionHeading eyebrow="Journey" title="Perjalanan yang membentuk cara saya bekerja." description="Dimulai dari menyukai estetika visual, lalu berkembang ke pengalaman yang benar-benar membantu pengguna." />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {timeline.map((item, index) => (
            <Reveal key={item.year} delay={index * 0.08} direction={index % 2 === 0 ? "up" : "right"}>
              <motion.div whileHover={{ y: -5, scale: 1.01 }} className="rounded-[24px] border border-white/10 bg-white/5 p-6 interactive-card">
                <p className="text-sm font-semibold text-sky-300">{item.year}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{item.detail}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="Focus areas" title="Elemen yang selalu menjadi prioritas dalam setiap karya." />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {skillCards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.08}>
              <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-[24px] border border-white/10 bg-[#0b1018] p-6 interactive-card">
                <p className="text-sm font-semibold text-white">{card.title}</p>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{card.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((project) => project.category)))], []);
  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory;
    const matchesQuery = `${project.title} ${project.summary} ${project.stack.join(" ")}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading eyebrow="Projects" title="Portfolio yang dipilih secara hati-hati untuk kualitas dan dampak." description="Saya fokus pada proyek yang menggabungkan estetika premium, pengalaman yang jelas, dan performa yang konsisten." />

      <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="mt-10 flex flex-col gap-4 rounded-[24px] border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between">
        <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-full border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none ring-0 sm:max-w-sm" placeholder="Cari proyek atau teknologi" />
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <motion.button key={category} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => setActiveCategory(category)} className={`rounded-full px-3 py-2 text-sm ${activeCategory === category ? "bg-sky-500 text-white" : "bg-white/5 text-zinc-400 hover:text-white"}`}>
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.05}>
            <motion.article whileHover={{ y: -8, rotateX: 3, rotateY: -3, scale: 1.01 }} transition={{ type: "spring", stiffness: 220, damping: 18 }} className="overflow-hidden rounded-[24px] border border-white/10 bg-white/5 interactive-card">
              <img src={project.image} alt={project.title} className="h-56 w-full object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-zinc-500">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech, techIndex) => (
                    <motion.span key={tech} initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: techIndex * 0.04 }} className="rounded-full border border-white/10 bg-[#0b1018] px-3 py-1 text-xs text-zinc-300">{tech}</motion.span>
                  ))}
                </div>
                <motion.div whileHover={{ x: 4 }} className="mt-6">
                  <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-sky-300">Open case study <ArrowRight className="h-4 w-4" /></Link>
                </motion.div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const navigate = useNavigate();

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const previousProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5">
        <motion.img loading="lazy" src={project.image} alt={project.title} className="h-80 w-full object-cover sm:h-[28rem]" whileHover={{ scale: 1.02 }} transition={{ duration: 0.35 }} />
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.24em] text-zinc-500">
            <span>{project.category}</span>
            <span>•</span>
            <span>{project.year}</span>
            <span>•</span>
            <span>{project.role}</span>
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">{project.summary}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <motion.span key={tech} whileHover={{ y: -2, scale: 1.02 }} className="rounded-full border border-white/10 bg-[#0b1018] px-3 py-1 text-sm text-zinc-300">{tech}</motion.span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.a whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.97 }} href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-white/10"><Github className="h-4 w-4" /> GitHub</motion.a>
            <motion.a whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.97 }} href={project.liveDemo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-sm font-medium text-white hover:bg-sky-400">Live demo <ArrowUpRight className="h-4 w-4" /></motion.a>
          </div>
        </div>
      </motion.div>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <Reveal direction="left">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Project overview</p>
            <p className="mt-4 text-lg leading-8 text-zinc-400">{project.summary}</p>
          </div>
        </Reveal>
        <Reveal direction="right">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Problem statement</p>
            <p className="mt-4 text-lg leading-8 text-zinc-400">{project.problem}</p>
          </div>
        </Reveal>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <Reveal direction="left">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Research</p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">{project.research}</p>
          </div>
        </Reveal>
        <Reveal direction="right">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">User pain points</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-zinc-400">
              {project.painPoints.map((point) => <li key={point} className="rounded-2xl border border-white/10 bg-[#0b1018] px-4 py-3">{point}</li>)}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <Reveal direction="left"><div className="rounded-[24px] border border-white/10 bg-white/5 p-6"><p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Wireframe</p><p className="mt-4 text-sm leading-7 text-zinc-400">{project.wireframe}</p></div></Reveal>
        <Reveal direction="right"><div className="rounded-[24px] border border-white/10 bg-white/5 p-6"><p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">User flow</p><p className="mt-4 text-sm leading-7 text-zinc-400">{project.userFlow}</p></div></Reveal>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <Reveal direction="left"><div className="rounded-[24px] border border-white/10 bg-white/5 p-6"><p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Design system</p><p className="mt-4 text-sm leading-7 text-zinc-400">{project.designSystem}</p></div></Reveal>
        <Reveal direction="right"><div className="rounded-[24px] border border-white/10 bg-white/5 p-6"><p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">UI screens</p><p className="mt-4 text-sm leading-7 text-zinc-400">{project.uiScreens}</p></div></Reveal>
      </section>

      <section className="mt-16 rounded-[28px] border border-white/10 bg-[#0b1018] p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {project.metrics.map((metric, index) => (
            <Reveal key={metric} delay={index * 0.05}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">{metric}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <Reveal direction="left"><div className="rounded-[24px] border border-white/10 bg-white/5 p-6"><p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Development process</p><p className="mt-4 text-sm leading-7 text-zinc-400">{project.developmentProcess}</p></div></Reveal>
        <Reveal direction="right"><div className="rounded-[24px] border border-white/10 bg-white/5 p-6"><p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Technology stack</p><div className="mt-4 flex flex-wrap gap-2">{project.stack.map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-[#0b1018] px-3 py-2 text-sm text-zinc-300">{tech}</span>)}</div></div></Reveal>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <Reveal direction="left"><div className="rounded-[24px] border border-white/10 bg-white/5 p-6"><p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Challenges</p><p className="mt-4 text-sm leading-7 text-zinc-400">{project.challenges}</p></div></Reveal>
        <Reveal direction="right"><div className="rounded-[24px] border border-white/10 bg-white/5 p-6"><p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Solutions</p><p className="mt-4 text-sm leading-7 text-zinc-400">{project.solutions}</p></div></Reveal>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <Reveal direction="left"><div className="rounded-[24px] border border-white/10 bg-white/5 p-6"><p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Results</p><p className="mt-4 text-sm leading-7 text-zinc-400">{project.results}</p></div></Reveal>
        <Reveal direction="right"><div className="rounded-[24px] border border-white/10 bg-white/5 p-6"><p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Lessons learned</p><p className="mt-4 text-sm leading-7 text-zinc-400">{project.lessonsLearned}</p></div></Reveal>
      </section>

      <section className="mt-16 rounded-[28px] border border-white/10 bg-white/5 p-6">
        <p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">Gallery</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {project.gallery.map((image) => <img loading="lazy" key={image} src={image} alt={project.title} className="h-48 w-full rounded-[20px] object-cover" />)}
        </div>
      </section>

      <div className="mt-16 flex flex-col gap-4 rounded-[24px] border border-white/10 bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <motion.button whileHover={{ x: -2 }} whileTap={{ scale: 0.98 }} onClick={() => navigate(`/projects/${previousProject.slug}`)} className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition hover:text-white"><ArrowRight className="h-4 w-4 rotate-180" /> Previous project</motion.button>
        <motion.button whileHover={{ x: 2 }} whileTap={{ scale: 0.98 }} onClick={() => navigate(`/projects/${nextProject.slug}`)} className="inline-flex items-center gap-2 text-sm font-medium text-sky-300 transition hover:text-white">Next project <ArrowRight className="h-4 w-4" /></motion.button>
      </div>
    </div>
  );
}

function ExperiencePage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading eyebrow="Experience" title="Pengalaman yang terbentuk dari proyek nyata, tanggung jawab nyata, dan detail nyata." description="Saya menggabungkan desain sistematis, implementasi teknis, dan komunikasi yang jelas untuk hasil yang konsisten." />
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal direction="left">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-6 interactive-card">
            <div className="flex items-center gap-3 text-sky-300"><Briefcase className="h-5 w-5" /><p className="text-sm uppercase tracking-[0.28em]">Career snapshot</p></div>
            <div className="mt-6 space-y-4 text-sm leading-7 text-zinc-400">
              <p>Merancang produk digital dari konsep awal hingga implementasi akhir.</p>
              <p>Memprioritaskan pengalaman pengguna yang sederhana, performa yang cepat, dan komunikasi visual yang konsisten.</p>
              <p>Berpengalaman bekerja dengan tim yang membutuhkan strategi desain yang jelas dan eksekusi front-end yang cepat.</p>
            </div>
          </div>
        </Reveal>
        <Reveal direction="right">
          <div className="relative rounded-[24px] border border-white/10 bg-white/5 p-6">
            <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="absolute left-7 top-6 bottom-6 w-[1px] origin-top bg-gradient-to-b from-sky-400/30 to-transparent" />
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <motion.div key={item.year} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.08 }} className="relative pl-8">
                  <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ duration: 0.3, delay: 0.05 + index * 0.07 }} className="absolute left-0 top-2 h-3 w-3 rounded-full border border-sky-400/40 bg-sky-500/20" />
                  <p className="text-sm font-semibold text-sky-300">{item.year}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-zinc-400">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading eyebrow="Services" title="Layanan yang membantu brand Anda tampil modern dan berfungsi dengan sangat baik." description="Saya menyesuaikan pendekatan untuk setiap kebutuhan, dari desain awal hingga pengembangan produk yang matang." />
      <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.06}>
            <motion.div whileHover={{ y: -6, scale: 1.01 }} className="rounded-[24px] border border-white/10 bg-white/5 p-6 interactive-card">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 text-sky-300"><Compass className="h-5 w-5" /></div>
              <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{service.description}</p>
              <div className="mt-6 space-y-3 text-sm text-zinc-400"><p className="font-medium text-white">Process</p><ul className="space-y-2">{service.process.map((item) => (<li key={item} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> {item}</li>))}</ul></div>
              <div className="mt-6 text-sm text-zinc-300"><p className="font-medium text-white">Deliverables</p><div className="mt-3 flex flex-wrap gap-2">{service.deliverables.map((item) => (<span key={item} className="rounded-full border border-white/10 bg-[#0b1018] px-3 py-1 text-xs text-zinc-300">{item}</span>))}</div></div>
              <p className="mt-6 text-sm font-medium text-sky-300">{service.price}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading eyebrow="Blog / Case Studies" title="Tulisan yang menjelaskan proses, keputusan, dan insight di balik setiap karya." description="Saya suka menuliskan bagaimana desain dan pengembangan bekerja sama untuk menghasilkan hasil yang tidak hanya terlihat baik, tetapi juga berguna." />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {blogPosts.map((post, index) => (
          <Reveal key={post.title} delay={index * 0.06}>
            <motion.article whileHover={{ y: -6, scale: 1.01 }} className="rounded-[24px] border border-white/10 bg-white/5 p-6 interactive-card">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-zinc-500">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{post.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{post.excerpt}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sky-300">Read article <ArrowRight className="h-4 w-4" /></div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!supabase) {
      setStatus("error");
      setFeedback("Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY dulu.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    const { error } = await supabase.from("contact_messages").insert({
      full_name: form.fullName,
      email: form.email,
      subject: form.subject,
      message: form.message,
      service_interest: null,
      budget_range: null,
    });

    if (error) {
      setStatus("error");
      setFeedback(error.message);
      return;
    }

    setStatus("success");
    setFeedback("Pesan berhasil dikirim. Saya akan membalas secepatnya.");
    setForm({ fullName: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal direction="left">
          <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-[28px] border border-white/10 bg-white/5 p-6 interactive-card">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-400">Contact</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Siap membantu ide Anda menjadi produk digital yang terasa premium.</h1>
            <p className="mt-6 text-lg leading-8 text-zinc-400">Saya terbuka untuk proyek, kolaborasi, atau diskusi desain & pengembangan web yang serius.</p>
            <div className="mt-8 space-y-4 text-sm text-zinc-400">
              <motion.a whileHover={{ x: 4 }} href="mailto:hello@rakafebrian.com" className="flex items-center gap-3 transition hover:text-white"><Mail className="h-4 w-4 text-sky-300" /> hello@rakafebrian.com</motion.a>
              <motion.a whileHover={{ x: 4 }} href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-white"><MessageCircle className="h-4 w-4 text-sky-300" /> WhatsApp</motion.a>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-sky-300" /> Bandung, Indonesia</div>
            </div>
          </motion.div>
        </Reveal>

        <Reveal direction="right">
          <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-[28px] border border-white/10 bg-[#0b1018] p-6 interactive-card">
            <div className="grid gap-4 sm:grid-cols-2">
              <motion.div whileHover={{ y: -3, scale: 1.01 }} className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="text-sm font-semibold text-white">Availability</p><p className="mt-2 text-sm text-zinc-400">Open for select collaborations in 2026.</p></motion.div>
              <motion.div whileHover={{ y: -3, scale: 1.01 }} className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="text-sm font-semibold text-white">Response time</p><p className="mt-2 text-sm text-zinc-400">Usually within 24 hours.</p></motion.div>
            </div>
            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <motion.div whileFocus={{ scale: 1.01 }} className="rounded-2xl border border-white/10 bg-white/5 p-1"><input className="w-full rounded-[14px] bg-transparent px-4 py-3 text-sm text-white outline-none" placeholder="Nama" value={form.fullName} onChange={handleChange("fullName")} required /></motion.div>
                <motion.div whileFocus={{ scale: 1.01 }} className="rounded-2xl border border-white/10 bg-white/5 p-1"><input type="email" className="w-full rounded-[14px] bg-transparent px-4 py-3 text-sm text-white outline-none" placeholder="Email" value={form.email} onChange={handleChange("email")} required /></motion.div>
              </div>
              <motion.div whileFocus={{ scale: 1.01 }} className="rounded-2xl border border-white/10 bg-white/5 p-1"><input className="w-full rounded-[14px] bg-transparent px-4 py-3 text-sm text-white outline-none" placeholder="Subjek" value={form.subject} onChange={handleChange("subject")} required /></motion.div>
              <motion.div whileFocus={{ scale: 1.01 }} className="rounded-2xl border border-white/10 bg-white/5 p-1"><textarea className="min-h-32 w-full rounded-[14px] bg-transparent px-4 py-3 text-sm text-white outline-none" placeholder="Ceritakan proyek yang ingin Anda bangun." value={form.message} onChange={handleChange("message")} required /></motion.div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <motion.button whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60">{status === "sending" ? "Mengirim..." : "Kirim pesan"} <ArrowRight className="h-4 w-4" /></motion.button>
                {feedback ? <p className={`text-sm ${status === "error" ? "text-rose-300" : "text-emerald-300"}`}>{feedback}</p> : null}
              </div>
            </form>
          </motion.div>
        </Reveal>
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-5 py-24 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="max-w-xl text-center">
        <motion.div animate={{ y: [0, -8, 0], rotate: [0, -2, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-full border border-sky-400/30 bg-sky-500/10 text-3xl font-semibold text-sky-300">404</motion.div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Halaman yang Anda cari tidak tersedia.</h1>
        <p className="mt-5 text-lg leading-8 text-zinc-400">Halaman ini mungkin telah dipindah atau tidak pernah ada. Kembali ke beranda untuk menjelajahi karya saya.</p>
        <motion.div whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-8 inline-flex">
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">Kembali ke beranda <ArrowRight className="h-4 w-4" /></Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}