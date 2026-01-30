import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="relative bg-white overflow-hidden py-16 md:py-20 lg:py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-16 items-center">

        {/* Left Text */}
        <div className="space-y-4 text-center lg:text-left">
          <span className="text-[#F49E4C] font-bold uppercase tracking-widest text-xs md:text-sm">
            Founded in the Heart of Beirut
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-snug md:leading-tight tracking-tight">
            A Legacy of <br />
            <span className="italic text-[#2D5A27]">Excellence.</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base lg:text-lg font-medium leading-relaxed italic">
            We didn't just build a clinic; we built a sanctuary. Our Achrafieh facility mirrors the top clinics in Europe.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div>
              <p className="text-2xl md:text-3xl font-extrabold text-slate-900 italic">12+</p>
              <p className="text-slate-500 font-bold uppercase text-[10px] md:text-xs tracking-widest mt-1">
                Specialist Vets
              </p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-extrabold text-slate-900 italic">100%</p>
              <p className="text-slate-500 font-bold uppercase text-[10px] md:text-xs tracking-widest mt-1">
                Safety Record
              </p>
            </div>
          </div>
        </div>

        {/* Right Images */}
        <div className="grid grid-cols-2 gap-4 h-[250px] md:h-[350px] lg:h-[450px]">
          <motion.img
            whileHover={{ y: -4, scale: 1.02 }}
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-xl shadow-lg"
            alt="Clinic"
          />
          <motion.img
            whileHover={{ y: 4, scale: 1.02 }}
            src="https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&q=80&w=400"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-xl shadow-lg border-2 border-[#2D5A27] mt-6 md:mt-8"
            alt="Lab"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
