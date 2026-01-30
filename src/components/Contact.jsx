import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone, HiOutlineUser, HiOutlineChevronRight } from 'react-icons/hi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    petType: '',
    service: 'General Checkup',
    message: ''
  });

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const phoneNumber = "961XXXXXXXX"; // Replace with actual number
    const text = `Hello PetCare LB! %0A%0AMy name is *${formData.name}*. %0AI have a *${formData.petType}* and I'm interested in *${formData.service}*. %0A%0A*Note:* ${formData.message}`;
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-black/[0.03] overflow-hidden border border-slate-50 flex flex-col lg:flex-row">

          {/* Left Info */}
          <div className="lg:w-1/3 bg-[#2D5A27] p-10 lg:p-12 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-black tracking-tighter mb-4">Book Your <br/>Appointment.</h2>
              <p className="text-white/70 text-sm font-medium leading-relaxed italic">
                Our team will respond instantly to confirm your pet's visit.
              </p>
            </div>
            
            <div className="space-y-6 mt-12 lg:mt-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center"><HiOutlinePhone/></div>
                <div className="text-xs font-bold uppercase tracking-widest">+961 01 123 456</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center"><HiOutlineMail/></div>
                <div className="text-xs font-bold uppercase tracking-widest">care@petcare.lb</div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form onSubmit={handleWhatsApp} className="lg:w-2/3 p-10 lg:p-16 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Your Name</label>
                <div className="relative">
                  <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    required
                    type="text" 
                    placeholder="Full Name"
                    className="w-full bg-[#FAF9F6] border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-[#2D5A27] transition-all outline-none"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Pet Species</label>
                <input 
                  required
                  type="text" 
                  placeholder="e.g. Persian Cat, Golden Retriever"
                  className="w-full bg-[#FAF9F6] border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-[#2D5A27] transition-all outline-none"
                  onChange={(e) => setFormData({...formData, petType: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Service Required</label>
              <select 
                className="w-full bg-[#FAF9F6] border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-[#2D5A27] outline-none appearance-none"
                onChange={(e) => setFormData({...formData, service: e.target.value})}
              >
                <option>General Checkup</option>
                <option>Luxury Grooming</option>
                <option>Surgical Consultation</option>
                <option>Vaccination</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Message</label>
              <textarea 
                rows="3"
                placeholder="How can we help?"
                className="w-full bg-[#FAF9F6] border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-[#2D5A27] outline-none resize-none"
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <motion.button 
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-[#2D5A27] text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-slate-900 transition-all shadow-xl shadow-[#2D5A27]/20"
            >
              Send via WhatsApp <HiOutlineChevronRight size={18}/>
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
