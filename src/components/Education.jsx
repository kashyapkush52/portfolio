import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const educationData = [
  { 
    degree: 'B.Tech Computer Science Engineering', 
    institution: 'Lovely Professional University', 
    duration: '2023 - Present' 
  },
  { 
    degree: 'Class XII', 
    institution: 'British English School, Gaya', 
    duration: '72%' 
  },
  { 
    degree: 'Class X', 
    institution: 'GD Goenka Public School, Gaya', 
    duration: '84%' 
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 bg-[#000000] relative border-t border-gray-900 border-b">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
        >
          <div className="mb-10">
            <h2 className="text-[#a855f7] font-mono text-sm tracking-widest uppercase font-bold">
              EDUCATION
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {educationData.map((edu, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 md:p-8 bg-[#0a0a0c] border border-gray-800/60 rounded-2xl hover:border-gray-700 hover:bg-[#0c0c0e] transition-all duration-300 group shadow-lg"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full">
                  <div className="flex items-center gap-5 sm:gap-6">
                    <div className="bg-[#a855f7]/10 p-4 rounded-xl text-[#a855f7] group-hover:bg-[#a855f7]/20 transition-colors flex-shrink-0">
                      <FaGraduationCap size={26} />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-[22px] font-bold text-gray-100 tracking-tight mb-1">
                        {edu.degree}
                      </h3>
                      <p className="text-gray-500 font-medium text-[15px]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-5 sm:mt-0 sm:ml-4 sm:self-center pl-[80px] sm:pl-0">
                    <span className="text-[#a855f7] font-mono font-medium tracking-wide">
                      {edu.duration}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
