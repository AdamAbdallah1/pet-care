import React, { useEffect, useState, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { FaWhatsapp, FaHeart, FaPaw } from 'react-icons/fa';
import { motion } from 'framer-motion';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  // Refs for each section
  const sectionsRef = useRef({
    hero: null,
    services: null,
    about: null,
    team: null,
    testimonials: null,
    contact: null,
  });

  // Scroll listener for parallax and active section
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      // Update active section
      const sectionIds = Object.keys(sectionsRef.current);
      for (let id of sectionIds) {
        const elem = sectionsRef.current[id];
        if (elem) {
          const top = elem.offsetTop;
          const height = elem.offsetHeight;
          if (window.scrollY + window.innerHeight / 3 >= top && window.scrollY + window.innerHeight / 3 < top + height) {
            setActiveSection(id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (id) => {
    const elem = sectionsRef.current[id];
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Slide-in variants
  const slideVariants = (direction = 'left') => ({
    hidden: { opacity: 0, x: direction === 'left' ? -100 : 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  });

  // Sections in order
  const sections = [
    { id: 'hero', component: <Hero />, direction: 'left' },
    { id: 'services', component: <Services />, direction: 'right' },
    { id: 'about', component: <About />, direction: 'left' },
    { id: 'team', component: <Team />, direction: 'right' },
    { id: 'testimonials', component: <Testimonials />, direction: 'left' },
    { id: 'contact', component: <Contact />, direction: 'right' },
  ];

  return (
    <div className="bg-[#FAF9F6] selection:bg-[#2D5A27] selection:text-white font-sans antialiased relative overflow-x-hidden scroll-smooth">
      <CustomCursor />

      {/* Parallax Elements */}
      <motion.div
        style={{ y: scrollY * 0.05 }}
        className="absolute top-[15%] left-[5%] opacity-[0.03] text-[#2D5A27] -rotate-12 pointer-events-none"
      >
        <FaPaw size={120} />
      </motion.div>
      <motion.div
        style={{ y: -scrollY * 0.03 }}
        className="absolute top-[45%] right-[2%] opacity-[0.03] text-[#2D5A27] rotate-12 pointer-events-none"
      >
        <FaHeart size={150} />
      </motion.div>
      <motion.div
        style={{ y: scrollY * 0.02 }}
        className="absolute bottom-[20%] left-[8%] opacity-[0.03] text-[#2D5A27] rotate-45 pointer-events-none"
      >
        <FaPaw size={100} />
      </motion.div>

      <Navbar activeSection={activeSection} scrollToSection={scrollToSection} />

      {/* Animated Sections */}
      <main className="relative">
        {sections.map((sec) => (
          <motion.div
            key={sec.id}
            ref={(el) => (sectionsRef.current[sec.id] = el)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={slideVariants(sec.direction)}
            className="overflow-hidden"
          >
            {sec.component}
          </motion.div>
        ))}
      </main>

      <Footer />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/961XXXXXXXX"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-10 right-10 bg-[#25D366] text-white p-5 rounded-3xl shadow-2xl z-[120] hover:scale-110 active:scale-90 transition-all group flex justify-center items-center gap-3"
      >
        <span className="hidden lg:block max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap">
          Chat with our Vet
        </span>
        <FaWhatsapp size={28} />
      </a>
    </div>
  );
}

export default App;
