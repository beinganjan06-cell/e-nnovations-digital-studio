import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Send,
  ShieldCheck,
  Sparkles,
  Building2,
  User,
  MessageSquare,
} from "lucide-react";

const logoSrc = "/ennovations_logo.png?v=2";
const ease = [0.22, 1, 0.36, 1] as const;

const serviceOptions = [
  "Computing",
  "Networking",
  "Cybersecurity",
  "Software",
  "Consulting",
  "Audit & Cloud",
] as const;

const contactCards = [
  {
    icon: Mail,
    label: "Email Us",
    value: "nandakumar@e-nnovationsit.com",
    href: "mailto:nandakumar@e-nnovationsit.com",
  },
  {
    icon: Phone,
    label: "Call Direct",
    value: "+91 98800 21063",
    href: "tel:+919880021063",
  },
  {
    icon: MapPin,
    label: "Bengaluru Office",
    value: "Vishishta Arcade, 4th Flr, Banashankari 2nd Stage",
    href: "https://maps.google.com/?q=Vishishta+Arcade+Banashankari+Bengaluru",
  },
  {
    icon: Clock,
    label: "Support SLA",
    value: "24×7 Enterprise Critical Support",
    href: undefined,
  },
] as const;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Get in Touch | e-nnovations IT Solutions" },
      {
        name: "description",
        content:
          "Get in touch with e-nnovations IT Solutions in Bengaluru for computing, networking, cybersecurity, software, IT consulting, and cloud migration.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(["Computing"]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (svc: string) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? (prev.length > 1 ? prev.filter((s) => s !== svc) : prev) : [...prev, svc],
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setCompany("");
    setSelectedServices(["Computing"]);
    setMessage("");
    setSubmitted(false);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#092B62] lg:h-dvh lg:overflow-hidden">
      {/* Compact Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease }}
        className="glass z-50 shrink-0 border-b border-border/60"
      >
        <div className="site-shell flex h-[60px] items-center justify-between gap-4">
          <Link to="/" className="flex items-center">
            <img src={logoSrc} alt="e-nnovations IT" className="h-8 w-auto sm:h-9" />
          </Link>
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full border border-[#0875D1]/25 bg-white px-4 py-1.5 text-xs font-semibold text-[#092B62] transition-all hover:border-[#0875D1] hover:bg-[#F0F7FF] hover:text-[#0875D1] sm:text-sm"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </Link>
        </div>
      </motion.header>

      {/* Main Single-Screen Split Body */}
      <main className="relative flex flex-1 items-center overflow-hidden bg-linear-to-br from-white via-[#F6FAFF] to-[#E6F3FF]/60">
        {/* Subtle animated background waves */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-25" aria-hidden>
          <svg className="absolute inset-0 size-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
            {[
              "M -40 160 C 260 70, 520 250, 820 150 S 1080 90, 1240 170",
              "M -40 340 C 280 250, 540 420, 840 320 S 1080 270, 1240 350",
            ].map((d, i) => (
              <g key={i}>
                <path d={d} stroke="#0875D1" strokeOpacity="0.22" strokeWidth="1.4" />
                <motion.path
                  d={d}
                  stroke="#12BDF5"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeDasharray="65 480"
                  animate={{ strokeDashoffset: [545, 0] }}
                  transition={{ duration: 5 + i, repeat: Infinity, ease: "linear" }}
                />
              </g>
            ))}
          </svg>
        </div>

        <section className="site-shell relative z-10 w-full py-6 lg:py-4">
          <div className="grid items-center gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
            {/* Left Column: Headline + 2x2 Contact Grid + Trust Strip */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0875D1]/20 bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0875D1] shadow-xs">
                  <Sparkles className="size-3 text-[#12BDF5]" />
                  Contact &amp; Get in Touch
                </span>
                <h1 className="mt-2.5 text-3xl font-extrabold leading-[1.06] tracking-tight text-[#092B62] sm:text-4xl lg:text-[2.75rem]">
                  Let&apos;s build your{" "}
                  <span className="bg-linear-to-r from-[#0875D1] to-[#12BDF5] bg-clip-text text-transparent">
                    smarter infrastructure.
                  </span>
                </h1>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#1E3A5F]/80">
                  Speak directly with our Bengaluru IT architects for a tailored roadmap, security audit, or enterprise quote.
                </p>
              </motion.div>

              {/* 2x2 Compact Contact Cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                {contactCards.map((item, idx) => {
                  const Icon = item.icon;
                  const CardTag = item.href ? motion.a : motion.div;
                  return (
                    <CardTag
                      key={item.label}
                      href={item.href}
                      target={item.href?.startsWith("http") ? "_blank" : undefined}
                      rel={item.href?.startsWith("http") ? "noreferrer" : undefined}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + idx * 0.06, duration: 0.45, ease }}
                      whileHover={{ y: -2, transition: { duration: 0.2 } }}
                      className="group flex items-start gap-3 rounded-2xl border border-[#0875D1]/15 bg-white/85 p-3.5 shadow-xs backdrop-blur-sm transition-all hover:border-[#0875D1]/40 hover:shadow-[0_10px_24px_-12px_rgba(8,117,209,0.28)]"
                    >
                      <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-linear-to-br from-[#0875D1] to-[#12BDF5] text-white">
                        <Icon className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0875D1]">
                          {item.label}
                        </p>
                        <p className="mt-0.5 break-words text-xs font-semibold leading-snug text-[#092B62]">
                          {item.value}
                        </p>
                      </div>
                    </CardTag>
                  );
                })}
              </div>

              {/* Compact Assurance Banner */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.5, ease }}
                className="flex items-center gap-3 rounded-2xl bg-linear-to-r from-[#092B62] via-[#0875D1] to-[#12BDF5] px-4 py-3.5 text-white shadow-[0_14px_30px_-14px_rgba(8,117,209,0.5)]"
              >
                <ShieldCheck className="size-5 shrink-0 text-[#BAE6FD]" />
                <p className="text-xs leading-snug text-white/95 sm:text-sm">
                  <strong className="font-bold">Direct Engineering Consultation:</strong> Response within 2 business hours from our certified specialists.
                </p>
              </motion.div>
            </div>

            {/* Right Column: Compact Interactive Form */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.55, ease }}
              className="rounded-3xl border border-[#0875D1]/18 bg-white/95 p-5 shadow-[0_20px_50px_-22px_rgba(9,43,98,0.2)] backdrop-blur-md sm:p-6"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, ease }}
                    className="flex flex-col items-center py-8 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                      className="grid size-14 place-items-center rounded-full bg-linear-to-br from-[#0875D1] to-[#12BDF5] text-white shadow-lg"
                    >
                      <CheckCircle2 className="size-7" />
                    </motion.div>
                    <h2 className="mt-4 text-xl font-extrabold text-[#092B62]">
                      Thank you, {name || "there"}!
                    </h2>
                    <p className="mt-1.5 max-w-sm text-sm text-[#1E3A5F]/80">
                      Your inquiry for{" "}
                      <span className="font-semibold text-[#0875D1]">{selectedServices.join(", ")}</span>{" "}
                      has been received. We&apos;ll reach out to{" "}
                      <span className="font-semibold text-[#092B62]">{email}</span> shortly.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="cursor-pointer rounded-full bg-linear-to-r from-[#0875D1] to-[#12BDF5] px-5 py-2 text-xs font-semibold text-white shadow-md sm:text-sm"
                      >
                        Send Another
                      </button>
                      <Link
                        to="/"
                        className="rounded-full border border-[#0875D1]/25 bg-white px-5 py-2 text-xs font-semibold text-[#092B62] hover:bg-[#F0F7FF] sm:text-sm"
                      >
                        Return Home
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3.5"
                  >
                    <div className="flex items-baseline justify-between">
                      <h2 className="text-lg font-extrabold text-[#092B62]">Send us a message</h2>
                      <span className="text-[11px] font-medium text-[#1E3A5F]/60">* Required</span>
                    </div>

                    {/* Name & Email */}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#092B62]/80">
                          Full Name *
                        </span>
                        <div className="relative">
                          <User className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#0875D1]/65" />
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Sushant Kumar"
                            className="w-full rounded-xl border border-[#0875D1]/20 bg-[#F8FBFF] py-2 pr-3 pl-9 text-sm text-[#092B62] outline-none transition-all placeholder:text-[#1E3A5F]/40 focus:border-[#0875D1] focus:bg-white focus:ring-3 focus:ring-[#12BDF5]/15"
                          />
                        </div>
                      </label>

                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#092B62]/80">
                          Work Email *
                        </span>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#0875D1]/65" />
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            className="w-full rounded-xl border border-[#0875D1]/20 bg-[#F8FBFF] py-2 pr-3 pl-9 text-sm text-[#092B62] outline-none transition-all placeholder:text-[#1E3A5F]/40 focus:border-[#0875D1] focus:bg-white focus:ring-3 focus:ring-[#12BDF5]/15"
                          />
                        </div>
                      </label>
                    </div>

                    {/* Phone & Company */}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#092B62]/80">
                          Phone Number
                        </span>
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#0875D1]/65" />
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98800 00000"
                            className="w-full rounded-xl border border-[#0875D1]/20 bg-[#F8FBFF] py-2 pr-3 pl-9 text-sm text-[#092B62] outline-none transition-all placeholder:text-[#1E3A5F]/40 focus:border-[#0875D1] focus:bg-white focus:ring-3 focus:ring-[#12BDF5]/15"
                          />
                        </div>
                      </label>

                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#092B62]/80">
                          Company
                        </span>
                        <div className="relative">
                          <Building2 className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#0875D1]/65" />
                          <input
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Acme Enterprises"
                            className="w-full rounded-xl border border-[#0875D1]/20 bg-[#F8FBFF] py-2 pr-3 pl-9 text-sm text-[#092B62] outline-none transition-all placeholder:text-[#1E3A5F]/40 focus:border-[#0875D1] focus:bg-white focus:ring-3 focus:ring-[#12BDF5]/15"
                          />
                        </div>
                      </label>
                    </div>

                    {/* Service Multi-Select Pills */}
                    <div className="space-y-1.5">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#092B62]/80">
                        Solutions Interested In
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {serviceOptions.map((svc) => {
                          const active = selectedServices.includes(svc);
                          return (
                            <button
                              key={svc}
                              type="button"
                              onClick={() => toggleService(svc)}
                              className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-all duration-200 ${
                                active
                                  ? "border-[#0875D1] bg-linear-to-r from-[#0875D1] to-[#12BDF5] text-white shadow-xs"
                                  : "border-[#0875D1]/20 bg-[#F4F9FF] text-[#092B62] hover:border-[#0875D1]/50 hover:bg-white"
                              }`}
                            >
                              {svc}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Message */}
                    <label className="block space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#092B62]/80">
                        Project Details *
                      </span>
                      <div className="relative">
                        <MessageSquare className="pointer-events-none absolute left-3 top-2.5 size-3.5 text-[#0875D1]/65" />
                        <textarea
                          required
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your IT infrastructure goals, timeline, or challenges..."
                          className="w-full resize-none rounded-xl border border-[#0875D1]/20 bg-[#F8FBFF] py-2 pr-3 pl-9 text-sm text-[#092B62] outline-none transition-all placeholder:text-[#1E3A5F]/40 focus:border-[#0875D1] focus:bg-white focus:ring-3 focus:ring-[#12BDF5]/15"
                        />
                      </div>
                    </label>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#0875D1] to-[#12BDF5] px-6 py-2.5 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(8,117,209,0.65)] transition-all hover:shadow-[0_16px_34px_-10px_rgba(8,117,209,0.8)] disabled:opacity-70"
                    >
                      {submitting ? (
                        <span>Sending Inquiry...</span>
                      ) : (
                        <>
                          <Send className="size-4" />
                          <span>Send Inquiry</span>
                          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
