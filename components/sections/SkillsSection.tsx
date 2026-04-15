"use client";

import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Languages & Core",
    skills: [
      { name: "Java / C++ / Python", level: 90, color: "bg-cyan-400" },
      { name: "JavaScript / TypeScript", level: 95, color: "bg-blue-400" },
      { name: "DSA & System Design", level: 85, color: "bg-purple-400" },
    ],
  },
  {
    category: "Frontend & Backend",
    skills: [
      { name: "React.js / Next.js / Redux", level: 90, color: "bg-green-400" },
      { name: "Node.js / Express / Socket.IO", level: 85, color: "bg-indigo-400" },
    ],
  },
  {
    category: "Databases & Cloud",
    skills: [
      { name: "MongoDB / PostgreSQL / Redis", level: 85, color: "bg-pink-400" },
      { name: "AWS (EC2, S3, IAM) / Docker", level: 80, color: "bg-orange-400" },
      { name: "Stripe / Twilio / Gemini AI", level: 75, color: "bg-yellow-400" },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Arsenal</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-16">
          {skillsData.map((category, catIdx) => (
            <div key={category.category}>
              <motion.h3 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.2 }}
                className="text-2xl font-bold text-white mb-8 border-l-4 border-cyan-500 pl-4"
              >
                {category.category}
              </motion.h3>

              <div className="grid md:grid-cols-2 gap-8">
                {category.skills.map((skill, i) => (
                  <div key={skill.name} className="relative group">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300 font-medium group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-gray-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                      <motion.div
                        className={`h-full ${skill.color} rounded-full`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                      />
                    </div>
                    {/* Glow effect on hover */}
                    <div className={`absolute top-0 right-0 w-full h-full ${skill.color}/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
