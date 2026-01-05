import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { Github, Mail, Linkedin, Download, Terminal } from "lucide-react";
import karishmaImg from "../assets/Karishma.png"; // Adjust path if necessary

const Hero = () => {
  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12 bg-base-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* --- LEFT CONTENT: Text & Code Card --- */}
          <motion.div 
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-primary font-mono font-bold tracking-widest text-lg mb-2">
                &gt; Hello, World!
              </h2>
              <h1 className="text-4xl md:text-6xl font-black text-base-content mb-3">
                I'm <span className="text-primary">Karishma Fariha</span>
              </h1>
              <div className="text-xl md:text-2xl font-bold opacity-80 flex gap-2">
                <Typewriter
                  options={{
                    strings: [
                      "MERN Stack Developer",
                      "CSE Student @ UIU",
                      "Tech Enthusiast"
                    ],
                    autoStart: true,
                    loop: true,
                    delay: 60,
                  }}
                />
              </div>
            </motion.div>

            {/* Code Mockup Section */}
            <motion.div variants={fadeInUp} className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-primary/20 to-secondary/20 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000"></div>
              <div className="mockup-code relative bg-[#121212] text-sm md:text-base border border-base-content/10 shadow-2xl rounded-2xl">
                <div className="px-5 pb-4 space-y-1 font-mono leading-relaxed">
                  <p><span className="text-purple-400">const</span> <span className="text-blue-400">karishma</span> = &#123;</p>
                  <p className="pl-4"><span className="text-gray-400">education:</span> <span className="text-green-400">"CSE Student at UIU"</span>,</p>
                  <p className="pl-4"><span className="text-gray-400">role:</span> <span className="text-green-400">"MERN Stack Developer"</span>,</p>
                  <p className="pl-4"><span className="text-gray-400">skills:</span> [</p>
                  <p className="pl-8 text-orange-300">"React", "Node.js", "Express", "MongoDB", "Firebase", "Tailwind", "JavaScript", "C++"</p>
                  <p className="pl-4">],</p>
                  <p className="pl-4"><span className="text-gray-400">experience:</span> <span className="text-green-400">"6 Months Training + 2 Projects"</span>,</p>
                  <p className="pl-4"><span className="text-gray-400">motto:</span> <span className="text-green-400">"Learning by building"</span></p>
                  <p>&#125;;</p>
                </div>
              </div>
            </motion.div>

            {/* Socials & Actions */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-5 mt-4">
              <button className="btn btn-primary btn-md rounded-xl font-bold px-8 flex gap-2 group shadow-lg shadow-primary/20">
                <Download size={18} className="group-hover:translate-y-0.5 transition-transform" /> 
                Download Resume
              </button>
              
              <div className="flex gap-4">
                <a href="https://github.com/karishma-fariha" className="btn btn-ghost btn-circle hover:text-primary transition-colors">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/karishma-fariha" className="btn btn-ghost btn-circle hover:text-primary transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:karishmafarihakathi10@gmail.com" className="btn btn-ghost btn-circle hover:text-primary transition-colors">
                  <Mail size={24} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* --- RIGHT CONTENT: Profile Image --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center items-center"
          >
            {/* Animated Glow Behind Image */}
            <div className="absolute w-64 h-64 md:w-80 md:h-80 bg-primary/20 rounded-full blur-[80px] animate-pulse"></div>
            
            <div className="relative">
              {/* Rotating Decorative Border */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 border border-dashed border-primary/40 rounded-[3rem]"
              />
              
              {/* Image Container */}
              <div className="w-64 h-80 md:w-80 md:h-105 rounded-[2.5rem] overflow-hidden border-4 border-base-100 shadow-2xl relative z-10">
                <img 
                  src={karishmaImg} 
                  alt="Karishma Fariha" 
                  className="w-full h-full object-cover grayscale-0 transition-all duration-500"
                />
              </div>

              {/* Float Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 bg-base-100 p-4 rounded-2xl shadow-xl z-20 border border-base-content/5 flex items-center gap-3"
              >
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Terminal size={20} />
                </div>
                <div>
                  <p className="text-xs opacity-50 font-bold uppercase tracking-widest">Status</p>
                  <p className="font-bold text-base">Available for Work</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;