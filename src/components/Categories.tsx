import { HardHat, Truck, Wrench, Settings, Drill, Hammer, Cog, Construction, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { name: "ექსკავატორები", icon: Construction, color: "bg-orange-100 text-orange-600" },
  { name: "ამწეები", icon: Construction, color: "bg-blue-100 text-blue-600" },
  { name: "ბულდოზერები", icon: Construction, color: "bg-yellow-100 text-yellow-600" },
  { name: "სატვირთოები", icon: Truck, color: "bg-emerald-100 text-emerald-600" },
  { name: "ტექნიკის შეკეთება", icon: Wrench, color: "bg-red-100 text-red-600" },
  { name: "სათადარიგო ნაწილები", icon: Settings, color: "bg-slate-100 text-slate-600" },
  { name: "ბურღი მოწყობილობები", icon: Drill, color: "bg-purple-100 text-purple-600" },
  { name: "საგზაო ტექნიკა", icon: HardHat, color: "bg-indigo-100 text-indigo-600" },
];

export default function Categories() {
  return (
    <section className="py-24 bg-brand-paper border-b border-brand-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <p className="data-label mb-4">Service Directory</p>
            <h2 className="text-5xl font-black tracking-tighter text-brand-ink uppercase">სპეციალიზებული კატეგორიები</h2>
          </div>
          <Link to="/categories" className="group flex items-center gap-3 text-xs font-black uppercase tracking-widest text-brand-orange">
            ყველა კატეგორია
            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-px bg-brand-ink border border-brand-ink sm:grid-cols-4">
          {categories.map((category) => (
            <Link 
              key={category.name}
              to="/listings"
              className="group relative bg-white p-12 transition-all hover:bg-brand-orange"
            >
              <div className="flex h-16 w-16 items-center justify-center bg-brand-gray text-brand-ink mb-8 border border-brand-ink transition-all group-hover:-translate-y-2 group-hover:bg-brand-ink group-hover:text-white">
                <category.icon size={32} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-black text-brand-ink mb-3 uppercase tracking-tighter group-hover:text-brand-ink">{category.name}</h3>
              <p className="text-[10px] text-brand-ink/40 font-black uppercase tracking-widest group-hover:text-brand-ink/60">Browse Listings</p>
              
              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                <ArrowRight size={24} className="text-brand-ink" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
