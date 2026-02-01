"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import AnimatedLink from "./AnimatedLink";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navbarRef = useRef(null);
  const logoRef = useRef(null);
  const navItemsRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobileMenuItemsRef = useRef(null);
  const hamburgerTopRef = useRef(null);
  const hamburgerMiddleRef = useRef(null);
  const hamburgerBottomRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      logoRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 }
    );

    if (navItemsRef.current) {
      const items = navItemsRef.current.querySelectorAll("a");
      tl.fromTo(
        items,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.5 },
        "-=0.4"
      );
    }

    const hamburgerParts = [
      hamburgerTopRef.current,
      hamburgerMiddleRef.current,
      hamburgerBottomRef.current,
    ];
    tl.fromTo(
      hamburgerParts,
      { x: 20, opacity: 0 },
      { x: 0, opacity: 1, stagger: 0.1, duration: 0.3 },
      "-=0.4"
    );
  }, []);

  useEffect(() => {
    if (!mobileMenuRef.current || !mobileMenuItemsRef.current) return;

    if (isOpen) {
      gsap.to(hamburgerTopRef.current, { rotation: 45, y: 10, duration: 0.3 });
      gsap.to(hamburgerMiddleRef.current, { opacity: 0, duration: 0.3 });
      gsap.to(hamburgerBottomRef.current, {
        rotation: -45,
        y: -6,
        duration: 0.3,
      });

      gsap.fromTo(
        mobileMenuRef.current,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.4, ease: "power2.out" }
      );

      gsap.fromTo(
        mobileMenuItemsRef.current.children,
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.05,
          duration: 0.4,
          delay: 0.1,
          ease: "back.out(1.7)",
        }
      );
    } else {
      gsap.to(hamburgerTopRef.current, { rotation: 0, y: 0, duration: 0.3 });
      gsap.to(hamburgerMiddleRef.current, { opacity: 1, duration: 0.3 });
      gsap.to(hamburgerBottomRef.current, { rotation: 0, y: 0, duration: 0.3 });

      gsap.to(mobileMenuItemsRef.current.children, {
        opacity: 0,
        y: -10,
        stagger: 0.03,
        duration: 0.2,
      });

      gsap.to(mobileMenuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        delay: 0.1,
        ease: "power2.in",
      });
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogoHover = () => {
    gsap.to(logoRef.current, {
      scale: 1.05,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleLogoLeave = () => {
    gsap.to(logoRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <nav
      ref={navbarRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-900/80 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link
              ref={logoRef}
              href="#home"
              className="text-xl font-bold text-green-500 tracking-tight inline-block"
              onMouseEnter={handleLogoHover}
              onMouseLeave={handleLogoLeave}
            >
              Ganpat<span className="text-zinc-100">.dev</span>
            </Link>
          </div>
          <div className="hidden md:block" ref={navItemsRef}>
            <div className="ml-10 flex items-center space-x-4">
              {navItems.map((item) => (
                <AnimatedLink key={item.name} href={item.href}>
                  {item.name}
                </AnimatedLink>
              ))}
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="flex flex-col justify-center items-center w-10 h-10 space-y-1.5 focus:outline-none"
              aria-label="Toggle menu"
            >
              <div
                ref={hamburgerTopRef}
                className="w-6 h-0.5 bg-zinc-300 rounded-full transform origin-center transition-transform"
              ></div>
              <div
                ref={hamburgerMiddleRef}
                className="w-6 h-0.5 bg-zinc-300 rounded-full transition-opacity"
              ></div>
              <div
                ref={hamburgerBottomRef}
                className="w-6 h-0.5 bg-zinc-300 rounded-full transform origin-center transition-transform"
              ></div>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={mobileMenuRef}
        className="md:hidden bg-zinc-900/95 backdrop-blur-lg overflow-hidden"
        style={{ height: 0, opacity: 0 }}
      >
        <div
          ref={mobileMenuItemsRef}
          className="px-2 pt-2 pb-3 space-y-1 sm:px-3"
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block px-4 py-3 rounded-md text-base font-medium transition-all duration-300 bg-zinc-800/0 hover:bg-zinc-800/50 text-zinc-300 hover:text-green-500 transform hover:translate-x-1"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
