import { motion } from 'framer-motion';
import { memo } from 'react';

const TEAM = [
  { id: 1, name: "Dr. Marc Khoury", role: "Senior Surgeon", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300" },
  { id: 2, name: "Dr. Elena Atallah", role: "Pet Neurologist", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300" },
  { id: 3, name: "Samer Nader", role: "Master Groomer", img: "https://images.unsplash.com/photo-1537367663815-6ce797c950f2?auto=format&fit=crop&q=80&w=300" },
];

const Team = () => {
  return (
    <section id="vets" className="py-20 px-6 bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tighter">
            Meet the <span className="text-[#2D5A27]">Specialists.</span>
          </h2>
          <p className="text-slate-500 text-sm mt-3 italic">European trained, Beirut based.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map((member) => (
            <motion.div
              key={member.id}
              whileHover={{ y: -6 }}
              className="group text-center backdrop-blur-xl bg-white/20 rounded-3xl p-6 shadow-lg border border-white/30 cursor-pointer transition-all"
            >
              <div className="relative mb-4 overflow-hidden rounded-2xl aspect-[4/5]">
                <img
                  src={member.img}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 rounded-2xl"
                  alt={member.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D5A27]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              </div>
              <h4 className="font-black text-slate-900 text-sm lg:text-base">{member.name}</h4>
              <p className="text-[#2D5A27] font-bold text-[10px] uppercase tracking-[0.2em]">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(Team);
