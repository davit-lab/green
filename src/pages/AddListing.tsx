import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { Camera, MapPin, Phone, Tag, Info, ArrowLeft, Plus, X, CheckCircle2, Loader2, Settings, ShieldCheck, Zap, Crown, Star, CreditCard } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";

type ListingType = "standard" | "vip" | "super-vip";

export default function AddListing() {
  const navigate = useNavigate();
  const { userRole } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [listingType, setListingType] = useState<ListingType>("standard");

  useEffect(() => {
    if (userRole !== "provider") {
      navigate("/register/provider");
    }
  }, [userRole, navigate]);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/listings");
      }, 2000);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="crafted-card p-12 text-center max-w-md w-full"
        >
          <div className="h-20 w-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-extrabold text-brand-black mb-4">წარმატებით დაემატა!</h2>
          <p className="text-slate-500 mb-8">თქვენი განცხადება წარმატებით განთავსდა პლატფორმაზე და მალე გამოჩნდება ძიებაში.</p>
          <div className="flex items-center justify-center gap-2 text-sm font-bold text-brand-orange">
            <Loader2 className="animate-spin" size={18} />
            გადამისამართება...
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-brand-orange transition-colors mb-10 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          მთავარზე დაბრუნება
        </Link>

        <div className="mb-12">
          <p className="data-label mb-2">Provider Dashboard</p>
          <h1 className="text-5xl font-extrabold tracking-tight text-brand-black">განცხადების დამატება</h1>
          <p className="mt-4 text-lg text-slate-500">შეავსეთ ინფორმაცია თქვენი ტექნიკის ან სერვისის შესახებ</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Listing Type Selection */}
          <div className="crafted-card p-10 border-brand-orange/10 bg-brand-orange/[0.01]">
            <h3 className="text-xl font-bold text-brand-black mb-8 flex items-center gap-3">
              <Zap className="text-brand-orange" size={24} />
              განთავსების ტიპი
            </h3>
            
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { id: "standard", name: "სტანდარტული", price: "20₾", icon: Star, color: "text-slate-400" },
                { id: "vip", name: "VIP", price: "50₾", icon: Crown, color: "text-brand-orange" },
                { id: "super-vip", name: "SUPER VIP", price: "100₾", icon: Zap, color: "text-emerald-500" }
              ].map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setListingType(type.id as ListingType)}
                  className={`relative p-6 rounded-3xl border-2 transition-all text-left flex flex-col justify-between h-48 ${listingType === type.id ? "border-brand-orange bg-white shadow-xl shadow-brand-orange/5" : "border-black/5 bg-white hover:border-black/10"}`}
                >
                  <div>
                    <type.icon className={`${type.color} mb-4`} size={32} />
                    <h4 className="text-lg font-extrabold text-brand-black">{type.name}</h4>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">განთავსების საფასური</p>
                  </div>
                  <div className="text-2xl font-black text-brand-orange">{type.price}</div>
                  {listingType === type.id && (
                    <div className="absolute top-4 right-4 h-6 w-6 bg-brand-orange text-white rounded-full flex items-center justify-center">
                      <CheckCircle2 size={14} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Image Upload Section */}
          <div className="crafted-card p-10">
            <h3 className="text-xl font-bold text-brand-black mb-8 flex items-center gap-3">
              <Camera className="text-brand-orange" size={24} />
              ფოტოების ატვირთვა
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <AnimatePresence>
                {images.map((img, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative aspect-square rounded-2xl overflow-hidden border border-black/5 group"
                  >
                    <img src={img} alt="Upload" className="h-full w-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 h-8 w-8 bg-brand-black/80 text-white rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={16} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {images.length < 8 && (
                <label className="aspect-square rounded-2xl border-2 border-dashed border-black/10 flex flex-col items-center justify-center cursor-pointer hover:border-brand-orange hover:bg-brand-orange/5 transition-all group">
                  <Plus className="text-slate-400 group-hover:text-brand-orange transition-colors" size={32} />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-2 group-hover:text-brand-orange transition-colors">დამატება</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
              )}
            </div>
            <p className="mt-6 text-xs text-slate-400 font-medium italic">მაქსიმუმ 8 ფოტო. პირველი ფოტო იქნება მთავარი.</p>
          </div>

          {/* Basic Info */}
          <div className="crafted-card p-10">
            <h3 className="text-xl font-bold text-brand-black mb-8 flex items-center gap-3">
              <Info className="text-brand-orange" size={24} />
              ძირითადი ინფორმაცია
            </h3>
            
            <div className="grid gap-8 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">სათაური</label>
                <input 
                  required
                  type="text" 
                  placeholder="მაგ: JCB 3CX ექსკავატორ-დამტვირთველი"
                  className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">კატეგორია</label>
                <div className="relative">
                  <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <select className="w-full pl-12 pr-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black appearance-none">
                    <option value="excavators">ექსკავატორები</option>
                    <option value="cranes">ამწეები</option>
                    <option value="bulldozers">ბულდოზერები</option>
                    <option value="trucks">სატვირთოები</option>
                    <option value="repairs">ტექნიკის შეკეთება</option>
                    <option value="parts">სათადარიგო ნაწილები</option>
                    <option value="drilling">ბურღი მოწყობილობები</option>
                    <option value="road">საგზაო ტექნიკა</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">ფასი</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-orange font-bold">₾</span>
                  <input 
                    required
                    type="text" 
                    placeholder="მაგ: 150 / საათი"
                    className="w-full pl-10 pr-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">მდებარეობა</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <select className="w-full pl-12 pr-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black appearance-none">
                    <option>თბილისი</option>
                    <option>ბათუმი</option>
                    <option>ქუთაისი</option>
                    <option>რუსთავი</option>
                    <option>ფოთი</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">საკონტაქტო ნომერი</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    required
                    type="tel" 
                    placeholder="599 00 00 00"
                    className="w-full pl-12 pr-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">აღწერა</label>
                <textarea 
                  required
                  rows={6}
                  placeholder="დაწვრილებით აღწერეთ თქვენი ტექნიკა ან სერვისი..."
                  className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-medium text-brand-black resize-none"
                ></textarea>
              </div>
            </div>
          </div>

          {/* Technical Specs */}
          <div className="crafted-card p-10">
            <h3 className="text-xl font-bold text-brand-black mb-8 flex items-center gap-3">
              <Settings className="text-brand-orange" size={24} />
              ტექნიკური მახასიათებლები
            </h3>
            
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">გამოშვების წელი</label>
                <input 
                  type="text" 
                  placeholder="მაგ: 2021"
                  className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">სიმძლავრე (ცხ.ძ.)</label>
                <input 
                  type="text" 
                  placeholder="მაგ: 92"
                  className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-brand-gray/50 focus:bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                />
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="crafted-card p-10 border-brand-orange/20 bg-brand-orange/[0.02]">
            <h3 className="text-xl font-bold text-brand-black mb-8 flex items-center gap-3">
              <CreditCard className="text-brand-orange" size={24} />
              გადახდა
            </h3>
            
            <div className="space-y-8">
              <div className="p-6 bg-white rounded-3xl border border-brand-orange/20 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">არჩეული პაკეტი</p>
                  <p className="text-xl font-black text-brand-black uppercase">{listingType}</p>
                </div>
                <div className="text-3xl font-black text-brand-orange">
                  {listingType === "standard" ? "20₾" : listingType === "vip" ? "50₾" : "100₾"}
                </div>
              </div>

              <div className="grid gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">ბარათის ნომერი</label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      required
                      type="text" 
                      placeholder="0000 0000 0000 0000"
                      className="w-full pl-12 pr-5 py-4 rounded-2xl border border-black/10 bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">ვადა</label>
                    <input 
                      required
                      type="text" 
                      placeholder="MM/YY"
                      className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">CVC</label>
                    <input 
                      required
                      type="text" 
                      placeholder="***"
                      className="w-full px-5 py-4 rounded-2xl border border-black/10 bg-white focus:ring-4 focus:ring-brand-orange/10 focus:border-brand-orange outline-none transition-all font-bold text-brand-black"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 pt-6">
            <button 
              type="submit"
              disabled={isSubmitting}
              className="industrial-btn-primary w-full sm:w-auto !py-5 !px-16 text-lg flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  მიმდინარეობს გადახდა...
                </>
              ) : (
                <>
                  <ShieldCheck size={20} />
                  გადახდა და განთავსება
                </>
              )}
            </button>
            <p className="text-xs text-slate-400 font-medium max-w-xs text-center sm:text-left">
              ღილაკზე დაჭერით თქვენ ეთანხმებით პლატფორმის წესებსა და პირობებს.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
