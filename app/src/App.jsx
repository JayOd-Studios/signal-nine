"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";

import { MotionContext, useMotionEnabled } from "./motion.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import PressMarquee from "./components/PressMarquee.jsx";
import Overview from "./components/Overview.jsx";
import Features from "./components/Features.jsx";
import InTheWild from "./components/InTheWild.jsx";
import Specs from "./components/Specs.jsx";
import Order from "./components/Order.jsx";
import Footer from "./components/Footer.jsx";
import ScrollRail from "./components/ScrollRail.jsx";

export default function App() {
  const motion = useMotionEnabled();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [inLocalGallery, setInLocalGallery] = useState(false);
  const menuBtnRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    setInLocalGallery(
      !window.location.hostname.endsWith(".github.io") &&
      window.location.pathname.includes("/signal-nine/")
    );
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const links = Array.from(document.querySelectorAll("#siteNav a[href^='#']"));
    if (!sections.length || !links.length) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => spy.observe(section));
    return () => spy.disconnect();
  }, []);

  function toggleMenu() {
    setMenuOpen((open) => !open);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <MotionConfig reducedMotion="user">
      <MotionContext.Provider value={motion}>
        <a className="skip" href="#main">Skip to content</a>
        {inLocalGallery && (
          <a className="back-gallery" href="../index.html">
            <span aria-hidden="true">←</span> All samples
          </a>
        )}
        <ScrollRail />
        <Nav
          scrolled={scrolled}
          menuOpen={menuOpen}
          activeSection={activeSection}
          onToggleMenu={toggleMenu}
          onCloseMenu={closeMenu}
          menuBtnRef={menuBtnRef}
          navRef={navRef}
        />
        <main id="main">
          <Hero />
          <PressMarquee />
          <Overview />
          <Features />
          <InTheWild />
          <Specs />
          <Order />
        </main>
        <Footer />
      </MotionContext.Provider>
    </MotionConfig>
  );
}
