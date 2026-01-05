import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  SiMongodb, SiExpress, SiReact, SiNodedotjs, SiJavascript, 
  SiTailwindcss, SiHtml5, SiFirebase, SiVercel, SiGithub 
} from "react-icons/si";
import { Palette, Scissors, GraduationCap, Code2, Sparkles, Terminal } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const titleRef = useRef(null);

  useEffect(() => {
    // Kept the cool reveal animation, but applied to the new style
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 85%",
      }
    });
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
  }, []);

  const techStack = [
    { icon: <SiHtml5 />, color: "hover:text-[#E34F26]", name: "HTML5" },
    { icon: <SiTailwindcss />, color: "hover:text-[#06B6D4]", name: "Tailwind" },
    { icon: <SiJavascript />, color: "hover:text-[#F7DF1E]", name: "JS" },
    { icon: <SiReact />, color: "hover:text-[#61DAFB]", name: "React" },
    { icon: <SiNodedotjs />, color: "hover:text-[#339933]", name: "Node" },
    { icon: <SiExpress />, color: "hover:text-primary", name: "Express" },
    { icon: <SiMongodb />, color: "hover:text-[#47A248]", name: "MongoDB" },
    { icon: <SiFirebase />, color: "hover:text-[#FFCA28]", name: "Firebase" },
    { icon: <SiGithub />, color: "hover:text-base-content", name: "GitHub" },
    { icon: <SiVercel />, color: "hover:text-base-content", name: "Vercel" },
  ];

  return (
    <section id="about" className="py-24 relative bg-base-100 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- CLEAN TITLE WITH SMALL GIF --- */}
        <div ref={titleRef} className="mb-16 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            
          <h2 className="text-5xl md:text-7xl font-black tracking-tight text-base-content leading-none">
            About <span className="text-primary">Me</span>
          </h2>
          <img 
            src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzJqb3k2ZHF4cTE3Y29yMjh1aHA1aTltYm8zZzF3c3FsMHdrZnhldyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/XEUyR046Y42DeZIT8k/giphy.gif" 
            alt="Tech Brain" 
            className="w-16 h-16 md:w-24 md:h-24 object-contain"
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* --- LEFT: JOURNEY & TECH --- */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-4xl bg-base-200/50 backdrop-blur-xl border border-base-content/5 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <Code2 size={80} />
              </div>
              <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-primary">
                <Terminal size={18} /> Journey Log
              </h3>
              <p className="text-lg md:text-xl text-base-content/90 leading-relaxed font-medium">
                I launched my path with <span className="text-primary font-bold">C, C++ & Java</span> fundamentals. 
                Driven by web potential, I mastered <span className="text-secondary font-bold">JavaScript</span>. 
                Currently, I'm deep into the <b>MERN Stack</b>, having spent 6 months building industrial-grade projects.
              </p>
            </motion.div>

            {/* Tech Stack */}
            <div className="p-2">
              <h4 className="text-[10px] font-black uppercase tracking-[0.5em] opacity-40 mb-6 flex items-center gap-2">
                <Sparkles size={12} /> CORE_TECH_STACK
              </h4>
              <div className="flex flex-wrap gap-6">
                {techStack.map((tech, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className={`text-4xl cursor-pointer transition-all duration-300 ${tech.color} opacity-60 hover:opacity-100 filter drop-shadow-sm`}
                  >
                    {tech.icon}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* --- RIGHT: EDUCATION & HOBBIES --- */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Education Glass Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-base-200/50 p-6 rounded-4xl border border-base-content/5 backdrop-blur-2xl shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <GraduationCap size={24} />
                </div>
                <h4 className="font-black text-sm uppercase tracking-widest">Education</h4>
              </div>
              <div className="space-y-5">
                <div className="relative pl-4 border-l-2 border-primary/30">
                  <p className="font-bold text-base leading-tight">United International University</p>
                  <p className="text-xs opacity-70 uppercase font-mono mt-1 tracking-tighter">CSE Undergraduate</p>
                </div>
                <div className="relative pl-4 border-l-2 border-secondary/30">
                  <p className="font-bold text-base leading-tight text-base-content/90">Adamjee Cantonment College</p>
                  <p className="text-xs opacity-70 uppercase font-mono mt-1 tracking-tighter">Completed HSC</p>
                </div>
              </div>
            </motion.div>

            {/* --- SMALLER GLASSMORPHIC HOBBIES --- */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(var(--p), 0.1)" }}
                className="bg-base-200/50 backdrop-blur-md border border-base-content/5 p-4 rounded-2xl flex items-center justify-center gap-3 transition-colors cursor-default shadow-sm"
              >
                <Palette size={20} className="text-primary" />
                <span className="font-bold text-xs uppercase tracking-widest opacity-80">Painting</span>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(var(--s), 0.1)" }}
                className="bg-base-200/50 backdrop-blur-md border border-base-content/5 p-4 rounded-2xl flex items-center justify-center gap-3 transition-colors cursor-default shadow-sm"
              >
                <Scissors size={20} className="text-secondary" />
                <span className="font-bold text-xs uppercase tracking-widest opacity-80">Crafting</span>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;