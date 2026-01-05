import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, Send, ExternalLink, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-base-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- HEADER (Matches Projects Section) --- */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 md:mb-24 gap-8">
          <div className="text-left">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-base-content uppercase leading-none">
              Let's <span className="text-primary italic">Connect</span>
            </h2>
            <div className="flex items-center gap-3 mt-6">
              <span className="h-[3px] w-16 bg-primary rounded-full"></span>
              <p className="text-primary font-mono font-bold tracking-[0.4em] text-xs md:text-sm uppercase">Available for Hire</p>
            </div>
          </div>
          
          {/* Animated Connect GIF */}
          <img 
            src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZqMnd4Z3B4eW1xeXp4Z3B4eW1xeXp4Z3B4eW1xeXp4ZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/L180pGIY7m6V4T648K/giphy.gif" 
            alt="Connect GIF" 
            className="w-32 h-32 md:w-56 md:h-56 object-contain"
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* --- LEFT SIDE: CONTACT INFO --- */}
          <div className="lg:col-span-5 space-y-10 order-2 lg:order-1">
            <div className="space-y-6">
              <h3 className="text-3xl font-black uppercase tracking-tight">Contact Information</h3>
              <p className="text-lg text-base-content/70 leading-relaxed max-w-md">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
            </div>

            <div className="space-y-6">
              {/* Email Card */}
              <div className="flex items-center gap-6 p-6 rounded-3xl bg-gradient-to-br from-primary/5 to-transparent border border-base-content/5">
                <div className="p-4 bg-primary/10 text-primary rounded-2xl">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest opacity-40 mb-1">Email Me</p>
                  <a href="mailto:your-email@example.com" className="text-lg md:text-xl font-bold hover:text-primary transition-colors italic">
                    karishma.fariha@example.com
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="flex items-center gap-6 p-6 rounded-3xl bg-gradient-to-br from-secondary/5 to-transparent border border-base-content/5">
                <div className="p-4 bg-secondary/10 text-secondary rounded-2xl">
                  <MapPin size={28} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest opacity-40 mb-1">Location</p>
                  <p className="text-lg md:text-xl font-bold">Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6">
              <p className="text-xs font-black uppercase tracking-[0.4em] opacity-40 mb-6">Digital Footprint</p>
              <div className="flex gap-4">
                <a href="#" className="btn btn-circle btn-lg bg-base-content/5 border-none hover:bg-primary hover:text-white transition-all duration-500">
                  <Github size={24} />
                </a>
                <a href="#" className="btn btn-circle btn-lg bg-base-content/5 border-none hover:bg-[#0077B5] hover:text-white transition-all duration-500">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: CONTACT FORM --- */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 p-8 md:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden"
            >
              <form className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text font-bold uppercase text-xs tracking-widest opacity-60">Your Name</span>
                    </label>
                    <input type="text" placeholder="John Doe" className="input input-lg bg-base-100/50 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all w-full" />
                  </div>
                  {/* Email Input */}
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text font-bold uppercase text-xs tracking-widest opacity-60">Email Address</span>
                    </label>
                    <input type="email" placeholder="john@example.com" className="input input-lg bg-base-100/50 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all w-full" />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-bold uppercase text-xs tracking-widest opacity-60">Subject</span>
                  </label>
                  <input type="text" placeholder="Project Inquiry" className="input input-lg bg-base-100/50 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all w-full" />
                </div>

                {/* Message Input */}
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-bold uppercase text-xs tracking-widest opacity-60">Message</span>
                  </label>
                  <textarea className="textarea textarea-lg bg-base-100/50 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all h-40 w-full" placeholder="Tell me about your project..."></textarea>
                </div>

                {/* Submit Button */}
                <button className="btn btn-primary btn-lg w-full rounded-2xl font-black text-lg gap-3 shadow-xl shadow-primary/20 border-none group">
                  SEND MESSAGE
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>

              {/* Decorative Background Blob */}
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/10 blur-[100px] rounded-full"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;