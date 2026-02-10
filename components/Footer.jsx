import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      href: "https://github.com/imganpat",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://linkedin.com/in/imganpat",
    },
  ];

  const footerLinks = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ];

  return (
    <footer className="bg-gradient-to-t from-zinc-950 to-zinc-900/80 backdrop-blur-sm border-t border-zinc-800 py-8 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] z-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <Link href="#home" className="text-xl font-bold tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
                Ganpat
              </span>
              <span className="text-zinc-100">.dev</span>
            </Link>
            <p className="text-zinc-400 mt-2 text-sm">Full Stack Developer</p>
          </div>

          <div className="flex space-x-4">
            {socialLinks.map(({ name, icon: Icon, href }) => (
              <Link
                key={name}
                href={href}
                target="_blank"
                className="text-zinc-400 hover:text-green-500 transition-colors"
              >
                <Icon className="h-5 w-5" />
                <span className="sr-only">{name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-col md:flex-row justify-center items-center">
          <p className="text-zinc-500 text-sm">
            © {currentYear} Ganpat Choudhary. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
