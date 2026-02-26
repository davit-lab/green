import { Mail, Lock, User, Phone, ArrowLeft, Briefcase, MapPin, ShieldCheck, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useState, FormEvent } from "react";
import { useAuth } from "../context/AuthContext";

export default function RegisterProvider() {
  const navigate = useNavigate();
  const { setUserRole } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate registration
    setTimeout(() => {
      setIsLoading(false);
      setUserRole("provider");
      navigate("/add-listing");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full bg-white rounded-[3rem] p-12 shadow-2xl shadow-black/5 border border-black/5"
      >
        <Link to="/register" className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-brand-orange mb-10 transition-colors group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          უკან დაბრუნება
        </Link>
        
        <div className="mb-12">
          <p className="data-label mb-2">Partner Registration</p>
          <h1 className="text-4xl font-extrabold text-brand-black tracking-tight">მომწოდებლის რეგისტრაცია</h1>
          <p className="mt-4 text-lg text-slate-500">განათავსეთ თქვენი ტექნიკა ან სერვისი პლატფორმაზე და დაიწყეთ შემოსავლის მიღება.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">სახელი და გვარი / კომპანია</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  required
                  type="text" 
                  placeholder="შპს ტექნიკა"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">ელ-ფოსტა</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  required
                  type="email" 
                  placeholder="biz@mail.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">ტელეფონის ნომერი</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  required
                  type="tel" 
                  placeholder="599 00 00 00"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">საქმიანობის სფერო</label>
              <div className="relative">
                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <select className="w-full pl-12 pr-4 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black appearance-none">
                  <option>მშენებლობა</option>
                  <option>ტრანსპორტირება</option>
                  <option>ხელოსნები</option>
                  <option>სხვა</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">ქალაქი / რეგიონი</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <select className="w-full pl-12 pr-4 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black appearance-none">
                  <option>თბილისი</option>
                  <option>ბათუმი</option>
                  <option>ქუთაისი</option>
                  <option>რუსთავი</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">პაროლი</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  required
                  type="password" 
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-2 flex items-start gap-4 py-4">
            <input type="checkbox" required className="mt-1 h-5 w-5 rounded-lg border-black/10 text-brand-orange focus:ring-brand-orange/20 transition-all" />
            <span className="text-sm text-slate-500 leading-relaxed">
              ვეთანხმები <a href="#" className="text-brand-orange font-bold hover:underline">წესებსა და პირობებს</a> და ვადასტურებ, რომ ჩემს მიერ მოწოდებული ინფორმაცია არის უტყუარი.
            </span>
          </div>

          <div className="md:col-span-2">
            <button 
              disabled={isLoading}
              className="industrial-btn-primary w-full !py-5 text-lg flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={24} />
                  მიმდინარეობს...
                </>
              ) : (
                <>
                  <ShieldCheck size={24} />
                  რეგისტრაცია როგორც მომწოდებელი
                </>
              )}
            </button>
          </div>
        </form>

        <p className="mt-12 text-center text-sm font-bold text-slate-400 uppercase tracking-widest">
          უკვე გაქვთ ანგარიში? <Link to="/login" className="text-brand-orange hover:underline ml-2">შესვლა</Link>
        </p>
      </motion.div>
    </div>
  );
}
