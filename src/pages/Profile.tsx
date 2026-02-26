import { useState, FormEvent } from "react";
import { User, CreditCard, Settings, LogOut, ShieldCheck, Plus, Trash2, CheckCircle2, Loader2, ArrowRight, LayoutGrid, MapPin, Tag, ExternalLink, Eye, Bell, Lock, Globe, Shield } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Profile() {
  const { userRole, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"profile" | "listings" | "billing" | "settings">("profile");
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [cards, setCards] = useState([
    { id: 1, last4: "4242", expiry: "12/25", brand: "Visa" }
  ]);

  const [myListings, setMyListings] = useState([
    { id: 1, title: "JCB 3CX ექსკავატორ-დამტვირთველი", price: "150₾ / საათი", location: "თბილისი", category: "ექსკავატორები", image: "https://picsum.photos/seed/jcb1/400/300", status: "აქტიური" },
    { id: 2, title: "CAT 320D მუხლუხა ექსკავატორი", price: "200₾ / საათი", location: "ბათუმი", category: "ექსკავატორები", image: "https://picsum.photos/seed/cat2/400/300", status: "აქტიური" }
  ]);

  const [editingListing, setEditingListing] = useState<any>(null);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const addCard = (e: FormEvent) => {
    e.preventDefault();
    // Simulate adding card
    setCards([...cards, { id: Date.now(), last4: "8888", expiry: "05/28", brand: "Mastercard" }]);
    setIsAddingCard(false);
  };

  const removeCard = (id: number) => {
    setCards(cards.filter(c => c.id !== id));
  };

  const deleteListing = (id: number) => {
    if (window.confirm("ნამდვილად გსურთ განცხადების წაშლა?")) {
      setMyListings(myListings.filter(l => l.id !== id));
    }
  };

  const startEditing = (listing: any) => {
    setEditingListing({ ...listing });
  };

  const saveEdit = (e: FormEvent) => {
    e.preventDefault();
    setMyListings(myListings.map(l => l.id === editingListing.id ? editingListing : l));
    setEditingListing(null);
  };

  return (
    <div className="min-h-screen bg-brand-paper py-12 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[320px_1fr] gap-8 lg:gap-12">
          
          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="crafted-card p-8 lg:p-10 text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-brand-orange" />
              
              <div className="relative inline-block">
                <div className="h-24 w-24 lg:h-28 lg:w-28 bg-brand-orange text-brand-ink flex items-center justify-center mx-auto mb-6 border-2 border-brand-ink relative z-10">
                  <User size={48} lg:size={56} strokeWidth={2} />
                </div>
                <div className="absolute bottom-6 right-0 h-8 w-8 bg-emerald-500 text-white border-2 border-brand-ink flex items-center justify-center shadow-lg z-20">
                  <ShieldCheck size={16} />
                </div>
              </div>
              <h2 className="text-xl lg:text-2xl font-black text-brand-ink relative z-10 uppercase tracking-tighter">გიორგი გიორგაძე</h2>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange mt-2 relative z-10">
                {userRole === "provider" ? "Service Provider" : "Customer"}
              </p>
              
              <Link 
                to="/user/1" 
                className="mt-8 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-ink/40 hover:text-brand-orange transition-all group/link"
              >
                <Eye size={14} />
                Public Profile
                <ExternalLink size={12} className="opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
              </Link>
            </div>

            {/* Mobile Navigation - Horizontal Scroll */}
            <nav className="crafted-card p-2 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible no-scrollbar">
              <button 
                onClick={() => setActiveTab("profile")}
                className={`flex-none lg:w-full flex items-center gap-3 px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === "profile" ? "bg-brand-ink text-white" : "text-brand-ink/40 hover:bg-brand-gray"}`}
              >
                <User size={18} strokeWidth={2.5} />
                Profile
              </button>
              {userRole === "provider" && (
                <button 
                  onClick={() => setActiveTab("listings")}
                  className={`flex-none lg:w-full flex items-center gap-3 px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === "listings" ? "bg-brand-ink text-white" : "text-brand-ink/40 hover:bg-brand-gray"}`}
                >
                  <LayoutGrid size={18} strokeWidth={2.5} />
                  My Listings
                </button>
              )}
              <button 
                onClick={() => setActiveTab("billing")}
                className={`flex-none lg:w-full flex items-center gap-3 px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === "billing" ? "bg-brand-ink text-white" : "text-brand-ink/40 hover:bg-brand-gray"}`}
              >
                <CreditCard size={18} strokeWidth={2.5} />
                Billing
              </button>
              <button 
                onClick={() => setActiveTab("settings")}
                className={`flex-none lg:w-full flex items-center gap-3 px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === "settings" ? "bg-brand-ink text-white" : "text-brand-ink/40 hover:bg-brand-gray"}`}
              >
                <Settings size={18} strokeWidth={2.5} />
                Settings
              </button>
              <div className="hidden lg:block h-px bg-brand-ink/10 my-2 mx-4" />
              <button 
                onClick={handleLogout}
                className="flex-none lg:w-full flex items-center gap-3 px-6 py-4 text-[10px] font-black uppercase tracking-widest text-red-600 hover:bg-red-50 transition-all whitespace-nowrap"
              >
                <LogOut size={18} strokeWidth={2.5} />
                Logout
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <main>
            <AnimatePresence mode="wait">
              {activeTab === "profile" && (
                <motion.div 
                  key="profile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="crafted-card p-8 lg:p-12">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4">
                      <h3 className="text-3xl font-black text-brand-ink uppercase tracking-tighter">პირადი ინფორმაცია</h3>
                      <button className="text-[10px] font-black uppercase tracking-widest text-brand-orange hover:underline text-left">რედაქტირება</button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
                      <div className="space-y-3">
                        <label className="data-label">სახელი და გვარი</label>
                        <div className="text-lg font-black text-brand-ink p-6 bg-brand-gray border border-brand-ink/10 uppercase tracking-tighter">გიორგი გიორგაძე</div>
                      </div>
                      <div className="space-y-3">
                        <label className="data-label">ელ-ფოსტა</label>
                        <div className="text-lg font-black text-brand-ink p-6 bg-brand-gray border border-brand-ink/10 uppercase tracking-tighter">giorgi@equipgeo.ge</div>
                      </div>
                      <div className="space-y-3">
                        <label className="data-label">ტელეფონი</label>
                        <div className="text-lg font-black text-brand-ink p-6 bg-brand-gray border border-brand-ink/10 uppercase tracking-tighter">599 00 00 00</div>
                      </div>
                      <div className="space-y-3">
                        <label className="data-label">სტატუსი</label>
                        <div className="flex items-center gap-4 text-emerald-600 font-black p-6 bg-emerald-50 border border-emerald-100 uppercase tracking-tighter">
                          <ShieldCheck size={24} />
                          ვერიფიცირებული
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "listings" && userRole === "provider" && (
                <motion.div 
                  key="listings"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="crafted-card p-8 lg:p-12">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-6">
                      <h3 className="text-3xl font-black text-brand-ink uppercase tracking-tighter">ჩემი განცხადებები</h3>
                      <Link to="/add-listing" className="industrial-btn-primary !py-4 !px-8 text-[10px] flex items-center justify-center gap-3">
                        <Plus size={18} />
                        ახალი განცხადება
                      </Link>
                    </div>

                    <div className="grid gap-8">
                      {myListings.map(listing => (
                        <div key={listing.id} className="flex flex-col md:flex-row gap-8 p-8 bg-brand-gray border border-brand-ink/10 group hover:border-brand-orange transition-all">
                          <div className="w-full md:w-56 h-48 bg-brand-ink overflow-hidden shrink-0 border border-brand-ink">
                            <img src={listing.image} alt={listing.title} className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" />
                          </div>
                          <div className="flex-1 flex flex-col justify-between py-2">
                            <div>
                              <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange">{listing.category}</span>
                                <span className="px-4 py-1.5 bg-emerald-100 text-emerald-600 text-[9px] font-black border border-emerald-200 uppercase tracking-widest">{listing.status}</span>
                              </div>
                              <h4 className="text-2xl font-black text-brand-ink mb-6 uppercase tracking-tighter leading-none">{listing.title}</h4>
                              <div className="flex flex-wrap items-center gap-6 text-[10px] text-brand-ink/40 font-black uppercase tracking-widest">
                                <span className="flex items-center gap-2"><MapPin size={14} className="text-brand-orange" /> {listing.location}</span>
                                <span className="flex items-center gap-2"><Tag size={14} className="text-brand-orange" /> {listing.price}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-8 mt-10">
                              <button 
                                onClick={() => startEditing(listing)}
                                className="text-[10px] font-black uppercase tracking-widest text-brand-ink hover:text-brand-orange transition-colors flex items-center gap-2"
                              >
                                <Settings size={14} />
                                რედაქტირება
                              </button>
                              <button 
                                onClick={() => deleteListing(listing.id)}
                                className="text-[10px] font-black uppercase tracking-widest text-red-600 hover:text-red-700 transition-colors flex items-center gap-2"
                              >
                                <Trash2 size={14} />
                                წაშლა
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {editingListing && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/60 backdrop-blur-sm"
                      >
                        <div className="crafted-card p-10 max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white">
                          <h4 className="text-2xl font-black text-brand-black mb-8">განცხადების რედაქტირება</h4>
                          <form onSubmit={saveEdit} className="space-y-6">
                            <div>
                              <label className="data-label mb-2 block">სათაური</label>
                              <input 
                                type="text" 
                                value={editingListing.title}
                                onChange={(e) => setEditingListing({...editingListing, title: e.target.value})}
                                className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black" 
                              />
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                              <div>
                                <label className="data-label mb-2 block">ფასი</label>
                                <input 
                                  type="text" 
                                  value={editingListing.price}
                                  onChange={(e) => setEditingListing({...editingListing, price: e.target.value})}
                                  className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black" 
                                />
                              </div>
                              <div>
                                <label className="data-label mb-2 block">მდებარეობა</label>
                                <input 
                                  type="text" 
                                  value={editingListing.location}
                                  onChange={(e) => setEditingListing({...editingListing, location: e.target.value})}
                                  className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black" 
                                />
                              </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                              <button type="submit" className="industrial-btn-primary flex-1 !py-4">შენახვა</button>
                              <button type="button" onClick={() => setEditingListing(null)} className="industrial-btn-secondary flex-1 !py-4">გაუქმება</button>
                            </div>
                          </form>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === "billing" && (
                <motion.div 
                  key="billing"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="crafted-card p-12">
                    <div className="flex items-center justify-between mb-12">
                      <h3 className="text-3xl font-black text-brand-black">გადახდის მეთოდები</h3>
                      <button 
                        onClick={() => setIsAddingCard(true)}
                        className="industrial-btn-primary !py-4 !px-8 text-sm flex items-center gap-3"
                      >
                        <Plus size={20} />
                        ბარათის დამატება
                      </button>
                    </div>

                    <div className="grid gap-6">
                      {cards.map(card => (
                        <div key={card.id} className="flex items-center justify-between p-8 bg-brand-gray rounded-[2rem] border border-black/5 group hover:border-brand-orange/20 transition-all">
                          <div className="flex items-center gap-8">
                            <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center shadow-xl shadow-black/[0.02]">
                              <CreditCard className="text-brand-orange" size={32} />
                            </div>
                            <div>
                              <p className="text-xl font-black text-brand-black tracking-wider">•••• •••• •••• {card.last4}</p>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">{card.brand} | ვადა: {card.expiry}</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => removeCard(card.id)}
                            className="h-12 w-12 rounded-2xl flex items-center justify-center text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all border border-transparent hover:border-red-100"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {isAddingCard && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="crafted-card p-12 border-brand-orange/30 bg-brand-orange/[0.01]"
                    >
                      <h4 className="text-2xl font-black text-brand-black mb-10">ახალი ბარათის დამატება</h4>
                      <form onSubmit={addCard} className="grid md:grid-cols-2 gap-8">
                        <div className="md:col-span-2">
                          <label className="data-label mb-3 block">ბარათის ნომერი</label>
                          <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-6 py-5 rounded-[1.5rem] border border-black/10 bg-white focus:ring-8 focus:ring-brand-orange/5 focus:border-brand-orange outline-none transition-all font-black text-lg" />
                        </div>
                        <div>
                          <label className="data-label mb-3 block">ვადა (MM/YY)</label>
                          <input type="text" placeholder="MM/YY" className="w-full px-6 py-5 rounded-[1.5rem] border border-black/10 bg-white focus:ring-8 focus:ring-brand-orange/5 focus:border-brand-orange outline-none transition-all font-black text-lg" />
                        </div>
                        <div>
                          <label className="data-label mb-3 block">CVC</label>
                          <input type="text" placeholder="***" className="w-full px-6 py-5 rounded-[1.5rem] border border-black/10 bg-white focus:ring-8 focus:ring-brand-orange/5 focus:border-brand-orange outline-none transition-all font-black text-lg" />
                        </div>
                        <div className="md:col-span-2 flex gap-6 pt-6">
                          <button type="submit" className="industrial-btn-primary flex-1 !py-5 text-lg">შენახვა</button>
                          <button type="button" onClick={() => setIsAddingCard(false)} className="industrial-btn-secondary flex-1 !py-5 text-lg">გაუქმება</button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </motion.div>
              )}
              {activeTab === "settings" && (
                <motion.div 
                  key="settings"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="crafted-card p-12">
                    <h3 className="text-3xl font-black text-brand-black mb-12">პარამეტრები</h3>
                    
                    <div className="space-y-12">
                      {/* Security Section */}
                      <section>
                        <div className="flex items-center gap-3 mb-8">
                          <div className="h-10 w-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                            <Lock size={20} />
                          </div>
                          <h4 className="text-xl font-black text-brand-black">უსაფრთხოება</h4>
                        </div>
                        <div className="grid gap-6">
                          <div className="flex items-center justify-between p-6 bg-brand-gray rounded-[1.5rem] border border-black/5">
                            <div>
                              <p className="text-sm font-black text-brand-black">პაროლის შეცვლა</p>
                              <p className="text-xs font-bold text-slate-400 mt-1">ბოლოს შეიცვალა 3 თვის წინ</p>
                            </div>
                            <button className="text-xs font-black uppercase tracking-widest text-brand-orange hover:underline">განახლება</button>
                          </div>
                          <div className="flex items-center justify-between p-6 bg-brand-gray rounded-[1.5rem] border border-black/5">
                            <div>
                              <p className="text-sm font-black text-brand-black">ორფაქტორიანი ავტორიზაცია</p>
                              <p className="text-xs font-bold text-slate-400 mt-1">დამატებითი დაცვა თქვენი ანგარიშისთვის</p>
                            </div>
                            <div className="h-6 w-12 bg-slate-200 rounded-full relative cursor-pointer">
                              <div className="absolute left-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm" />
                            </div>
                          </div>
                        </div>
                      </section>

                      {/* Notifications Section */}
                      <section>
                        <div className="flex items-center gap-3 mb-8">
                          <div className="h-10 w-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                            <Bell size={20} />
                          </div>
                          <h4 className="text-xl font-black text-brand-black">შეტყობინებები</h4>
                        </div>
                        <div className="space-y-4">
                          {[
                            { label: "ელ-ფოსტის შეტყობინებები", desc: "მიიღეთ სიახლეები ფოსტაზე" },
                            { label: "SMS შეტყობინებები", desc: "მიიღეთ კოდები და შეხსენებები" },
                            { label: "ბრაუზერის შეტყობინებები", desc: "მყისიერი განახლებები" }
                          ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-6 bg-brand-gray rounded-[1.5rem] border border-black/5">
                              <div>
                                <p className="text-sm font-black text-brand-black">{item.label}</p>
                                <p className="text-xs font-bold text-slate-400 mt-1">{item.desc}</p>
                              </div>
                              <div className={`h-6 w-12 ${i === 0 ? 'bg-brand-orange' : 'bg-slate-200'} rounded-full relative cursor-pointer`}>
                                <div className={`absolute ${i === 0 ? 'right-1' : 'left-1'} top-1 h-4 w-4 bg-white rounded-full shadow-sm`} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      {/* Language & Region */}
                      <section>
                        <div className="flex items-center gap-3 mb-8">
                          <div className="h-10 w-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                            <Globe size={20} />
                          </div>
                          <h4 className="text-xl font-black text-brand-black">ენა და რეგიონი</h4>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="data-label">ენა</label>
                            <select className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-brand-gray focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-black text-sm appearance-none">
                              <option>ქართული</option>
                              <option>English</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="data-label">ვალუტა</label>
                            <select className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-brand-gray focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-black text-sm appearance-none">
                              <option>GEL (₾)</option>
                              <option>USD ($)</option>
                            </select>
                          </div>
                        </div>
                      </section>

                      {/* Danger Zone */}
                      <section className="pt-12 border-t border-black/5">
                        <h4 className="text-xl font-black text-red-500 mb-6">ანგარიშის წაშლა</h4>
                        <p className="text-sm text-slate-500 mb-8 font-medium">
                          ანგარიშის წაშლის შემდეგ თქვენი ყველა მონაცემი სამუდამოდ წაიშლება. ეს ქმედება შეუქცევადია.
                        </p>
                        <button className="px-8 py-4 bg-red-50 text-red-500 rounded-2xl text-sm font-black hover:bg-red-500 hover:text-white transition-all border border-red-100">
                          ანგარიშის გაუქმება
                        </button>
                      </section>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
