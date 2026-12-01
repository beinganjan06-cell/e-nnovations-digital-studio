import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import {
  Cpu, Network, ShieldCheck, Cloud, AppWindow, Lightbulb, ClipboardCheck, Server, HardDrive,
  Monitor, Layers, Wifi, Router, Cable, Lock, Globe, UserCheck, Mail, Phone, MapPin, ArrowRight,
  Award, Target, Headset, TrendingUp, Menu, X, Zap, Database,
} from "lucide-react";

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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "glass py-3 shadow-[0_8px_30px_-18px_oklch(0.35_0.04_255/30%)]" : "py-5"}`}
    >
      <div className="site-shell flex items-center justify-between">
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
          <MagneticButton href="#contact" className="!px-5 !py-2 text-sm">Get in touch</MagneticButton>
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

const orbit = [
  { icon: Cpu, color: "#3b82f6" },
  { icon: Network, color: "#06b6d4" },
  { icon: ShieldCheck, color: "#22c55e" },
  { icon: Cloud, color: "#8b5cf6" },
  { icon: AppWindow, color: "#f59e0b" },
  { icon: Lightbulb, color: "#ef4444" },
];

function SiteAtmosphere() {
  const sparks = [
    { t: "12%", l: "8%", d: "0s" },
    { t: "22%", l: "78%", d: "0.6s" },
    { t: "48%", l: "18%", d: "1.2s" },
    { t: "62%", l: "88%", d: "0.3s" },
    { t: "74%", l: "42%", d: "1.8s" },
    { t: "86%", l: "66%", d: "0.9s" },
    { t: "34%", l: "52%", d: "1.4s" },
    { t: "58%", l: "30%", d: "2.1s" },
  ];
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="aurora-bg absolute inset-0 opacity-90" />
      <div className="animate-float-orb absolute -left-24 top-16 size-[28rem] rounded-full bg-primary/20 blur-[110px]" />
      <div className="animate-float-orb absolute -right-20 top-[28%] size-[24rem] rounded-full bg-accent/25 blur-[100px]" style={{ animationDelay: "2s" }} />
      <div className="animate-float-orb absolute left-[35%] bottom-[-6rem] size-[30rem] rounded-full bg-accent/20 blur-[120px]" style={{ animationDelay: "4s" }} />
      {sparks.map((s, i) => (
        <span key={i} className="animate-sparkle absolute size-1.5 rounded-full bg-primary" style={{ top: s.t, left: s.l, animationDelay: s.d, boxShadow: "0 0 12px var(--brand)" }} />
      ))}
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const op = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const floatY = useSpring(0, { stiffness: 40, damping: 20 });
  useEffect(() => {
    const id = setInterval(() => floatY.set(Math.sin(Date.now() / 900) * 10), 40);
    return () => clearInterval(id);
  }, [floatY]);
  const words = ["Build", "Smarter", "Infrastructure"];
  return (
    <section id="top" ref={ref} className="relative z-10 flex min-h-dvh items-center overflow-visible bg-background pt-20 sm:pt-24 lg:h-dvh lg:max-h-dvh">
      <motion.div style={{ y, opacity: op }} className="site-shell relative grid w-full items-center gap-6 py-4 pb-8 lg:grid-cols-2 lg:gap-10 lg:pb-4 xl:gap-14">
        <div className="min-w-0" style={{ perspective: 900 }}>
          <motion.span
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs text-primary shadow-[0_0_24px_-6px_var(--brand)] sm:px-4 sm:text-sm"
          >
            <Zap className="size-4 shrink-0" /> <span className="truncate">IT Infrastructure Solutions & Services · Bengaluru</span>
          </motion.span>
          <h1 className="hero-glow mt-4 text-[clamp(2.4rem,6vw,4.75rem)] font-extrabold leading-[1.05] sm:mt-5">
            {words.map((w, i) => (
              <motion.span
                key={w}
                className={`block ${i === 2 ? "text-gradient" : ""}`}
                initial={{ opacity: 0, y: 70, rotateX: -75, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.2 + i * 0.18, duration: 0.85, ease }}
                style={{ transformOrigin: "bottom" }}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <Typewriter
            text="End-to-end IT infrastructure solutions and services to keep your organization secure, connected, and ready for what's next."
            className="mt-4 max-w-2xl min-h-[4.5rem] text-sm text-muted-foreground sm:mt-5 sm:min-h-[3.5rem] sm:text-base lg:text-lg"
            startDelay={900}
            speed={26}
          />
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.6 }} className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
            <MagneticButton href="#services">
              Explore services <ArrowRight className="size-4 transition duration-300 group-hover:translate-x-1.5" />
            </MagneticButton>
            <MagneticButton href="#contact" primary={false}>Talk to an expert</MagneticButton>
          </motion.div>
        </div>
        <motion.div style={{ y: floatY }} className="relative mx-auto aspect-square w-[min(100%,20rem)] overflow-visible sm:w-[min(100%,24rem)] lg:w-[min(100%,28rem)] xl:w-[min(100%,30rem)]">
          {[1, 0.7, 0.42].map((s, i) => (
            <motion.div
              key={s}
              className="absolute left-1/2 top-1/2 rounded-full border border-primary/30 shadow-[0_0_28px_-10px_var(--brand)]"
              style={{ width: `${s * 100}%`, height: `${s * 100}%`, marginLeft: `${-s * 50}%`, marginTop: `${-s * 50}%` }}
              animate={{ rotate: i % 2 ? -360 : 360 }}
              transition={{ duration: 30 + i * 10, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute -top-1.5 left-1/2 size-2.5 rounded-full bg-accent shadow-[0_0_18px_var(--brand-glow)] sm:size-3" />
            </motion.div>
          ))}
          <motion.div
            className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-primary text-4xl font-extrabold text-primary-foreground shadow-[0_0_45px_-6px_var(--brand),0_0_80px_-14px_var(--brand-glow)] sm:size-24 sm:text-5xl lg:size-28 lg:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
            animate={{ scale: [1, 1.06, 1], rotateY: [0, 8, 0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            IT
          </motion.div>
          <motion.div className="absolute inset-0 overflow-visible" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
            {orbit.map(({ icon: Icon, color }, i) => {
              const a = (i / orbit.length) * Math.PI * 2;
              const radius = 38;
              return (
                <motion.div
                  key={i}
                  className="orbit-glow absolute grid size-10 place-items-center rounded-2xl bg-white/95 backdrop-blur sm:size-12 lg:size-14"
                  style={{ left: `${50 + radius * Math.cos(a)}%`, top: `${50 + radius * Math.sin(a)}%`, translate: "-50% -50%", color, animationDelay: `${i * 0.35}s` }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                >
                  <Icon className="size-5 sm:size-6" style={{ color, filter: `drop-shadow(0 0 10px ${color})` }} />
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Marquee() {
  const items = ["Computing", "Networking", "Cybersecurity", "Software", "Consulting", "Audit & Cloud"];
  return (
    <div className="relative overflow-hidden border-y border-border bg-secondary/40 py-5">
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
    <section id="about" className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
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
            <motion.div key={s.t} variants={staggerChild} whileHover={{ y: -10 }} transition={{ duration: 0.35 }} className="group relative h-full min-h-[280px] overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-[0_0_0_0_transparent] hover:shadow-[0_18px_40px_-24px_var(--brand)]">
              <img src={s.img} alt="" className="absolute inset-0 size-full object-cover opacity-0 scale-110 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100" loading="lazy" />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/55 to-black/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative z-10 flex h-full min-h-[220px] flex-col">
                <div className="transition duration-300 group-hover:brightness-0 group-hover:invert"><AnimIcon icon={s.icon} /></div>
                <h3 className="mt-6 text-2xl font-bold transition-colors duration-300 group-hover:text-white">{s.t}</h3>
                <p className="mt-3 text-muted-foreground transition-colors duration-300 group-hover:text-white/90">{s.d}</p>
                <div className="mt-auto pt-6"><div className="h-0.5 w-12 bg-primary transition-all duration-500 group-hover:w-full group-hover:bg-white" /></div>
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
    <section ref={ref} className="relative overflow-hidden bg-secondary/30 py-16 sm:py-24 lg:py-28">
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
    <section className="bg-secondary/30 py-16 sm:py-24 lg:py-28">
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
    ["VAPT Audit", "Vulnerability assessment and penetration testing through simulated attacks."],
    ["Comprehensive Reporting", "Detailed findings documented for clear visibility."],
    ["Mitigation Support", "Expert guidance to resolve identified vulnerabilities."],
  ];
  const cards = [
    ["Cloud Strategy & Roadmap", "Detailed infrastructure assessment with actionable insights for security, reliability and efficiency.", TrendingUp],
    ["Compliance Services", "Evaluating controls, vulnerabilities and risks to find weaknesses and misconfigurations.", ClipboardCheck],
    ["Cloud Migration", "Seamless migration of infrastructure, apps and data to AWS, Azure, GCP and private cloud.", Cloud],
  ] as const;
  return (
    <section className="bg-secondary/30 py-16 sm:py-24 lg:py-28">
      <div className="site-shell">
        <SectionHead tag="Audit & compliance" title={<>Assess. Secure. <span className="text-gradient">Improve.</span></>}
          text="Robust security backed by a dedicated security command centre, delivering structured L1–L4 support operations." />
        <div className="relative grid gap-8 md:grid-cols-3">
          <motion.div className="absolute left-0 top-7 hidden h-0.5 bg-linear-to-r from-primary to-accent md:block" initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.5 }} />
          {steps.map(([t, d], i) => (
            <Reveal key={t} i={i} variant="rotate" className="relative">
              <motion.div
                className="relative z-10 grid size-14 place-items-center rounded-full bg-primary text-xl font-bold text-primary-foreground shadow-[0_10px_24px_-8px_var(--brand)]"
                whileHover={{ rotate: 360, scale: 1.08 }}
                transition={{ duration: 0.6 }}
              >
                {i + 1}
              </motion.div>
              <h3 className="mt-5 text-xl font-bold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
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
    <motion.div className="relative w-full min-w-0 font-sans" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <SiteAtmosphere />
      <div className="relative z-10 w-full min-w-0 overflow-x-hidden">
        <ScrollBar />
        <Header />
        <Hero />
        <Marquee />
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
