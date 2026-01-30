import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-500 pt-16 pb-8 px-6 text-center md:text-left">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div className="space-y-4">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <div className="w-8 h-8 bg-[#2D5A27] rounded-lg flex items-center justify-center text-white font-black italic">P</div>
            <span className="text-xl font-black text-white tracking-tighter">PETCARE<span className="text-[#2D5A27]">LB</span></span>
          </div>
          <p className="text-xs italic leading-relaxed max-w-xs mx-auto md:mx-0">
            Achrafieh, Sodeco Square. Lebanon's leading pet healthcare destination.
          </p>
        </div>
        <div className="flex justify-center gap-6">
          <a href="#" className="hover:text-white transition-colors text-sm">Surgery</a>
          <a href="#" className="hover:text-white transition-colors text-sm">Grooming</a>
          <a href="#" className="hover:text-white transition-colors text-sm">Emergency</a>
        </div>
        <div className="flex justify-center md:justify-end gap-4">
          <FaInstagram className="hover:text-white cursor-pointer" />
          <FaFacebook className="hover:text-white cursor-pointer" />
          <FaWhatsapp className="hover:text-white cursor-pointer" />
        </div>
      </div>
      <p className="text-[10px] text-center uppercase tracking-widest border-t border-slate-800 pt-8">
        © 2026 PetCare Lebanon. Created by Cedars Tech.
      </p>
    </footer>
  );
};

export default Footer;
