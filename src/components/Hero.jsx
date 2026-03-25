import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-28 pb-16 relative bg-[#000000] overflow-hidden">
      
      {/* Background glow effects matching the dual tone of the avatar border */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#a855f7]/5 blur-[120px] -z-10 rounded-full"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#38bdf8]/5 blur-[120px] -z-10 rounded-full"></div>

      <div className="container mx-auto px-6 md:px-12 max-w-[1400px] z-10 lg:pl-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start text-left lg:w-[55%] xl:w-[60%]"
          >
            {/* Availability Pill */}
            <div className="mb-8 inline-flex items-center px-5 py-2 rounded-full border border-[#a855f7]/30 bg-[#a855f7]/10 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] mr-3 animate-pulse shadow-[0_0_8px_#a855f7]"></span>
              <span className="text-[#a855f7] font-mono text-[11px] sm:text-[13px] tracking-widest font-semibold uppercase">
                Available for full-stack roles
              </span>
            </div>

            {/* Name */}
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[100px] xl:text-[120px] font-extrabold mb-5 leading-[1.05] tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-600 pb-2 drop-shadow-[0_2px_10px_rgba(255,255,255,0.1)]">
              Kush Kumar.
            </h1>

            {/* Typing Subtitle */}
            <h3 className="text-3xl sm:text-4xl md:text-[40px] font-medium mb-6 text-[#a855f7] tracking-tight h-12 flex items-center">
              <Typewriter
                words={['DSA Enthusiast', 'Problem Solver', 'Full Stack Developer', 'CSE Student']}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </h3>
            
            {/* Description */}
            <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-[580px] leading-relaxed font-medium">
              Building scalable web applications and solving real-world problems with code.
            </p>

            {/* Actions & Socials */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto mt-2">
              <motion.div 
                className="flex items-center gap-4 w-full sm:w-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <Link 
                  to="projects" 
                  smooth={true} 
                  duration={500} 
                  className="w-full sm:w-auto px-8 py-3.5 bg-white text-black rounded-xl font-bold hover:bg-gray-200 transition-colors cursor-pointer text-sm sm:text-base flex items-center justify-center text-center shadow-lg shadow-white/5"
                >
                  View Projects
                </Link>
                
                <Link 
                  to="contact" 
                  smooth={true} 
                  duration={500} 
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#050505] border border-gray-800 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors cursor-pointer text-sm sm:text-base flex items-center justify-center text-center shadow-lg shadow-black/50"
                >
                  Contact Me
                </Link>
                
                <a 
                  href="/kushMainCV.pdf" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#a855f7]/10 border border-[#a855f7]/30 text-[#a855f7] rounded-xl font-bold hover:bg-[#a855f7]/20 transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer shadow-lg shadow-[#a855f7]/5"
                >
                  <FaDownload size={14} className="mb-0.5" />
                  Download CV
                </a>
              </motion.div>

              {/* Social Icons mapped to the right of buttons */}
              <motion.div 
                className="flex items-center justify-center gap-6 sm:ml-4 mt-6 sm:mt-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                <a href="https://github.com/kashyapkush52" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors group">
                  <FaGithub size={22} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://www.linkedin.com/in/kush-kumar52/" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors group">
                  <FaLinkedin size={22} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="mailto:kushkrsharma100@gmail.com" className="text-gray-500 hover:text-white transition-colors group">
                  <FaEnvelope size={22} className="group-hover:scale-110 transition-transform" />
                </a>
              </motion.div>
            </div>
            
          </motion.div>

          {/* Right Image Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, type: 'spring', bounce: 0.4 }}
            className="lg:w-[45%] xl:w-[40%] flex justify-center lg:justify-end mt-12 lg:mt-0 relative"
          >
            {/* The circular glowing wrapper taking exactly the same style as in the screenshot */}
            <div className="relative w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px]">
              <div className="w-full h-full rounded-full p-[4px] bg-gradient-to-tr from-[#a855f7] via-[#241b35] to-[#38bdf8] shadow-[0_0_60px_rgba(168,85,247,0.25)]">
                {/* Image constraints */}
                <div className="w-full h-full bg-[#0a0a0a] rounded-full overflow-hidden border-[6px] border-[#000000]/80 flex items-center justify-center relative shadow-[inset_0_0_30px_rgba(0,0,0,0.8)]">
                  <img 
                    src="/profile.png" 
                    alt="Kush Kumar" 
                    className="w-full h-full object-cover object-center scale-105 hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = "https://ui-avatars.com/api/?name=Kush+Kumar&background=0a0a0a&color=fff&size=512&bold=true";
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
