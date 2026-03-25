import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa';

const ContactCard = ({ icon, title, subtitle, link }) => (
  <a href={link} target="_blank" rel="noreferrer" className="flex items-center gap-6 p-6 rounded-2xl border border-gray-800 bg-[#080808]/80 hover:bg-[#111] transition-all duration-300 group cursor-pointer w-full">
    <div className="bg-[#a855f7]/10 text-[#a855f7] p-4 rounded-xl group-hover:bg-[#a855f7]/20 transition-colors">
      {icon}
    </div>
    <div>
      <h4 className="text-gray-500 text-sm font-medium mb-1">{title}</h4>
      <p className="text-white font-medium">{subtitle}</p>
    </div>
  </a>
);

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.user_name.value;
    const email = form.user_email.value;
    const message = form.message.value;
    
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    
    window.location.href = `mailto:kushkrsharma100@gmail.com?subject=${subject}&body=${body}`;
    
    form.reset();
  };

  return (
    <section id="contact" className="py-24 bg-transparent relative border-t border-gray-800/50">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
        >
          <p className="text-[#a855f7] font-mono text-sm tracking-widest uppercase mb-4">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Let's build something together.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Contact Cards */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col space-y-4"
          >
            <ContactCard 
              icon={<FaEnvelope size={24} />} 
              title="Email" 
              subtitle="kushkrsharma100@gmail.com" 
              link="mailto:kushkrsharma100@gmail.com"
            />
            <ContactCard 
              icon={<FaPhoneAlt size={22} />} 
              title="Phone" 
              subtitle="+91 8797193635" 
              link="tel:+918797193635"
            />
            <ContactCard 
              icon={<FaGithub size={24} />} 
              title="GitHub" 
              subtitle="github.com/kashyapkush52" 
              link="https://github.com/kashyapkush52"
            />
            <ContactCard 
              icon={<FaLinkedin size={24} />} 
              title="LinkedIn" 
              subtitle="linkedin.com/in/kush-kumar" 
              link="https://www.linkedin.com/in/kush-kumar52/"
            />
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form className="space-y-6 flex flex-col" onSubmit={handleSubmit}>
              <div>
                <label className="block text-gray-500 text-sm font-medium mb-2">Name</label>
                <input 
                  type="text" 
                  name="user_name"
                  required
                  placeholder="Your name" 
                  className="w-full bg-[#09090b] border border-gray-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#a855f7] transition-colors placeholder-gray-600"
                />
              </div>
              
              <div>
                <label className="block text-gray-500 text-sm font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  name="user_email"
                  required
                  placeholder="your@email.com" 
                  className="w-full bg-[#09090b] border border-gray-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#a855f7] transition-colors placeholder-gray-600"
                />
              </div>

              <div>
                <label className="block text-gray-500 text-sm font-medium mb-2">Message</label>
                <textarea 
                  name="message"
                  required
                  rows="5"
                  placeholder="Tell me about your project..." 
                  className="w-full bg-[#09090b] border border-gray-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#a855f7] transition-colors resize-none placeholder-gray-600"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#a855f7] hover:bg-[#9333ea] text-white font-medium rounded-xl px-5 py-4 transition-all duration-300 flex items-center justify-center gap-3 text-lg mt-2 cursor-pointer"
              >
                <FaPaperPlane /> Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
