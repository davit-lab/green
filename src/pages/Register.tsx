import { Briefcase, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function Register() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-16">
          <p className="data-label mb-4">Join the Network</p>
          <h1 className="text-5xl font-extrabold text-brand-black tracking-tight sm:text-6xl">
            შემოუერთდით <span className="text-brand-orange">EquipGeo</span>-ს
          </h1>
          <p className="mt-6 text-xl text-slate-500 max-w-2xl mx-auto">
            აირჩიეთ თქვენი როლი პლატფორმაზე და დაიწყეთ მუშაობა საქართველოს უმსხვილეს ინდუსტრიულ ქსელში.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          {/* Customer Option */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="crafted-card p-12 flex flex-col items-center text-center group"
          >
            <div className="h-24 w-24 bg-brand-gray text-slate-400 rounded-[2rem] flex items-center justify-center mb-8 group-hover:bg-brand-orange group-hover:text-white transition-all duration-500">
              <User size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-3xl font-extrabold text-brand-black mb-4">მომხმარებელი</h2>
            <p className="text-slate-500 mb-10 flex-1 leading-relaxed">
              ვეძებ ტექნიკას ან სერვისს ჩემი პროექტისთვის. მსურს განცხადებების დათვალიერება და დაჯავშნა.
            </p>
            <Link 
              to="/register/customer"
              className="w-full flex items-center justify-center gap-3 industrial-btn-secondary !py-5 text-lg group/btn"
            >
              რეგისტრაცია
              <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Provider Option */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="crafted-card p-12 flex flex-col items-center text-center group border-brand-orange/20 bg-brand-orange/[0.02]"
          >
            <div className="h-24 w-24 bg-brand-orange text-white rounded-[2rem] flex items-center justify-center mb-8 shadow-xl shadow-brand-orange/20">
              <Briefcase size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-3xl font-extrabold text-brand-black mb-4">სერვისის მომწოდებელი</h2>
            <p className="text-slate-500 mb-10 flex-1 leading-relaxed">
              მაქვს ტექნიკა ან ვფლობ პროფესიულ უნარებს. მსურს განცხადებების განთავსება და კლიენტების პოვნა.
            </p>
            <Link 
              to="/register/provider"
              className="w-full flex items-center justify-center gap-3 industrial-btn-primary !py-5 text-lg group/btn shadow-2xl shadow-brand-orange/20"
            >
              რეგისტრაცია
              <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <p className="mt-16 text-center text-sm font-bold text-slate-400 uppercase tracking-widest">
          უკვე გაქვთ ანგარიში? <Link to="/login" className="text-brand-orange hover:underline ml-2">შესვლა</Link>
        </p>
      </div>
    </div>
  );
}
