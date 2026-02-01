"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

export default function AnimatedLink({
  href,
  children,
  className = "",
  onClick,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const linkRef = useRef(null);
  const highlightRef = useRef(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (highlightRef.current) {
      gsap.fromTo(
        highlightRef.current,
        { width: "0%", left: "0%" },
        { width: "100%", duration: 0.3, ease: "power2.out" }
      );
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (highlightRef.current) {
      gsap.to(highlightRef.current, {
        width: "0%",
        left: "100%",
        duration: 0.3,
        ease: "power2.in",
      });
    }
  };

  return (
    <Link
      ref={linkRef}
      href={href}
      className={`relative px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isHovered ? "text-green-500" : "text-zinc-300"
      } ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <span className="relative z-10">{children}</span>
      <span
        ref={highlightRef}
        className="absolute bottom-0 left-0 h-0.5 bg-green-500/30 rounded-full"
        style={{ width: "0%" }}
      ></span>
    </Link>
  );
}
