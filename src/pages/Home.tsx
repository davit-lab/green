import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FeaturedListings from "../components/FeaturedListings";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedListings />
      
      {/* Stats Section */}
      <section className="bg-brand-ink py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none grid-pattern" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-20 text-center sm:grid-cols-3">
            <div className="flex flex-col items-center group">
              <div className="text-[10px] font-mono text-brand-orange mb-6 tracking-[0.4em] uppercase font-black">Inventory.Data</div>
              <div className="text-8xl font-black text-white mb-4 transition-all group-hover:text-brand-orange tracking-tighter">10K<span className="text-brand-orange">+</span></div>
              <div className="data-label !text-white/30">Active Listings</div>
            </div>
            <div className="flex flex-col items-center group">
              <div className="text-[10px] font-mono text-brand-orange mb-6 tracking-[0.4em] uppercase font-black">Community.Hub</div>
              <div className="text-8xl font-black text-white mb-4 transition-all group-hover:text-brand-orange tracking-tighter">5K<span className="text-brand-orange">+</span></div>
              <div className="data-label !text-white/30">Verified Users</div>
            </div>
            <div className="flex flex-col items-center group">
              <div className="text-[10px] font-mono text-brand-orange mb-6 tracking-[0.4em] uppercase font-black">Diversity.Index</div>
              <div className="text-8xl font-black text-white mb-4 transition-all group-hover:text-brand-orange tracking-tighter">50<span className="text-brand-orange">+</span></div>
              <div className="data-label !text-white/30">Service Sectors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 bg-brand-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-white px-8 py-24 sm:px-24 sm:py-32 border-2 border-brand-ink shadow-[16px_16px_0px_0px_rgba(20,20,20,1)]">
            <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-orange text-brand-ink text-[10px] font-black uppercase tracking-[0.2em] mb-10">
                  Partner Program v2.0
                </div>
                <h2 className="text-6xl font-black tracking-tighter text-brand-ink sm:text-7xl leading-[0.9] uppercase">
                  გსურთ თქვენი <br />
                  ტექნიკის <br />
                  <span className="text-brand-orange">გაქირავება?</span>
                </h2>
                <p className="mt-10 text-lg text-brand-ink/60 leading-relaxed max-w-xl font-bold">
                  შემოუერთდით საქართველოს უმსხვილეს ინდუსტრიულ ქსელს. 
                  დაამატეთ განცხადება და დაიწყეთ შემოსავლის მიღება დღესვე.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-4 lg:justify-end">
                <Link to="/register/provider" className="industrial-btn-primary !py-8 !px-16 text-lg w-full sm:w-auto text-center">
                  რეგისტრაცია
                </Link>
                <Link to="/how-it-works" className="industrial-btn-secondary !py-8 !px-16 text-lg w-full sm:w-auto text-center">
                  გაიგეთ მეტი
                </Link>
              </div>
            </div>
            
            {/* Decorative industrial element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-orange/5 -skew-x-12 translate-x-1/4 pointer-events-none" />
            <div className="absolute bottom-10 left-10 text-[140px] font-black text-brand-ink/[0.03] pointer-events-none select-none leading-none tracking-tighter">
              EQUIPGEO
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
