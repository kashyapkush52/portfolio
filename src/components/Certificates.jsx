import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaCertificate, FaBolt, FaStar, FaExternalLinkAlt, FaDownload } from 'react-icons/fa';

const achievementsData = [
  {
    title: '200+ DSA Problems',
    description: 'Solved on LeetCode with strong focus on algorithms and data structures',
    icon: <FaTrophy size={20} className="text-yellow-500" />,
    iconBg: 'bg-yellow-500/10'
  },
  {
    title: 'Hackathon Top 3',
    description: 'University-level Webathon achievement showcasing problem-solving and competitive spirit',
    icon: <FaMedal size={20} className="text-green-500" />,
    iconBg: 'bg-green-500/10'
  }
];

const certificatesData = [
  { 
    title: 'NPTEL Cloud Computing', 
    issuer: 'NPTEL',
    link: 'https://drive.google.com/drive/u/0/folders/1samwQTasdLAjtOaRENUuRJpbUbIm1U9g',
    image: '/nptel-cert.png'
  },
  { 
    title: 'Generative AI Specialization', 
    issuer: 'Coursera',
    link: 'https://drive.google.com/drive/u/0/folders/1RzAIb7xjpBRk-d-HzITgZ_huyu2kqNXs',
    image: '/genai-cert.png'
  },
  { 
    title: 'Web Development', 
    issuer: 'Cipher School',
    link: 'https://drive.google.com/drive/u/0/folders/1uR0f2gOK4l5M225UuM-IZFR1AyySmLyL',
    image: '/webdev-cert.png'
  },
  { 
    title: 'Responsive Web Design', 
    issuer: 'FreeCodeCamp',
    link: 'https://drive.google.com/drive/u/0/folders/1ZDoy-8JjPiKFl2dR1F8d2XzUioHcMjtX',
    image: '/freecodecamp-cert.png'
  },
  { 
    title: 'Git & GitHub', 
    issuer: 'Cipher School',
    link: 'https://drive.google.com/drive/u/0/folders/1sYxCATS_8-31GyMNxVvaRcYKKTs2xWui',
    image: '/github-cert.png'
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-24 bg-[#000000] relative border-t border-gray-900 border-b">
      <div className="container mx-auto px-6 md:px-12 max-w-[1400px]">
        
        {/* Achievements Section */}
        <div className="mb-20">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.6 }}
             className="flex items-center gap-3 mb-8"
          >
            <FaBolt className="text-[#a855f7]" />
            <h2 className="text-[#a855f7] font-mono text-sm tracking-widest uppercase font-bold">
              ACHIEVEMENTS
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievementsData.map((ach, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-5 md:gap-6 p-6 md:p-8 bg-[#0a0a0c] border border-gray-800/60 rounded-2xl hover:border-gray-700 transition-colors group shadow-lg"
              >
                <div className={`${ach.iconBg} p-4 rounded-2xl flex-shrink-0 mt-1`}>
                  {ach.icon}
                </div>
                <div>
                  <h3 className="text-xl md:text-[22px] font-bold text-gray-100 mb-2 tracking-tight">
                    {ach.title}
                  </h3>
                  <p className="text-gray-500 text-sm md:text-[15px] leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div>
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.6 }}
             className="flex items-center gap-3 mb-8"
          >
            <FaStar className="text-[#38bdf8]" />
            <h2 className="text-[#38bdf8] font-mono text-sm tracking-widest uppercase font-bold">
              CERTIFICATIONS
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {certificatesData.map((cert, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col p-6 bg-[#0a0a0c] border border-gray-800/60 rounded-2xl hover:border-gray-700 transition-colors group shadow-lg h-full"
              >
                <div className="bg-[#38bdf8]/10 p-3.5 rounded-xl self-start mb-6 text-[#38bdf8]">
                  <FaCertificate size={18} />
                </div>
                
                <h3 className="text-lg font-bold text-gray-100 mb-2 tracking-tight leading-snug">
                  {cert.title}
                </h3>
                
                {cert.image && (
                  <div className="mt-3 mb-2 rounded-lg overflow-hidden border border-gray-800/80 group-hover:border-[#38bdf8]/50 transition-colors">
                    <img 
                      src={cert.image} 
                      alt={cert.title} 
                      className="w-full h-[120px] object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                      onError={(e) => e.target.style.display='none'} 
                    />
                  </div>
                )}
                
                <p className="text-gray-500 font-mono text-[11px] uppercase tracking-wider mt-auto pt-4 relative">
                  <span className="absolute top-0 left-0 w-8 h-px bg-gray-800"></span>
                  {cert.issuer}
                </p>

                {cert.link && (
                  <div className="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-gray-800/50">
                    <a 
                      href={cert.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex flex-1 justify-center items-center gap-1.5 text-[11px] font-bold text-[#38bdf8] hover:text-white transition-colors bg-[#38bdf8]/10 py-2 rounded-lg hover:bg-[#38bdf8]/20"
                    >
                      <FaExternalLinkAlt size={10} /> View
                    </a>
                    <a 
                      href={cert.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex flex-1 justify-center items-center gap-1.5 text-[11px] font-bold text-[#38bdf8] hover:text-white transition-colors bg-[#38bdf8]/10 py-2 rounded-lg hover:bg-[#38bdf8]/20"
                    >
                      <FaDownload size={10} /> Download
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Certificates;
