import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const projectsData = [
  {
    title: 'Skill Swap',
    subtitle: 'Skill Exchange Platform',
    description: 'A full-stack platform where users can exchange skills through intelligent matchmaking. Features user authentication, skill matching engine, real-time discovery, and profile management.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    live: 'https://skillswap-hxun.vercel.app/',
    github: 'https://github.com/kashyapkush52/skillswap',
    url: 'skill-swap.app',
    color: 'from-[#1e1432] to-[#0f0a1f]',
    image: '/skill-swap.png',
  },
  {
    title: 'Quick India',
    subtitle: 'Bus & Cab Booking Platform',
    description: 'A responsive booking platform for buses and cabs with dynamic search, seat selection, real-time booking confirmation, and a comprehensive booking dashboard.',
    tech: ['HTML', 'Tailwind CSS', 'JavaScript', 'PHP', 'MySQL'],
    live: '#',
    github: 'https://github.com/kashyapkush52/Quick-india',
    url: 'quick-india.app',
    color: 'from-[#0a1e26] to-[#050f14]',
    image: '/quick-india.png',
  },
  {
    title: 'Automated Student Attendance',
    subtitle: 'Face Recognition Attendance System',
    description: 'An intelligent attendance system using face recognition to automate student attendance tracking. Built with JavaScript, it detects and identifies faces in real-time for seamless, contactless attendance management.',
    tech: ['JavaScript', 'Face Recognition', 'Automation'],
    live: '#',
    github: 'https://github.com/kashyapkush52/Automated-Student-Attendance',
    url: 'automated-student-attendance.app',
    color: 'from-[#1a1122] to-[#0a0715]',
    image: '/attendance-system.png',
  },
  {
    title: 'ConnectHub',
    subtitle: 'Friend Suggestions System',
    description: 'A social media algorithm showcase implementing advanced DSA logic including BFS, Jaccard Similarity, and Mutual Friends algorithms to generate smart friend recommendations.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript', 'DSA'],
    live: '#',
    github: 'https://github.com/kashyapkush52/ConnectHub',
    url: 'connect-hub.app',
    color: 'from-[#0b1c2b] to-[#061118]',
    image: '/connect-hub.png',
  }
];

const BrowserMockup = ({ url, image }) => (
  <div className="w-full h-full bg-[#0a0a0c] rounded-t-xl shadow-[0_-15px_30px_-5px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden relative translate-y-6 group-hover:translate-y-2 transition-all duration-700 ease-out border border-gray-800/80 group-hover:border-gray-600">
    {/* Browser Header */}
    <div className="h-8 bg-[#151515] border-b border-gray-800/50 flex items-center px-4 gap-2 relative z-10 transition-colors duration-500 group-hover:bg-[#1a1a1a]">
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 text-[10px] font-mono text-gray-500 opacity-80">
        {url}
      </div>
    </div>
    
    {/* Browser Body */}
    <div className="flex-grow bg-[#050505] relative overflow-hidden flex items-start justify-center pt-2">
      <img 
        src={image} 
        alt={url} 
        className="w-full h-full object-cover object-left-top opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-out" 
      />
    </div>
  </div>
);

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-[#020202] relative border-t border-gray-900 border-b">
      <div className="container mx-auto px-6 md:px-12 max-w-[1400px]">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
           className="mb-16 hidden" // Hide title to match the image grid exactly, or keep it. I'll remove the hide class shortly if it shouldn't be hidden
        >
          {/* Header omitted since image implies just the grid of cards, but I'll keep the wrapping just in case */}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {projectsData.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4, delay: index * 0.15 }}
              className="group rounded-3xl border border-gray-800/80 bg-[#080808] overflow-hidden flex flex-col hover:border-gray-600 transition-colors duration-500 shadow-xl"
            >
              {/* Image Container with colored background */}
              <div className={`h-[280px] w-full bg-gradient-to-br ${project.color} relative px-10 pt-10 overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
                <BrowserMockup url={project.url} image={project.image} />
              </div>

              {/* Content Container */}
              <div className="p-8 lg:p-10 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-[28px] font-bold text-gray-100 tracking-tight">
                    {project.title}
                  </h3>
                    <div className="flex gap-4 items-center">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors" title="GitHub Repository">
                          <FaGithub size={20} />
                        </a>
                      )}
                      {project.live && project.live !== '#' && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors" title="Live Demo">
                          <FaExternalLinkAlt size={18} />
                        </a>
                      )}
                    </div>
                </div>
                
                <p className="font-mono text-[13px] text-[#a855f7] mb-6 font-semibold tracking-wider uppercase">
                  {project.subtitle}
                </p>
                
                <div className="text-gray-400 text-[15px] leading-relaxed mb-10 flex-grow pr-4">
                  <p>{project.description}</p>
                </div>
                
                <div className="mt-auto pt-8 flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-[#111] border border-gray-800 rounded font-mono text-[10px] text-gray-400 tracking-wide">
                        {tech}
                      </span>
                    ))}
                  </div>
                    <div className="flex items-center gap-6">
                      {project.github && (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors font-semibold text-sm group/github"
                        >
                          GitHub
                          <FaGithub size={16} className="group-hover/github:scale-110 transition-transform" />
                        </a>
                      )}
                      {project.live && project.live !== '#' && (
                        <a 
                          href={project.live} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex items-center gap-2 text-[#a855f7] hover:text-[#c084fc] transition-colors font-semibold text-sm group/link"
                        >
                          View Project
                          <FaExternalLinkAlt size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                        </a>
                      )}
                    </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
