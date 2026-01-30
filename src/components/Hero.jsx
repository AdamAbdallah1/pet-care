import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';

const Hero = () => {
  return (
    <section className="relative pt-32 lg:pt-20 pb-16 px-6 overflow-hidden bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Text */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.7 }}
          className="backdrop-blur-xl bg-white/20 rounded-3xl p-8 md:p-12 shadow-lg border border-white/30"
        >
          <span className="text-[10px] font-black text-[#2D5A27] uppercase tracking-[0.3em] mb-4 block italic">Luxury Veterinary Medicine</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tighter mb-6">
            Where Science <br /> Meets <span className="text-[#2D5A27]">Pet Comfort.</span>
          </h1>
          <p className="text-sm lg:text-base text-slate-700 mb-8 max-w-md font-medium leading-relaxed italic">
            The leading boutique clinic in Beirut, offering Swiss-standard surgery and VIP grooming services for your beloved companions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <button className="bg-[#2D5A27]/90 backdrop-blur-md text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-[#2D5A27] hover:scale-105 transition-all shadow-lg">
              Book Visit <HiArrowRight />
            </button>
            <p className="text-[11px] font-bold text-slate-400 italic underline decoration-[#2D5A27]">Trusted by 2,000+ local pet owners</p>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200/30">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Official Partners</p>
            <div className="flex gap-6 opacity-50 grayscale font-black italic text-sm text-slate-900">
              <span>ROYAL CANIN</span>
              <span>PURINA</span>
              <span>HILL'S</span>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="relative"
        >
          <div className="p-3 bg-white/20 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/20">
            <img 
              src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600" 
              className="w-full h-[400px] lg:h-[500px] object-cover rounded-[2rem] shadow-lg"
              alt="Hero" 
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
