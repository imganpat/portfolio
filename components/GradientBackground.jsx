"use client";

import { useEffect, useRef } from "react";

export default () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasDimensions();
    window.addEventListener("resize", setCanvasDimensions);

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * -canvas.height);
    }

    const chars =
      "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";

    const draw = () => {
      ctx.fillStyle = "rgba(9, 9, 11, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#22c55e";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", setCanvasDimensions);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 z-0 opacity-20" />
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 z-0" />

      <div className="fixed top-0 left-0 right-0 bottom-0 z-0 overflow-hidden">
        <div className="absolute top-[-15%] right-[-10%] w-[40%] h-[40%] bg-gradient-radial from-green-500/20 to-transparent rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[40%] h-[40%] bg-gradient-radial from-green-600/20 to-transparent rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />
        <div className="absolute top-[40%] left-[45%] w-[30%] h-[30%] bg-gradient-radial from-zinc-800/30 to-transparent rounded-full blur-3xl animate-pulse-slow animation-delay-1000" />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
      </div>
    </>
  );
};
