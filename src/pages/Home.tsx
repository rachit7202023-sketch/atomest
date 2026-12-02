import { useEffect, useRef, useState, Fragment } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowRight,
  Sparkles,
  Bot,
  Globe,
  GitFork,
  Layers,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Compass,
  Palette,
  Code2,
  Rocket,
  Laptop,
  Smartphone,
  Users,
  Briefcase,
  Building,
  UserCheck,
  Cpu,
  Phone,
  MessageSquare,
  Clock,
  Play,
  Pause,
  Workflow,
  BarChart3,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AtomestSpatialScene, SPATIAL_NODES } from "@/components/three/AtomestSpatialScene";
import { SpatialCard } from "@/components/ui/SpatialCard";
import { PinnedCapabilitiesShowcase } from "@/components/home/PinnedCapabilitiesShowcase";
import { PinnedWorkflowConduit } from "@/components/home/PinnedWorkflowConduit";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ------------------------------------------------------------------ */
/* Data                                                               */
/* ------------------------------------------------------------------ */

const whoWeHelp = [
  {
    title: "Service Businesses & Agencies",
    icon: Briefcase,
    description:
      "Law firms, accounting practices, clinics, consultancies, and creative agencies that need a modern web presence and automated client intake.",
    benefits: [
      "Never lose an incoming enquiry",
      "Faster speed-to-lead response",
      "Professional credibility",
    ],
  },
  {
    title: "Startups & Emerging Brands",
    icon: Rocket,
    description:
      "Early-stage founders who need high-converting landing pages, product waitlists, and automated user onboarding without hiring a full engineering team.",
    benefits: ["Rapid time-to-launch", "Built-in lead capture", "Scalable foundations"],
  },
  {
    title: "Solo Operators & Creators",
    icon: UserCheck,
    description:
      "Consultants, coaches, and solo entrepreneurs who want to eliminate administrative copy-pasting, automate scheduling, and save 10+ hours a week.",
    benefits: ["Zero repetitive data entry", "Automated booking & invoicing", "Affordable setup"],
  },
  {
    title: "Local & Growing SMBs",
    icon: Building,
    description:
      "Established local businesses looking to modernize their outdated websites, rank better on search, and sync customer data across everyday tools.",
    benefits: ["Sub-second mobile loading", "Automated email confirmations", "Clear ROI"],
  },
];

const howWeWorkSteps = [
  {
    number: "01",
    title: "Discover",
    icon: Compass,
    description:
      "We review your current operations, website, and bottlenecks to identify where automation delivers the highest return.",
  },
  {
    number: "02",
    title: "Design",
    icon: Palette,
    description:
      "We map workflows, design system architecture, and agree deliverables and timelines before any code is written.",
  },
  {
    number: "03",
    title: "Build",
    icon: Code2,
    description:
      "We develop using modern, reliable frameworks and thoroughly test responsiveness, integrations, and error fallbacks.",
  },
  {
    number: "04",
    title: "Deploy",
    icon: Rocket,
    description:
      "We handle launch, domain configuration, and handover documentation so your team runs the system smoothly.",
  },
  {
    number: "05",
    title: "Optimise",
    icon: Layers,
    description:
      "We monitor performance, refine workflows, and keep your automation improving as your business grows.",
  },
];

const industries = [
  {
    title: "HVAC",
    problem: "Missed after-hours calls and manual job scheduling eat up admin time.",
    solution:
      "An AI receptionist answers every call, qualifies the job, and books it straight into your calendar — 24/7.",
    icon: Cpu,
  },
  {
    title: "Dental",
    problem: "Front-desk staff spend hours on appointment reminders and patient intake.",
    solution:
      "Automated reminders, intake forms, and CRM sync free your team to focus on patient care.",
    icon: Phone,
  },
  {
    title: "Home Services",
    problem: "Leads cool off while you chase voicemails and chase down job details.",
    solution:
      "Instant lead response, qualification, and automated follow-up keep every enquiry warm.",
    icon: Globe,
  },
  {
    title: "Professional Services",
    problem: "Consultations and document requests create repetitive back-and-forth.",
    solution:
      "Grounded AI assistants handle FAQs, booking, and document routing from your verified knowledge base.",
    icon: MessageSquare,
  },
];

const whyAtomest = [
  {
    title: "Tailored systems",
    description:
      "No off-the-shelf bots. Every automation is built around your actual workflows, tools, and customer journey.",
  },
  {
    title: "Practical AI implementation",
    description:
      "We deploy grounded, reliable assistants — not experiments. Every output is traceable to your documented knowledge.",
  },
  {
    title: "Business-first thinking",
    description:
      "We start with the operational problem and the measurable outcome, then choose the technology that serves it.",
  },
  {
    title: "Reliable integrations",
    description:
      "Webhooks, CRMs, calendars, and spreadsheets connected so data flows where it needs to go — automatically.",
  },
  {
    title: "Ongoing optimisation",
    description:
      "We monitor performance and refine workflows as your business grows, so the system keeps earning its keep.",
  },
];

/* ------------------------------------------------------------------ */
/* Home                                                               */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [location] = useLocation();
  const [activeSpatialNode, setActiveSpatialNode] = useState(0);
  const [activePartnerIdx, setActivePartnerIdx] = useState(0);

  const isActive = (path: string) => {
    if (path === "/") return location === "/";
    return location.startsWith(path);
  };

  // GSAP entrance animations for hero + scroll reveals
  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Hero staggered entrance
      tl.from(".hero-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.13,
      }).from(
        ".hero-visual",
        { y: 48, opacity: 0, duration: 1, ease: "power3.out" },
        "-=0.65"
      );

      // Hero 3D Command Deck Scroll Scrub
      gsap.fromTo(
        ".hero-deck-viewport",
        { rotateX: 16, scale: 0.92, y: 36, transformOrigin: "center top" },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".hero-3d-stage",
            start: "top 85%",
            end: "center center",
            scrub: 1.4,
          },
        }
      );

      // Section scroll reveals
      gsap.utils.toArray(".reveal-section").forEach((section) => {
        const el = section as HTMLElement;
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "all",
        });
      });

      // Staggered card reveals within sections
      gsap.utils.toArray(".reveal-item").forEach((item) => {
        const el = item as HTMLElement;
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
          y: 18,
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
          clearProps: "all",
        });
      });

      const refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 350);

      return () => clearTimeout(refreshTimer);
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Helmet>
        <title>Atomest | AI Automation Studio — Websites, Automation & AI</title>
        <meta
          name="description"
          content="Atomest helps businesses eliminate repetitive operations, capture more leads, and scale using AI-powered automation. Service-first AI automation studio for US, UK and international SMBs."
        />
      </Helmet>

      <div className="min-h-screen bg-[#050507] text-[#F5F4F0] relative selection:bg-indigo-500/30">
        <Navbar />

        {/* ============================ 3D SPATIAL HERO ============================ */}
        <section className="relative overflow-hidden min-h-[94vh] flex flex-col justify-between pt-28 pb-12 sm:pt-36 sm:pb-16 border-b border-white/[0.06]">
          {/* Interactive Three.js WebGL GLSL + Bloom Kinetic Core */}
          <div className="absolute inset-0 z-0 pointer-events-auto">
            <AtomestSpatialScene
              className="w-full h-full"
              interactive
              activeIndex={activeSpatialNode}
              onSelectNode={setActiveSpatialNode}
            />
          </div>

          {/* Legibility gradient over left editorial column */}
          <div
            className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_70%_80%_at_22%_48%,rgba(5,5,7,0.88)_0%,rgba(5,5,7,0.32)_58%,rgba(5,5,7,0.72)_100%)]"
            aria-hidden="true"
          />

          <div className="atomest-container relative z-10 my-auto">
            <div className="max-w-2xl space-y-7">
              <p className="hero-reveal font-mono text-xs text-zinc-400 tracking-wide">
                Atomest Studio — Autonomous Business Systems
              </p>

              <h1 className="hero-reveal font-display text-[2.35rem] sm:text-6xl lg:text-[5.25rem] font-extrabold tracking-[-0.04em] leading-[0.98] text-[#F5F4F0]">
                Automate the work.
                <br />
                <span className="font-serif italic font-normal text-[#E2D9C8]">
                  Keep the craft.
                </span>
              </h1>

              <p className="hero-reveal text-base sm:text-lg text-zinc-300 leading-relaxed max-w-lg">
                We architect AI voice agents, lead qualification engines, and deterministic workflows that run quietly behind the tools you already use.
              </p>

              <div className="hero-reveal flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/contact?solution=combined"
                  className="px-7 py-3.5 rounded-xl bg-[#F5F4F0] text-[#050507] hover:bg-[#E2D9C8] font-display font-bold text-sm inline-flex items-center gap-2.5 transition-all duration-300 shadow-[0_12px_40px_-10px_rgba(245,244,240,0.28)]"
                >
                  <span>Book a Discovery Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="px-7 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-[#F5F4F0] font-display font-semibold text-sm inline-flex items-center gap-2 transition-all duration-300 backdrop-blur-md"
                >
                  <span>Explore Systems</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Interactive 3D Node Telemetry Dock */}
          <div className="atomest-container relative z-10 pt-10">
            <div className="hero-reveal grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 pt-6 border-t border-white/[0.08]">
              {SPATIAL_NODES.map((node, idx) => {
                const isSelected = activeSpatialNode === idx;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveSpatialNode(idx)}
                    onMouseEnter={() => setActiveSpatialNode(idx)}
                    className={`text-left px-4 py-3 rounded-xl border transition-all duration-300 backdrop-blur-md ${
                      isSelected
                        ? "bg-white/[0.07] border-white/[0.2] text-[#F5F4F0]"
                        : "bg-[#050507]/55 border-white/[0.06] text-zinc-400 hover:border-white/[0.14] hover:text-zinc-200"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[10px] text-zinc-500">0{idx + 1}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isSelected ? "bg-indigo-400" : "bg-zinc-700"
                        }`}
                      />
                    </div>
                    <div className="font-display font-bold text-xs sm:text-sm truncate">
                      {node.label}
                    </div>
                    <div className="font-mono text-[11px] text-zinc-400 truncate mt-0.5">
                      {node.metric}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================ ASYMMETRIC PARTNER INDEX ============================ */}
        <section className="atomest-section bg-[#08090E] border-b border-white/[0.06] reveal-section">
          <div className="atomest-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left: Editorial Heading & Interactive Segment List */}
              <div className="lg:col-span-6 space-y-8">
                <div className="space-y-4">
                  <p className="font-mono text-xs text-zinc-400">Who we partner with</p>
                  <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F4F0] text-balance">
                    Built for operators who value leverage.
                  </h2>
                </div>

                <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {whoWeHelp.map((group, idx) => {
                    const isSelected = activePartnerIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActivePartnerIdx(idx)}
                        onMouseEnter={() => setActivePartnerIdx(idx)}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left group transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <span className="font-mono text-xs text-zinc-500">0{idx + 1}</span>
                          <span
                            className={`font-display text-lg sm:text-xl font-bold transition-colors ${
                              isSelected ? "text-[#F5F4F0]" : "text-zinc-400 group-hover:text-zinc-200"
                            }`}
                          >
                            {group.title}
                          </span>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                            isSelected
                              ? "text-[#E2D9C8] translate-x-0 opacity-100"
                              : "text-zinc-600 -translate-x-2 opacity-0 group-hover:opacity-60 group-hover:translate-x-0"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Live Selected Segment Architectural Brief */}
              <div className="lg:col-span-6 lg:sticky lg:top-28">
                {(() => {
                  const selected = whoWeHelp[activePartnerIdx] || whoWeHelp[0];
                  const Icon = selected.icon;
                  return (
                    <SpatialCard className="p-8 sm:p-10 space-y-8">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#E2D9C8]">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="font-mono text-xs text-zinc-500">
                          Segment 0{activePartnerIdx + 1} / 04
                        </span>
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F4F0]">
                          {selected.title}
                        </h3>
                        <p className="text-base text-zinc-300 leading-relaxed">
                          {selected.description}
                        </p>
                      </div>

                      <div className="space-y-3 pt-6 border-t border-white/[0.08]">
                        <div className="font-mono text-[11px] text-zinc-500">
                          Operational Outcomes
                        </div>
                        {selected.benefits.map((b, bIdx) => (
                          <div key={bIdx} className="flex items-center gap-3 text-sm text-zinc-200">
                            <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2">
                        <Link
                          href="/contact?solution=combined"
                          className="inline-flex items-center gap-2 text-xs font-mono text-[#E2D9C8] hover:text-white transition-colors"
                        >
                          <span>Scope a system for {selected.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </SpatialCard>
                  );
                })()}
              </div>
            </div>
          </div>
        </section>

        {/* ============================ PINNED 4-NODE CAPABILITIES DECK ============================ */}
        <PinnedCapabilitiesShowcase />

        {/* ============================ PINNED SIGNATURE WORKFLOW CONDUIT ============================ */}
        <PinnedWorkflowConduit />

        {/* ============================ TRADE MATRIX (INDUSTRIES) ============================ */}
        <section className="atomest-section bg-[#08090E] border-b border-white/[0.06] reveal-section">
          <div className="atomest-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl space-y-4">
                <p className="font-mono text-xs text-zinc-400">Domain specialization</p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F4F0] text-balance">
                  Automation shaped around your trade.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-zinc-400 max-w-sm leading-relaxed">
                Built around the exact operational bottlenecks where missed calls and slow follow-up cost revenue.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {industries.map((ind, idx) => {
                const Icon = ind.icon;
                return (
                  <div
                    key={idx}
                    className="reveal-item py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center group hover:bg-white/[0.015] transition-colors px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl"
                  >
                    <div className="lg:col-span-3 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#E2D9C8] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-xl text-[#F5F4F0]">
                        {ind.title}
                      </h3>
                    </div>

                    <div className="lg:col-span-4 text-sm text-zinc-400 leading-relaxed">
                      <span className="font-mono text-[10px] text-zinc-500 block mb-1">
                        Bottleneck
                      </span>
                      {ind.problem}
                    </div>

                    <div className="lg:col-span-4 text-sm text-zinc-200 leading-relaxed">
                      <span className="font-mono text-[10px] text-indigo-400 block mb-1">
                        Deployed System
                      </span>
                      {ind.solution}
                    </div>

                    <div className="lg:col-span-1 flex lg:justify-end">
                      <Link
                        href="/contact"
                        aria-label={`Explore ${ind.title} automation`}
                        className="w-9 h-9 rounded-lg border border-white/[0.1] flex items-center justify-center text-zinc-400 group-hover:text-[#F5F4F0] group-hover:border-white/[0.25] transition-colors"
                      >
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================ HOW WE WORK ============================ */}
        <section className="atomest-section border-y border-slate-800/60 reveal-section">
          <div className="atomest-container">
            <div className="max-w-3xl mb-14">
              <div className="atomest-eyebrow mb-3">
                <Rocket className="w-3.5 h-3.5 text-indigo-400" />
                <span className="atomest-eyebrow-text">Engagement Process</span>
              </div>
              <h2 className="atomest-section-title text-3xl sm:text-5xl font-extrabold tracking-tight mb-6 text-balance">
                How we work.
              </h2>
              <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
                A disciplined five-phase delivery framework designed for clarity, velocity, and zero surprises.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {howWeWorkSteps.map((step, idx) => {
                const Icon = step.icon;
                const isLast = idx === howWeWorkSteps.length - 1;
                return (
                  <div key={idx} className="reveal-item relative">
                    {/* Connector line between steps on desktop */}
                    {!isLast && (
                      <div className="hidden lg:block absolute top-5 left-[calc(100%_-_8px)] w-full h-px bg-gradient-to-r from-slate-700 to-transparent z-0 pointer-events-none" />
                    )}
                    <div className="relative z-10 p-5 rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-indigo-500/30 transition-all duration-300 h-full flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <span className="text-[10px] font-mono text-indigo-400 font-semibold tracking-widest">{step.number}</span>
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-slate-50 mb-1.5">{step.title}</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================ WHY ATOMEST ============================ */}
        <section className="atomest-section bg-[#050507] reveal-section">
          <div className="atomest-container">
            <div className="max-w-3xl mb-14 mx-auto text-center space-y-4">
              <p className="font-mono text-xs text-zinc-400">Engineering standard</p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F4F0]">
                Built differently, by design.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {whyAtomest.map((item, idx) => (
                <SpatialCard key={idx} className="reveal-item p-6 sm:p-8 flex flex-col">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#E2D9C8] mb-5">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#F5F4F0] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </SpatialCard>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ FINAL CTA ============================ */}
        <section className="atomest-section bg-[#050507] reveal-section">
          <div className="atomest-container">
            <div className="p-8 sm:p-14 lg:p-20 rounded-3xl border border-white/[0.09] bg-gradient-to-b from-[#0C0E15] to-[#050507] relative overflow-hidden text-center shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(99,102,241,0.14),transparent_100%)] pointer-events-none" />
              <div className="max-w-2xl mx-auto relative z-10 space-y-6">
                <p className="font-mono text-xs text-zinc-400">Start your project</p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F4F0]">
                  Ready to put your operations on{" "}
                  <span className="font-serif italic font-normal text-[#E2D9C8]">autopilot</span>?
                </h2>
                <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
                  Tell us about your project or operational bottlenecks. We will assess your stack and deliver a clear, transparent architecture proposal.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/contact?solution=combined"
                    className="px-7 py-3.5 rounded-xl bg-[#F5F4F0] text-[#050507] hover:bg-[#E2D9C8] font-display font-bold text-sm inline-flex items-center gap-2 transition-all duration-300 shadow-[0_12px_40px_-10px_rgba(245,244,240,0.3)]"
                  >
                    <span>Book a Discovery Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="px-7 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-[#F5F4F0] font-display font-semibold text-sm inline-flex items-center gap-2 transition-all duration-300"
                  >
                    <span>View All Services</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
