import { motion } from 'framer-motion';
import { HiStar } from 'react-icons/hi';

const reviews = [
  { name: "Rami K.", loc: "Beirut", text: "The most professional clinic in Lebanon. The care is genuinely European level." },
  { name: "Joanna H.", loc: "Byblos", text: "They handled my cat with such patience. Definitely our permanent spot!" }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 px-6 bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-black text-slate-900 tracking-tighter mb-10 text-center">
          Loved by <span className="text-[#2D5A27]">Lebanon.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -4 }} 
              className="bg-white/20 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-lg border border-white/30 relative transition-all"
            >
              <div className="flex text-[#F49E4C] mb-4 text-xs">
                {[...Array(5)].map((_, idx) => <HiStar key={idx} />)}
              </div>
              <p className="text-base text-slate-700 italic font-medium leading-relaxed mb-6">"{r.text}"</p>
              <h4 className="font-black text-slate-900 text-sm">
                {r.name} — <span className="text-[#2D5A27] uppercase text-[10px] tracking-widest">{r.loc}</span>
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
