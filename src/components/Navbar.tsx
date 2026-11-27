"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Linkedin, Mail, ArrowRight } from "./icons";
import Magnetic from "./Magnetic";
import TextRoll from "./TextRoll";

interface NavItem {
  name: string;
  href: string;
}

// Exactly ordered to match the page sections from top to bottom
const navItems: NavItem[] = [
  { name: "HOME", href: "#home" },
  { name: "ABOUT", href: "#about" },
  { name: "PROJECTS", href: "#projects" },
  { name: "PRICING", href: "#pricing" },
  { name: "STACK", href: "#skills" },
  { name: "CLIENT DEV", href: "#business-dev" },
  { name: "EXPERIENCE", href: "#experience" },
  { name: "BLOG", href: "#blog" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  // Smooth scroll handler with offset for floating navbar
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const el = document.getElementById(targetId);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementPosition - navOffset);
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(targetId);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = [
        "home",
        "about",
        "projects",
        "pricing",
        "skills",
        "business-dev",
        "experience",
        "blog",
        "connect",
      ];

      const navOffset = 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= navOffset) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  return (
    <>
      {/* Floating Glass Island Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
          scrolled ? "py-2 sm:py-2.5" : "py-3 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <nav
            className={`w-full min-h-[56px] sm:min-h-[62px] flex items-center justify-between px-3.5 sm:px-6 rounded-full transition-all duration-300 ${
              scrolled
                ? "bg-[#111216]/92 backdrop-blur-xl border border-white/10 shadow-[0_16px_36px_rgba(0,0,0,0.55)]"
                : "bg-[#14151a]/75 backdrop-blur-md border border-white/10 shadow-lg"
            }`}
          >
            {/* Logo / Brand with glowing circular badge cleanly contained */}
            <Magnetic strength={0.15}>
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, "#home")}
                className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer select-none py-1"
                aria-label="Faiz Ur Rehman - Home"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-black flex items-center justify-center font-black shadow-[0_0_14px_rgba(0,245,65,0.7)] group-hover:scale-105 transition-transform shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <div className="heading-font text-lg sm:text-2xl tracking-wider italic lowercase select-none">
                  <span className="text-primary group-hover:drop-shadow-[0_0_10px_rgba(0,245,65,0.6)] transition-all">
                    faiz
                  </span>
                  <span className="text-foreground">urrehman</span>
                </div>
              </a>
            </Magnetic>

            {/* Desktop Navigation Links - Exact sequential order */}
            <div
              className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5 px-3 py-1 rounded-full bg-black/30 border border-white/5"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                const isHovered = hoveredNav === item.name;

                return (
                  <Magnetic key={item.name} strength={0.12}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      onMouseEnter={() => setHoveredNav(item.name)}
                      className={`relative px-2.5 py-1.5 rounded-full text-[11px] 2xl:text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 select-none ${
                        isActive ? "text-primary" : "text-muted hover:text-white"
                      }`}
                    >
                      {/* Active / Hover sliding background pill */}
                      {isHovered && (
                        <motion.span
                          layoutId="nav-hover-pill"
                          className="absolute inset-0 rounded-full bg-white/10 -z-10"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      {isActive && !isHovered && (
                        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_#00f541]" />
                      )}
                      <TextRoll activeClassName="text-primary" isHovered={isHovered}>
                        {item.name}
                      </TextRoll>
                    </a>
                  </Magnetic>
                );
              })}
            </div>

            {/* Right Action: Build Stuff Button & Sleek Social Badges */}
            <div className="hidden md:flex items-center gap-2 sm:gap-2.5 shrink-0 pr-1">
              {/* Build Stuff CTA */}
              <Magnetic strength={0.18}>
                <a
                  href="#connect"
                  onClick={(e) => handleNavClick(e, "#connect")}
                  className="relative group overflow-hidden px-4 sm:px-4.5 py-1.5 sm:py-2 rounded-full border border-primary/50 bg-primary/10 text-primary hover:bg-primary hover:text-black font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_15px_rgba(0,245,65,0.15)] hover:shadow-[0_0_22px_rgba(0,245,65,0.55)] whitespace-nowrap flex items-center gap-1.5 select-none"
                >
                  <TextRoll activeClassName="text-black">BUILD STUFF</TextRoll>
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </a>
              </Magnetic>

              {/* Social Icon Pills - Cleanly sized and properly contained */}
              <div className="flex items-center gap-1 pl-2 border-l border-white/10">
                <Magnetic strength={0.15}>
                  <a
                    href="https://github.com/faizurrehman39804"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-7.5 h-7.5 sm:w-8 sm:h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 shadow-sm shrink-0"
                    aria-label="GitHub Profile"
                  >
                    <Github size={15} />
                  </a>
                </Magnetic>
                <Magnetic strength={0.15}>
                  <a
                    href="https://www.linkedin.com/in/faiz-ur-r-2127193a2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-7.5 h-7.5 sm:w-8 sm:h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 shadow-sm shrink-0"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin size={15} />
                  </a>
                </Magnetic>
                <Magnetic strength={0.15}>
                  <a
                    href="mailto:faizurrehman39804@gmail.com"
                    className="w-7.5 h-7.5 sm:w-8 sm:h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 shadow-sm shrink-0"
                    aria-label="Email Faiz"
                  >
                    <Mail size={15} />
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Mobile / Tablet Menu Button */}
            <div className="flex items-center gap-2 xl:hidden shrink-0">
              <a
                href="#connect"
                onClick={(e) => handleNavClick(e, "#connect")}
                className="text-[11px] font-bold uppercase tracking-wider text-primary px-3 py-1.5 rounded-full border border-primary/40 bg-primary/10 select-none"
              >
                Build Stuff
              </a>
              <button
                type="button"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-primary hover:border-primary/50 transition-colors shrink-0"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Menu"
              >
                {isOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Smooth Mobile Drawer with sequential links */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0e0f12]/96 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 pt-24 xl:hidden overflow-y-auto"
          >
            {/* Background geometric accents */}
            <div className="absolute top-1/4 right-5 w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 left-5 w-72 h-72 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

            <div className="space-y-2 relative z-10">
              <p className="text-xs uppercase tracking-widest text-primary/70 mb-3 font-mono">
                // Navigation Index
              </p>
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35 }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex items-center justify-between heading-font text-2xl sm:text-3xl text-muted hover:text-primary transition-colors tracking-wide py-1.5 border-b border-white/5"
                  >
                    <span>{item.name}</span>
                    <span className="text-xs font-mono text-muted/40 font-normal">0{idx + 1}</span>
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Bottom Contact & Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.35, duration: 0.35 }}
              className="pt-6 border-t border-white/10 space-y-4 relative z-10 mt-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-muted">Get in touch</span>
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://github.com/faizurrehman39804"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-primary hover:border-primary"
                    aria-label="GitHub Profile"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/faiz-ur-r-2127193a2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-primary hover:border-primary"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href="mailto:faizurrehman39804@gmail.com"
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-primary hover:border-primary"
                    aria-label="Email Faiz"
                  >
                    <Mail size={16} />
                  </a>
                </div>
              </div>
              <a
                href="#connect"
                onClick={(e) => handleNavClick(e, "#connect")}
                className="w-full py-3.5 rounded-2xl bg-primary text-black font-bold uppercase tracking-widest text-center block shadow-[0_0_25px_rgba(0,245,65,0.4)]"
              >
                Build Stuff
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
