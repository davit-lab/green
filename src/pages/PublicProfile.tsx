import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { User, ShieldCheck, MapPin, Tag, LayoutGrid, Star, Phone, Mail, Calendar } from "lucide-react";
import { motion } from "motion/react";

export default function PublicProfile() {
  const { id } = useParams();
  const [showNumber, setShowNumber] = useState(false);
  
  // Mock data for public profile
  const [profile] = useState({
    name: "გიორგი გიორგაძე",
    role: "provider",
    email: "giorgi@equipgeo.ge",
    phone: "599 00 00 00",
    location: "თბილისი, საქართველო",
    joined: "იანვარი, 2024",
    verified: true,
    rating: 4.9,
    reviews: 24,
    listingsCount: 12
  });

  const [listings] = useState([
    { id: 1, title: "JCB 3CX ექსკავატორ-დამტვირთველი", price: "150₾ / საათი", location: "თბილისი", category: "ექსკავატორები", image: "https://picsum.photos/seed/jcb1/800/600", year: "2021" },
    { id: 2, title: "CAT 320D მუხლუხა ექსკავატორი", price: "200₾ / საათი", location: "ბათუმი", category: "ექსკავატორები", image: "https://picsum.photos/seed/cat2/800/600", year: "2019" },
    { id: 3, title: "Volvo EC220E", price: "180₾ / საათი", location: "ქუთაისი", category: "ექსკავატორები", image: "https://picsum.photos/seed/volvo3/800/600", year: "2022" }
  ]);

  return (
    <div className="min-h-screen bg-brand-paper">
      {/* Header / Cover */}
      <div className="h-48 lg:h-64 bg-brand-ink relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none grid-pattern" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-ink/50" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-white/10" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-24 lg:-mt-32 relative z-10 pb-24">
        <div className="grid lg:grid-cols-[320px_1fr] gap-8 lg:gap-12">
          
          {/* Profile Info Card */}
          <aside className="space-y-6">
            <div className="crafted-card p-8 lg:p-10 text-center">
              <div className="relative inline-block">
                <div className="h-24 w-24 lg:h-32 lg:w-32 bg-brand-orange text-brand-ink flex items-center justify-center mx-auto mb-6 border-2 border-brand-ink">
                  <User size={48} lg:size={64} strokeWidth={2} />
                </div>
                {profile.verified && (
                  <div className="absolute bottom-6 right-0 h-8 w-8 lg:h-10 lg:w-10 bg-emerald-500 text-white border-2 border-brand-ink flex items-center justify-center shadow-lg">
                    <ShieldCheck size={16} lg:size={20} />
                  </div>
                )}
              </div>
              
              <h1 className="text-xl lg:text-2xl font-black text-brand-ink uppercase tracking-tighter">{profile.name}</h1>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange mt-2">
                {profile.role === "provider" ? "Service Provider" : "Customer"}
              </p>

              <div className="flex items-center justify-center gap-2 mt-6 text-brand-orange">
                <Star size={18} fill="currentColor" />
                <span className="text-lg font-black text-brand-ink">{profile.rating}</span>
                <span className="text-[10px] font-black text-brand-ink/30 uppercase tracking-widest">({profile.reviews} reviews)</span>
              </div>

              <div className="mt-10 space-y-4 text-left border-t border-brand-ink/10 pt-10">
                <div className="flex items-center gap-4 text-brand-ink/60">
                  <div className="h-10 w-10 bg-brand-gray border border-brand-ink/10 flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-widest">{profile.location}</span>
                </div>
                <div className="flex items-center gap-4 text-brand-ink/60">
                  <div className="h-10 w-10 bg-brand-gray border border-brand-ink/10 flex items-center justify-center shrink-0">
                    <Calendar size={18} />
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-widest">Joined: {profile.joined}</span>
                </div>
                <div className="flex items-center gap-4 text-brand-ink/60">
                  <div className="h-10 w-10 bg-brand-gray border border-brand-ink/10 flex items-center justify-center shrink-0">
                    <LayoutGrid size={18} />
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-widest">{profile.listingsCount} Active Listings</span>
                </div>
              </div>

              <div className="mt-10 space-y-3">
                <button 
                  onClick={() => setShowNumber(!showNumber)}
                  className={`industrial-btn-primary w-full flex items-center justify-center gap-3 !py-4 transition-all duration-300 ${showNumber ? '!bg-brand-orange !text-brand-ink' : ''}`}
                >
                  <Phone size={18} />
                  {showNumber ? profile.phone : "View Number"}
                </button>
                <button className="industrial-btn-secondary w-full flex items-center justify-center gap-3 !py-4">
                  <Mail size={18} />
                  Message
                </button>
              </div>
            </div>
          </aside>

          {/* Listings Section */}
          <main className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <h2 className="text-3xl lg:text-4xl font-black text-brand-ink flex items-center gap-4 uppercase tracking-tighter">
                <LayoutGrid className="text-brand-orange" size={32} />
                Listings
              </h2>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-ink/30">Sort:</span>
                <select className="bg-transparent text-[10px] font-black text-brand-ink uppercase tracking-widest outline-none cursor-pointer border-b border-brand-ink/20 pb-1">
                  <option>Latest</option>
                  <option>Price: High to Low</option>
                  <option>Price: Low to High</option>
                </select>
              </div>
            </div>

            <div className="grid gap-px bg-brand-ink border border-brand-ink sm:grid-cols-2">
              {listings.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/product/${item.id}`} className="group block bg-white overflow-hidden transition-all duration-500">
                    <div className="relative aspect-[16/9] overflow-hidden bg-brand-gray border-b border-brand-ink">
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                      <div className="absolute top-0 left-0">
                        <span className="px-4 py-2 bg-brand-ink text-white text-[9px] font-black uppercase tracking-[0.2em]">
                          {item.year} Model
                        </span>
                      </div>
                      <div className="absolute bottom-0 right-0">
                        <div className="bg-brand-orange text-brand-ink px-6 py-3 font-black text-xl border-l border-t border-brand-ink">
                          {item.price}
                        </div>
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-black text-brand-orange uppercase tracking-[0.2em]">{item.category}</span>
                        <span className="text-[9px] font-black text-brand-ink/30 uppercase tracking-widest flex items-center gap-2">
                          <MapPin size={12} />
                          {item.location}
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-brand-ink group-hover:text-brand-orange transition-colors line-clamp-1 uppercase tracking-tighter">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {listings.length === 0 && (
              <div className="crafted-card p-20 text-center">
                <div className="h-20 w-20 bg-brand-gray rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                  <LayoutGrid size={40} />
                </div>
                <h3 className="text-xl font-black text-brand-black mb-2">განცხადებები არ არის</h3>
                <p className="text-slate-500">ამ მომხმარებელს ჯერ არ აქვს ატვირთული განცხადებები.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
