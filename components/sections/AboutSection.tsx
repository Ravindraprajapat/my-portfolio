"use client";

import { motion } from "framer-motion";
import { Code, Server } from "lucide-react"; // Using similar icons available in lucide

export default function AboutSection() {
  const cards = [
    {
      title: "Clean Code",
      description: "Writing maintainable, robust, and scalable code that follows best practices.",
      icon: <Code className="w-8 h-8 text-cyan-400" />,
    },
    {
      title: "Scalable Systems",
      description: "Building architectures that can handle growth securely and performantly.",
      icon: <Server className="w-8 h-8 text-purple-400" />,
    },
    {
      title: "AI Integration",
      description: "Infusing machine learning and AI capabilities into modern applications.",
      icon: <span className="text-3xl">🤖</span>,
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#050505]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-xl text-gray-300 leading-relaxed">
              Hi, I'm Ravindra. I'm a passionate Full-Stack Software Engineer specializing in MERN stack, real-time systems, REST API design, and AI integration.
            </p>
            <p className="text-gray-400 leading-relaxed">
              With a deep interest in Full-Stack Development and Cloud Computing, I enjoy solving complex problems through elegant code. My career goal is simple: to build impactful software at top-tier tech companies.
            </p>
            <div className="pt-4 flex gap-4">
              <div className="px-6 py-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md">
                <span className="block text-2xl font-bold text-cyan-400 text-glow">AWS</span>
                <span className="text-sm text-gray-400 uppercase tracking-wider">Certified SAA-C03</span>
              </div>
              <div className="px-6 py-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md">
                <span className="block text-2xl font-bold text-purple-400 text-glow">Top 5%</span>
                <span className="text-sm text-gray-400 uppercase tracking-wider">SIH 2024 Finalist</span>
              </div>
            </div>
          </motion.div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className={`${i === 2 ? "sm:col-span-2 sm:w-1/2 sm:mx-auto" : ""} p-6 rounded-2xl glass hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] transition-all duration-300 group`}
              >
                <div className="mb-4 transform group-hover:scale-110 transition-transform origin-left">
                  {card.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{card.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
