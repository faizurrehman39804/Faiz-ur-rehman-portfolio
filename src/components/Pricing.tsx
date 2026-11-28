import React, { useRef, useState, useId } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { CheckIcon, ArrowRight, ExternalLink } from "./icons";
import Magnetic from "./Magnetic";
import TextRoll from "./TextRoll";

interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  priceProject: string;
  priceMonthly: string;
  badge?: string;
  timeline: string;
  popular?: boolean;
  accent: string;
  description: string;
  deliverables: string[];
  features: string[];
}

const plans: PricingPlan[] = [
  {
    id: "mvp-launch",
    name: "MVP & High-Impact Landing",
    tagline: "Speed to Market & High Conversion",
    priceProject: "$999",
    priceMonthly: "$850",
    timeline: "5 – 7 Days",
    accent: "#00d4f5",
    description:
      "Crafted for startups, product founders, and creators who need a world-class landing page or interactive product MVP delivered with speed and polish.",
    deliverables: [
      "Custom Next.js 15 & React 19 Architecture",
      "Awwwards-Grade Motion & Osmo Fluid Physics",
      "100/100 Core Web Vitals & SEO Setup",
      "Responsive Layout Across All Screen Sizes",
      "Lead Capture Form & Analytics Integration",
    ],
    features: [
      "2 Rounds of Revisions",
      "Full Source Code Handover",
      "14 Days Post-Launch Support",
      "Performance & Speed Guarantee",
    ],
  },
  {
    id: "fullstack-saas",
    name: "Full-Stack SaaS Platform",
    tagline: "Enterprise Grade & Scalable Core",
    priceProject: "$2,499",
    priceMonthly: "$2,150",
    badge: "MOST POPULAR • BEST VALUE",
    timeline: "2 – 3 Weeks",
    popular: true,
    accent: "#00f541",
    description:
      "End-to-end production web applications and multi-tenant SaaS platforms (similar to Explore Pakistan HotelOS & Pollify) with databases, auth, and APIs.",
    deliverables: [
      "Full MERN / Next.js Production Architecture",
      "MongoDB Schema Modeling & ACID Transactions",
      "Secure Auth & Tiered Role-Based Access (RBAC)",
      "Stripe Payments & Automated Webhook Lifecycle",
      "Real-Time Updates via WebSockets / Socket.io",
      "AI Agent & Claude/OpenAI API Pipeline Integration",
    ],
    features: [
      "Collision-Free Business Logic",
      "Interactive Super Admin Dashboard",
      "30 Days Dedicated Code Warranty",
      "Priority Direct Slack/WhatsApp Channel",
    ],
  },
  {
    id: "fractional-partner",
    name: "Dedicated Sprint / Partner",
    tagline: "Ongoing Engineering & Feature Velocity",
    priceProject: "$3,800",
    priceMonthly: "$3,400",
    badge: "UNLIMITED SPRINTS",
    timeline: "Weekly Sprints",
    accent: "#a855f7",
    description:
      "Direct fractional full-stack engineering for growing companies that need reliable execution on design, backend architecture, and rapid feature rollouts.",
    deliverables: [
      "40 Hours / Week Dedicated Development by Faiz",
      "Continuous Next.js & Full-Stack Feature Delivery",
      "Database Optimization & API Refactoring",
      "Automated CI/CD Pipelines & Test Coverage",
      "AI Workflow Automation & Custom Tooling",
    ],
    features: [
      "Daily Standups & Async Updates",
      "Zero Hiring Overhead or Lock-in",
      "Pause or Cancel Anytime",
      "Direct 1-on-1 Engineering Lead",
    ],
  },
];

const servicesBento = [
  {
    title: "Next.js 15 & React 19 Full-Stack",
    desc: "Server actions, edge rendering, streaming, and modern scalable component hierarchies designed to withstand high concurrency.",
    tag: "Core Framework",
  },
  {
    title: "Real-Time Systems & WebSockets",
    desc: "Live polling, collaborative boards, and instant notification telemetry with sub-40ms propagation speed.",
    tag: "Low-Latency",
  },
  {
    title: "Autonomous AI Agent Integrations",
    desc: "Connecting LLMs, prompt chains, and automated code review bots directly into production business workflows.",
    tag: "AI Engineering",
  },
  {
    title: "Database Modeling & API Security",
    desc: "MongoDB schemas, ACID transaction locks, JWT role-based access control, and TLS 1.3 encryption best practices.",
    tag: "Architecture",
  },
];

const faqs = [
  {
    q: "How do project milestones and payments work?",
    a: "For project-based contracts, we typically split into structured milestones (e.g. 50% upfront deposit to initiate development, and 50% upon final verification and launch). For dedicated sprints, billing runs on a predictable monthly or bi-weekly cycle.",
  },
  {
    q: "What tech stack will be used for my project?",
    a: "I specialize in Next.js 15, React 19, TypeScript, Node.js, Express, MongoDB, Tailwind CSS, and Framer Motion. Every stack decision is customized to match your product's speed, scalability, and maintenance requirements.",
  },
  {
    q: "Do you offer post-launch support and warranty?",
    a: "Yes! All project deliveries come with 14 to 30 days of complimentary post-launch bug fixes, deployment support, and operational monitoring to ensure your product runs smoothly.",
  },
  {
    q: "Can we integrate custom AI APIs or payment processors?",
    a: "Absolutely. I have deep experience integrating Stripe checkout/webhooks, OpenAI and Claude agent pipelines, Socket.io real-time engines, and third-party SaaS APIs.",
  },
];

function PricingCard({
  plan,
  billingCycle,
}: {
  plan: PricingPlan;
  billingCycle: "project" | "monthly";
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const currentPrice = billingCycle === "project" ? plan.priceProject : plan.priceMonthly;
  const cycleLabel = billingCycle === "project" ? "/ one-time" : "/ month";

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
      className={`group relative flex flex-col justify-between rounded-3xl p-7 sm:p-9 transition-all duration-500 overflow-hidden ${
        plan.popular
          ? "border-2 border-[#00f541] bg-[#14161c]/95 shadow-[0_0_50px_-10px_rgba(0,245,65,0.3)]"
          : "border border-white/10 bg-[#16171d]/85 hover:border-white/30"
      }`}
    >
      {/* Osmo Dynamic Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, ${
            plan.popular ? "rgba(0, 245, 65, 0.18)" : "rgba(255, 255, 255, 0.08)"
          }, transparent 70%)`,
        }}
      />

      {/* Top Banner & Badge */}
      <div className="relative z-20">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className="text-[11px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 text-muted"
          >
            {plan.timeline}
          </span>
          {plan.badge && (
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#00f541]/15 text-[#00f541] border border-[#00f541]/40 shadow-[0_0_12px_rgba(0,245,65,0.3)]">
              {plan.badge}
            </span>
          )}
        </div>

        <h3 className="heading-font text-2xl sm:text-3xl text-foreground group-hover:text-primary transition-colors tracking-wide">
          {plan.name}
        </h3>
        <p className="text-xs font-mono text-muted/80 mt-1 mb-5">{plan.tagline}</p>

        {/* Price Display */}
        <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-white/10">
          <span className="heading-font text-5xl sm:text-6xl text-foreground tracking-tight">
            {currentPrice}
          </span>
          <span className="text-xs font-mono uppercase tracking-wider text-muted">
            {cycleLabel}
          </span>
        </div>

        <p className="text-sm text-muted leading-relaxed mb-6">
          {plan.description}
        </p>

        {/* Deliverables Checklist */}
        <div className="space-y-3 mb-8">
          <p className="text-[11px] font-mono uppercase tracking-widest text-primary/90 font-semibold">
            // Core Deliverables
          </p>
          {plan.deliverables.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground/90">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00f541]/15 text-[#00f541] border border-[#00f541]/30">
                <CheckIcon size={10} />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Features / Guarantees */}
        <div className="space-y-2 mb-8 pt-4 border-t border-white/5">
          {plan.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-2 text-[11px] font-mono text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <div className="relative z-20 pt-4 border-t border-white/10">
        <Magnetic strength={0.3} className="w-full">
          <a
            href="#connect"
            className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${
              plan.popular
                ? "bg-[#00f541] text-black hover:shadow-[0_0_30px_rgba(0,245,65,0.6)]"
                : "bg-white/10 text-white hover:bg-white hover:text-black border border-white/10"
            }`}
          >
            <TextRoll activeClassName={plan.popular ? "text-black" : "text-black"}>
              {plan.popular ? "BUILD SAAS PLATFORM" : "SELECT PACKAGE"}
            </TextRoll>
            <ArrowRight size={14} />
          </a>
        </Magnetic>
      </div>
    </motion.div>
  );
}

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"project" | "monthly">("project");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="pricing" className="py-24 md:py-32 scroll-mt-20 relative overflow-hidden">
      {/* Ambient Central Spotlight Glow matching Image */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[650px] md:w-[950px] h-[450px] md:h-[600px] pointer-events-none -z-10 pricing-ambient-glow blur-3xl opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* HERO SECTION MATCHING UPLOADED SCREENSHOT */}
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20">
          {/* Subtle Top Badge: ● PRICING & SERVICES */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary shadow-[0_0_8px_#00f541]" />
            </span>
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-muted font-medium">
              PRICING & SERVICES
            </span>
          </motion.div>

          {/* Massive Display Title */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="select-none leading-[0.92] tracking-tight mb-6 sm:mb-8"
          >
            <div className="heading-font text-3xl sm:text-6xl md:text-8xl lg:text-9xl text-white">
              Premium Digital
            </div>
            <div className="serif-italic text-3xl sm:text-6xl md:text-8xl lg:text-9xl text-white/95 mt-1 sm:mt-2 drop-shadow-[0_4px_30px_rgba(255,255,255,0.15)] font-normal">
              Experiences
            </div>
          </motion.div>

          {/* Exact Subtitle from Image */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted text-sm sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-normal px-2"
          >
            Strategic design and development for founders, startups, and modern brands looking to create fast, cinematic, and unforgettable digital products.
          </motion.p>

          {/* Billing Mode Toggle Switch */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 sm:mt-10 inline-flex flex-wrap justify-center items-center p-1 sm:p-1.5 rounded-2xl sm:rounded-full bg-white/5 border border-white/10 backdrop-blur-md max-w-full gap-1"
          >
            <button
              type="button"
              onClick={() => setBillingCycle("project")}
              className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all select-none ${
                billingCycle === "project"
                  ? "bg-primary text-black font-bold shadow-[0_0_15px_rgba(0,245,65,0.4)]"
                  : "text-muted hover:text-white"
              }`}
            >
              Project-Based Scope
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all select-none ${
                billingCycle === "monthly"
                  ? "bg-primary text-black font-bold shadow-[0_0_15px_rgba(0,245,65,0.4)]"
                  : "text-muted hover:text-white"
              }`}
            >
              Monthly Retainer / Fractional
            </button>
          </motion.div>
        </div>

        {/* 3 TIERED PRICING CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              billingCycle={billingCycle}
            />
          ))}
        </div>

        {/* BENTO SERVICES & CAPABILITIES */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono text-primary uppercase tracking-widest">
              // Capabilities Included
            </span>
            <h3 className="heading-font text-3xl sm:text-5xl text-foreground mt-2 -skew-x-2">
              ENGINEERED FOR PRODUCTION
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {servicesBento.map((srv, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-7 sm:p-8 rounded-3xl border border-white/10 bg-[#16171d]/80 hover:border-primary/40 transition-all duration-300 overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-primary px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                    {srv.tag}
                  </span>
                  <span className="text-xs font-mono text-muted/60">0{idx + 1}</span>
                </div>
                <h4 className="heading-font text-2xl text-foreground group-hover:text-primary transition-colors mb-2">
                  {srv.title}
                </h4>
                <p className="text-sm text-muted leading-relaxed">{srv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ ACCORDION */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-10">
            <span className="text-xs font-mono text-primary uppercase tracking-widest">
              // Transparency & Answers
            </span>
            <h3 className="heading-font text-3xl sm:text-4xl text-foreground mt-2">
              FREQUENTLY ASKED QUESTIONS
            </h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-[#16171d]/80 overflow-hidden transition-colors hover:border-white/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 select-none cursor-pointer"
                  >
                    <span className="font-semibold text-foreground text-sm sm:text-base">
                      {faq.q}
                    </span>
                    <span
                      className={`text-primary text-xl font-mono transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-6 pb-6 text-muted text-sm leading-relaxed border-t border-white/5 pt-4">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* CALL TO ACTION BANNER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-8 sm:p-12 rounded-3xl border border-primary/40 bg-gradient-to-br from-[#16171d] via-[#101217] to-[#0e1712] relative overflow-hidden shadow-[0_0_50px_rgba(0,245,65,0.15)] flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="relative z-10 text-center md:text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-primary mb-2 block">
              // Custom Inquiries Welcome
            </span>
            <h4 className="heading-font text-3xl sm:text-4xl text-white mb-2">
              Have a tailored project or bespoke specification?
            </h4>
            <p className="text-sm text-muted max-w-xl">
              Let's schedule a technical discovery call to discuss architectural requirements, sprint timelines, and deliverable milestones.
            </p>
          </div>

          <Magnetic strength={0.3}>
            <a
              href="#connect"
              className="relative z-10 inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-primary text-black font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_30px_rgba(0,245,65,0.5)] transition-all shrink-0"
            >
              <TextRoll activeClassName="text-black">START A CONVERSATION</TextRoll>
              <ArrowRight size={16} />
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* KEYBOARD SHORTCUT BADGE ON BOTTOM RIGHT MATCHING SCREENSHOT */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-muted/80 shadow-2xl pointer-events-auto hover:text-white transition-colors">
        <span>Press</span>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-bold border border-white/20">
          ⌘
        </kbd>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-bold border border-white/20">
          K
        </kbd>
      </div>
    </section>
  );
}
