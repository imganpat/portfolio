"use client";

import { GraduationCap, Calendar, MapPin } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Savitribai Phule Pune University (SPPU)",
    location: "Pune, Maharashtra - India",
    period: "2022 - 2025",
    description:
      "Completed a comprehensive undergraduate program in computer applications, focusing on software development, web technologies, data structures, databases, and core computer science principles.",
    courses: [
      "Data Structures and Algorithms",
      "Database Management Systems",
      "Web Development",
      "Object-Oriented Programming",
      "Computer Networks",
      "Operating System",
    ],
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="py-20 relative flex justify-center">
      {/* Decorative elements */}
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-radial from-green-500/15 to-transparent rounded-full blur-3xl -z-10 animate-pulse-slow" />
      <div className="absolute top-40 right-10 w-32 h-32 bg-gradient-radial from-green-400/10 to-transparent rounded-full blur-2xl -z-10 animate-pulse-slow animation-delay-2000" />

      <div className="w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
          Education
        </h2>
        <p className="text-zinc-400 mb-12 max-w-2xl">
          My academic background and qualifications.
        </p>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-zinc-900/80 to-zinc-800/30 backdrop-blur-sm border border-zinc-800 rounded-lg p-6 hover:border-green-500/50 transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="p-2 rounded-full bg-gradient-to-br from-zinc-800 to-zinc-900">
                  <GraduationCap className="h-6 w-6 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold ml-2 text-zinc-100">
                  {edu.degree}
                </h3>
              </div>

              <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600 font-medium">
                {edu.institution}
              </h4>

              <div className="flex flex-wrap gap-4 mt-2 text-zinc-400 text-sm">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{edu.period}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{edu.location}</span>
                </div>
              </div>

              <p className="mt-4 text-zinc-300">{edu.description}</p>

              <div className="mt-4">
                <h5 className="text-zinc-200 font-medium mb-2">Key Courses:</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
                  {edu.courses.map((course, i) => (
                    <div key={i} className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-green-400 to-green-600 mt-1.5 mr-2 flex-shrink-0"></div>
                      <span className="text-zinc-400">{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
