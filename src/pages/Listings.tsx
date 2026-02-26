import { Search, MapPin, SlidersHorizontal, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Listings() {
  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Search Header */}
      <div className="bg-white border-b border-black/5 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="data-label mb-2">Marketplace</p>
              <h1 className="text-4xl font-extrabold tracking-tight text-brand-black">ყველა განცხადება</h1>
            </div>
            
            <div className="flex flex-1 max-w-2xl gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="რას ეძებთ?..." 
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-medium"
                />
              </div>
              <button className="industrial-btn-secondary !py-3.5 flex items-center gap-2">
                <SlidersHorizontal size={20} />
                ფილტრი
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 space-y-10">
            <div className="crafted-card p-8">
              <h3 className="font-bold text-brand-black mb-6 uppercase tracking-wider text-xs">კატეგორიები</h3>
              <div className="space-y-4">
                {["ექსკავატორები", "ამწეები", "ბულდოზერები", "სატვირთოები", "ტექნიკის შეკეთება", "სათადარიგო ნაწილები"].map(cat => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="h-5 w-5 rounded-lg border-black/10 text-brand-orange focus:ring-brand-orange/20 transition-all" />
                    <span className="text-sm font-bold text-slate-500 group-hover:text-brand-orange transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="crafted-card p-8">
              <h3 className="font-bold text-brand-black mb-6 uppercase tracking-wider text-xs">მდებარეობა</h3>
              <div className="space-y-4">
                {["თბილისი", "ბათუმი", "ქუთაისი", "რუსთავი"].map(city => (
                  <label key={city} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="h-5 w-5 rounded-lg border-black/10 text-brand-orange focus:ring-brand-orange/20 transition-all" />
                    <span className="text-sm font-bold text-slate-500 group-hover:text-brand-orange transition-colors">{city}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">Found 124 results</span>
              <select className="text-xs font-bold uppercase tracking-widest text-slate-500 bg-transparent border-none focus:ring-0 cursor-pointer hover:text-brand-orange transition-colors">
                <option>უახლესი</option>
                <option>ფასი: კლებადობით</option>
                <option>ფასი: ზრდადობით</option>
                <option>პოპულარული</option>
              </select>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Link 
                  key={i} 
                  to={`/product/${i}`} 
                  className="crafted-card group overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-brand-gray">
                    <img 
                      src={`https://picsum.photos/seed/${i + 10}/400/300`} 
                      alt="Listing"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-lg bg-brand-black/80 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-widest">
                        Industrial
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        <MapPin size={14} className="text-brand-orange" />
                        თბილისი
                      </div>
                      <div className="flex items-center gap-1 text-sm font-bold text-brand-black">
                        <Star size={14} className="text-brand-orange" fill="currentColor" />
                        4.9
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-brand-black group-hover:text-brand-orange transition-colors leading-tight mb-6">
                      სპეც-ტექნიკის მომსახურება #{i}
                    </h3>
                    <div className="flex items-center justify-between pt-5 border-t border-black/5">
                      <div className="flex flex-col">
                        <span className="data-label">Price</span>
                        <span className="text-xl font-extrabold text-brand-black">100₾</span>
                      </div>
                      <div className="h-10 w-10 rounded-xl bg-brand-gray flex items-center justify-center text-slate-400 group-hover:bg-brand-orange group-hover:text-white transition-all">
                        <ArrowRight size={20} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
