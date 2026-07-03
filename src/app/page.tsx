"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Cpu,
  Globe,
  Menu,
  Moon,
  Radar,
  Send,
  ShieldAlert,
  SunMedium,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";

const capabilityItems = [
  {
    icon: Cpu,
    title: "01 / Custom Software Development",
    copy: "Tailored architecture and systems built for fast, reliable digital products.",
    image: "/visuals/service-product.svg",
  },
  {
    icon: BarChart3,
    title: "02 / Digital Marketing",
    copy: "Campaigns and messaging designed to move audiences with clarity and measurable momentum.",
    image: "/visuals/service-growth.svg",
  },
  {
    icon: ShieldAlert,
    title: "03 / Consulting",
    copy: "Focused guidance on positioning, execution, and systems that keep teams moving forward.",
    image: "/visuals/service-advisory.svg",
  },
];

const featuredProjects = [
  { title: "Medstar Internal Speciality Clinic", category: "Healthcare", logo: "/logos/medstar.svg" },
  { title: "Berenda", category: "Travel & Hospitality", logo: "/logos/berenda.svg" },
  { title: "Look Optics", category: "Retail", logo: "/logos/look-optics.svg" },
  { title: "Maraki Digital Ekub", category: "Digital Agency", logo: "/logos/maraki.svg" },
  { title: "Desta Solutions (International)", category: "Professional Services", logo: "/logos/desta.svg" },
];

const otherProjects = [
  { title: "Nutri Life AI", category: "Healthtech", logo: "/logos/nutrilife.svg" },
  { title: "Blue Marbles", category: "Creative Studio", logo: "/logos/blue-marbles.svg" },
  { title: "Compass Trading", category: "Fintech", logo: "/logos/compass-trading.svg" },
];

const allProjects = [...featuredProjects, ...otherProjects];

const trustPoints = [
  "6+ years building and running ventures across software, marketing, and consulting",
  "A growing community of founders, operators, and builders who trust the work",
  "Hands-on delivery experience across healthcare, fintech, travel, and retail brands",
];

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-6.9L4.8 22H2l8.1-9.3L1 2h6.9l4.8 6.4L18.9 2Zm-1.2 18h1.9L7.4 4H5.3l12.4 16Z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.8h.05c.53-1 1.83-2.1 3.77-2.1 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.1 1.43-2.1 2.9V21h-4V9Z" />
    </svg>
  );
}

const socialLinks = [
  { label: "X / Twitter", href: "https://x.com/its_me_nahom", icon: XIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nahom-biruk/", icon: LinkedinIcon },
  { label: "Telegram", href: "https://web.telegram.org/k/#@cyber_Guardian5", icon: Send },
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

function ProjectLogo({
  src,
  alt,
  isDark,
}: {
  src?: string;
  alt: string;
  isDark: boolean;
}) {
  const [errored, setErrored] = useState(!src);

  const initials = alt
    .split(" ")
    .map((word) => word[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (errored || !src) {
    return (
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-semibold ${
          isDark ? "border-zinc-700 bg-zinc-900 text-blue-400" : "border-zinc-200 bg-slate-100 text-blue-600"
        }`}
        aria-hidden="true"
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-full border bg-white/95 ${
        isDark ? "border-zinc-700" : "border-zinc-200"
      }`}
    >
      <Image
        src={src}
        alt={`${alt} logo`}
        fill
        sizes="44px"
        className="object-contain p-2"
        onError={() => setErrored(true)}
      />
    </div>
  );
}

type ContactStatus = "idle" | "sending" | "sent" | "error";

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactStatus, setContactStatus] = useState<ContactStatus>("idle");
  const [contactError, setContactError] = useState<string | null>(null);

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus("sending");
    setContactError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }

      setContactStatus("sent");
      setContactForm({ name: "", email: "", message: "" });
    } catch (error) {
      setContactStatus("error");
      setContactError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme") as "dark" | "light" | null;
    const resolvedTheme = savedTheme === "dark" || savedTheme === "light"
      ? savedTheme
      : window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark";

    if (resolvedTheme !== theme) {
      setTimeout(() => setTheme(resolvedTheme), 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const isDark = theme === "dark";
  const accentText = isDark ? "text-blue-400" : "text-blue-600";
  const ringOffset = isDark
    ? "focus-visible:ring-offset-[#030303]"
    : "focus-visible:ring-offset-[#f8fafc]";
  const shell = {
    page: isDark ? "bg-[#030303] text-zinc-50" : "bg-[#f8fafc] text-zinc-900",
    header: isDark ? "border-zinc-900/60 bg-[#030303]/75" : "border-zinc-200/80 bg-white/85",
    border: isDark ? "border-zinc-800" : "border-zinc-200/80",
    sectionBorder: isDark ? "border-zinc-800/80" : "border-zinc-200/90",
    mutedText: isDark ? "text-zinc-400" : "text-zinc-600",
    softText: isDark ? "text-zinc-300" : "text-zinc-700",
    strongText: isDark ? "text-zinc-200" : "text-zinc-800",
    surface: isDark ? "bg-zinc-950/70" : "bg-white/90",
    surfaceAlt: isDark ? "bg-zinc-950/25" : "bg-white/75",
    panel: isDark ? "bg-[#05070b]" : "bg-[#f8fbff]",
    card: isDark ? "bg-zinc-950/30" : "bg-white/90",
    elevated: isDark ? "shadow-[0_20px_80px_rgba(2,6,23,0.45)]" : "shadow-[0_20px_90px_rgba(15,23,42,0.08)]",
    subtlePanel: isDark ? "bg-zinc-900/65" : "bg-slate-50/90",
    badge: isDark ? "border-zinc-800 bg-zinc-950/30 text-zinc-400" : "border-zinc-200 bg-white/80 text-zinc-600",
  };

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <main className={`relative min-h-screen overflow-hidden font-sans selection:bg-blue-600 selection:text-white ${shell.page}`}>
      <div className={`absolute inset-0 -z-10 ${isDark ? "bg-[#030303]" : "bg-[#f8fafc]"}`} />
      <div className={`absolute inset-x-0 top-0 -z-10 h-[620px] bg-gradient-to-b ${isDark ? "from-[#060a12] to-[#030303]" : "from-[#e0f2fe] via-white to-[#f8fafc]"}`} />
      <div className={`animate-glow-slow absolute right-[-8%] top-[-6%] -z-10 h-[620px] w-[620px] rounded-full blur-[140px] opacity-70 ${isDark ? "bg-blue-950/20" : "bg-blue-400/20"}`} />
      <div className={`animate-glow-delayed absolute bottom-[10%] left-[-8%] -z-10 h-[520px] w-[520px] rounded-full blur-[120px] opacity-30 ${isDark ? "bg-blue-900/15" : "bg-blue-300/25"}`} />

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className={`absolute inset-0 ${isDark ? "bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.16),transparent_38%)]" : "bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.14),transparent_36%)]"}`} />
        <div className={`absolute inset-0 bg-[linear-gradient(to_right,rgba(37,99,235,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.15)_1px,transparent_1px)] bg-[size:72px_72px] ${isDark ? "opacity-[0.06]" : "opacity-[0.16]"} animate-grid-pan`} />
        <div className={`absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.18)_45%,transparent_100%)] ${isDark ? "opacity-[0.04]" : "opacity-[0.12]"} animate-grid-scan`} />
        <div className={`absolute left-[8%] top-24 h-48 w-[34rem] rounded-full blur-3xl ${isDark ? "bg-blue-500/10" : "bg-blue-400/20"} animate-line-float`} />
        <div className={`absolute bottom-[18%] right-[6%] h-56 w-[30rem] rounded-full blur-3xl ${isDark ? "bg-cyan-500/8" : "bg-cyan-300/25"} animate-line-drift`} />
        <div className={`absolute inset-x-0 top-0 h-px ${isDark ? "bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" : "bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"} animate-line-sheen`} />
      </div>

      <header className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-shadow ${shell.header} ${isDark ? "" : "shadow-[0_1px_0_rgba(15,23,42,0.04)]"}`}>
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className={`relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border shadow-[0_0_20px_rgba(37,99,235,0.12)] ${shell.border} ${isDark ? "bg-zinc-900/90" : "bg-white/95"}`}>
              <Image src="/monogram.svg" alt="Cyber Guardians monogram" width={32} height={32} priority />
            </div>
            <span className={`font-mono text-[11px] font-semibold uppercase tracking-[0.35em] ${isDark ? "text-zinc-200" : "text-zinc-800"}`}>
              Cyber Guardians
            </span>
          </div>

          <div className={`hidden items-center gap-8 font-mono text-[10px] uppercase tracking-[0.25em] sm:flex ${shell.mutedText}`}>
            <a href="#services" className={`transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${ringOffset}`}>
              Services
            </a>
            <a href="#projects" className={`transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${ringOffset}`}>
              Work
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-blue-500 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${ringOffset} ${shell.border} ${isDark ? "bg-zinc-900/70 text-zinc-300" : "bg-white/90 text-zinc-700"}`}
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#contact"
              className={`group hidden items-center gap-1.5 rounded-full border border-blue-900/40 bg-blue-950/20 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-blue-400 transition-all hover:border-blue-500 hover:bg-blue-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:flex ${ringOffset}`}
            >
              Contact
              <ArrowUpRight className="h-3 w-3 text-blue-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-blue-500 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:hidden ${ringOffset} ${shell.border} ${isDark ? "bg-zinc-900/70 text-zinc-300" : "bg-white/90 text-zinc-700"}`}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`overflow-hidden border-t sm:hidden ${shell.sectionBorder}`}
            >
              <div className="flex flex-col gap-1 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.25em]">
                <a
                  href="#services"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-2 py-2.5 transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${shell.mutedText}`}
                >
                  Services
                </a>
                <a
                  href="#projects"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-2 py-2.5 transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${shell.mutedText}`}
                >
                  Work
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-2 py-2.5 text-blue-400 transition-colors hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  Contact
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-28 sm:pt-32 lg:pt-40">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-950/60 bg-blue-950/20 px-3 py-0.5 font-mono text-[9px] uppercase tracking-[0.35em] text-blue-400"
            >
              <Globe className="h-3 w-3 animate-spin [animation-duration:10s]" />
              Global Tech Distribution
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`mt-6 text-4xl font-normal leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl ${isDark ? "text-white" : "text-zinc-950"}`}
            >
              High-Performance <span className="font-medium text-blue-500">Digital Architecture</span>
              <br />
              For Global Scale.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`mt-6 max-w-xl text-sm font-light leading-relaxed ${shell.softText}`}
            >
              We build lightning-fast web infrastructure and data-driven marketing systems designed to move international audiences with clarity and control.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4 font-mono text-[11px]"
            >
              <a
                href="#contact"
                className={`rounded-lg bg-blue-600 px-5 py-3 font-semibold uppercase tracking-[0.25em] text-white shadow-[0_0_20px_rgba(37,99,235,0.2)] transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${ringOffset}`}
              >
                Initiate Project
              </a>
              <a
                href="#projects"
                className={`flex items-center gap-1.5 rounded-lg border px-5 py-3 uppercase tracking-[0.25em] transition-colors hover:border-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${ringOffset} ${isDark ? "border-zinc-800 bg-zinc-900/10 text-zinc-300" : "border-zinc-300 bg-white/80 text-zinc-700"}`}
              >
                Explore Work
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[440px]"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-transparent to-blue-900/20 blur-3xl" />
            <div className={`relative rounded-[2rem] border p-3 shadow-[0_0_60px_rgba(37,99,235,0.14)] backdrop-blur-xl ${shell.border} ${shell.surface}`}>
              <div className={`rounded-[1.4rem] border p-4 ${shell.border} ${shell.panel}`}>
                <div className={`flex items-center justify-between rounded-full border px-3 py-2 ${shell.border} ${isDark ? "bg-zinc-900/70" : "bg-white/90"}`}>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                    <span className={`font-mono text-[9px] uppercase tracking-[0.35em] ${shell.mutedText}`}>Client Growth Pulse</span>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-blue-400">Demo</span>
                </div>

                <div className={`mt-4 rounded-[1.15rem] border bg-gradient-to-br p-4 ${shell.border} ${isDark ? "from-zinc-900 via-zinc-900/80 to-zinc-950" : "from-white via-slate-50 to-slate-100"}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-[10px] uppercase tracking-[0.35em] ${shell.mutedText}`}>Projected Growth</p>
                      <p className={`mt-1 text-2xl font-semibold ${isDark ? "text-white" : "text-zinc-900"}`}>+3.8M ETB</p>
                    </div>
                    <div className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.35em] text-blue-400">
                      +28%
                    </div>
                  </div>

                  <div className={`mt-4 h-28 rounded-xl border bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.28),transparent_55%),linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-3 ${shell.border}`}>
                    <div className="flex h-full items-end gap-2">
                      {[42, 68, 56, 84, 74, 92, 100].map((height, index) => (
                        <motion.div
                          key={height}
                          initial={{ height: 10 }}
                          animate={{ height }}
                          transition={{ duration: 0.7, delay: 0.2 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                          className={`flex-1 rounded-t-full bg-gradient-to-t from-blue-700 to-blue-400 ${index === 6 ? "opacity-100" : "opacity-90"}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className={`rounded-xl border p-3 ${shell.border} ${isDark ? "bg-zinc-900/70" : "bg-white/90"}`}>
                      <p className={`text-[9px] uppercase tracking-[0.35em] ${shell.mutedText}`}>Markets</p>
                      <p className={`mt-2 text-lg font-semibold ${isDark ? "text-white" : "text-zinc-900"}`}>12</p>
                    </div>
                    <div className={`rounded-xl border p-3 ${shell.border} ${isDark ? "bg-zinc-900/70" : "bg-white/90"}`}>
                      <p className={`text-[9px] uppercase tracking-[0.35em] ${shell.mutedText}`}>Velocity</p>
                      <p className="mt-2 text-lg font-semibold text-blue-400">Fast</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <motion.section
        id="services"
        {...reveal}
        className={`mx-auto max-w-6xl border-t px-6 py-16 ${shell.sectionBorder}`}
      >
        <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-blue-500">Services</p>
            <h2 className={`mt-1 text-2xl font-normal tracking-tight ${isDark ? "text-white" : "text-zinc-950"}`}>Minimal, interactive, and designed for momentum</h2>
          </div>
          <div className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] ${shell.badge}`}>
            <Radar className="h-3.5 w-3.5 text-blue-500" />
            Security-led delivery
          </div>
        </div>

        <div className="grid gap-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {capabilityItems.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -4, scale: 1.01, boxShadow: "0 0 0 1px rgba(37,99,235,0.2), 0 0 24px rgba(37,99,235,0.1)" }}
                  transition={{ type: "spring", stiffness: 250, damping: 20 }}
                  className={`group rounded-2xl border p-4 backdrop-blur-sm transition-all ${shell.border} ${isDark ? "bg-zinc-950/10" : "bg-white/90 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"}`}
                >
                  <div className={`overflow-hidden rounded-xl border bg-zinc-950/60 ${isDark ? "border-zinc-800" : "border-zinc-200"}`}>
                    <Image src={item.image} alt={item.title} width={600} height={420} className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <Icon className="h-4 w-4 text-blue-500" />
                    <span className={`text-[10px] uppercase tracking-[0.3em] ${shell.mutedText}`}>Service</span>
                  </div>
                  <h3 className={`mt-3 text-sm font-medium ${isDark ? "text-zinc-200" : "text-zinc-900"}`}>{item.title}</h3>
                  <p className={`mt-2 text-xs font-light leading-relaxed ${shell.mutedText}`}>{item.copy}</p>
                  <div className="mt-4 flex items-end gap-2">
                    {[62, 46, 82].map((height, index) => (
                      <span key={index} className="block h-10 w-full max-w-[0.6rem] rounded-full bg-blue-500" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      <motion.section
        id="projects"
        {...reveal}
        className={`mx-auto max-w-6xl border-t px-6 py-16 ${shell.sectionBorder}`}
      >
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-blue-500">Selected Work</p>
            <h2 className={`mt-1 text-2xl font-normal tracking-tight ${isDark ? "text-white" : "text-zinc-950"}`}>A portfolio built for growth, trust, and calm execution</h2>
          </div>
          <div className={`rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] ${shell.badge}`}>
            10+ launches across 8+ industries
          </div>
        </div>

        {/* Portfolio Snapshot sits on top; the works grid appears directly beneath it */}
        <div className="flex flex-col gap-6">
          <div
            className={`rounded-2xl border p-6 backdrop-blur-sm ${shell.border} ${isDark ? "bg-zinc-950/25" : "bg-white/90 shadow-[0_24px_80px_rgba(15,23,42,0.06)]"}`}
          >
            <p className={`font-mono text-[9px] uppercase tracking-[0.35em] ${accentText}`}>Portfolio Snapshot</p>
            <h3 className={`mt-3 text-xl font-normal ${isDark ? "text-white" : "text-zinc-950"}`}>Brands that needed structure, speed, and a stronger digital presence.</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Launches", value: "10+" },
                { label: "Industries", value: "8+" },
                { label: "Retention", value: "98%" },
              ].map((metric) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex items-center justify-between rounded-xl border px-3 py-3 text-sm ${shell.border} ${isDark ? "bg-zinc-900/40 text-zinc-300" : "bg-white/85 text-zinc-700"}`}
                >
                  <span>{metric.label}</span>
                  <span className="font-medium text-blue-400">{metric.value}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-6">
              <a
                href="#projects"
                className={`inline-flex items-center justify-center rounded-full border border-blue-500 px-4 py-2 text-sm font-semibold text-blue-500 transition hover:bg-blue-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${ringOffset}`}
              >
                See all works
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allProjects.map((project) => (
              <motion.div
                key={project.title}
                whileHover={{
                  y: -4,
                  scale: 1.02,
                  boxShadow: "0 0 0 1px rgba(37,99,235,0.35), 0 0 30px rgba(37,99,235,0.25)",
                }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className={`rounded-3xl border p-5 ${shell.border} ${isDark ? "bg-zinc-950/30" : "bg-white/90 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"}`}
              >
                <div className="flex items-center gap-3">
                  <ProjectLogo src={project.logo} alt={project.title} isDark={isDark} />
                  <div className="min-w-0">
                    <p className={`truncate text-sm font-medium ${isDark ? "text-white" : "text-zinc-950"}`}>{project.title}</p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.3em] text-blue-500">{project.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        id="contact"
        {...reveal}
        className={`mx-auto max-w-6xl border-t px-6 py-16 ${shell.sectionBorder}`}
      >
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_auto_1fr]">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-blue-500">Let&rsquo;s talk</p>
              <h2 className={`mt-1 text-2xl font-normal tracking-tight ${isDark ? "text-white" : "text-zinc-950"}`}>Friendly, clear, and easy to start</h2>
              <p className={`mt-3 text-sm font-semibold leading-relaxed ${shell.strongText}`}>
                I&rsquo;m the founder behind Cyber Guardians, building product-led systems, launch-ready platforms, and clear digital frameworks for founders who need reliability and speed.
              </p>
            </div>

            <div className="space-y-2.5">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                  <p className={`text-xs leading-relaxed ${shell.softText}`}>{point}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  title={label}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-blue-500 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${ringOffset} ${shell.border} ${isDark ? "bg-zinc-900/70 text-zinc-300" : "bg-white/90 text-zinc-700"}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="lg:hidden">
              <div className={`mx-auto max-w-sm overflow-hidden rounded-[1.5rem] border ${shell.border} ${isDark ? "bg-zinc-950/20" : "bg-slate-50/90 shadow-[0_24px_80px_rgba(15,23,42,0.06)]"}`}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.15rem] border border-zinc-800/70">
                  <Image src="/my.jpg" alt="Founder portrait" fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center">
            <div className={`overflow-hidden rounded-[1.5rem] border ${shell.border} ${isDark ? "bg-zinc-950/20" : "bg-slate-50/90 shadow-[0_24px_80px_rgba(15,23,42,0.06)]"}`}>
              <div className="relative aspect-[3/4] w-72 overflow-hidden rounded-[1.15rem] border border-zinc-800/70">
                <Image src="/my.jpg" alt="Founder portrait" fill className="object-cover" />
              </div>
            </div>
          </div>

          <div className={`rounded-2xl border p-4 backdrop-blur-md sm:p-6 ${shell.border} ${isDark ? "bg-zinc-950/10" : "bg-white/90 shadow-[0_24px_80px_rgba(15,23,42,0.06)]"}`}>
            <form className="space-y-4" onSubmit={handleContactSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={`mb-1.5 block font-mono text-[9px] uppercase ${shell.mutedText}`}>Your name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Alex"
                    value={contactForm.name}
                    onChange={(event) => setContactForm((current) => ({ ...current, name: event.target.value }))}
                    className={`w-full rounded-lg border px-3 py-2.5 text-xs transition-colors focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${shell.border} ${isDark ? "bg-zinc-900/40 text-white placeholder:text-zinc-600" : "bg-white/90 text-zinc-900 placeholder:text-zinc-400"}`}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={`mb-1.5 block font-mono text-[9px] uppercase ${shell.mutedText}`}>Your email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={contactForm.email}
                    onChange={(event) => setContactForm((current) => ({ ...current, email: event.target.value }))}
                    className={`w-full rounded-lg border px-3 py-2.5 text-xs transition-colors focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${shell.border} ${isDark ? "bg-zinc-900/40 text-white placeholder:text-zinc-600" : "bg-white/90 text-zinc-900 placeholder:text-zinc-400"}`}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className={`mb-1.5 block font-mono text-[9px] uppercase ${shell.mutedText}`}>What are you working on?</label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  placeholder="A new site, a launch, or a brand that needs a better digital experience..."
                  value={contactForm.message}
                  onChange={(event) => setContactForm((current) => ({ ...current, message: event.target.value }))}
                  className={`w-full resize-none rounded-lg border px-3 py-2.5 text-xs transition-colors focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${shell.border} ${isDark ? "bg-zinc-900/40 text-white placeholder:text-zinc-600" : "bg-white/90 text-zinc-900 placeholder:text-zinc-400"}`}
                />
              </div>
              <button
                type="submit"
                disabled={contactStatus === "sending"}
                className={`group flex w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-50 px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-950 transition-all hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${ringOffset}`}
              >
                {contactStatus === "sending" ? "Sending..." : "Send it over"}
                <Send className="h-3 w-3 text-zinc-400 transition-colors group-hover:text-white" />
              </button>

              {contactStatus === "sent" && (
                <p className="text-xs font-medium text-blue-500" role="status">
                  Message sent — I&rsquo;ll get back to you soon.
                </p>
              )}
              {contactStatus === "error" && (
                <p className="text-xs font-medium text-red-500" role="alert">
                  {contactError ?? "Something went wrong. Please try again."}
                </p>
              )}
            </form>
          </div>
        </div>
      </motion.section>

      <footer className={`border-t bg-zinc-950/20 ${shell.sectionBorder}`}>
        <div className={`mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 font-mono text-[9px] uppercase tracking-[0.25em] ${isDark ? "text-zinc-600" : "text-zinc-500"} sm:flex-row`}>
          <p>© {new Date().getFullYear()} Cyber Guardians. Scale Absolute.</p>
          <p>Global Systems Active</p>
        </div>
      </footer>
    </main>
  );
}