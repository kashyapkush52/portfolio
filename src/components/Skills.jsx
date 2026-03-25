import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaDatabase, FaTools } from 'react-icons/fa';

const skillsData = [
  { 
    category: 'Languages', 
    icon: <FaCode />,
    color: 'text-[#a855f7]',
    bgColor: 'bg-[#a855f7]',
    items: [
      { name: 'C++', level: 90 }, { name: 'Java', level: 85 }, { name: 'JavaScript', level: 90 },
      { name: 'C', level: 80 }, { name: 'Python', level: 85 }, { name: 'PHP', level: 75 }
    ]
  },
  { 
    category: 'Frontend', 
    icon: <FaLaptopCode />,
    color: 'text-[#38bdf8]',
    bgColor: 'bg-[#38bdf8]',
    items: [
      { name: 'React.js', level: 85 }, { name: 'Next.js', level: 80 }, { name: 'Tailwind CSS', level: 95 },
      { name: 'HTML5', level: 95 }, { name: 'CSS3', level: 90 }, { name: 'Framer Motion', level: 80 }
    ]
  },
  { 
    category: 'Backend', 
    icon: <FaDatabase />,
    color: 'text-[#10b981]',
    bgColor: 'bg-[#10b981]',
    items: [
      { name: 'Node.js', level: 85 }, { name: 'Express.js', level: 85 }, 
      { name: 'MongoDB', level: 80 }, { name: 'MySQL', level: 85 }, { name: 'REST APIs', level: 90 }
    ]
  },
  { 
    category: 'Tools', 
    icon: <FaTools />,
    color: 'text-[#fbbf24]',
    bgColor: 'bg-[#fbbf24]',
    items: [
      { name: 'Git', level: 90 }, { name: 'GitHub', level: 90 }, { name: 'VS Code', level: 95 },
      { name: 'Data Structures', level: 85 }, { name: 'Problem Solving', level: 95 }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-[#000000] relative border-t border-gray-900 border-b">
      <div className="container mx-auto px-6 md:px-12 max-w-[1400px]">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <h2 className="text-[#a855f7] font-mono text-sm tracking-widest uppercase font-bold">
              TECHNICAL ARSENAL
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillsData.map((skillGroup, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.3, delay: index * 0.1 }}
                className="p-6 md:p-8 bg-[#060608] border border-gray-800/60 rounded-2xl hover:border-gray-700 transition-colors"
              >
                <div className={`flex items-center gap-3 mb-8 ${skillGroup.color}`}>
                  <div className="text-lg">
                    {skillGroup.icon}
                  </div>
                  <h3 className="text-gray-400 font-medium text-sm tracking-wide">
                    {skillGroup.category}
                  </h3>
                </div>
                
                <div className="space-y-5">
                  {skillGroup.items.map((skill, idx) => (
                     <div key={idx} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-3">
                          <span className={`w-1.5 h-1.5 flex-shrink-0 rounded-full ${skillGroup.bgColor} shadow-[0_0_8px_currentColor] opacity-80`}></span>
                          <span className="text-gray-100 font-bold text-[15px] tracking-wide">{skill.name}</span>
                        </div>
                        <span className={`text-[12px] font-mono text-gray-600 group-hover:${skillGroup.color} transition-colors`}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-[#151515] rounded-full h-1 overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${skillGroup.bgColor}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
