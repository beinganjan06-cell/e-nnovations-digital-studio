import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import {
  Cpu, Network, ShieldCheck, Cloud, AppWindow, Lightbulb, ClipboardCheck, Server, HardDrive,
  Monitor, Layers, Wifi, Router, Cable, Lock, Globe, UserCheck, Mail, Phone, MapPin, ArrowRight,
  Award, Target, Headset, TrendingUp, Menu, X, Zap, Database, Laptop, Code2, Users, CloudUpload,
} from "lucide-react";
import heroIllustration from "@/assets/Hero_images/Futuristic Cloud Network Infrastructure.png";
import heroComputingImg from "@/assets/Hero_images/computing.jpg";
import heroNetworkingImg from "@/assets/Hero_images/Networking.jpg";
import heroCybersecurityImg from "@/assets/Hero_images/Cybersecurity.jpg";
import heroSoftwareImg from "@/assets/Hero_images/Software.jpg";
import heroConsultingImg from "@/assets/Hero_images/Consulting.jpg";
import heroAuditCloudImg from "@/assets/Hero_images/Audit & Cloud.jpg";

const logoSrc = "/ennovations_logo.png?v=2";
const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6, ease } }),
};
const slideUp = {
  hidden: { opacity: 0, y: 64 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.7, ease } }),
};
const rotateIn = {
  hidden: { opacity: 0, rotate: -12, scale: 0.9 },
  show: (i = 0) => ({ opacity: 1, rotate: 0, scale: 1, transition: { delay: i * 0.12, duration: 0.65, ease } }),
};
const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};
const staggerChild = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

function Reveal({ children, i = 0, className = "", variant = "fade" }: { children: ReactNode; i?: number; className?: string; variant?: "fade" | "slide" | "rotate" }) {
  const variants = variant === "slide" ? slideUp : variant === "rotate" ? rotateIn : fadeUp;
  return (
    <motion.div variants={variants} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className={className}>
      {children}
    </motion.div>
  );
}

function AnimIcon({ icon: Icon, className = "", glow = false }: { icon: typeof Cpu; className?: string; glow?: boolean }) {
  return (
    <motion.div
      className={`relative grid size-14 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/30 ${glow ? "shadow-[0_0_28px_-6px_var(--brand)]" : ""} ${className}`}
      whileHover={{ rotate: [0, -12, 12, 0], scale: 1.12 }}
      transition={{ duration: 0.5 }}
    >
      <motion.span className="absolute inset-0 rounded-2xl bg-primary/20" animate={{ scale: [1, 1.35], opacity: [0.5, 0] }} transition={{ duration: 2.2, repeat: Infinity }} />
      <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}>
        <Icon className="size-7" />
      </motion.div>
    </motion.div>
  );
}

function MagneticButton({ href, children, className = "", primary = true }: { href: string; children: ReactNode; className?: string; primary?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });
  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.28);
    y.set((e.clientY - r.top - r.height / 2) * 0.28);
  };
  const onLeave = () => { x.set(0); y.set(0); };
  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold sm:px-7 sm:py-3.5 ${
        primary
          ? "bg-primary text-primary-foreground shadow-[0_10px_28px_-10px_var(--brand)]"
          : "border border-border bg-card shadow-sm hover:bg-secondary"
      } ${className}`}
    >
      {children}
    </motion.a>
  );
}

function SectionHead({ tag, title, text }: { tag: string; title: ReactNode; text?: string }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-5xl text-center sm:mb-14">
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-block rounded-full border border-primary/40 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary shadow-[0_0_20px_-8px_var(--brand)]"
      >
        {tag}
      </motion.span>
      <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {text && <p className="mx-auto mt-5 max-w-3xl text-base text-muted-foreground sm:text-lg">{text}</p>}
    </Reveal>
  );
}

function Typewriter({ text, className = "", startDelay = 800, speed = 28 }: { text: string; className?: string; startDelay?: number; speed?: number }) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    let intervalId: ReturnType<typeof setInterval> | undefined;
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        i += 1;
        setShown(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, startDelay, speed]);
  return (
    <p className={className} aria-label={text}>
      {shown}
      <span className={`ml-0.5 inline-block w-[2px] translate-y-[2px] bg-primary ${done ? "animate-pulse opacity-70" : "opacity-100"}`} style={{ height: "1em" }} aria-hidden />
    </p>
  );
}

const nav = [["About", "#about"], ["Services", "#services"], ["Security", "#security"], ["Consulting", "#consulting"], ["Contact", "#contact"]];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease }}
      className={`fixed inset-x-0 top-0 z-50 h-[68px] transition-all duration-300 ${scrolled ? "glass shadow-[0_8px_30px_-18px_oklch(0.35_0.04_255/30%)]" : "border-b border-border/60 bg-white/95 backdrop-blur-md"}`}
    >
      <div className="site-shell flex h-full items-center justify-between">
        <motion.a href="#top" className="inline-flex items-center" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
          <img src={logoSrc} alt="e-nnovations IT" className="h-8 w-auto sm:h-9" />
        </motion.a>
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {nav.map(([l, h], i) => (
            <motion.a
              key={h}
              href={h}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.06, duration: 0.45 }}
              className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary shadow-[0_0_10px_var(--brand)] transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
          <MagneticButton href="/contact" className="!px-5 !py-2 text-sm">Get in touch</MagneticButton>
        </nav>
        <motion.button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" whileTap={{ scale: 0.9 }}>
          {open ? <X /> : <Menu />}
        </motion.button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -12, height: 0 }}
            transition={{ duration: 0.35, ease }}
            className="overflow-hidden lg:hidden"
          >
            <div className="glass site-shell mt-3 flex flex-col gap-1 rounded-2xl py-3">
              {nav.map(([l, h], i) => (
                <motion.a
                  key={h}
                  href={h}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-xl px-3 py-3 text-sm font-medium hover:bg-primary/10 hover:text-primary"
                >
                  {l}
                </motion.a>
              ))}
              <a
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-full bg-linear-to-r from-[#0875D1] to-[#12BDF5] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Get in touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

const heroCategories = [
  {
    label: "Computing",
    icon: Laptop,
    img: heroComputingImg,
    desc: "Endpoint devices, enterprise servers, storage, and hyperconverged infrastructure built for modern performance.",
  },
  {
    label: "Networking",
    icon: Network,
    img: heroNetworkingImg,
    desc: "High-speed switches, routers, Wi-Fi, SD-WAN, and structured cabling for seamless, resilient connectivity.",
  },
  {
    label: "Cybersecurity",
    icon: ShieldCheck,
    img: heroCybersecurityImg,
    desc: "Layered firewalls, SASE, breach defence, and cloud protection safeguarding your people, data, and systems.",
  },
  {
    label: "Software",
    icon: Code2,
    img: heroSoftwareImg,
    desc: "Operating systems, productivity suites, virtualization, and enterprise licensing backed by global OEMs.",
  },
  {
    label: "Consulting",
    icon: Users,
    img: heroConsultingImg,
    desc: "Expert guidance across virtualization, migrations, and data centre relocation for measurable outcomes.",
  },
  {
    label: "Audit & Cloud",
    icon: CloudUpload,
    img: heroAuditCloudImg,
    desc: "VAPT audits, compliance readiness, and seamless cloud strategy and migration across AWS, Azure, and GCP.",
  },
];

function HeroBgAnimation({ topic }: { topic: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.26]">
      <AnimatePresence mode="wait">
        <motion.div
          key={topic}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {/* 1. DEFAULT: Clean Architectural Multi-Stream IT Data Flow */}
          {topic === "default" && (
            <svg className="absolute inset-0 size-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
              {[
                { d: "M -40 160 C 240 80, 480 240, 760 160 S 1060 90, 1240 170", dur: 4.8 },
                { d: "M -40 280 C 260 200, 500 360, 780 280 S 1060 210, 1240 290", dur: 5.6 },
                { d: "M -40 400 C 240 330, 520 470, 800 390 S 1060 330, 1240 410", dur: 6.4 },
              ].map((stream, i) => (
                <g key={i}>
                  <path d={stream.d} stroke="#0875D1" strokeOpacity="0.24" strokeWidth="1.5" />
                  <motion.path
                    d={stream.d}
                    stroke="#12BDF5"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeDasharray="70 520"
                    animate={{ strokeDashoffset: [590, 0] }}
                    transition={{ duration: stream.dur, delay: i * 0.6, repeat: Infinity, ease: "linear" }}
                  />
                </g>
              ))}
              {/* Clean synchronized infrastructure nodes along the flow */}
              {[
                [210, 138],
                [480, 298],
                [350, 396],
                [690, 178],
                [810, 388],
              ].map(([cx, cy], i) => (
                <g key={`${cx}-${cy}`}>
                  <motion.circle
                    cx={cx}
                    cy={cy}
                    r="6"
                    stroke="#0EA5E9"
                    strokeWidth="1.4"
                    animate={{ r: [5, 22], opacity: [0.6, 0] }}
                    transition={{ duration: 3.2, delay: i * 0.55, repeat: Infinity, ease: "easeOut" }}
                  />
                  <circle cx={cx} cy={cy} r="3.8" fill="#0875D1" />
                </g>
              ))}
            </svg>
          )}

          {/* 2. COMPUTING: Full-Canvas CPU Chip Bus Pulses + Server Rack Load Bars */}
          {topic === "Computing" && (
            <div className="absolute inset-0">
              <svg className="absolute inset-0 size-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
                {/* Processor core */}
                <motion.rect
                  x="410"
                  y="110"
                  width="76"
                  height="76"
                  rx="14"
                  fill="#FFFFFF"
                  fillOpacity="0.85"
                  stroke="#0875D1"
                  strokeWidth="2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  style={{ originX: "448px", originY: "148px" }}
                />
                <rect x="428" y="128" width="40" height="40" rx="8" fill="#12BDF5" fillOpacity="0.2" stroke="#0EA5E9" strokeWidth="1.5" />
                {/* Full-width orthogonal circuit traces radiating from CPU */}
                {[
                  "M 410 132 H 260 L 210 82 H 0",
                  "M 410 164 H 290 L 240 214 H 0",
                  "M 448 186 V 295 L 388 355 V 600",
                  "M 486 148 H 720 L 780 208 H 1200",
                  "M 0 430 H 220 L 280 370 H 640 L 700 430 H 1200",
                ].map((d, i) => (
                  <g key={d}>
                    <path d={d} stroke="#0875D1" strokeOpacity="0.22" strokeWidth="1.8" />
                    <motion.path
                      d={d}
                      stroke="#12BDF5"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="40 260"
                      animate={{ strokeDashoffset: [300, 0] }}
                      transition={{ duration: 2.4 + i * 0.35, repeat: Infinity, ease: "linear" }}
                    />
                  </g>
                ))}
              </svg>
              {/* Animated Server CPU Load Equalizer */}
              <div className="hidden sm:flex absolute left-[34%] bottom-[22%] items-end gap-1.5 rounded-xl border border-[#0875D1]/20 bg-white/80 px-3.5 py-2.5 shadow-sm backdrop-blur-sm">
                {[28, 46, 34, 54, 40, 24].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ height: [h * 0.45, h, h * 0.6, h * 0.9, h * 0.45] }}
                    transition={{ duration: 1.6 + i * 0.18, repeat: Infinity, ease: "easeInOut" }}
                    className="w-2 rounded-full bg-linear-to-t from-[#0875D1] to-[#12BDF5]"
                  />
                ))}
              </div>
            </div>
          )}

          {/* 3. NETWORKING: Full-Canvas Concentric Signal Waves + Curved Mesh Packet Routing */}
          {topic === "Networking" && (
            <svg className="absolute inset-0 size-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
              {[0, 1, 2].map((i) => (
                <motion.circle
                  key={i}
                  cx="445"
                  cy="175"
                  r="18"
                  stroke="#12BDF5"
                  strokeWidth="2"
                  animate={{ r: [18, 220], opacity: [0.65, 0] }}
                  transition={{ duration: 3.4, delay: i * 1.1, repeat: Infinity, ease: "easeOut" }}
                />
              ))}
              <circle cx="445" cy="175" r="7" fill="#0875D1" />
              {[
                "M 445 175 Q 260 120 40 210",
                "M 445 175 Q 320 260 220 430",
                "M 445 175 Q 680 110 1160 190",
                "M 220 430 Q 450 480 680 390",
                "M 680 390 Q 920 340 1160 440",
                "M 40 210 Q 120 360 220 430",
              ].map((d, i) => (
                <g key={d}>
                  <path d={d} stroke="#0875D1" strokeOpacity="0.24" strokeWidth="1.6" strokeDasharray="5 6" />
                  <motion.path
                    d={d}
                    stroke="#0EA5E9"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="24 240"
                    animate={{ strokeDashoffset: [264, 0] }}
                    transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: "linear" }}
                  />
                </g>
              ))}
              {[
                [40, 210],
                [220, 430],
                [680, 390],
                [1160, 190],
              ].map(([cx, cy], i) => (
                <motion.circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r="5.5"
                  fill="#12BDF5"
                  animate={{ scale: [1, 1.45, 1] }}
                  transition={{ duration: 2, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                />
              ))}
            </svg>
          )}

          {/* 4. CYBERSECURITY: Active Firewall Shield, Lock Core & Blocked Threat Vectors */}
          {topic === "Cybersecurity" && (
            <svg className="absolute inset-0 size-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
              {/* Outer encrypted firewall rings */}
              <motion.circle
                cx="450"
                cy="285"
                r="175"
                stroke="#0875D1"
                strokeOpacity="0.32"
                strokeWidth="1.6"
                strokeDasharray="14 8 4 8"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                style={{ originX: "450px", originY: "285px" }}
              />
              <motion.circle
                cx="450"
                cy="285"
                r="128"
                stroke="#0EA5E9"
                strokeOpacity="0.4"
                strokeWidth="1.6"
                strokeDasharray="6 10"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{ originX: "450px", originY: "285px" }}
              />

              {/* Incoming threat vectors stopped at the firewall perimeter */}
              {[
                { x1: 60, y1: 110, x2: 315, y2: 205, d: 0 },
                { x1: 90, y1: 480, x2: 318, y2: 365, d: 0.9 },
                { x1: 820, y1: 120, x2: 590, y2: 205, d: 1.7 },
                { x1: 810, y1: 465, x2: 588, y2: 365, d: 2.3 },
              ].map((t, i) => (
                <g key={i}>
                  <line x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="#0875D1" strokeOpacity="0.18" strokeWidth="1.4" strokeDasharray="4 6" />
                  <motion.line
                    x1={t.x1}
                    y1={t.y1}
                    x2={t.x2}
                    y2={t.y2}
                    stroke="#0EA5E9"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeDasharray="24 260"
                    animate={{ strokeDashoffset: [284, 0] }}
                    transition={{ duration: 2.2, delay: t.d, repeat: Infinity, ease: "easeIn" }}
                  />
                  {/* Firewall block ripple at impact point */}
                  <motion.circle
                    cx={t.x2}
                    cy={t.y2}
                    r="6"
                    stroke="#12BDF5"
                    strokeWidth="2"
                    animate={{ r: [4, 24], opacity: [0.8, 0] }}
                    transition={{ duration: 2.2, delay: t.d + 1.5, repeat: Infinity, ease: "easeOut" }}
                  />
                </g>
              ))}

              {/* Central Cybersecurity Shield */}
              <motion.path
                d="M 450 205 L 512 230 V 286 C 512 328 486 358 450 374 C 414 358 388 328 388 286 V 230 L 450 205 Z"
                fill="#FFFFFF"
                fillOpacity="0.88"
                stroke="#0875D1"
                strokeWidth="2.6"
                strokeLinejoin="round"
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                style={{ originX: "450px", originY: "285px" }}
              />

              {/* Padlock inside the Shield */}
              <path
                d="M 436 282 V 270 A 14 14 0 0 1 464 270 V 282"
                stroke="#0875D1"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <rect x="429" y="282" width="42" height="32" rx="6" fill="#12BDF5" fillOpacity="0.22" stroke="#0875D1" strokeWidth="2.2" />
              <circle cx="450" cy="296" r="3.5" fill="#0875D1" />
              <line x1="450" y1="299" x2="450" y2="306" stroke="#0875D1" strokeWidth="2.2" strokeLinecap="round" />

              {/* Vertical security scan line sweeping across the shield */}
              <motion.line
                x1="392"
                x2="508"
                y1="215"
                y2="215"
                stroke="#12BDF5"
                strokeWidth="2.4"
                strokeLinecap="round"
                animate={{ y1: [218, 362, 218], y2: [218, 362, 218], opacity: [0.3, 0.95, 0.3] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              />
            </svg>
          )}

          {/* 5. SOFTWARE: Laptop Workstation, Collaborating Developers, App Windows & Build Pipelines */}
          {topic === "Software" && (
            <svg className="absolute inset-0 size-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
              {/* Animated API / Git commit pipelines connecting developers, laptop, and app/database */}
              {[
                { d: "M 180 215 Q 290 215 365 265", dur: 2.4 },
                { d: "M 535 265 Q 640 215 745 215", dur: 2.6 },
                { d: "M 450 350 V 455 H 640", dur: 2.8 },
                { d: "M 180 250 V 415 H 355", dur: 3.1 },
              ].map((p, i) => (
                <g key={i}>
                  <path d={p.d} stroke="#0875D1" strokeOpacity="0.22" strokeWidth="1.6" strokeDasharray="5 6" />
                  <motion.path
                    d={p.d}
                    stroke="#12BDF5"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeDasharray="28 240"
                    animate={{ strokeDashoffset: [268, 0] }}
                    transition={{ duration: p.dur, delay: i * 0.3, repeat: Infinity, ease: "linear" }}
                  />
                </g>
              ))}

              {/* Central Laptop Workstation with Live Typing Code */}
              <motion.g
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Laptop screen bezel */}
                <rect x="365" y="210" width="170" height="112" rx="12" fill="#FFFFFF" fillOpacity="0.9" stroke="#0875D1" strokeWidth="2.4" />
                {/* Window dots */}
                <circle cx="383" cy="226" r="3" fill="#0875D1" fillOpacity="0.55" />
                <circle cx="394" cy="226" r="3" fill="#12BDF5" />
                <circle cx="405" cy="226" r="3" fill="#0EA5E9" fillOpacity="0.65" />
                {/* Live typing code bars inside laptop screen */}
                {[
                  { y: 244, w: 96, d: 0 },
                  { y: 260, w: 124, d: 0.35 },
                  { y: 276, w: 78, d: 0.7 },
                  { y: 292, w: 112, d: 1.05 },
                ].map((line, i) => (
                  <motion.rect
                    key={i}
                    x="384"
                    y={line.y}
                    height="7"
                    rx="3.5"
                    fill={i % 2 === 0 ? "#0875D1" : "#12BDF5"}
                    fillOpacity="0.55"
                    animate={{ width: [0, line.w, line.w, 0] }}
                    transition={{ duration: 4, delay: line.d, repeat: Infinity, ease: "easeInOut" }}
                  />
                ))}
                {/* Laptop base / keyboard deck */}
                <path d="M 342 322 H 558 L 544 342 H 356 L 342 322 Z" fill="#FFFFFF" fillOpacity="0.9" stroke="#0875D1" strokeWidth="2.2" strokeLinejoin="round" />
                <line x1="422" y1="331" x2="478" y2="331" stroke="#12BDF5" strokeWidth="2.4" strokeLinecap="round" />
              </motion.g>

              {/* Left Developer / Worker Node */}
              <motion.g
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="150" cy="215" r="34" fill="#FFFFFF" fillOpacity="0.88" stroke="#0875D1" strokeWidth="2" />
                <circle cx="150" cy="204" r="10" stroke="#0875D1" strokeWidth="2" fill="#12BDF5" fillOpacity="0.2" />
                <path d="M 131 232 C 131 221 169 221 169 232" stroke="#0875D1" strokeWidth="2" strokeLinecap="round" />
              </motion.g>

              {/* Right Developer / Worker Node */}
              <motion.g
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.2, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="775" cy="215" r="34" fill="#FFFFFF" fillOpacity="0.88" stroke="#0875D1" strokeWidth="2" />
                <circle cx="775" cy="204" r="10" stroke="#0875D1" strokeWidth="2" fill="#12BDF5" fillOpacity="0.2" />
                <path d="M 756 232 C 756 221 794 221 794 232" stroke="#0875D1" strokeWidth="2" strokeLinecap="round" />
              </motion.g>

              {/* Connected Software App Window (Bottom Right) */}
              <motion.g
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.8, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect x="640" y="410" width="118" height="78" rx="10" fill="#FFFFFF" fillOpacity="0.88" stroke="#0EA5E9" strokeWidth="2" />
                <line x1="640" y1="430" x2="758" y2="430" stroke="#0EA5E9" strokeOpacity="0.4" strokeWidth="1.6" />
                <rect x="654" y="442" width="38" height="32" rx="5" fill="#12BDF5" fillOpacity="0.22" stroke="#0875D1" strokeWidth="1.4" />
                <line x1="702" y1="448" x2="744" y2="448" stroke="#0875D1" strokeWidth="2" strokeLinecap="round" />
                <line x1="702" y1="460" x2="736" y2="460" stroke="#12BDF5" strokeWidth="2" strokeLinecap="round" />
                <line x1="702" y1="472" x2="740" y2="472" stroke="#0875D1" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
              </motion.g>

              {/* Rotating Software Build Gear */}
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                style={{ originX: "450px", originY: "130px" }}
              >
                <circle cx="450" cy="130" r="24" stroke="#0EA5E9" strokeWidth="2.2" strokeDasharray="7 6" />
                <circle cx="450" cy="130" r="10" stroke="#0875D1" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.85" />
              </motion.g>
            </svg>
          )}

          {/* 6. CONSULTING: Full-Canvas Rising Strategy Bar Chart + Growth Trajectory */}
          {topic === "Consulting" && (
            <svg className="absolute inset-0 size-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
              {[
                { x: 90, h: 55 },
                { x: 165, h: 90 },
                { x: 240, h: 125 },
                { x: 315, h: 165 },
                { x: 390, h: 215 },
                { x: 465, h: 270 },
                { x: 540, h: 320 },
              ].map((b, i) => (
                <motion.rect
                  key={b.x}
                  x={b.x}
                  y={500 - b.h}
                  width="36"
                  height={b.h}
                  rx="8"
                  fill="url(#consultBar)"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: [0.75, 1, 0.85, 1] }}
                  transition={{ duration: 3, delay: i * 0.18, repeat: Infinity, ease: "easeInOut" }}
                  style={{ originY: "500px" }}
                />
              ))}
              <path d="M 30 470 Q 260 400 440 265 T 960 95" stroke="#0875D1" strokeOpacity="0.28" strokeWidth="2.4" />
              <motion.path
                d="M 30 470 Q 260 400 440 265 T 960 95"
                stroke="#12BDF5"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="75 480"
                animate={{ strokeDashoffset: [555, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle
                cx="560"
                cy="205"
                r="7"
                fill="#0EA5E9"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
              <defs>
                <linearGradient id="consultBar" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#12BDF5" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#0875D1" stopOpacity="0.08" />
                </linearGradient>
              </defs>
            </svg>
          )}

          {/* 7. AUDIT & CLOUD: Full-Canvas Floating Clouds + Upward Sync Streams + Checkmark Pulse */}
          {topic === "Audit & Cloud" && (
            <svg className="absolute inset-0 size-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
              <motion.path
                d="M 365 215 H 525 A 36 36 0 0 0 525 143 A 52 52 0 0 0 423 130 A 40 40 0 0 0 365 215 Z"
                fill="#FFFFFF"
                fillOpacity="0.88"
                stroke="#0EA5E9"
                strokeWidth="2.2"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path
                d="M 90 165 H 215 A 26 26 0 0 0 215 113 A 36 36 0 0 0 144 104 A 28 28 0 0 0 90 165 Z"
                fill="#12BDF5"
                fillOpacity="0.1"
                stroke="#0875D1"
                strokeOpacity="0.3"
                strokeWidth="1.6"
                animate={{ x: [0, 26, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path
                d="M 240 420 H 360 A 24 24 0 0 0 360 372 A 34 34 0 0 0 293 364 A 26 26 0 0 0 240 420 Z"
                fill="#12BDF5"
                fillOpacity="0.12"
                stroke="#0875D1"
                strokeOpacity="0.32"
                strokeWidth="1.6"
                animate={{ x: [0, -24, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />
              {[410, 445, 480].map((x, i) => (
                <motion.line
                  key={x}
                  x1={x}
                  y1="360"
                  x2={x}
                  y2="235"
                  stroke="#12BDF5"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="16 110"
                  animate={{ strokeDashoffset: [0, 126] }}
                  transition={{ duration: 1.8 + i * 0.25, repeat: Infinity, ease: "linear" }}
                />
              ))}
              <motion.path
                d="M 426 176 L 442 192 L 474 158"
                stroke="#0875D1"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: [0, 1, 1, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </svg>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Hero() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [highlightWord, setHighlightWord] = useState<number>(-1);

  useEffect(() => {
    let intervalId: number | undefined;
    const startTimer = window.setTimeout(() => {
      setHighlightWord(0);
      intervalId = window.setInterval(() => {
        setHighlightWord((prev) => (prev + 1) % 3);
      }, 1500);
    }, 650);
    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  const selected = activeIdx !== null ? heroCategories[activeIdx] : null;
  const heroImages = [
    { key: "default", src: heroIllustration, alt: "e-nnovations IT 3D Cloud, Server, Cybersecurity and Network Infrastructure" },
    ...heroCategories.map((c) => ({ key: c.label, src: c.img, alt: `${c.label} — e-nnovations IT Solutions` })),
  ];
  const activeKey = selected ? selected.label : "default";

  return (
    <section
      id="top"
      className="relative z-10 mt-[68px] flex min-h-[calc(100dvh-68px)] w-full flex-col justify-between overflow-hidden bg-linear-to-r from-white via-[#F6FAFF] to-[#DCEEFF]"
    >
      {/* Dynamic topic-aware motion background */}
      <HeroBgAnimation topic={activeKey} />

      {/* Seamless full-bleed right-side hero image crossfade (default + 6 categories, zero blink) */}
      <div className="pointer-events-none absolute top-4 right-0 bottom-20 hidden w-[54%] overflow-hidden lg:block">
        {heroImages.map((item) => {
          const isOn = item.key === activeKey;
          return (
            <motion.img
              key={item.key}
              src={item.src}
              alt={item.alt}
              initial={false}
              animate={{
                opacity: isOn ? 1 : 0,
                scale: isOn ? 1 : 1.05,
              }}
              transition={{
                opacity: { duration: 0.65, ease: "easeInOut" },
                scale: { duration: 0.85, ease: "easeOut" },
              }}
              className="absolute inset-0 size-full object-cover object-center brightness-105 contrast-105 saturate-110 will-change-transform"
              style={{
                zIndex: isOn ? 1 : 0,
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 18%, rgba(0,0,0,0.92) 42%, black 100%), linear-gradient(to top, transparent 0%, black 16%, black 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 18%, rgba(0,0,0,0.92) 42%, black 100%)",
                maskComposite: "intersect",
              }}
            />
          );
        })}
        {/* Soft white/blue blend along bottom so illustration melts cleanly into the white category bar */}
        <div className="absolute inset-x-0 bottom-0 z-10 h-32 bg-linear-to-t from-white via-white/80 to-transparent" />
      </div>

      {/* Main Split Hero Content */}
      <div className="site-shell relative z-10 my-auto grid w-full items-center gap-6 pt-10 pb-4 sm:pt-14 sm:pb-6 lg:grid-cols-[0.9fr_1.1fr] lg:pt-16">
        {/* Left Section — exact corporate editorial hierarchy */}
        <div className="min-w-0">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.7, ease }}
            className="text-[clamp(2.75rem,5.2vw,4.75rem)] font-extrabold leading-[1.03] tracking-tight text-[#092B62]"
          >
            {["Build", "Smarter", "Infrastructure"].map((word, idx) => {
              const isHighlighted = highlightWord === idx;
              return (
                <motion.span
                  key={word}
                  animate={{
                    color: isHighlighted ? "#0EA5E9" : "#092B62",
                    x: isHighlighted ? 4 : 0,
                  }}
                  transition={{ duration: 0.65, ease: "easeInOut" }}
                  className="block will-change-transform"
                >
                  {word}
                </motion.span>
              );
            })}
          </motion.h1>

          {/* Signature royal-blue to subtle orange accent underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.25, duration: 0.6, ease }}
            className="mt-3 flex h-[3px] w-32 origin-left overflow-hidden rounded-full"
          >
            <span className="h-full w-2/3 bg-linear-to-r from-[#0875D1] to-[#12BDF5]" />
            <span className="h-full w-1/3 bg-linear-to-r from-[#F97316] to-transparent" />
          </motion.div>
        </div>

        {/* Mobile/Tablet Hero Image Preview */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl shadow-[0_20px_50px_-20px_rgba(9,43,98,0.35)] lg:hidden">
          {heroImages.map((item) => {
            const isOn = item.key === activeKey;
            return (
              <motion.img
                key={item.key}
                src={item.src}
                alt={item.alt}
                initial={false}
                animate={{ opacity: isOn ? 1 : 0, scale: isOn ? 1 : 1.05 }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
                className="absolute inset-0 size-full object-cover object-center"
                style={{ zIndex: isOn ? 1 : 0 }}
              />
            );
          })}
        </div>
      </div>

      {/* Bottom 6 Service Categories Strip — click to preview each image in Hero */}
      <div className="relative z-20 w-full bg-linear-to-t from-white via-white/95 to-transparent pt-4 pb-6 sm:pb-8">
        <div className="site-shell">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease }}
            className="grid grid-cols-2 gap-y-4 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-[#092B62]/15"
          >
            {heroCategories.map((cat, i) => {
              const Icon = cat.icon;
              const isOn = activeIdx === i;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setActiveIdx(isOn ? null : i)}
                  className={`group relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl px-3 py-2 text-center transition-all duration-300 hover:-translate-y-1 ${
                    isOn ? "bg-[#0875D1]/10" : "hover:bg-[#0875D1]/5"
                  }`}
                >
                  <Icon
                    className={`size-7 transition-colors duration-300 sm:size-8 ${
                      isOn ? "text-[#12BDF5]" : "text-[#0875D1] group-hover:text-[#12BDF5]"
                    }`}
                    strokeWidth={1.6}
                  />
                  <span
                    className={`text-xs font-semibold sm:text-sm ${
                      isOn ? "text-[#0875D1]" : "text-[#092B62]"
                    }`}
                  >
                    {cat.label}
                  </span>
                  {isOn && (
                    <motion.span
                      layoutId="hero-cat-underline"
                      className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full bg-linear-to-r from-[#0875D1] to-[#12BDF5]"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Computing", "Networking", "Cybersecurity", "Software", "Consulting", "Audit & Cloud"];
  return (
    <div className="relative z-20 overflow-hidden border-y border-border bg-secondary/80 py-5 backdrop-blur-sm">
      <div className="animate-marquee flex w-max gap-12">
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12 text-xl font-semibold text-muted-foreground" style={{ fontFamily: "var(--font-display)" }}>
            {t}<span className="size-2 rounded-full bg-primary shadow-[0_0_10px_var(--brand)]" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (inView) {
      const c = animate(0, to, { duration: 2, onUpdate: (n) => setV(Math.round(n)) });
      return c.stop;
    }
  }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

function About() {
  const stats = [
    { big: <Counter to={15} suffix="+" />, label: "Years of Experience", icon: Award, hint: "Proven delivery across enterprise IT" },
    { big: "Trusted", label: "by Businesses Across Industries", icon: UserCheck, hint: "Partners who stay for the long run" },
    { big: "End-to-End", label: "IT Infrastructure Solutions", icon: Layers, hint: "From design to deploy and support" },
    { big: "Focused", label: "on Reliability, Security & Scalability", icon: Target, hint: "Built for uptime and growth" },
  ];
  return (
    <section id="about" className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 h-64 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--brand)_12%,transparent),transparent_70%)]" />
      <div className="site-shell relative">
        <SectionHead tag="Who we are" title={<>A trusted IT infrastructure partner for <span className="text-gradient">modern businesses</span></>}
          text="e-nnovations IT Solutions is a Bengaluru-based IT infrastructure solutions provider, helping organizations build, modernise, and manage their technology environments — reliable, secure, and scalable solutions for day-to-day operations and long-term growth." />
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} className="relative grid gap-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-0">
          {stats.map((s, i) => (
            <motion.div key={i} variants={staggerChild} className="relative">
              {i > 0 && <span className="absolute left-0 top-4 hidden h-[calc(100%-1rem)] w-px bg-linear-to-b from-transparent via-primary/30 to-transparent xl:block" />}
              <motion.div className="group relative px-1 text-center xl:px-8" whileHover="hover" initial="rest" animate="rest">
                <motion.div className="mx-auto mb-5 grid size-14 place-items-center text-primary" variants={{ rest: { scale: 1, y: 0 }, hover: { scale: 1.14, y: -4 } }} transition={{ duration: 0.35 }}>
                  <s.icon className="size-8 drop-shadow-[0_0_14px_color-mix(in_oklab,var(--brand)_55%,transparent)]" />
                </motion.div>
                <div className="text-4xl font-extrabold tracking-tight text-gradient sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>{s.big}</div>
                <p className="mt-3 text-sm font-medium text-foreground/80 sm:text-base">{s.label}</p>
                <motion.p className="mt-3 text-xs text-primary/80 sm:text-sm" variants={{ rest: { opacity: 0, y: 8 }, hover: { opacity: 1, y: 0 } }} transition={{ duration: 0.3 }}>{s.hint}</motion.p>
                <motion.span className="mx-auto mt-5 block h-0.5 origin-center bg-linear-to-r from-transparent via-primary to-transparent" variants={{ rest: { scaleX: 0.25, opacity: 0.35 }, hover: { scaleX: 1, opacity: 1 } }} />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const services = [
  { icon: Cpu, t: "Computing", d: "Devices and infrastructure for modern work.", img: "/services/computing.jpg" },
  { icon: Network, t: "Networking", d: "Reliable and secure connectivity for your business.", img: "/services/networking.jpg" },
  { icon: Cloud, t: "Cloud", d: "Flexible solutions to scale and innovate.", img: "/services/cloud.jpg" },
  { icon: ShieldCheck, t: "Security", d: "Protection for your people, data and systems.", img: "/services/security.jpg" },
  { icon: AppWindow, t: "Software", d: "Essential software solutions and licensing.", img: "/services/software.jpg" },
  { icon: Lightbulb, t: "Consulting", d: "Expert guidance to plan, deploy and optimize.", img: "/services/consulting.jpg" },
];

function Services() {
  return (
    <section id="services" className="relative py-16 sm:py-24 lg:py-28">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-primary/5 to-transparent" />
      <div className="site-shell relative">
        <SectionHead tag="What we do" title={<>Everything your business runs on, <span className="text-gradient">under one roof</span></>}
          text="From computing and networking to cloud, security, software, and consulting — the right technology, backed by expert guidance and dedicated support." />
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} className="grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
          {services.map((s) => (
            <motion.div key={s.t} variants={staggerChild} whileHover={{ y: -10 }} transition={{ duration: 0.35 }} className="group relative h-full min-h-[280px] overflow-hidden rounded-3xl border border-primary/25 bg-slate-950 p-8 shadow-[0_14px_34px_-22px_rgba(9,43,98,0.45)] transition-shadow duration-300 hover:shadow-[0_22px_48px_-20px_var(--brand)]">
              <img src={s.img} alt={s.t} className="absolute inset-0 size-full object-cover scale-100 transition-transform duration-700 ease-out group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/55 to-slate-950/25 transition-opacity duration-500 group-hover:from-slate-950/85 group-hover:via-slate-950/45" />
              <div className="relative z-10 flex h-full min-h-[220px] flex-col">
                <div className="brightness-0 invert"><AnimIcon icon={s.icon} /></div>
                <h3 className="mt-6 text-2xl font-bold text-white">{s.t}</h3>
                <p className="mt-3 text-white/85">{s.d}</p>
                <div className="mt-auto pt-6"><div className="h-0.5 w-12 bg-sky-400 transition-all duration-500 group-hover:w-full group-hover:bg-white" /></div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Computing() {
  const items = [
    { icon: Monitor, t: "Endpoint Computing", d: "Laptops, desktops, workstations, tablets, accessories and peripherals.", tag: "Devices" },
    { icon: Globe, t: "Digital Workspace", d: "VDI, mobile device management, endpoint security and PC lifecycle services.", tag: "Workspace" },
    { icon: Server, t: "Enterprise Computing", d: "Tower, rack and blade servers, right-sized for performance and reliability.", tag: "Servers" },
    { icon: HardDrive, t: "Enterprise Storage", d: "NAS, SAN and cloud storage to protect your critical business data.", tag: "Storage" },
    { icon: Database, t: "Hyperconverged Infrastructure", d: "On-premises, cloud-based and hybrid HCI for simpler management.", tag: "HCI" },
  ];
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const onStageMove = (e: MouseEvent) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onStageLeave = () => { mx.set(0); my.set(0); };
  const current = items[active];

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,color-mix(in_oklab,var(--brand)_14%,transparent),transparent_55%),radial-gradient(ellipse_at_90%_70%,color-mix(in_oklab,var(--brand-glow)_12%,transparent),transparent_50%)]" />
      <div className="site-shell relative">
        <div className="mb-10 max-w-3xl sm:mb-14">
          <Reveal>
            <motion.span
              className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary shadow-[0_0_24px_-8px_var(--brand)]"
              animate={{ boxShadow: ["0 0 18px -8px var(--brand)", "0 0 32px -6px var(--brand-glow)", "0 0 18px -8px var(--brand)"] }}
              transition={{ duration: 3.2, repeat: Infinity }}
            >
              <Cpu className="size-3.5" /> Computing
            </motion.span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Keep your workforce{" "}
              <span className="text-gradient">equipped, secure & productive</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
              From individual devices to enterprise-wide workspaces, we deliver end-to-end computing solutions.
            </p>
          </Reveal>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <Reveal>
            <motion.div
              ref={stageRef}
              onMouseMove={onStageMove}
              onMouseLeave={onStageLeave}
              style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
              className="relative min-h-[340px] overflow-hidden rounded-[2rem] border border-white/20 shadow-[0_30px_80px_-40px_oklch(0.35_0.08_255/55%)] sm:min-h-[420px] lg:min-h-full"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.t}
                  src="/services/computing.jpg"
                  alt={current.t}
                  initial={{ opacity: 0, scale: 1.14 }}
                  animate={{ opacity: 1, scale: 1.04 }}
                  exit={{ opacity: 0, scale: 1.08 }}
                  transition={{ duration: 0.55, ease }}
                  className="absolute inset-0 size-full object-cover"
                  style={{ objectPosition: `${20 + active * 15}% center` }}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10" />
              <motion.div
                className="absolute -left-10 top-10 size-44 rounded-full bg-primary/40 blur-3xl"
                animate={{ x: [0, 40, 0], opacity: [0.35, 0.7, 0.35] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              <motion.div
                className="absolute -right-8 bottom-16 size-52 rounded-full bg-accent/35 blur-3xl"
                animate={{ y: [0, -30, 0], opacity: [0.3, 0.65, 0.3] }}
                transition={{ duration: 6, repeat: Infinity }}
              />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-7">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur">
                  {current.tag}
                </span>
                <span className="text-sm font-bold text-white/80" style={{ fontFamily: "var(--font-display)" }}>
                  0{active + 1} / 0{items.length}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.t}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    <div className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-white/15 text-white shadow-[0_0_30px_-8px_white] backdrop-blur">
                      <current.icon className="size-6" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
                      {current.t}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm text-white/85 sm:text-base">{current.d}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </Reveal>

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="flex flex-col justify-center gap-2"
            onMouseLeave={() => setActive(0)}
          >
            {items.map((it, i) => {
              const Icon = it.icon;
              const isOn = active === i;
              return (
                <motion.button
                  key={it.t}
                  type="button"
                  variants={staggerChild}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group relative overflow-hidden rounded-2xl px-4 py-4 text-left transition-all duration-300 sm:px-5 sm:py-5 ${
                    isOn
                      ? "text-primary-foreground shadow-[0_18px_40px_-18px_var(--brand)]"
                      : "text-foreground hover:bg-primary/5"
                  }`}
                >
                  {isOn && (
                    <motion.span
                      layoutId="computing-active"
                      className="absolute inset-0 rounded-2xl bg-primary"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                  <div className="relative z-10 flex items-start gap-4">
                    <div className={`mt-0.5 grid size-11 shrink-0 place-items-center rounded-xl ${isOn ? "bg-white/20 text-white" : "bg-primary/10 text-primary"}`}>
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-bold tracking-widest ${isOn ? "text-white/70" : "text-primary/70"}`}>
                          0{i + 1}
                        </span>
                        <h3 className="text-base font-bold sm:text-lg">{it.t}</h3>
                      </div>
                      <motion.p
                        initial={false}
                        animate={{ height: isOn ? "auto" : 0, opacity: isOn ? 1 : 0, marginTop: isOn ? 8 : 0 }}
                        className={`overflow-hidden text-sm ${isOn ? "text-white/85" : "text-muted-foreground"}`}
                      >
                        {it.d}
                      </motion.p>
                    </div>
                    <motion.span animate={{ x: isOn ? 0 : -4, opacity: isOn ? 1 : 0.35 }} className="mt-1">
                      <ArrowRight className="size-4" />
                    </motion.span>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Networking() {
  const active = [["Switches", Network], ["Routers", Router], ["Wi-Fi", Wifi], ["SD-WAN", Globe]] as const;
  const passive = [["Structured cabling", Cable], ["Data centre design & build", Server], ["Racks & accessories", Layers], ["Integration services", Zap]] as const;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section ref={ref} className="relative overflow-hidden border-t border-border/60 bg-white py-16 sm:py-24 lg:py-28">
      <motion.div style={{ y: imgY }} className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-20 sm:w-1/2">
        <img src="/services/networking.jpg" alt="" className="size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-l from-transparent to-background" />
      </motion.div>
      <div className="site-shell relative">
        <SectionHead tag="Networking" title={<>A stronger, smarter and <span className="text-gradient">more connected</span> business</>}
          text="We design, implement and manage reliable network infrastructure — from datacentre and campus design to secure access and performance optimisation." />
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          {([["Datacentre Networking", "Robust, reliable and resilient design balancing performance, scalability, sustainability, service quality and security.", active, "Active Networking"],
            ["Campus Networking", "Connects facilities seamlessly — topology, connectivity, monitoring, management, user experience and security.", passive, "Passive Networking"]] as const).map(([t, d, list, lt], i) => (
            <Reveal key={t} i={i} variant="slide">
              <motion.div whileHover={{ y: -8 }} className="h-full rounded-3xl border border-border/80 bg-card/90 p-8 backdrop-blur-sm shadow-[0_0_40px_-28px_var(--brand)]">
                <h3 className="text-2xl font-bold">{t}</h3>
                <p className="mt-3 text-muted-foreground">{d}</p>
                <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-primary">{lt}</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {list.map(([n, I]) => (
                    <motion.div key={n} whileHover={{ scale: 1.05, y: -2 }} className="flex items-center gap-3 rounded-xl bg-secondary p-3 text-sm">
                      <I className="size-5 shrink-0 text-accent" /><span className="min-w-0">{n}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Security() {
  const items = [
    ["Firewall", "Your first line of defence, monitoring and controlling traffic based on predefined security rules.", Lock],
    ["Secure Access Service Edge", "Converged network and security-as-a-service for branches, remote workers and on-prem users.", Globe],
    ["Breach Protection", "XDR, email threat defence and secure endpoint & network analysis to contain breaches early.", ShieldCheck],
    ["End User Protection", "Posture & authentication, email and endpoint security, remote browser isolation.", UserCheck],
    ["Cloud Protection", "Vulnerability management, workload & app security, multicloud defence, attack surface management.", Cloud],
  ] as const;
  return (
    <section id="security" className="site-shell py-16 sm:py-24 lg:py-28">
      <SectionHead tag="Cybersecurity" title={<>Stronger security for <span className="text-gradient">uninterrupted business</span></>}
        text="Modern, layered security solutions that protect your people, data and infrastructure — from threat prevention to compliance." />
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
        {items.map(([t, d, I], i) => (
          <Reveal key={t} i={i} className={i === 0 ? "lg:row-span-2" : ""}>
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group relative h-full overflow-hidden rounded-3xl p-8 ${i === 0 ? "bg-primary text-primary-foreground shadow-[0_0_50px_-12px_var(--brand)]" : "glass"}`}
            >
              <motion.span
                className="pointer-events-none absolute inset-0 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(circle at 30% 20%, color-mix(in oklab, var(--brand-glow) 45%, transparent), transparent 55%)" }}
              />
              <span className="absolute right-6 top-4 text-6xl font-extrabold opacity-15" style={{ fontFamily: "var(--font-display)" }}>0{i + 1}</span>
              {i === 0 ? (
                <motion.div
                  initial={{ scale: 0.65, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 180, damping: 14 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.08, 1], filter: ["drop-shadow(0 0 0px transparent)", "drop-shadow(0 0 18px rgba(255,255,255,0.55))", "drop-shadow(0 0 0px transparent)"] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <I className="size-16" />
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div whileHover={{ scale: 1.15 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}>
                  <AnimIcon icon={I} glow />
                </motion.div>
              )}
              <h3 className={`relative mt-6 font-bold ${i === 0 ? "text-3xl" : "text-xl"}`}>{t}</h3>
              <p className={`relative mt-3 ${i === 0 ? "text-lg opacity-90" : "text-muted-foreground"}`}>{d}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Software() {
  const tags = [
    ["Productivity", AppWindow], ["Open Source", Layers], ["Linux", Server], ["Backup", HardDrive],
    ["Virtualization", Cloud], ["Identity", UserCheck], ["Observability", TrendingUp], ["Mobility", Wifi],
    ["Collaboration", Globe], ["Remote Access", Lock], ["Community", Award], ["Learning", Lightbulb],
    ["Creativity", Zap], ["Design", Target], ["Monitoring", ClipboardCheck], ["Business", Headset],
  ] as const;
  return (
    <section className="border-t border-border/60 bg-white py-16 sm:py-24 lg:py-28">
      <div className="site-shell text-center">
        <SectionHead tag="Software solutions" title={<>Powering smarter operations for a <span className="text-gradient">future-ready business</span></>}
          text="Operating systems, productivity, security and specialised applications — the right software, licensing and support, backed by trusted global OEMs." />
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {tags.map(([t, Icon], i) => (
            <motion.span
              key={t}
              variants={staggerChild}
              whileHover={{ scale: 1.08, y: -6 }}
              className="inline-flex cursor-default items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 font-medium shadow-sm transition-colors hover:border-primary hover:text-primary hover:shadow-[0_0_22px_-6px_var(--brand)] sm:px-5"
            >
              <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 2.4 + (i % 4) * 0.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.05 }}>
                <Icon className="size-4 text-primary" />
              </motion.span>
              {t}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Consulting() {
  const list = [
    ["Server Virtualization Assessment", "Identify virtualization opportunities for improved efficiency."],
    ["Network Virtualization", "Virtualizing network resources for flexible management."],
    ["Storage Virtualization", "Pooling storage resources for efficient allocation."],
    ["Virtualized Desktop Infrastructure", "Hosting desktops centrally for secure access."],
    ["Application Delivery Networking", "Optimizing application performance across networks."],
    ["GPU Virtualization", "Sharing GPU resources across multiple workloads."],
    ["Active Directory Migration", "Seamless transition of identity management systems."],
    ["Data Centre Relocation", "Safe, planned movement of infrastructure locations."],
  ];
  const why = [
    ["Experienced Experts", Award, 15, "+"],
    ["Business-Focused Approach", Target, 100, "%"],
    ["End-to-End Support", Headset, 24, "/7"],
    ["Measurable Outcomes", TrendingUp, 98, "%"],
  ] as const;
  return (
    <section id="consulting" className="site-shell py-16 sm:py-24 lg:py-28">
      <SectionHead tag="Consulting & professional services" title={<>Expert guidance. Practical solutions. <span className="text-gradient">Measurable outcomes.</span></>}
        text="Our engineers carry an extensive portfolio across products, vendors and platforms — backed by a well-structured escalation matrix for consistently high service quality." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {list.map(([t, d], i) => (
          <Reveal key={t} i={i % 4} variant="slide">
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/60 hover:shadow-[0_16px_36px_-22px_var(--brand)]"
            >
              <div className="text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-3 font-bold transition-colors group-hover:text-primary">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16">
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-linear-to-br from-primary/10 via-card to-accent/10 p-8 sm:p-10">
          <motion.div className="absolute -left-10 top-0 size-40 rounded-full bg-primary/20 blur-3xl" animate={{ x: [0, 30, 0], opacity: [0.4, 0.7, 0.4] }} transition={{ duration: 6, repeat: Infinity }} />
          <h3 className="relative text-center text-2xl font-bold sm:text-3xl">Why choose us</h3>
          <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {why.map(([t, I, n, suffix]) => (
              <motion.div key={t} variants={staggerChild} className="flex flex-col items-center gap-3 text-center">
                <AnimIcon icon={I} glow />
                <div className="text-3xl font-extrabold text-gradient" style={{ fontFamily: "var(--font-display)" }}>
                  <Counter to={n} suffix={suffix} />
                </div>
                <span className="font-semibold">{t}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}

function Audit() {
  const steps = [
    {
      t: "VAPT Audit",
      d: "Vulnerability assessment and penetration testing through simulated attacks.",
      color: "#0875D1",
      grad: "from-[#0875D1] to-[#12BDF5]",
      glow: "rgba(18, 189, 245, 0.55)",
      phase: "Phase 01 · Assess",
    },
    {
      t: "Comprehensive Reporting",
      d: "Detailed findings documented for clear visibility.",
      color: "#8B5CF6",
      grad: "from-[#6366F1] to-[#EC4899]",
      glow: "rgba(139, 92, 246, 0.55)",
      phase: "Phase 02 · Secure",
    },
    {
      t: "Mitigation Support",
      d: "Expert guidance to resolve identified vulnerabilities.",
      color: "#10B981",
      grad: "from-[#06B6D4] to-[#10B981]",
      glow: "rgba(16, 185, 129, 0.55)",
      phase: "Phase 03 · Improve",
    },
  ];
  const cards = [
    ["Cloud Strategy & Roadmap", "Detailed infrastructure assessment with actionable insights for security, reliability and efficiency.", TrendingUp],
    ["Compliance Services", "Evaluating controls, vulnerabilities and risks to find weaknesses and misconfigurations.", ClipboardCheck],
    ["Cloud Migration", "Seamless migration of infrastructure, apps and data to AWS, Azure, GCP and private cloud.", Cloud],
  ] as const;
  return (
    <section className="border-t border-border/60 bg-white py-16 sm:py-24 lg:py-28">
      <div className="site-shell">
        <SectionHead tag="Audit & compliance" title={<>Assess. Secure. <span className="text-gradient">Improve.</span></>}
          text="Robust security backed by a dedicated security command centre, delivering structured L1–L4 support operations." />

        {/* Complete 1 -> 2 -> 3 Flow with Colorful Glowing Energy Line */}
        <div className="relative grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
          {/* Desktop horizontal colorful glowing flow track connecting badge 1 -> 2 -> 3 */}
          <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-8 hidden h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-slate-200/80 md:block">
            {/* Scroll-reveal base colorful gradient line */}
            <motion.div
              className="h-full w-full rounded-full bg-linear-to-r from-[#0875D1] via-[#8B5CF6] via-[#EC4899] to-[#10B981]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease }}
              style={{ transformOrigin: "left" }}
            />
            {/* Continuous sweeping glowing energy pulse */}
            <motion.div
              className="absolute inset-y-0 w-1/3 rounded-full bg-linear-to-r from-transparent via-white to-transparent opacity-95"
              animate={{ left: ["-35%", "115%"] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
              style={{ filter: "drop-shadow(0 0 8px #12BDF5)" }}
            />
          </div>

          {/* Outer colorful glow aura behind the horizontal flow line */}
          <motion.div
            className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-8 hidden h-3 -translate-y-1/2 rounded-full bg-linear-to-r from-[#12BDF5] via-[#EC4899] to-[#10B981] blur-md md:block"
            initial={{ scaleX: 0, opacity: 0.45 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            animate={{ opacity: [0.35, 0.8, 0.35] }}
            transition={{
              scaleX: { duration: 1.4, ease },
              opacity: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{ transformOrigin: "left" }}
          />

          {/* Mobile vertical glowing flow line */}
          <div className="pointer-events-none absolute bottom-16 left-7 top-8 w-1 overflow-hidden rounded-full bg-linear-to-b from-[#0875D1] via-[#8B5CF6] to-[#10B981] md:hidden">
            <motion.div
              className="absolute inset-x-0 h-1/3 rounded-full bg-linear-to-b from-transparent via-white to-transparent"
              animate={{ top: ["-35%", "115%"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {steps.map((s, i) => (
            <Reveal key={s.t} i={i} variant="rotate" className="relative pl-16 md:pl-0">
              <div className="flex flex-col items-start md:items-center md:text-center">
                {/* Glowing colorful step node with rotate-on-hover + pulsing halo */}
                <div className="absolute left-0 top-0 md:relative">
                  <motion.span
                    className={`absolute -inset-2 rounded-full bg-linear-to-r ${s.grad} opacity-40 blur-md`}
                    animate={{ scale: [0.95, 1.25, 0.95], opacity: [0.35, 0.75, 0.35] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.45, ease: "easeInOut" }}
                  />
                  <motion.div
                    className={`relative z-10 grid size-14 place-items-center rounded-full bg-linear-to-br ${s.grad} text-xl font-extrabold text-white ring-4 ring-white md:size-16`}
                    style={{ boxShadow: `0 10px 28px -4px ${s.glow}` }}
                    whileHover={{ rotate: 360, scale: 1.12 }}
                    transition={{ duration: 0.6 }}
                  >
                    {i + 1}
                  </motion.div>
                </div>

                {/* Flow step card */}
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="relative mt-0 w-full overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-xs transition-shadow duration-300 hover:shadow-[0_18px_38px_-22px_var(--brand)] md:mt-6"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${s.grad}`} />
                  <span
                    className="inline-block rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-widest"
                    style={{ backgroundColor: `${s.color}18`, color: s.color }}
                  >
                    {s.phase}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-foreground">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{s.d}</p>
                </motion.div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:gap-6 md:grid-cols-3">
          {cards.map(([t, d, I], i) => (
            <Reveal key={t} i={i} variant="rotate">
              <motion.div whileHover={{ y: -10, rotate: 0.5 }} className="h-full rounded-3xl border border-border bg-card p-6 sm:p-8 hover:shadow-[0_18px_40px_-24px_var(--brand)]">
                <AnimIcon icon={I} glow />
                <h3 className="mt-6 text-xl font-bold">{t}</h3>
                <p className="mt-3 text-muted-foreground">{d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const info = [
    [Mail, "nandakumar@e-nnovationsit.com", "mailto:nandakumar@e-nnovationsit.com"],
    [Phone, "+91 98800 21063", "tel:+919880021063"],
    [MapPin, "Vishishta Arcade, 4th floor, 2243, 23rd Cross Rd, Banashankari 2nd Stage, Bengaluru, Karnataka 560070", "https://maps.google.com/?q=Vishishta+Arcade+Banashankari+Bengaluru"],
  ] as const;
  return (
    <section id="contact" className="site-shell py-16 sm:py-24 lg:py-28">
      <Reveal variant="slide">
        <motion.div
          initial={{ opacity: 0, clipPath: "inset(8% 8% 8% 8% round 2rem)" }}
          whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary via-primary to-[color-mix(in_oklab,var(--brand-glow)_55%,var(--primary))] p-6 text-primary-foreground sm:rounded-[2.5rem] sm:p-10 lg:p-16"
        >
          <motion.div className="absolute -right-20 -top-20 size-80 rounded-full bg-white/20 blur-3xl" animate={{ scale: [1, 1.35, 1], x: [0, -20, 0] }} transition={{ duration: 7, repeat: Infinity }} />
          <motion.div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-accent/40 blur-3xl" animate={{ scale: [1.1, 0.9, 1.1] }} transition={{ duration: 8, repeat: Infinity }} />
          <div className="relative grid gap-8 lg:grid-cols-2 lg:gap-12">
            <motion.div className="min-w-0" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.6 }}>
              <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">Let's build your infrastructure together.</h2>
              <p className="mt-5 text-base opacity-90 sm:text-lg">Reach out and our team will get in touch.</p>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] opacity-80 sm:mt-10 sm:text-sm">Your business never stops. Neither do we.</p>
            </motion.div>
            <div className="space-y-3 sm:space-y-4">
              {info.map(([I, t, h], i) => (
                <motion.a
                  key={t}
                  href={h}
                  target={h.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.1, duration: 0.5 }}
                  whileHover={{ x: 10, scale: 1.01 }}
                  className="flex items-start gap-4 rounded-2xl bg-white/15 p-4 backdrop-blur transition-colors hover:bg-white/25 sm:p-5"
                >
                  <I className="mt-0.5 size-6 shrink-0" /><span className="min-w-0 break-words text-sm sm:text-base">{t}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="site-shell flex flex-col items-center justify-between gap-4 text-center text-sm text-muted-foreground sm:flex-row sm:text-left">
        <span className="inline-flex items-center"><img src={logoSrc} alt="e-nnovations IT" className="h-7 w-auto" /></span>
        <span>© {new Date().getFullYear()} e-nnovations IT Solutions. All rights reserved.</span>
      </div>
    </footer>
  );
}

function ScrollBar() {
  const { scrollYProgress } = useScroll();
  return <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-linear-to-r from-primary to-accent" />;
}

export function Site() {
  return (
    <motion.div className="relative w-full min-w-0 bg-white font-sans" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div className="relative z-10 w-full min-w-0 overflow-x-hidden">
        <ScrollBar />
        <Header />
        <Hero />
        <About />
        <Services />
        <Computing />
        <Networking />
        <Security />
        <Software />
        <Consulting />
        <Audit />
        <Contact />
        <Footer />
      </div>
    </motion.div>
  );
}
