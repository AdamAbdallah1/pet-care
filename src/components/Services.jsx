import { motion } from 'framer-motion';
import { HiOutlineScissors, HiOutlineHeart, HiOutlineLightningBolt } from 'react-icons/hi';

const services = [
  { title: "Specialized Surgery", desc: "Advanced theaters with cardiac monitoring and ICU support.", icon: <HiOutlineHeart />, color: "bg-red-50/30 text-red-600" },
  { title: "Boutique Grooming", desc: "From Mediterranean styling to medicated baths in a stress-free zone.", icon: <HiOutlineScissors />, color: "bg-orange-50/30 text-orange-600" },
  { title: "Fast Diagnostics", desc: "Digital X-Rays and blood work results in under 15 minutes.", icon: <HiOutlineLightningBolt />, color: "bg-blue-50/30 text-blue-600" },
];

const Services = () => {
  return (
    <section id="services" className="pt-24 pb-12 px-6 relative bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-4xl lg:text-6xl font-black text-slate-900 tracking-tighter mb-4">
              Premium <span className="text-[#2D5A27]">Solutions.</span>
            </h2>
            <p className="text-slate-600 font-medium text-lg italic">Setting the standard for Lebanese Pet Healthcare.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -15 }} 
              className="p-10 rounded-[3rem] bg-white/20 backdrop-blur-xl border border-white/30 shadow-lg hover:shadow-2xl hover:shadow-[#2D5A27]/20 transition-all duration-500 group cursor-pointer"
            >
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-8 transition-transform group-hover:scale-110 ${s.color}`}>
                {s.icon}
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-[#2D5A27] transition-colors">{s.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed italic">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
