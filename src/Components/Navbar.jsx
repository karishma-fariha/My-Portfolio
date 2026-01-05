import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );

  const handleToggle = (e) => {
    setTheme(e.target.checked ? "dark" : "light");
  };

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.querySelector("html").setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  // Animation Variants for the Links
  const linkVariants = {
    hover: { y: -2, scale: 1.05, transition: { type: "spring", stiffness: 400 } },
    tap: { scale: 0.9, rotate: [-1, 1, -1, 0], transition: { duration: 0.2 } }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        scrolled 
          ? "bg-base-100/80 backdrop-blur-xl border-b border-base-content/5 py-2 shadow-2xl" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
              <div className="relative bg-base-100 rounded-full p-1 border border-base-content/10">
                <img 
                  src="https://media.giphy.com/media/mGcNjsfWAjY5AEZNw6/giphy.gif" 
                  alt="Dev Icon" 
                  className="w-10 h-10 object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-black tracking-tight">
                KARISHMA<span className="text-primary">.</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50">MERN Developer</span>
            </div>
          </motion.div>

          {/* Nav Routes with Movement */}
          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center bg-base-content/5 rounded-full px-2 py-1.5 border border-base-content/5">
              {navLinks.map((link) => (
                <motion.div
                  key={link.name}
                  variants={linkVariants}
                  whileHover="hover"
                  whileTap="tap"
                  className="relative"
                >
                  <Link
                    to={link.to}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={800}
                    onSetActive={() => setActiveNav(link.to)}
                    className={`relative z-10 px-6 py-2 text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors duration-300 ${
                      activeNav === link.to ? "text-primary-content" : "text-base-content/70 hover:text-base-content"
                    }`}
                  >
                    {link.name}
                    
                    {/* Active Pill Background */}
                    {activeNav === link.to && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-primary rounded-full -z-10"
                        transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Theme Toggle */}
            <div className="ml-4 pl-4 border-l border-base-content/10">
              <label className="swap swap-rotate btn btn-ghost btn-circle btn-sm">
                <input type="checkbox" onChange={handleToggle} checked={theme === "dark"} />
                <Sun className="swap-on w-5 h-5 text-yellow-500" />
                <Moon className="swap-off w-5 h-5 text-primary" />
              </label>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <label className="swap swap-rotate btn btn-ghost btn-circle btn-sm">
              <input type="checkbox" onChange={handleToggle} checked={theme === "dark"} />
              <Sun className="swap-on w-5 h-5" />
              <Moon className="swap-off w-5 h-5" />
            </label>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="btn btn-ghost btn-circle"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Glassmorphic) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-base-100/95 backdrop-blur-2xl border-b border-base-content/10 md:hidden flex flex-col p-6 space-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                spy={true}
                smooth={true}
                onClick={() => setIsOpen(false)}
                className="text-xl font-bold tracking-tighter hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;