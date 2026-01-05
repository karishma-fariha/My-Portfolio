import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Github, Terminal, Globe, ChevronRight } from "lucide-react";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const Projects = () => {
  const projectList = [
    {
      id: 1,
      title: "Gadget Heaven",
      subtitle: "E-Commerce Experience",
      description: "A premium tech marketplace for high-performance devices with a sophisticated cart system.",
      techStack: [
        { name: "React", reason: "Dynamic state updates" },
        { name: "Tailwind", reason: "Responsive UI scaling" },
        { name: "Local Storage", reason: "Data persistence" }
      ],
      liveLink: "https://gadget-heaven-karishma.netlify.app/",
      githubLink: "https://github.com/karishma-fariha/Gadget-Heaven",
      images: [
        "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1000",
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000",
      ],
    },
    {
      id: 2,
      title: "Peddy Adoption",
      subtitle: "Pet Matching Platform",
      description: "An intuitive portal to connect pets with homes, featuring category-specific filtering.",
      techStack: [
        { name: "JavaScript", reason: "Logic for events" },
        { name: "Fetch API", reason: "RESTful data retrieval" },
        { name: "DaisyUI", reason: "Semantic components" }
      ],
      liveLink: "https://karishma-fariha.github.io/Peddy-Pet-Adoption/",
      githubLink: "https://github.com/karishma-fariha/Peddy-Pet-Adoption",
      images: [
        "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1000",
        "https://images.unsplash.com/photo-1450778869180-41d0601e046e?q=80&w=1000",
      ],
    }
  ];

  return (
    <section id="projects" className="py-12 md:py-20 lg:py-24 bg-base-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-12 md:mb-20 gap-6">
          <div className="text-center sm:text-left">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-base-content uppercase leading-none">
              Featured <span className="text-primary italic">Work</span>
            </h2>
            <div className="flex items-center justify-center sm:justify-start gap-2 mt-3">
              <span className="h-[2px] w-8 md:w-12 bg-primary"></span>
              <p className="text-primary font-mono font-bold tracking-widest text-[10px] md:text-xs uppercase">Selected Builds</p>
            </div>
          </div>
          <img 
            src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzJqb3k2ZHF4cTE3Y29yMjh1aHA1aTltYm8zZzF3c3FsMHdrZnhldyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/ieyl9zmCjO4b4t6qoY/giphy.gif" 
            alt="Work GIF" 
            className="w-20 h-20 md:w-40 md:h-40 lg:w-48 lg:h-48 object-contain"
          />
        </div>

        {/* --- PROJECT BOXES --- */}
        <div className="space-y-16 md:space-y-24">
          {projectList.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-linear-to-br from-primary/5 via-secondary/5 to-accent/5 rounded-3xl md:rounded-[3rem] overflow-hidden shadow-xl"
            >
              {/* 1. PROJECT TITLE (COMPACT) */}
              <div className="py-5 md:py-8 text-center bg-base-200/30 border-b border-white/10">
                <h3 className="text-2xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight text-base-content px-4">
                  {project.title}
                </h3>
                <p className="text-primary font-bold text-[9px] md:text-xs uppercase tracking-[0.4em] mt-1 md:mt-2">
                  {project.subtitle}
                </p>
              </div>

              {/* 2. CONTENT GRID (Stacking Logic) */}
              <div className="flex flex-col lg:grid lg:grid-cols-12 items-center">
                
                {/* LEFT: INFO (Full width on Mobile, 5/12 on Desktop) */}
                <div className="w-full lg:col-span-5 p-6 md:p-10 lg:p-12 space-y-5 md:space-y-8 order-2 lg:order-1">
                  <p className="text-base md:text-lg lg:text-xl text-base-content/80 leading-relaxed font-medium">
                    {project.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="text-[10px] font-black uppercase opacity-40 flex items-center gap-2 tracking-widest">
                      <Terminal size={12} /> Tech Implementation
                    </h4>
                    <div className="grid gap-2">
                      {project.techStack.map((tech, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <ChevronRight size={14} className="text-primary mt-1 shrink-0" />
                          <p className="text-xs md:text-sm lg:text-base">
                            <span className="font-bold text-base-content">{tech.name}</span>
                            <span className="opacity-60 hidden sm:inline"> — {tech.reason}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* BUTTONS: SAME LINE FIX */}
                  <div className="grid grid-cols-2 gap-3 pt-4 sm:flex sm:flex-row">
                    <a href={project.liveLink} target="_blank" rel="noreferrer" 
                      className="btn btn-primary btn-sm md:btn-md rounded-xl font-bold flex gap-2 border-none shadow-lg shadow-primary/20 sm:px-8">
                      <Globe size={16} /> LIVE PREVIEW
                    </a>
                    <a href={project.githubLink} target="_blank" rel="noreferrer" 
                      className="btn btn-sm md:btn-md bg-base-content/10 hover:bg-base-content/20 text-base-content rounded-xl font-bold flex gap-2 border-none sm:px-8">
                      <Github size={16} /> SOURCE CODE
                    </a>
                  </div>
                </div>

                {/* RIGHT: IMAGE SLIDER (Full width on Mobile, 7/12 on Desktop) */}
                <div className="w-full lg:col-span-7 p-4 md:p-8 lg:p-10 order-1 lg:order-2 h-full">
                  <div className="rounded-2xl md:rounded-4xl overflow-hidden shadow-2xl border-2 border-white/30 lg:rotate-2 lg:hover:rotate-0 transition-all duration-700">
                    <Swiper
                      modules={[Pagination, Autoplay]}
                      autoplay={{ delay: 3500 }}
                      pagination={{ clickable: true }}
                      loop={true}
                      className="w-full aspect-video"
                    >
                      {project.images.map((img, i) => (
                        <SwiperSlide key={i}>
                          <img src={img} alt="Preview" className="w-full h-full object-cover" />
                        </SwiperSlide>
                      ))}
                    </Swiper>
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