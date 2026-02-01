"use client";

import { ArrowDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import TypingEffect from "@/components/TypingEffect";
import GlitchText from "@/components/GlitchText";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import TerminalWindow from "./TerminalWindow";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subHeadingRef = useRef(null);
  const descriptionRef = useRef(null);
  const buttonsRef = useRef(null);

  useEffect(() => {
    setMounted(true);

    if (sectionRef.current) {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
      )
        .fromTo(
          subHeadingRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4",
        )
        .fromTo(
          descriptionRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4",
        )
        .fromTo(
          buttonsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4",
        );
    }
  }, []);

  const terminalCommands = [
    "whoami",
    "Ganpat Choudhary",
    "cat skills.txt",
    "Full Stack Developer",
    "ls -la projects/",
    "e-commerce-platform/  task-management-app/  portfolio-website/",
    "cat about.md",
    "I build responsive, user-friendly web applications with modern technologies. Passionate about creating clean, efficient code and delivering exceptional user experiences.",
  ];

  return (
    <section
      id="home"
      className="min-h-screen -mt-12 flex flex-col justify-center items-center relative pt-16"
      ref={sectionRef}
    >
      <div className="w-full max-w-4xl">
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-radial from-green-500/30 to-transparent rounded-full blur-3xl -z-10 animate-pulse-slow" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-gradient-radial from-green-500/20 to-transparent rounded-full blur-3xl -z-10 animate-pulse-slow animation-delay-2000" />
        <div className="absolute top-40 left-20 w-32 h-32 bg-gradient-radial from-green-400/10 to-transparent rounded-full blur-2xl -z-10 animate-pulse-slow animation-delay-1000" />

        {/* Binary code decoration */}
        {mounted && (
          <div className="absolute top-0 right-0 text-[8px] font-mono text-green-500/10 whitespace-nowrap pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="leading-tight">
                {Array.from({ length: 40 }).map((_, j) => (
                  <span key={j}>{Math.round(Math.random())}</span>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Glow behind text */}
        <div className="absolute top-1/2 left-0 w-full h-40 bg-gradient-radial from-green-500/5 to-transparent rounded-full blur-3xl -z-10 transform -translate-y-1/2" />

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative order-2 md:order-1">
            <h1
              ref={headingRef}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight"
            >
              <span className="text-lg md:text-xl text-primary-400 font-mono mb-2 text-zinc-100">
                Hello World, I'm <br />
              </span>
              <GlitchText
                text="Ganpat Choudhary"
                className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600"
                glitchFrequency={5000}
              />
            </h1>
            <h2
              ref={subHeadingRef}
              className="mt-6 text-xl sm:text-2xl md:text-3xl text-zinc-400 font-light"
            >
              <TypingEffect
                text="Full Stack Developer"
                typingSpeed={40}
                delayStart={1000}
              />
            </h2>
            <p
              ref={descriptionRef}
              className="mt-6 text-lg text-zinc-300 max-w-2xl"
            >
              I build responsive, user-friendly web applications with modern
              technologies. Passionate about creating clean, efficient code and
              delivering exceptional user experiences.
            </p>
            <div ref={buttonsRef} className="mt-10 flex flex-wrap gap-4">
              <Button
                asChild
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white border-0 px-6"
              >
                <Link
                  target="_blank"
                  href="https://docs.google.com/document/d/1-IIpRUBoC489P-MfSSXgYY3XKavluTIs/?usp=sharing"
                  rel="noopener noreferrer"
                >
                  Resume
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-green-500 bg-transparent text-green-500 hover:bg-green-500/10 hover:text-green-500"
              >
                <Link href="#contact">Contact Me</Link>
              </Button>
            </div>
          </div>

          <div className="order-1 md:order-2">
            {mounted && <TerminalWindow commands={terminalCommands} />}
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Link
            href="#projects"
            className="text-zinc-400 hover:text-green-500 transition-colors"
          >
            <ArrowDownIcon size={24} />
          </Link>
        </div>
      </div>
    </section>
  );
}
