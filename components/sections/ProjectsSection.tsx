import { ExternalLink } from "lucide-react";
import Image from "next/image";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const featuredProjects = [
  {
    id: 1,
    name: "SnapCart",
    description: "Real-Time Grocery Delivery Platform supporting 500+ users with sub-200ms REST API response times. Engineered live chat using Socket.IO, Gemini AI chatbot integrations, and Stripe.",
    language: "TypeScript",
    topics: ["Next.js", "MongoDB", "Socket.IO", "Redis"],
    html_url: "https://github.com/Ravindraprajapat/SnapCart",
    homepage: "",
  },
  {
    id: 2,
    name: "FaultLine-AI",
    description: "AI-Powered Civic Issue Reporting Platform. Uses Gemini AI to auto-detect and categorize issues with 90%+ accuracy, saving massive triage workload. Real-time Twilio WhatsApp notifications.",
    language: "JavaScript",
    topics: ["Express.js", "Gemini AI", "Twilio", "MERN"],
    html_url: "https://github.com/Ravindraprajapat/FaultLine-AI",
    homepage: "",
  },
  {
    id: 3,
    name: "Real-Time Food Delivery",
    description: "Production-grade system with live order tracking reducing perceived wait time. Razorpay payments integration with robust HMAC sig tech protecting transactions, and granular JWT auth.",
    language: "JavaScript",
    topics: ["MERN React", "Socket.IO", "Razorpay", "JWT"],
    html_url: "https://github.com/Ravindraprajapat/FoodDelivery",
    homepage: "",
  },
  {
    id: 4,
    name: "AI Job Tracker",
    description: "MERN-stack web application integrating AI resume parsing functionality to quickly extract data from job descriptions and automatically populate the integrated Kanban board tracking forms.",
    language: "TypeScript",
    topics: ["React", "Express", "AI Parser", "MongoDB"],
    html_url: "https://github.com/Ravindraprajapat/aiJobTrack",
    homepage: "",
  }
];

export default function ProjectsSection() {
  const projects = featuredProjects;

  return (
    <section id="projects" className="py-24 relative bg-black">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project: any, i: number) => (
            <div 
              key={project.id}
              className="glass rounded-xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col h-full"
            >
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.name}
                  </h3>
                  <div className="flex gap-2">
                    {project.homepage && (
                      <a href={project.homepage} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                    <a href={project.html_url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                      <GithubIcon />
                    </a>
                  </div>
                </div>
                
                <p className="text-gray-400 text-sm mb-6 flex-grow">
                  {project.description || "No description provided."}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.language && (
                    <span className="px-3 py-1 text-xs rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {project.language}
                    </span>
                  )}
                  {project.topics && project.topics.slice(0, 3).map((topic: string) => (
                    <span key={topic} className="px-3 py-1 text-xs rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      {topic}
                    </span>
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
