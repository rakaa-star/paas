import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Code2,
  Database,
  ExternalLink,
  Github,
  GitBranch,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  MonitorSmartphone,
  PenTool,
  School,
  Sparkles,
  X,
} from "lucide-react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { supabase } from "../lib/supabase";
import {
  activities,
  certifications,
  contactChannels,
  education,
  navigationItems,
  portfolioProfile,
  projects,
  techGroups,
  type PortfolioProject,
} from "./portfolio-data";

const sectionIds = navigationItems.map((item) => item.id);

function useActiveSection(ids: string[]) {
  const [activeSection, setActiveSection] = useState(ids[0]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const elements = ids.map((id) => document.getElementById(id)).filter((element): element is HTMLElement => Boolean(element));

    if (!elements.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (!visibleEntries.length) {
          return;
        }

        visibleEntries.sort((left, right) => right.intersectionRatio - left.intersectionRatio);
        setActiveSection(visibleEntries[0].target.id);
      },
      {
        rootMargin: "-30% 0px -58% 0px",
        threshold: [0.12, 0.24, 0.5, 0.75],
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [ids]);

  return activeSection;
}

function useScrollToHash() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) {
      return;
    }

    const id = location.hash.slice(1);
    const element = document.getElementById(id);

    if (!element) {
      return;
    }

    const timeout = window.setTimeout(() => {
      element.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }, 50);

    return () => window.clearTimeout(timeout);
  }, [location.hash, location.pathname, reducedMotion]);
}

function Reveal({ children, className = "", delay = 0, direction = "up" }: { children: ReactNode; className?: string; delay?: number; direction?: "up" | "left" | "right" }) {
  const reducedMotion = useReducedMotion();
  const offsetX = direction === "left" ? -18 : direction === "right" ? 18 : 0;
  const offsetY = direction === "up" ? 16 : 0;

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: offsetY, x: offsetX, filter: "blur(8px)" }}
      whileInView={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-8 text-zinc-400">{description}</p> : null}
    </div>
  );
}

function SectionSurface({ children, className = "", id }: { children: ReactNode; className?: string; id: string }) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      {children}
    </section>
  );
}

function TagList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          {item}
        </span>
      ))}
    </div>
  );
}

function ProjectPreview({ project }: { project: PortfolioProject }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0a1017]">
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <p className="ml-3 text-xs uppercase tracking-[0.25em] text-zinc-500">Preview</p>
      </div>
      <div
        className="relative grid gap-4 p-4 sm:grid-cols-[1.15fr_0.85fr]"
        style={{
          backgroundImage: `radial-gradient(circle at 15% 15%, ${project.accentSoft}, transparent 38%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05), transparent 30%)`,
        }}
      >
        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-cyan-300">{project.subtitle}</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
          <p className="mt-4 text-sm leading-7 text-zinc-400">{project.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 3).map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-[#0b1118] px-3 py-1 text-[11px] text-zinc-300">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          <div className="rounded-[22px] border border-white/10 bg-[#0b1118] p-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Focus</p>
            <div className="mt-3 space-y-2">
              {project.focusAreas.map((focus, index) => (
                <div key={focus} className="flex items-center gap-2 text-sm text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: index === 0 ? project.accent : "rgba(255,255,255,0.35)" }} />
                  {focus}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Role</p>
            <p className="mt-3 text-sm leading-7 text-zinc-300">{project.role}</p>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-[#0b1118] p-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Result</p>
            <p className="mt-3 text-sm leading-7 text-zinc-300">{project.result}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, featured = false }: { project: PortfolioProject; featured?: boolean }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className={`group overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.035] ${featured ? "lg:col-span-7" : "lg:col-span-5"}`}
    >
      <Link to={`/projects/${project.slug}`} className="block focus:outline-none">
        <div className="p-4">
          <div className="transition duration-300 group-hover:scale-[1.01]">
            <ProjectPreview project={project} />
          </div>
        </div>
        <div className="border-t border-white/8 p-6">
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-zinc-500">
            <span>{project.year}</span>
            <span>•</span>
            <span>{project.role}</span>
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">{project.summary}</p>
          <div className="mt-5 flex items-center justify-between gap-4">
            <TagList items={project.stack} />
            <span className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition group-hover:translate-x-0.5">
              Open case study <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function HeroVisual() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reducedMotion ? undefined : { y: -3 }}
      className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.035] p-4 shadow-[0_24px_90px_rgba(0,0,0,0.35)]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] opacity-40" />
      <div className="relative rounded-[26px] border border-white/10 bg-[#0b1018] p-5">
        <div className="flex items-center justify-between border-b border-white/8 pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">Current focus</p>
            <p className="mt-2 text-xl font-semibold text-white">Building calm interfaces for real users</p>
          </div>
          <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
            Open to internship opportunities
          </div>
        </div>

        <div className="mt-6 rounded-[22px] border border-white/10 bg-white/[0.03] p-5">
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Snippet</p>
          <pre className="mt-4 overflow-x-auto font-mono-custom text-sm leading-7 text-zinc-300">
            {`const profile = {
  name: "Raka",
  role: "Junior Front-End Developer",
  basedIn: "Sidoarjo, Indonesia",
};`}
          </pre>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
            <MonitorSmartphone className="h-5 w-5 text-cyan-300" />
            <p className="mt-4 text-sm font-medium text-white">Responsive first</p>
            <p className="mt-2 text-sm leading-7 text-zinc-400">Layout yang tetap nyaman dari layar kecil sampai desktop lebar.</p>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
            <PenTool className="h-5 w-5 text-cyan-300" />
            <p className="mt-4 text-sm font-medium text-white">UI/UX aware</p>
            <p className="mt-2 text-sm leading-7 text-zinc-400">Struktur visual yang fokus ke hierarki, spacing, dan kejelasan.</p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
            <Code2 className="h-5 w-5 text-cyan-300" />
            <p className="mt-4 text-sm font-medium text-white">Clean front-end</p>
            <p className="mt-2 text-sm leading-7 text-zinc-400">HTML, CSS, dan JavaScript sebagai dasar yang saya terus asah.</p>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
            <GitBranch className="h-5 w-5 text-cyan-300" />
            <p className="mt-4 text-sm font-medium text-white">Iterative workflow</p>
            <p className="mt-2 text-sm leading-7 text-zinc-400">Menyusun dan menyempurnakan tampilan secara bertahap agar stabil.</p>
          </div>
        </div>

        <div className="mt-4 rounded-[22px] border border-cyan-400/15 bg-cyan-400/5 p-4">
          <p className="text-sm text-zinc-300">Based in {portfolioProfile.location}</p>
          <p className="mt-2 text-sm leading-7 text-zinc-400">Menjaga desain tetap modern, clean, dan meyakinkan tanpa efek berlebihan.</p>
        </div>
      </div>
    </motion.div>
  );
}

function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const activeSection = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);

  useScrollToHash();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const isHome = location.pathname === "/";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05070b] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.14),_transparent_42%),radial-gradient(circle_at_bottom_right,_rgba(20,184,166,0.08),_transparent_34%)]" />

      <motion.div className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-300 via-sky-500 to-emerald-300"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "0% 50%" }}
        />
      </motion.div>

      <header className="sticky top-0 z-[60] border-b border-white/8 bg-[#05070b]/82 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
          <Link to="/#home" className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-400/10 text-sm font-semibold text-cyan-200">R</span>
            <span className="text-sm font-semibold tracking-[0.24em] text-white">Raka</span>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {navigationItems.map((item) => {
              const active = isHome && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  className={`relative rounded-full px-4 py-2 text-sm transition ${active ? "text-white" : "text-zinc-400 hover:text-white"}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  <span className={`absolute inset-x-3 -bottom-0.5 h-px transition ${active ? "bg-cyan-300" : "bg-transparent"}`} />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/#contact" className="hidden rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/15 sm:inline-flex">
              Contact Me
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 lg:hidden"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((current) => !current)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-white/8 bg-[#06080d] lg:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 sm:px-6">
                {navigationItems.map((item) => (
                  <a key={item.id} href={`/#${item.id}`} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300 transition hover:border-cyan-300/30 hover:text-white">
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main className="relative z-[1]">{children}</main>

      <footer className="relative z-[1] border-t border-white/8 bg-[#040507]">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Raka Febrian Ardi Pratama</p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-400">Junior Front-End Developer yang sedang membangun portofolio serius untuk internship, dengan fokus pada interface yang clean, responsif, dan mudah dipahami.</p>
            </div>
            <div className="grid gap-3 text-sm text-zinc-400 sm:grid-cols-2">
              <Link to="/#projects" className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 transition hover:border-cyan-300/25 hover:text-white">
                Projects
              </Link>
              <a href={portfolioProfile.githubUrl} target="_blank" rel="noreferrer" className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 transition hover:border-cyan-300/25 hover:text-white">
                GitHub
              </a>
            </div>
          </div>
          <div className="mt-8 border-t border-white/8 pt-4 text-sm text-zinc-500">
            © 2026 Raka Febrian Ardi Pratama. Junior Front-End Developer.
          </div>
        </div>
      </footer>
    </div>
  );
}

function HomePage() {
  const featuredProjects = useMemo(() => projects.slice(0, 3), []);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (field: keyof typeof form) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!supabase) {
      setStatus("error");
      setFeedback("Supabase belum dikonfigurasi. Tambahkan VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY jika ingin form aktif.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    const { error } = await supabase.from("contact_messages").insert({
      full_name: form.name,
      email: form.email,
      subject: "Portfolio contact",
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
    setFeedback("Pesan terkirim. Terima kasih sudah menghubungi saya.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <SectionSurface id="home" className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/8 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" />
                Junior Front-End Developer
              </div>
              <h1 className="mt-7 max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Hi, I&apos;m Raka.
                <span className="mt-3 block text-zinc-400">I build modern websites that feel clear, responsive, and trustworthy.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
                Saya membangun website yang modern, responsive, dan berorientasi pada pengalaman pengguna.
                Fokus saya ada pada Front-End Development, Web Development, dan UI/UX.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/#projects" className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-[#041016] transition hover:translate-y-[-1px] hover:bg-cyan-200">
                  View Projects <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/#contact" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:border-cyan-300/25 hover:bg-white/[0.07]">
                  Contact Me <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-zinc-400">
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">Based in {portfolioProfile.location}</div>
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">SMK Telkom Sidoarjo</div>
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">Internship-ready portfolio</div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.05}>
            <HeroVisual />
          </Reveal>
        </div>
      </SectionSurface>

      <SectionSurface id="about" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Reveal direction="left">
            <SectionHeading
              eyebrow="About"
              title="Serius belajar Front-End, dengan fokus pada interface yang bersih dan berguna."
              description="Saya adalah pelajar SMK Telkom Sidoarjo yang sedang memperkuat dasar web development dan UI/UX. Saya terbiasa mengerjakan project website dan senang membuat antarmuka yang responsif serta mudah digunakan."
            />
          </Reveal>

          <Reveal direction="right">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5">
                <School className="h-5 w-5 text-cyan-300" />
                <p className="mt-4 text-sm font-medium text-white">{education.school}</p>
                <p className="mt-2 text-sm leading-7 text-zinc-400">Jurusan {education.major}</p>
                <p className="mt-1 text-sm leading-7 text-zinc-400">{education.location}</p>
              </div>

              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5">
                <LayoutGrid className="h-5 w-5 text-cyan-300" />
                <p className="mt-4 text-sm font-medium text-white">What I care about</p>
                <p className="mt-2 text-sm leading-7 text-zinc-400">Kejelasan struktur, spacing yang nyaman, dan visual yang tidak mengganggu pembacaan.</p>
              </div>

              <div className="rounded-[26px] border border-white/10 bg-[#0b1118] p-5 sm:col-span-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-300">Personal direction</p>
                <p className="mt-4 text-lg leading-8 text-zinc-300">
                  Saya ingin membangun portofolio yang menunjukkan bahwa saya masih junior, tetapi serius belajar, peka terhadap UI/UX, dan mampu mengerjakan project nyata dengan hasil yang rapi.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </SectionSurface>

      <SectionSurface id="projects" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Project nyata yang saya tampilkan sebagai bukti proses, bukan sekadar screenshot."
            description="Saya menempatkan project terbaik di bagian ini dengan layout editorial supaya HRD bisa menangkap kualitas visual, struktur, dan cara berpikir saya dengan cepat."
          />
          <div className="max-w-sm rounded-[24px] border border-white/10 bg-white/[0.04] p-5 text-sm leading-7 text-zinc-400">
            Project yang tampil di sini dibatasi pada karya yang disebutkan di repo dan brief ini, tanpa menambahkan data palsu.
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <ProjectCard project={featuredProjects[0]} featured />
          <ProjectCard project={featuredProjects[1]} />
          <ProjectCard project={featuredProjects[2]} />
        </div>
      </SectionSurface>

      <SectionSurface id="skills" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Skills"
          title="Tech stack yang saya gunakan saat ini."
          description="Saya hanya menampilkan teknologi yang memang relevan dengan arah belajar dan data yang tersedia di project ini."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {techGroups.map((group, index) => {
            const Icon = [Code2, Database, PenTool, GitBranch][index];

            return (
              <Reveal key={group.title} delay={index * 0.05}>
                <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.04] p-5">
                  <Icon className="h-5 w-5 text-cyan-300" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{group.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 bg-[#0b1118] px-3 py-2 text-xs text-zinc-300">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </SectionSurface>

      <SectionSurface id="experience" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Experience & Activities"
          title="Aktivitas yang membentuk cara saya belajar dan membangun project."
          description="Saya tidak menuliskan pengalaman kerja fiktif. Jika ada detail yang belum terdokumentasi, saya menandainya dengan jujur."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
            <div className="space-y-4">
              {activities.map((item, index) => (
                <div key={item.title} className="flex gap-4 rounded-[22px] border border-white/8 bg-[#0b1118] p-4">
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-400/10 text-xs font-semibold text-cyan-200">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-7 text-zinc-400">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-center gap-3 text-cyan-300">
                <BadgeCheck className="h-5 w-5" />
                <p className="text-[11px] uppercase tracking-[0.28em]">Working style</p>
              </div>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Saya cenderung bekerja dengan alur yang bertahap: menyusun struktur, memastikan detail utama jelas, lalu merapikan visual akhir.</p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-[#0b1118] p-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">Placeholder policy</p>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Kegiatan tambahan seperti lomba, seminar, atau program khusus akan saya tambahkan ketika ada dokumentasi yang valid.</p>
            </div>
          </div>
        </div>
      </SectionSurface>

      <SectionSurface id="education" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Education"
          title="Latar pendidikan yang saya tampilkan secara singkat dan jelas."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">Timeline</p>
            <div className="mt-5 space-y-4 border-l border-white/10 pl-5">
              <div className="relative">
                <span className="absolute -left-[1.78rem] top-1.5 h-3 w-3 rounded-full border border-cyan-300/35 bg-cyan-400/20" />
                <p className="text-sm font-semibold text-white">{education.school}</p>
                <p className="mt-2 text-sm leading-7 text-zinc-400">Jurusan {education.major}</p>
                <p className="text-sm leading-7 text-zinc-500">{education.location}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[#0b1118] p-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">What this means</p>
            <p className="mt-4 text-lg leading-8 text-zinc-300">
              Saya sedang membangun dasar yang kuat di front-end, web development, dan UI/UX agar siap masuk ke lingkungan kerja magang dengan mindset yang rapi dan mau belajar.
            </p>
          </div>
        </div>
      </SectionSurface>

      <SectionSurface id="certifications" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Certifications"
          title="Saya hanya menampilkan sertifikat yang benar-benar tersedia."
          description="Karena belum ada sertifikat publik yang dibagikan di repo ini, saya menjaga bagian ini tetap jujur dan minimal."
        />

        <div className="mt-10 rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
          {certifications.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {certifications.map((cert) => (
                <div key={cert.title} className="rounded-[22px] border border-white/8 bg-[#0b1118] p-5">
                  <p className="text-sm font-medium text-white">{cert.title}</p>
                  <p className="mt-2 text-sm leading-7 text-zinc-400">{cert.issuer}</p>
                  <p className="mt-1 text-sm leading-7 text-zinc-500">{cert.year}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl">
              <p className="text-sm leading-7 text-zinc-400">Belum ada sertifikat yang saya tampilkan di project ini. Begitu data valid tersedia, section ini akan saya isi tanpa mengarang informasi.</p>
            </div>
          )}
        </div>
      </SectionSurface>

      <SectionSurface id="contact" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal direction="left">
            <div className="rounded-[30px] border border-cyan-300/15 bg-cyan-400/5 p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Let&apos;s build something together.</h2>
              <p className="mt-5 max-w-lg text-base leading-8 text-zinc-400">Kalau Anda sedang mencari junior front-end yang serius belajar, peduli tampilan, dan nyaman mengerjakan website yang rapi, saya siap diajak berdiskusi.</p>

              <div className="mt-8 space-y-3">
                {contactChannels.map((channel) => (
                  <div key={channel.label} className="flex items-center justify-between gap-4 rounded-[20px] border border-white/10 bg-[#0b1118] px-4 py-3 text-sm">
                    <div>
                      <p className="font-medium text-white">{channel.label}</p>
                      <p className="mt-1 text-zinc-400">{channel.value}</p>
                    </div>
                    {channel.href ? (
                      <a href={channel.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-cyan-300 transition hover:text-cyan-200">
                        Open <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[22px] border border-white/10 bg-white/[0.03] p-4 text-sm leading-7 text-zinc-400">
                GitHub publik yang tersedia saat ini: {" "}
                <a href={portfolioProfile.githubUrl} target="_blank" rel="noreferrer" className="text-cyan-300 underline decoration-cyan-300/40 underline-offset-4">
                  rakaa-star
                </a>
                .
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[22px] border border-white/10 bg-[#0b1118] p-4">
                  <p className="text-sm font-medium text-white">Response</p>
                  <p className="mt-2 text-sm text-zinc-400">Kalau form aktif, pesan akan masuk lewat Supabase.</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-[#0b1118] p-4">
                  <p className="text-sm font-medium text-white">Best for</p>
                  <p className="mt-2 text-sm text-zinc-400">Internship, project website, dan diskusi UI/UX.</p>
                </div>
              </div>

              <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm">
                    <span className="text-zinc-300">Name</span>
                    <input
                      value={form.name}
                      onChange={handleChange("name")}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-[#0b1118] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-cyan-300/30"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="space-y-2 text-sm">
                    <span className="text-zinc-300">Email</span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={handleChange("email")}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-[#0b1118] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-cyan-300/30"
                      placeholder="your@email.com"
                    />
                  </label>
                </div>

                <label className="space-y-2 text-sm block">
                  <span className="text-zinc-300">Message</span>
                  <textarea
                    value={form.message}
                    onChange={handleChange("message")}
                    required
                    rows={5}
                    className="w-full rounded-2xl border border-white/10 bg-[#0b1118] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-cyan-300/30"
                    placeholder="Tell me about the project or internship opportunity."
                  />
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-[#041016] transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending..." : "Send message"} <ArrowRight className="h-4 w-4" />
                  </button>
                  {feedback ? <p className={`text-sm ${status === "error" ? "text-amber-300" : "text-emerald-300"}`}>{feedback}</p> : <p className="text-sm text-zinc-500">Form tetap aman meski Supabase belum diisi.</p>}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </SectionSurface>
    </>
  );
}

function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const screenshotPanels = [
    {
      title: "Hero / First impression",
      text: "Tampilan pembuka yang menekankan informasi inti dan CTA utama.",
    },
    {
      title: "Content structure",
      text: "Susunan section yang menjaga jarak visual tetap nyaman dipindai.",
    },
    {
      title: "Responsive behavior",
      text: "Preview responsif untuk memastikan pengalaman tetap enak di mobile.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button type="button" onClick={() => navigate("/#projects")} className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white">
          <ArrowRight className="h-4 w-4 rotate-180" /> Back to projects
        </button>
        <Link to="/#contact" className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-200 transition hover:border-cyan-300/25 hover:text-white">
          Contact Me
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <Reveal>
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-5">
            <ProjectPreview project={project} />
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[20px] border border-white/10 bg-[#0b1118] p-4">
                <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">Year</p>
                <p className="mt-2 text-sm text-zinc-300">{project.year}</p>
              </div>
              <div className="rounded-[20px] border border-white/10 bg-[#0b1118] p-4">
                <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">Role</p>
                <p className="mt-2 text-sm text-zinc-300">{project.role}</p>
              </div>
              <div className="rounded-[20px] border border-white/10 bg-[#0b1118] p-4">
                <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">Stack</p>
                <p className="mt-2 text-sm text-zinc-300">{project.stack.join(" / ")}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right">
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-300">Project detail</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">{project.title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-400">{project.summary}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              <TagList items={project.stack} />
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[22px] border border-white/10 bg-[#0b1118] p-5">
                <p className="text-sm font-medium text-white">Overview</p>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{project.overview}</p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-[#0b1118] p-5">
                <p className="text-sm font-medium text-white">Problem</p>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{project.problem}</p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-[#0b1118] p-5">
                <p className="text-sm font-medium text-white">Solution</p>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{project.solution}</p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-[#0b1118] p-5">
                <p className="text-sm font-medium text-white">My Role</p>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{project.myRole}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal direction="left">
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-300">Key Features</p>
            <div className="mt-4 space-y-3">
              {project.keyFeatures.map((feature) => (
                <div key={feature} className="flex items-start gap-3 rounded-[20px] border border-white/8 bg-[#0b1118] p-4">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                  <p className="text-sm leading-7 text-zinc-400">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal direction="right">
          <div className="rounded-[32px] border border-white/10 bg-[#0b1118] p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-300">Result</p>
            <p className="mt-4 text-base leading-8 text-zinc-300">{project.result}</p>

            <div className="mt-6 space-y-3 rounded-[22px] border border-white/10 bg-white/[0.03] p-4 text-sm text-zinc-400">
              <div className="flex items-center justify-between gap-4">
                <span>Live Demo</span>
                {project.liveDemo ? (
                  <a href={project.liveDemo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-cyan-300 transition hover:text-cyan-200">
                    Open <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <span>Belum tersedia</span>
                )}
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>GitHub / Source Code</span>
                {project.sourceCode ? (
                  <a href={project.sourceCode} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-cyan-300 transition hover:text-cyan-200">
                    Open <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <span>Belum dibagikan</span>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-6 rounded-[32px] border border-white/10 bg-white/[0.04] p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-300">Screenshots / Visual previews</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {screenshotPanels.map((panel, index) => (
            <div key={panel.title} className="rounded-[22px] border border-white/10 bg-[#0b1118] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white">{panel.title}</p>
                <span className="text-xs text-zinc-500">0{index + 1}</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{panel.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm leading-7 text-zinc-500">Karena tidak ada aset screenshot nyata di repo ini, bagian ini memakai visual preview yang jujur sebagai pengganti.</p>
      </div>
    </div>
  );
}

function RedirectToSection({ section }: { section: string }) {
  return <Navigate to={`/#${section}`} replace />;
}

function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center px-5 py-16 text-center sm:px-6 lg:px-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Halaman ini tidak ditemukan.</h1>
        <p className="mt-5 text-lg leading-8 text-zinc-400">Kembali ke beranda untuk melihat section utama dan project yang tersedia.</p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-[#041016] transition hover:bg-cyan-200">
          Back home <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default function PortfolioApp() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<RedirectToSection section="about" />} />
          <Route path="/projects" element={<RedirectToSection section="projects" />} />
          <Route path="/skills" element={<RedirectToSection section="skills" />} />
          <Route path="/experience" element={<RedirectToSection section="experience" />} />
          <Route path="/contact" element={<RedirectToSection section="contact" />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
