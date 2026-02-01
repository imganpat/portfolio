"use client";

import { useEffect, useRef, useState } from "react";
import { Database, Server, Layout, Braces, Cpu, Layers } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const tailwindColorMap = {
  "from-green-400": "#4ade80",
  "to-emerald-600": "#059669",
  "from-cyan-400": "#22d3ee",
  "to-blue-600": "#2563eb",
  "from-amber-400": "#fbbf24",
  "to-orange-600": "#ea580c",
  "from-purple-400": "#c084fc",
  "to-indigo-600": "#4f46e5",
  "from-rose-400": "#fb7185",
  "to-red-600": "#dc2626",
  "from-violet-400": "#a78bfa",
  "to-purple-600": "#9333ea",
};

const skills = [
  {
    category: "Frontend",
    icon: <Layout className="h-6 w-6" />,
    color: "from-green-400 to-emerald-600",
    items: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "React", level: 85 },
      { name: "Redux Toolkit", level: 80 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    category: "Backend",
    icon: <Server className="h-6 w-6" />,
    color: "from-cyan-400 to-blue-600",
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 80 },
      { name: "REST APIs", level: 85 },
    ],
  },
  {
    category: "Database",
    icon: <Database className="h-6 w-6" />,
    color: "from-amber-400 to-orange-600",
    items: [
      { name: "MySQL", level: 80 },
      { name: "MongoDB", level: 75 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    category: "Programming",
    icon: <Braces className="h-6 w-6" />,
    color: "from-purple-400 to-indigo-600",
    items: [
      { name: "JavaScript", level: 90 },
      { name: "C", level: 75 },
      { name: "C++", level: 70 },
    ],
  },
  {
    category: "DevOps",
    icon: <Cpu className="h-6 w-6" />,
    color: "from-rose-400 to-red-600",
    items: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 85 },
    ],
  },
  {
    category: "Other",
    icon: <Layers className="h-6 w-6" />,
    color: "from-violet-400 to-purple-600",
    items: [
      { name: "Responsive Design", level: 90 },
      { name: "RESTful Services", level: 85 },
      { name: "Problem Solving", level: 85 },
    ],
  },
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(skills[0]);
  const skillBarsRef = useRef(null);
  const sectionRef = useRef(null);
  const circlesRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    if (headingRef.current) {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  useEffect(() => {
    if (skillBarsRef.current) {
      const bars = skillBarsRef.current.querySelectorAll(".skill-bar");
      gsap.fromTo(
        bars,
        { width: 0 },
        {
          width: (index) => `${activeCategory.items[index].level}%`,
          duration: 1,
          stagger: 0.1,
          ease: "power2.out",
        }
      );
    }

    if (circlesRef.current) {
      const circles = circlesRef.current.querySelectorAll(".skill-circle-path");
      gsap.fromTo(
        circles,
        { strokeDashoffset: () => 2 * Math.PI * 54 },
        {
          strokeDashoffset: (index) =>
            2 * Math.PI * 54 * (1 - activeCategory.items[index].level / 100),
          duration: 1.5,
          stagger: 0.1,
          ease: "power2.out",
        }
      );

      const percentages =
        circlesRef.current.querySelectorAll(".skill-percentage");
      gsap.fromTo(
        percentages,
        { innerHTML: "0%" },
        {
          innerHTML: (index) => `${activeCategory.items[index].level}%`,
          duration: 1.5,
          stagger: 0.1,
          ease: "power2.out",
          roundProps: "innerHTML",
        }
      );
    }
  }, [activeCategory]);

  const [fromClass, toClass] = activeCategory.color.split(" ");
  const fromColor = tailwindColorMap[fromClass] || "#4ade80";
  const toColor = tailwindColorMap[toClass] || "#22c55e";

  return (
    <section
      id="skills"
      className="py-20 relative flex justify-center"
      ref={sectionRef}
    >
      {/* Background and text blur effects here (same as your code) */}

      <div className="w-full max-w-5xl">
        <h2
          ref={headingRef}
          className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600"
        >
          Skills
        </h2>
        <p className="text-zinc-400 mb-12 max-w-2xl">
          My technical skills and proficiency levels across different
          technologies.
        </p>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-8">
          {skills.map((skill) => (
            <button
              key={skill.category}
              onClick={() => setActiveCategory(skill)}
              className={`flex flex-col items-center justify-center p-4 rounded-lg transition-all duration-300 ${
                activeCategory.category === skill.category
                  ? "bg-zinc-800/80 border border-green-500/50"
                  : "bg-zinc-900/50 border border-zinc-800 hover:border-green-500/30"
              }`}
            >
              <div
                className={`p-3 rounded-full mb-2 bg-gradient-to-br ${skill.color} bg-opacity-20`}
              >
                {skill.icon}
              </div>
              <span className="text-xs font-medium text-zinc-300">
                {skill.category}
              </span>
            </button>
          ))}
        </div>

        <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-lg p-6 relative overflow-hidden">
          {/* Code snippet overlay removed for brevity */}

          <h3 className="text-xl font-semibold mb-6 flex items-center">
            <span
              className={`p-2 rounded-full bg-gradient-to-br ${activeCategory.color} mr-3`}
            >
              {activeCategory.icon}
            </span>
            {activeCategory.category} Skills
          </h3>

          {/* <div className="space-y-6" ref={skillBarsRef}>
            {activeCategory.items.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-zinc-300">{item.name}</span>
                  <span className="text-zinc-400">{item.level}%</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${activeCategory.color} rounded-full skill-bar`}
                    style={{ width: "0%" }}
                  />
                </div>
              </div>
            ))}
          </div> */}

          <div className="mt-8 pt-6 border-t border-zinc-800">
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
              ref={circlesRef}
            >
              {activeCategory.items.map((item, index) => (
                <div
                  key={index}
                  className="bg-zinc-800/50 rounded-lg p-4 flex flex-col items-center justify-center text-center"
                >
                  <div className="w-16 h-16 mb-2 relative">
                    <svg viewBox="0 0 120 120" className="w-full h-full">
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="#27272a"
                        strokeWidth="12"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke={`url(#skillGradient-${index})`}
                        strokeWidth="12"
                        strokeDasharray={2 * Math.PI * 54}
                        strokeDashoffset={2 * Math.PI * 54}
                        strokeLinecap="round"
                        transform="rotate(-90 60 60)"
                        className="skill-circle-path"
                      />
                      <defs>
                        <linearGradient
                          id={`skillGradient-${index}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor={fromColor} />
                          <stop offset="100%" stopColor={toColor} />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-lg font-bold skill-percentage">
                      0%
                    </div>
                  </div>
                  <span className="text-zinc-300 font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
