import { motion, useScroll, useTransform, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Cpu, Network, ShieldCheck, Cloud, AppWindow, Lightbulb, ClipboardCheck, Server, HardDrive,
  Monitor, Layers, Wifi, Router, Cable, Lock, Globe, UserCheck, Mail, Phone, MapPin, ArrowRight,
  Award, Target, Headset, TrendingUp, Menu, X, Zap, Database,
} from "lucide-react";
import logo from "@/assets/logo.png.asset.json";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } }),
};

function Reveal({ children, i = 0, className = "" }: { children: ReactNode; i?: number; className?: string }) {
  return (
    <motion.div variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className={className}>
      {children}
    </motion.div>
  );
}

function AnimIcon({ icon: Icon, className = "" }: { icon: typeof Cpu; className?: string }) {
  return (
    <motion.div
      className={`relative grid size-14 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/30 ${className}`}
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

function SectionHead({ tag, title, text }: { tag: string; title: ReactNode; text?: string }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-3xl text-center">
      <span className="inline-block rounded-full border border-primary/40 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{tag}</span>
      <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg text-muted-foreground">{text}</p>}
    </Reveal>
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
    <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "glass py-3" : "py-5"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <a href="#top" className="rounded-xl bg-foreground px-3 py-1.5"><img src={logo.url} alt="e-nnovations IT" className="h-7 w-auto" /></a>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map(([l, h]) => (
            <a key={h} href={h} className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {l}<span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
          <a href="#contact" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_-5px_var(--brand)] transition hover:scale-105">Get in touch</a>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass mx-5 mt-3 flex flex-col gap-4 rounded-2xl p-5 md:hidden">
          {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
        </motion.div>
      )}
    </motion.header>
  );
}

const orbit = [Cpu, Network, ShieldCheck, Cloud, AppWindow, Lightbulb];

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const op = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const words = ["Build", "Smarter", "Infrastructure"];
  return (
    <section id="top" ref={ref} className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="grid-bg absolute inset-0" />
      <motion.div className="absolute -left-40 top-20 size-[500px] rounded-full bg-primary/30 blur-[120px]" animate={{ x: [0, 80, 0], y: [0, 50, 0] }} transition={{ duration: 14, repeat: Infinity }} />
      <motion.div className="absolute -right-40 bottom-0 size-[500px] rounded-full bg-accent/20 blur-[120px]" animate={{ x: [0, -60, 0], y: [0, -40, 0] }} transition={{ duration: 12, repeat: Infinity }} />
      <motion.div style={{ y, opacity: op }} className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2">
        <div>
          <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Zap className="size-4" /> IT Infrastructure Solutions & Services · Bengaluru
          </motion.span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] sm:text-7xl">
            {words.map((w, i) => (
              <motion.span key={w} className={`block ${i === 2 ? "text-gradient" : ""}`} initial={{ opacity: 0, y: 60, rotateX: -60 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.2 + i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-6 max-w-lg text-lg text-muted-foreground">
            End-to-end IT infrastructure solutions and services to keep your organization secure, connected, and ready for what's next.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-9 flex flex-wrap gap-4">
            <a href="#services" className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-[0_0_40px_-8px_var(--brand)] transition hover:scale-105">
              Explore services <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="rounded-full border border-border px-7 py-3.5 font-semibold transition hover:bg-secondary">Talk to an expert</a>
          </motion.div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-md">
          {[1, 0.72, 0.44].map((s, i) => (
            <motion.div key={s} className="absolute inset-0 m-auto rounded-full border border-primary/25" style={{ width: `${s * 100}%`, height: `${s * 100}%` }} animate={{ rotate: i % 2 ? -360 : 360 }} transition={{ duration: 30 + i * 10, repeat: Infinity, ease: "linear" }}>
              <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-accent shadow-[0_0_15px_var(--brand-glow)]" />
            </motion.div>
          ))}
          <motion.div className="absolute inset-0 m-auto grid size-32 place-items-center rounded-3xl bg-primary text-6xl font-extrabold text-primary-foreground shadow-[0_0_80px_-10px_var(--brand)]" style={{ fontFamily: "var(--font-display)" }} animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 3, repeat: Infinity }}>
            IT
          </motion.div>
          <motion.div className="absolute inset-0" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
            {orbit.map((Icon, i) => {
              const a = (i / orbit.length) * Math.PI * 2;
              return (
                <motion.div key={i} className="glass absolute grid size-14 place-items-center rounded-2xl text-primary" style={{ left: `${50 + 43 * Math.cos(a)}%`, top: `${50 + 43 * Math.sin(a)}%`, translate: "-50% -50%" }} animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
                  <Icon className="size-6" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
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
          <span key={i} className="flex items-center gap-12 text-xl font-semibold text-muted-foreground" style={{ fontFamily: "var(--font-display)" }}>{t}<span className="size-2 rounded-full bg-primary" /></span>
        ))}
      </div>
    </div>
  );
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => { if (inView) { const c = animate(0, to, { duration: 2, onUpdate: (n) => setV(Math.round(n)) }); return c.stop; } }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

function About() {
  const stats = [
    { big: <Counter to={15} suffix="+" />, label: "Years of Experience", icon: Award },
    { big: "Trusted", label: "by Businesses Across Industries", icon: UserCheck },
    { big: "End-to-End", label: "IT Infrastructure Solutions", icon: Layers },
    { big: "Focused", label: "on Reliability, Security & Scalability", icon: Target },
  ];
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-28">
      <SectionHead tag="Who we are" title={<>A trusted IT infrastructure partner for <span className="text-gradient">modern businesses</span></>}
        text="e-nnovations IT Solutions is a Bengaluru-based IT infrastructure solutions provider, helping organizations build, modernise, and manage their technology environments — reliable, secure, and scalable solutions for day-to-day operations and long-term growth." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={i} i={i}>
            <motion.div whileHover={{ y: -8 }} className="glass h-full rounded-3xl p-7">
              <AnimIcon icon={s.icon} />
              <div className="mt-6 text-3xl font-bold text-gradient" style={{ fontFamily: "var(--font-display)" }}>{s.big}</div>
              <p className="mt-2 text-muted-foreground">{s.label}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const services = [
  { icon: Cpu, t: "Computing", d: "Devices and infrastructure for modern work." },
  { icon: Network, t: "Networking", d: "Reliable and secure connectivity for your business." },
  { icon: Cloud, t: "Cloud", d: "Flexible solutions to scale and innovate." },
  { icon: ShieldCheck, t: "Security", d: "Protection for your people, data and systems." },
  { icon: AppWindow, t: "Software", d: "Essential software solutions and licensing." },
  { icon: Lightbulb, t: "Consulting", d: "Expert guidance to plan, deploy and optimize." },
];

function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-primary/5 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5">
        <SectionHead tag="What we do" title={<>Everything your business runs on, <span className="text-gradient">under one roof</span></>}
          text="From computing and networking to cloud, security, software, and consulting — the right technology, backed by expert guidance and dedicated support." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.t} i={i}>
              <motion.div whileHover={{ y: -10 }} className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8">
                <div className="absolute -right-16 -top-16 size-40 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <AnimIcon icon={s.icon} />
                <h3 className="mt-6 text-2xl font-bold">{s.t}</h3>
                <p className="mt-3 text-muted-foreground">{s.d}</p>
                <div className="mt-6 h-0.5 w-12 bg-primary transition-all duration-500 group-hover:w-full" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Computing() {
  const items = [
    { icon: Monitor, t: "Endpoint Computing", d: "Laptops, desktops, workstations, tablets, accessories and peripherals." },
    { icon: Globe, t: "Digital Workspace", d: "VDI, mobile device management, endpoint security and PC lifecycle services." },
    { icon: Server, t: "Enterprise Computing", d: "Tower, rack and blade servers, right-sized for performance and reliability." },
    { icon: HardDrive, t: "Enterprise Storage", d: "NAS, SAN and cloud storage to protect your critical business data." },
    { icon: Database, t: "Hyperconverged Infrastructure", d: "On-premises, cloud-based and hybrid HCI for simpler management." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Computing</span>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Keep your workforce <span className="text-gradient">equipped, secure & productive</span></h2>
          <p className="mt-5 text-lg text-muted-foreground">From individual devices to enterprise-wide workspaces, we deliver end-to-end computing solutions.</p>
        </Reveal>
        <div className="space-y-5">
          {items.map((it, i) => (
            <Reveal key={it.t} i={i}>
              <motion.div whileHover={{ x: 10 }} className="glass flex gap-5 rounded-3xl p-6">
                <AnimIcon icon={it.icon} />
                <div className="min-w-0"><h3 className="text-xl font-bold">{it.t}</h3><p className="mt-1 text-muted-foreground">{it.d}</p></div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Networking() {
  const active = [["Switches", Network], ["Routers", Router], ["Wi-Fi", Wifi], ["SD-WAN", Globe]] as const;
  const passive = [["Structured cabling", Cable], ["Data centre design & build", Server], ["Racks & accessories", Layers], ["Integration services", Zap]] as const;
  return (
    <section className="bg-secondary/30 py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead tag="Networking" title={<>A stronger, smarter and <span className="text-gradient">more connected</span> business</>}
          text="We design, implement and manage reliable network infrastructure — from datacentre and campus design to secure access and performance optimisation." />
        <div className="grid gap-6 md:grid-cols-2">
          {[["Datacentre Networking", "Robust, reliable and resilient design balancing performance, scalability, sustainability, service quality and security.", active, "Active Networking"],
            ["Campus Networking", "Connects facilities seamlessly — topology, connectivity, monitoring, management, user experience and security.", passive, "Passive Networking"]].map(([t, d, list, lt], i) => (
            <Reveal key={t as string} i={i}>
              <div className="h-full rounded-3xl border border-border bg-card p-8">
                <h3 className="text-2xl font-bold">{t as string}</h3>
                <p className="mt-3 text-muted-foreground">{d as string}</p>
                <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-primary">{lt as string}</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {(list as typeof active).map(([n, I]) => (
                    <motion.div key={n} whileHover={{ scale: 1.05 }} className="flex items-center gap-3 rounded-xl bg-secondary p-3 text-sm">
                      <I className="size-5 shrink-0 text-accent" /><span className="min-w-0">{n}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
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
    <section id="security" className="mx-auto max-w-7xl px-5 py-28">
      <SectionHead tag="Cybersecurity" title={<>Stronger security for <span className="text-gradient">uninterrupted business</span></>}
        text="Modern, layered security solutions that protect your people, data and infrastructure — from threat prevention to compliance." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map(([t, d, I], i) => (
          <Reveal key={t} i={i} className={i === 0 ? "lg:row-span-2" : ""}>
            <motion.div whileHover={{ y: -8 }} className={`relative h-full overflow-hidden rounded-3xl p-8 ${i === 0 ? "bg-primary text-primary-foreground" : "glass"}`}>
              <span className="absolute right-6 top-4 text-6xl font-extrabold opacity-15" style={{ fontFamily: "var(--font-display)" }}>0{i + 1}</span>
              {i === 0 ? (
                <motion.div animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}><I className="size-16" /></motion.div>
              ) : <AnimIcon icon={I} />}
              <h3 className={`mt-6 font-bold ${i === 0 ? "text-3xl" : "text-xl"}`}>{t}</h3>
              <p className={`mt-3 ${i === 0 ? "text-lg opacity-90" : "text-muted-foreground"}`}>{d}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Software() {
  const tags = ["Productivity", "Open Source", "Linux", "Backup", "Virtualization", "Identity", "Observability", "Mobility", "Collaboration", "Remote Access", "Community", "Learning", "Creativity", "Design", "Monitoring", "Business"];
  return (
    <section className="bg-secondary/30 py-28">
      <div className="mx-auto max-w-5xl px-5 text-center">
        <SectionHead tag="Software solutions" title={<>Powering smarter operations for a <span className="text-gradient">future-ready business</span></>}
          text="Operating systems, productivity, security and specialised applications — the right software, licensing and support, backed by trusted global OEMs." />
        <div className="flex flex-wrap justify-center gap-3">
          {tags.map((t, i) => (
            <motion.span key={t} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04, type: "spring" }}
              whileHover={{ scale: 1.1, y: -4 }} className="cursor-default rounded-full border border-border bg-card px-5 py-2.5 font-medium transition-colors hover:border-primary hover:text-primary">{t}</motion.span>
          ))}
        </div>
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
  const why = [["Experienced Experts", Award], ["Business-Focused Approach", Target], ["End-to-End Support", Headset], ["Measurable Outcomes", TrendingUp]] as const;
  return (
    <section id="consulting" className="mx-auto max-w-7xl px-5 py-28">
      <SectionHead tag="Consulting & professional services" title={<>Expert guidance. Practical solutions. <span className="text-gradient">Measurable outcomes.</span></>}
        text="Our engineers carry an extensive portfolio across products, vendors and platforms — backed by a well-structured escalation matrix for consistently high service quality." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map(([t, d], i) => (
          <Reveal key={t} i={i % 4}>
            <motion.div whileHover={{ y: -6 }} className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/60">
              <div className="text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-3 font-bold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16">
        <div className="glass rounded-3xl p-8">
          <h3 className="text-center text-2xl font-bold">Why choose us</h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(([t, I]) => <div key={t} className="flex flex-col items-center gap-4 text-center"><AnimIcon icon={I} /><span className="font-semibold">{t}</span></div>)}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Audit() {
  const steps = [["VAPT Audit", "Vulnerability assessment and penetration testing through simulated attacks."], ["Comprehensive Reporting", "Detailed findings documented for clear visibility."], ["Mitigation Support", "Expert guidance to resolve identified vulnerabilities."]];
  const cards = [["Cloud Strategy & Roadmap", "Detailed infrastructure assessment with actionable insights for security, reliability and efficiency.", TrendingUp],
    ["Compliance Services", "Evaluating controls, vulnerabilities and risks to find weaknesses and misconfigurations.", ClipboardCheck],
    ["Cloud Migration", "Seamless migration of infrastructure, apps and data to AWS, Azure, GCP and private cloud.", Cloud]] as const;
  return (
    <section className="bg-secondary/30 py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead tag="Audit & compliance" title={<>Assess. Secure. <span className="text-gradient">Improve.</span></>}
          text="Robust security backed by a dedicated security command centre, delivering structured L1–L4 support operations." />
        <div className="relative grid gap-8 md:grid-cols-3">
          <motion.div className="absolute left-0 top-7 hidden h-0.5 bg-linear-to-r from-primary to-accent md:block" initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.5 }} />
          {steps.map(([t, d], i) => (
            <Reveal key={t} i={i} className="relative">
              <div className="relative z-10 grid size-14 place-items-center rounded-full bg-primary text-xl font-bold text-primary-foreground shadow-[0_0_30px_-5px_var(--brand)]">{i + 1}</div>
              <h3 className="mt-5 text-xl font-bold">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map(([t, d, I], i) => (
            <Reveal key={t} i={i}><motion.div whileHover={{ y: -8 }} className="h-full rounded-3xl border border-border bg-card p-8"><AnimIcon icon={I} /><h3 className="mt-6 text-xl font-bold">{t}</h3><p className="mt-3 text-muted-foreground">{d}</p></motion.div></Reveal>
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
    <section id="contact" className="mx-auto max-w-7xl px-5 py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary p-10 text-primary-foreground sm:p-16">
          <motion.div className="absolute -right-20 -top-20 size-80 rounded-full bg-accent/50 blur-3xl" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 6, repeat: Infinity }} />
          <div className="relative grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-extrabold sm:text-5xl">Let's build your infrastructure together.</h2>
              <p className="mt-5 text-lg opacity-90">Reach out and our team will get in touch.</p>
              <p className="mt-10 text-sm font-semibold uppercase tracking-[0.2em] opacity-80">Your business never stops. Neither do we.</p>
            </div>
            <div className="space-y-4">
              {info.map(([I, t, h]) => (
                <motion.a key={t} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" whileHover={{ x: 8 }} className="flex items-start gap-4 rounded-2xl bg-background/15 p-5 backdrop-blur">
                  <I className="mt-0.5 size-6 shrink-0" /><span className="min-w-0 break-words">{t}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted-foreground sm:flex-row">
        <span className="rounded-lg bg-foreground px-3 py-1"><img src={logo.url} alt="e-nnovations IT" className="h-6 w-auto" /></span>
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
    <div className="overflow-x-hidden font-sans">
      <ScrollBar /><Header /><Hero /><Marquee /><About /><Services /><Computing /><Networking /><Security /><Software /><Consulting /><Audit /><Contact /><Footer />
    </div>
  );
}
