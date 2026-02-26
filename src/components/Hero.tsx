import { Search, MapPin, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-paper pt-20 pb-32 border-b border-brand-ink">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 grid-pattern pointer-events-none" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-3 px-4 py-2 bg-brand-ink text-white text-[10px] font-black uppercase tracking-[0.3em] mb-10"
            >
              <ShieldCheck size={14} className="text-brand-orange" />
              Industrial Hub Georgia
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl font-black tracking-tighter text-brand-ink sm:text-8xl leading-[0.9] uppercase"
            >
              მძიმე <br />
              <span className="text-brand-orange">ტექნიკა</span> <br />
              სერვისი
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-10 text-lg text-brand-ink/70 max-w-lg leading-relaxed font-medium"
            >
              პროფესიონალური პლატფორმა მძიმე ტექნიკის გაქირავებისა და ინდუსტრიული სერვისებისთვის. 
              ყველაფერი ერთ სივრცეში, მთელი საქართველოს მასშტაბით.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-14"
            >
              <div className="flex flex-col gap-0 sm:flex-row sm:items-stretch border-2 border-brand-ink shadow-[8px_8px_0px_0px_rgba(20,20,20,1)]">
                <div className="flex-1 relative bg-white">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-ink/30" size={20} />
                  <input 
                    type="text" 
                    placeholder="ძებნა: ექსკავატორი, ამწე..." 
                    className="w-full pl-16 pr-6 py-6 border-none outline-none font-black text-sm uppercase tracking-widest placeholder:text-brand-ink/20"
                  />
                </div>
                <button className="bg-brand-orange text-brand-ink px-12 py-6 font-black uppercase tracking-[0.2em] text-xs hover:bg-brand-ink hover:text-white transition-all border-l-2 border-brand-ink">
                  ძებნა
                </button>
              </div>
              
              <div className="mt-8 flex flex-wrap gap-4">
                {["ექსკავატორი", "ბულდოზერი", "ამწე", "შეკეთება"].map(tag => (
                  <button key={tag} className="px-4 py-2 border border-brand-ink/10 text-brand-ink/40 text-[10px] font-black uppercase tracking-widest hover:border-brand-orange hover:text-brand-orange transition-all">
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/5] bg-brand-ink relative overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/heavy/800/1000" 
                alt="Heavy Machinery" 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[20px] border-brand-ink/10 pointer-events-none" />
            </div>
            
            {/* Technical Data Overlay */}
            <div className="absolute -bottom-10 -left-10 bg-white border-2 border-brand-ink p-8 max-w-[280px] shadow-[12px_12px_0px_0px_rgba(242,125,38,1)]">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-12 w-12 bg-brand-orange text-brand-ink flex items-center justify-center">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <p className="data-label">Status</p>
                  <p className="text-sm font-black uppercase tracking-tighter">Verified Hub</p>
                </div>
              </div>
              <p className="text-[11px] text-brand-ink/60 leading-relaxed font-bold uppercase tracking-wide">
                ყველა განცხადება მოწმდება ინდუსტრიული სტანდარტების შესაბამისად.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
