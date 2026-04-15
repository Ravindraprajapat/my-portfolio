"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      id: 1,
      type: "work",
      title: "Top 45 Finalist",
      company: "Smart India Hackathon 2024",
      date: "2024",
      description: "Ranked among Top 5% of 900+ competing teams nationwide. Recognized for developing an AI-driven civic technology platform using Gemini AI & Node.js.",
    },
    {
      id: 2,
      type: "education",
      title: "B.Tech in Computer Science",
      company: "Parul University, Vadodara",
      date: "2023 - 2027",
      description: "CGPA: 8.3/10. Focused on DSA, Operating Systems, Computer Networks, and DBMS.",
    },
    {
      id: 3,
      type: "education",
      title: "Higher Secondary (XII) | PCM",
      company: "Govt. Sr. Sec. School, Rajasthan",
      date: "2022",
      description: "Passed with 67.4%. Strong foundation in Physics, Chemistry, and Mathematics.",
    },
    {
      id: 4,
      type: "education",
      title: "Secondary (X)",
      company: "A.V.M. Secondary School, Rajasthan",
      date: "2020",
      description: "Passed with 75.33%.",
    },
  ];

  return (
    <section id="experience" className="py-24 relative bg-[#050505]">
      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">
            Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-0">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`mb-12 relative md:w-1/2 ${
                index % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"
              } pl-8 md:pl-0`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute w-10 h-10 rounded-full flex items-center justify-center -left-5 md:left-auto ${
                  index % 2 === 0 ? "md:-right-5" : "md:-left-5"
                } top-0 box-glow z-10 ${
                  exp.type === "education" ? "bg-cyan-900 border-cyan-400" : "bg-purple-900 border-purple-400"
                } border-2`}
              >
                {exp.type === "education" ? (
                  <GraduationCap className="w-5 h-5 text-cyan-400" />
                ) : (
                  <Briefcase className="w-5 h-5 text-purple-400" />
                )}
              </div>

              {/* Content Card */}
              <div 
                className={`glass p-6 rounded-2xl hover:bg-white/5 transition-colors border border-white/5 ${
                  index % 2 === 0 ? "md:text-right" : ""
                } pl-6 md:pl-6`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                  <span className="text-sm font-medium text-cyan-400 mt-1 md:mt-0 px-3 py-1 bg-cyan-400/10 rounded-full inline-block w-max">
                    {exp.date}
                  </span>
                </div>
                <h4 className="text-gray-400 font-medium mb-4">{exp.company}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
          {/* Central line for desktop */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-white/10 -translate-x-1/2" />
        </div>
      </div>
    </section>
  );
}
