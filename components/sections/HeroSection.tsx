"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="min-h-screen w-full relative flex items-center justify-center overflow-hidden bg-black">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <ambientLight intensity={0.2} />
          <directionalLight position={[10, 10, 5]} intensity={1} color="#06b6d4" />
          <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#8b5cf6" />
          
          <Stars radius={50} depth={50} count={3000} factor={4} saturation={1} fade speed={1.5} />
          
          <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
            <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
              <octahedronGeometry args={[1.5, 0]} />
              <meshStandardMaterial color="#8b5cf6" wireframe opacity={0.3} transparent />
            </mesh>
          </Float>
          
          <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
             <mesh position={[2, -1, -2]}>
              <icosahedronGeometry args={[1.2, 0]} />
              <meshStandardMaterial color="#06b6d4" wireframe opacity={0.3} transparent />
            </mesh>
          </Float>

          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
        </Canvas>
      </div>

      {/* Foreground Content */}
      <div className="z-10 text-center px-4 max-w-4xl glass p-10 rounded-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-glow">
            Ravindra Kumar
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-2xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-semibold mb-6">
            Full-Stack Software Engineer
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            AWS Certified Solutions Architect & MERN Stack Specialist. I deliver production-grade, scalable applications with measurable performance gains.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-purple-600 hover:bg-purple-500 transition-colors text-white font-medium box-glow shadow-[0_0_15px_rgba(139,92,246,0.5)]"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 transition-colors font-medium shadow-[0_0_15px_rgba(6,182,212,0.2)]"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <div className="w-[30px] h-[50px] rounded-full border-2 border-white/30 flex justify-center p-2">
          <motion.div className="w-1 h-3 bg-cyan-400 rounded-full box-glow" />
        </div>
      </motion.div>
    </section>
  );
}
