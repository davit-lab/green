import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { Construction, Truck, Wrench, Settings, Drill, HardHat, Hammer, MapPin, Tag, Star, ShieldCheck, Zap, ArrowRight, Filter, SlidersHorizontal, Plus } from "lucide-react";

const categoryData: Record<string, any> = {
  excavators: { name: "ექსკავატორები", icon: Construction, color: "brand-orange", theme: "industrial" },
  cranes: { name: "ამწეები", icon: Construction, color: "blue-500", theme: "industrial" },
  bulldozers: { name: "ბულდოზერები", icon: Hammer, color: "yellow-500", theme: "industrial" },
  trucks: { name: "სატვირთოები", icon: Truck, color: "emerald-500", theme: "logistics" },
  repairs: { name: "ტექნიკის შეკეთება", icon: Wrench, color: "red-500", theme: "service" },
  parts: { name: "სათადარიგო ნაწილები", icon: Settings, color: "slate-500", theme: "parts" },
  drilling: { name: "ბურღი მოწყობილობები", icon: Drill, color: "purple-500", theme: "industrial" },
  road: { name: "საგზაო ტექნიკა", icon: HardHat, color: "indigo-500", theme: "industrial" }
};

const mockListings = [
  { id: 1, title: "JCB 3CX ექსკავატორ-დამტვირთველი", price: "150₾ / საათი", location: "თბილისი", year: "2021", power: "92 ცხ.ძ.", image: "https://picsum.photos/seed/jcb1/800/600", rating: 4.8, reviews: 12, company: "GeoMachinery" },
  { id: 2, title: "CAT 320D მუხლუხა ექსკავატორი", price: "200₾ / საათი", location: "ბათუმი", year: "2019", power: "148 ცხ.ძ.", image: "https://picsum.photos/seed/cat2/800/600", rating: 4.9, reviews: 8, company: "BuildTech" },
  { id: 3, title: "Volvo EC220E", price: "180₾ / საათი", location: "ქუთაისი", year: "2022", power: "173 ცხ.ძ.", image: "https://picsum.photos/seed/volvo3/800/600", rating: 4.7, reviews: 15, company: "EuroEquip" },
  { id: 4, title: "Komatsu PC210", price: "190₾ / საათი", location: "თბილისი", year: "2020", power: "165 ცხ.ძ.", image: "https://picsum.photos/seed/komatsu4/800/600", rating: 5.0, reviews: 5, company: "AsiaParts" }
];

export default function CategoryDetailPage() {
  const { id } = useParams();
  const category = categoryData[id || "excavators"] || categoryData.excavators;
  const Icon = category.icon;

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Category Header */}
      <section className="bg-brand-black pt-32 pb-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className={`h-24 w-24 rounded-[2rem] bg-${category.color}/10 border border-${category.color}/20 flex items-center justify-center text-${category.color} shadow-2xl shadow-black/50`}>
              <Icon size={48} strokeWidth={1.5} />
            </div>
            <div>
              <p className="data-label !text-brand-orange mb-2">Category Directory</p>
              <h1 className="text-5xl font-black tracking-tighter sm:text-7xl leading-none">
                {category.name}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-20 z-40 bg-white/80 backdrop-blur-xl border-b border-black/5 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-brand-gray rounded-2xl text-sm font-bold text-brand-black border border-black/5 hover:bg-white transition-all">
              <Filter size={18} />
              ფილტრი
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-brand-gray rounded-2xl text-sm font-bold text-brand-black border border-black/5 hover:bg-white transition-all">
              <SlidersHorizontal size={18} />
              სორტირება
            </button>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
              ნაპოვნია <span className="text-brand-black">124</span> განცხადება
            </p>
          </div>
        </div>
      </div>

      {/* Dynamic Content Based on Theme */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {category.theme === "industrial" && (
          <div className="grid gap-10 md:grid-cols-2">
            {mockListings.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Link to={`/product/${item.id}`} className="group block bg-white rounded-[3rem] overflow-hidden border border-black/5 shadow-xl shadow-black/[0.02] hover:shadow-2xl hover:shadow-black/[0.05] transition-all duration-500">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-6 left-6 flex gap-2">
                      <span className="px-4 py-2 bg-brand-black/80 backdrop-blur-md text-white text-[10px] font-black rounded-full uppercase tracking-widest">
                        {item.year} წელი
                      </span>
                    </div>
                    <div className="absolute bottom-6 right-6">
                      <div className="bg-brand-orange text-white px-6 py-3 rounded-2xl font-black text-xl shadow-xl">
                        {item.price}
                      </div>
                    </div>
                  </div>
                  <div className="p-10">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <MapPin size={14} className="text-brand-orange" />
                        {item.location}
                      </span>
                      <div className="flex items-center gap-1 text-brand-orange">
                        <Star size={14} fill="currentColor" />
                        <span className="text-sm font-black">{item.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-brand-black mb-6 group-hover:text-brand-orange transition-colors">
                      {item.title}
                    </h3>
                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-black/5">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">სიმძლავრე</span>
                        <span className="text-sm font-black text-brand-black">{item.power}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">კომპანია</span>
                        <span className="text-sm font-black text-brand-black">{item.company}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {category.theme === "logistics" && (
          <div className="space-y-6">
            {mockListings.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Link to={`/product/${item.id}`} className="group flex flex-col md:flex-row items-center bg-white rounded-[2rem] overflow-hidden border border-black/5 hover:border-brand-orange/20 transition-all p-4 gap-8">
                  <div className="w-full md:w-64 h-48 rounded-2xl overflow-hidden shrink-0">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-600 text-[10px] font-black rounded-full uppercase tracking-widest">Available</span>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.location}</span>
                    </div>
                    <h3 className="text-2xl font-black text-brand-black mb-4">{item.title}</h3>
                    <div className="flex flex-wrap gap-6">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-brand-gray flex items-center justify-center text-brand-black">
                          <Zap size={16} />
                        </div>
                        <span className="text-sm font-bold text-slate-600">{item.power}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-brand-gray flex items-center justify-center text-brand-black">
                          <ShieldCheck size={16} />
                        </div>
                        <span className="text-sm font-bold text-slate-600">Verified</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-full md:w-auto text-center md:text-right p-6 md:border-l border-black/5">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">ფასი</p>
                    <p className="text-3xl font-black text-brand-orange mb-4">{item.price}</p>
                    <button className="industrial-btn-primary !py-3 !px-8 text-sm w-full">დეტალები</button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {category.theme === "service" && (
          <div className="grid gap-8 md:grid-cols-3">
            {mockListings.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <Link to={`/product/${item.id}`} className="group block bg-white rounded-[2.5rem] p-8 border border-black/5 hover:border-red-500/20 transition-all text-center">
                  <div className="h-24 w-24 rounded-full overflow-hidden mx-auto mb-6 border-4 border-brand-gray group-hover:border-red-500/10 transition-all">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  </div>
                  <h3 className="text-xl font-black text-brand-black mb-2">{item.company}</h3>
                  <p className="text-sm text-slate-500 mb-6 font-medium">{item.title}</p>
                  <div className="flex items-center justify-center gap-1 text-brand-orange mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} />
                    ))}
                    <span className="ml-2 text-sm font-black text-brand-black">{item.rating}</span>
                  </div>
                  <div className="pt-6 border-t border-black/5 flex items-center justify-between">
                    <div className="text-left">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">სერვისი</p>
                      <p className="text-sm font-black text-brand-black">{item.price}</p>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-brand-gray flex items-center justify-center text-brand-black group-hover:bg-red-500 group-hover:text-white transition-all">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {category.theme === "parts" && (
          <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
            {mockListings.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Link to={`/product/${item.id}`} className="group block bg-white rounded-3xl overflow-hidden border border-black/5 hover:shadow-xl transition-all">
                  <div className="aspect-square overflow-hidden relative">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-3 right-3">
                      <button className="h-8 w-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-brand-black hover:bg-brand-orange hover:text-white transition-all">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="p-5">
                    <h4 className="text-sm font-black text-brand-black mb-2 line-clamp-2 h-10">{item.title}</h4>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-lg font-black text-brand-orange">{item.price}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.location}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <div className="crafted-card p-16 bg-brand-black text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'linear-gradient(45deg, #fff 25%, transparent 25%, transparent 75%, #fff 75%, #fff), linear-gradient(45deg, #fff 25%, transparent 25%, transparent 75%, #fff 75%, #fff)', backgroundSize: '40px 40px', backgroundPosition: '0 0, 20px 20px' }} />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-4xl font-black mb-6 leading-tight">გსურთ განცხადების დამატება ამ კატეგორიაში?</h2>
              <p className="text-xl text-slate-400 font-medium">გახდით სერვისის მომწოდებელი და დაიწყეთ გაყიდვები დღესვე.</p>
            </div>
            <Link to="/add-listing" className="industrial-btn-primary !py-6 !px-12 text-lg whitespace-nowrap">
              განცხადების დამატება
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
