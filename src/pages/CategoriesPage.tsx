import { Construction, Truck, Wrench, Settings, Drill, HardHat, Hammer, ArrowRight, Search, Pickaxe, Zap, ShieldCheck, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const categories = [
  { 
    id: "excavators",
    name: "ექსკავატორები", 
    icon: Construction, 
    count: 42,
    description: "მძიმე და მსუბუქი ექსკავატორები ნებისმიერი ტიპის მიწის სამუშაოებისთვის.",
    color: "bg-orange-500",
    image: "https://picsum.photos/seed/excavator_cat/800/600",
    featured: true
  },
  { 
    id: "cranes",
    name: "ამწეები", 
    icon: Construction, 
    count: 18,
    description: "ავტოამწეები, კოშკურა ამწეები და ამწე კალათები მაღალი სიზუსტისთვის.",
    color: "bg-blue-500",
    image: "https://picsum.photos/seed/crane_cat/800/600",
    featured: true
  },
  { 
    id: "bulldozers",
    name: "ბულდოზერები", 
    icon: Hammer, 
    count: 12,
    description: "მძლავრი ბულდოზერები ტერიტორიის მოსწორებისა და გრუნტის გადაადგილებისთვის.",
    color: "bg-yellow-500",
    image: "https://picsum.photos/seed/bulldozer_cat/800/600",
    featured: false
  },
  { 
    id: "trucks",
    name: "სატვირთოები", 
    icon: Truck, 
    count: 35,
    description: "თვითმცლელები, ბორტიანი სატვირთოები და სპეც-ტრანსპორტი.",
    color: "bg-emerald-500",
    image: "https://picsum.photos/seed/truck_cat/800/600",
    featured: true
  },
  { 
    id: "repairs",
    name: "ტექნიკის შეკეთება", 
    icon: Wrench, 
    count: 24,
    description: "პროფესიონალური სერვისი, დიაგნოსტიკა და ჰიდრავლიკის შეკეთება.",
    color: "bg-red-500",
    image: "https://picsum.photos/seed/repair_cat/800/600",
    featured: false
  },
  { 
    id: "parts",
    name: "სათადარიგო ნაწილები", 
    icon: Settings, 
    count: 150,
    description: "ორიგინალი და მეორადი ნაწილები ყველა ტიპის მძიმე ტექნიკისთვის.",
    color: "bg-slate-500",
    image: "https://picsum.photos/seed/parts_cat/800/600",
    featured: false
  },
  { 
    id: "drilling",
    name: "ბურღი მოწყობილობები", 
    icon: Drill, 
    count: 9,
    description: "ჭაბურღილების და საძირკვლის ბურღვის სპეციალიზებული ტექნიკა.",
    color: "bg-purple-500",
    image: "https://picsum.photos/seed/drill_cat/800/600",
    featured: false
  },
  { 
    id: "road",
    name: "საგზაო ტექნიკა", 
    icon: HardHat, 
    count: 15,
    description: "ასფალტის დამგებები, სატკეპნები და საგზაო სამუშაოების აღჭურვილობა.",
    color: "bg-indigo-500",
    image: "https://picsum.photos/seed/road_cat/800/600",
    featured: false
  }
];

export default function CategoriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "featured">("all");

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (filter === "all" || cat.featured)
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24">
      {/* Hero Section */}
      <section className="bg-brand-black py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="data-label !text-brand-orange mb-6">Industrial Directory</p>
              <h1 className="text-6xl font-black tracking-tighter sm:text-8xl mb-8 leading-[0.9]">
                იპოვე <br />
                <span className="text-brand-orange">ტექნიკა</span>
              </h1>
              <p className="text-2xl text-slate-400 leading-relaxed max-w-2xl font-medium">
                EquipGeo-ს სრული კატალოგი. ყველაზე დიდი არჩევანი მძიმე ტექნიკის, 
                სერვისებისა და ნაწილების ინდუსტრიაში.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <div className="sticky top-20 z-40 bg-white/80 backdrop-blur-xl border-b border-black/5 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={22} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="მოძებნეთ კატეგორია (მაგ: ექსკავატორი)..." 
                className="w-full pl-14 pr-6 py-5 rounded-[2rem] border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-8 focus:ring-brand-orange/5 focus:border-brand-orange outline-none transition-all font-bold text-brand-black text-lg"
              />
            </div>
            <div className="flex items-center gap-2 bg-brand-gray p-2 rounded-2xl border border-black/5">
              <button 
                onClick={() => setFilter("all")}
                className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${filter === "all" ? "bg-white text-brand-black shadow-sm" : "text-slate-500 hover:text-brand-black"}`}
              >
                ყველა
              </button>
              <button 
                onClick={() => setFilter("featured")}
                className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${filter === "featured" ? "bg-white text-brand-black shadow-sm" : "text-slate-500 hover:text-brand-black"}`}
              >
                პოპულარული
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, index) => (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link 
                  to={`/category/${cat.id}`} 
                  className="group relative block h-[500px] overflow-hidden rounded-[3rem] bg-brand-black shadow-2xl shadow-black/10"
                >
                  {/* Background Image */}
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="h-full w-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-80 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent opacity-90" />
                  <div className={`absolute inset-0 ${cat.color} opacity-10 group-hover:opacity-0 transition-opacity`} />

                  {/* Content */}
                  <div className="absolute inset-0 p-10 flex flex-col justify-end">
                    <div className="mb-6">
                      <div className="h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white mb-6 group-hover:bg-brand-orange group-hover:border-brand-orange transition-all duration-500">
                        <cat.icon size={32} strokeWidth={1.5} />
                      </div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full">
                          {cat.count} განცხადება
                        </span>
                        {cat.featured && (
                          <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">
                            <Zap size={10} />
                            პოპულარული
                          </span>
                        )}
                      </div>
                      <h3 className="text-3xl font-black text-white mb-4 leading-tight">
                        {cat.name}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        {cat.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-white/10">
                      <span className="text-xs font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">
                        დათვალიერება
                      </span>
                      <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-brand-orange transition-all">
                        <ArrowRight size={18} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-40">
            <div className="h-24 w-24 bg-brand-gray rounded-full flex items-center justify-center mx-auto mb-8 text-slate-300">
              <Search size={48} />
            </div>
            <h3 className="text-2xl font-extrabold text-brand-black mb-2">კატეგორია ვერ მოიძებნა</h3>
            <p className="text-slate-500">სცადეთ სხვა საძიებო სიტყვა</p>
          </div>
        )}
      </div>

      {/* Trust Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: ShieldCheck, title: "ვერიფიცირებული", desc: "ყველა განცხადება მოწმდება ჩვენი გუნდის მიერ" },
            { icon: Zap, title: "სწრაფი ძიება", desc: "იპოვე სასურველი ტექნიკა წამებში" },
            { icon: Pickaxe, title: "სრული სერვისი", desc: "ქირაობა, ყიდვა და შეკეთება ერთ სივრცეში" }
          ].map((item, i) => (
            <div key={i} className="crafted-card p-8 flex items-start gap-6">
              <div className="h-14 w-14 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0">
                <item.icon size={28} />
              </div>
              <div>
                <h4 className="text-lg font-extrabold text-brand-black mb-2">{item.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[3rem] bg-brand-orange p-16 text-white">
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '40px 40px', backgroundPosition: '0 0, 20px 20px' }} />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-4xl sm:text-5xl font-black mb-6 leading-tight">ვერ იპოვეთ სასურველი კატეგორია?</h2>
              <p className="text-xl text-white/80 font-medium">მოგვწერეთ და ჩვენ დავამატებთ მას პლატფორმაზე უმოკლეს დროში.</p>
            </div>
            <button className="bg-brand-black text-white px-12 py-6 rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-2xl shadow-black/20">
              მოგვწერეთ
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
