"use client";

import { useState, useEffect, useRef } from "react";
import { Github, Code, Eye } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  // {
  //   title: "E-Commerce Platform",
  //   description:
  //     "A full-featured online store with product catalog, shopping cart, and payment integration.",
  //   tags: ["React", "Node.js", "Express", "MySQL", "Redux"],
  //   demoLink: "#",
  //   githubLink: "#",
  //   image: "/placeholder.svg?height=200&width=400",
  // },
  {
    title: "NoteFusion - Always be Productive",
    description:
      "A collaborative task management application with real-time updates and team features.",
    tags: ["React", "MySql", "Tailwind CSS", "Redux Toolkit"],
    demoLink: "https://note-fusion-gc.vercel.app",
    githubLink: "https://github.com/imganpat/note-fusion",
    image: "NoteFusion.png",
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive portfolio website showcasing projects and skills with modern design.",
    tags: ["Next.js", "Tailwind CSS", "GSAP"],
    demoLink: "https://ganpat.vercel.app/",
    githubLink: "#",
    image: "portfolio.png",
  },
];

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(projects[0]);
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const projectsRef = useRef(null);

  useEffect(() => {
    if (sectionRef.current && headingRef.current && projectsRef.current) {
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

      const projectButtons =
        projectsRef.current.querySelectorAll(".project-button");
      gsap.fromTo(
        projectButtons,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.5,
          scrollTrigger: {
            trigger: projectsRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="projects"
      className="py-20 flex justify-center relative"
      ref={sectionRef}
    >
      <div className="absolute top-10 right-20 w-64 h-64 bg-gradient-radial from-green-500/20 to-transparent rounded-full blur-3xl -z-10 animate-pulse-slow" />
      <div className="absolute bottom-40 left-0 w-40 h-40 bg-gradient-radial from-green-400/10 to-transparent rounded-full blur-2xl -z-10 animate-pulse-slow animation-delay-3000" />

      {/* <div className="absolute top-10 left-10 text-[8px] font-mono text-green-500/10 whitespace-nowrap pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="leading-tight">
            {Array.from({ length: 30 }).map((_, j) => (
              <span key={j}>{Math.round(Math.random())}</span>
            ))}
          </div>
        ))}
      </div> */}

      <div className="absolute top-1/2 left-0 w-full h-40 bg-gradient-radial from-green-500/5 to-transparent rounded-full blur-3xl -z-10 transform -translate-y-1/2" />

      <div className="relative w-full max-w-5xl">
        <h2
          ref={headingRef}
          className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600"
        >
          Projects
        </h2>
        <p className="text-zinc-400 mb-12 max-w-2xl">
          Here are some of my recent projects. Each one represents different
          skills and technologies I've worked with.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-4" ref={projectsRef}>
            {projects.map((project, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveProject(project);
                }}
                className={`project-button w-full text-left p-4 rounded-lg transition-all duration-300 ${
                  activeProject.title === project.title
                    ? "bg-zinc-800/80 border-l-4 border-green-500"
                    : "bg-zinc-900/50 border-l-4 border-transparent hover:border-green-500/50"
                }`}
              >
                <h3 className="font-medium text-zinc-100">{project.title}</h3>
                <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                  {project.description}
                </p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2">
            <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm hover:border-green-500/50 transition-all duration-300 group overflow-hidden h-full">
              <div className="overflow-hidden rounded-t-lg relative h-48">
                <div className="absolute inset-0 bg-gradient-to-t from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <img
                  src={activeProject.image || "/placeholder.svg"}
                  alt={activeProject.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">
                  {activeProject.title}
                </CardTitle>
                <CardDescription className="text-zinc-400">
                  {activeProject.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {activeProject.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="outline"
                      className="bg-zinc-800/50 text-green-400 border-green-500/20"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Link href={activeProject.githubLink}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-zinc-400 hover:text-green-500 cursor-pointer"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </Button>
                </Link>
                <Link href={activeProject.demoLink}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-zinc-400 hover:text-green-500 cursor-pointer"
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    Live Demo
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
