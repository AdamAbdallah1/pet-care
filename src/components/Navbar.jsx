import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Team', href: '#vets' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 ${scrolled ? 'p-3' : 'p-5'}`}>
      <div className="max-w-6xl mx-auto">
        <div className={`flex items-center justify-between px-6 h-16 transition-all duration-500 rounded-2xl border border-white/20 shadow-xl backdrop-blur-xl ${scrolled ? 'bg-white/40' : 'bg-white/20'}`}>
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 bg-[#2D5A27]/90 rounded-lg flex items-center justify-center text-white shadow-lg backdrop-blur-sm">
              <span className="text-lg font-black italic">P</span>
            </div>
            <span className="text-lg font-black tracking-tighter text-slate-900 uppercase">
              PetCare<span className="text-[#2D5A27]">LB</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[13px] font-bold text-slate-700 hover:text-[#2D5A27] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-[#2D5A27]/90 backdrop-blur-sm text-white px-6 py-2 rounded-xl font-bold text-[13px] shadow-lg shadow-[#2D5A27]/20 hover:scale-105 active:scale-95 transition-all">
              Book Now
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button className="md:hidden text-2xl text-slate-900" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-24 left-4 right-4 bg-white/20 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/30 md:hidden flex flex-col gap-5 text-center"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)} 
                className="text-lg font-bold text-slate-900 hover:text-[#2D5A27] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-[#2D5A27]/90 backdrop-blur-sm text-white py-3 rounded-xl font-bold hover:scale-105 transition-all">
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
