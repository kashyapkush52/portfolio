import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaTrophy, FaBolt } from 'react-icons/fa';

const About = () => {
  const highlights = [
    {
      icon: <FaGraduationCap size={22} className="text-[#a855f7]" />,
      title: 'LPU',
      subtitle: 'B.Tech CSE'
    },
    {
      icon: <FaCode size={22} className="text-[#a855f7]" />,
      title: '100+',
      subtitle: 'Problems Solved'
    },
    {
      icon: <FaTrophy size={20} className="text-[#a855f7]" />,
      title: 'Gold Medal',
      subtitle: 'Sports'
    },
    {
      icon: <FaBolt size={20} className="text-[#a855f7]" />,
      title: 'Full Stack',
      subtitle: 'Stack'
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#000000] relative border-t border-gray-900 border-b">
      <div className="container mx-auto px-6 md:px-12 max-w-[1400px]">
        
        <div className="mb-4">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#a855f7] font-mono text-sm tracking-widest uppercase font-bold mb-8">
              ABOUT ME
            </h2>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Text */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col space-y-8"
          >
            <h3 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-gray-100 leading-[1.1] tracking-tight">
              Passionate about building things that matter.
            </h3>
            
            <div className="space-y-6 text-gray-400 text-[17px] md:text-lg leading-relaxed">
              <p>
                I'm a Computer Science student at Lovely Professional University, 
                deeply passionate about full-stack web development and algorithmic 
                problem solving. I specialize in building scalable, performant web 
                applications using modern technologies.
              </p>
              <p>
                With experience across React, Node.js, JavaScript, C++, and 
                databases, I bring a comprehensive understanding of both frontend 
                aesthetics and backend architecture. I've solved 100+ DSA problems 
                on LeetCode, sharpening my analytical and problem-solving skills.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Grid Cards */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-8 bg-[#0a0a0c] border border-gray-800/80 rounded-3xl hover:border-[#a855f7]/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)] transition-all duration-300 group flex flex-col justify-center min-h-[180px]"
              >
                <div className="mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                  {item.icon}
                </div>
                <h4 className="text-2xl font-bold text-gray-100 mb-1.5 tracking-tight group-hover:text-white transition-colors">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-sm font-medium">
                  {item.subtitle}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
