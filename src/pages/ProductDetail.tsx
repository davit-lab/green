import { useState } from "react";
import { MapPin, Star, Phone, MessageSquare, ShieldCheck, ChevronRight, Calendar, Clock, ArrowLeft, CheckCircle2, Heart, Share2, Shield } from "lucide-react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";

export default function ProductDetail() {
  const { id } = useParams();

  const [showNumber, setShowNumber] = useState(false);

  // Mock data for the product
  const product = {
    id: id,
    title: "JCB 3CX ექსკავატორ-დამტვირთველი",
    category: "ექსკავატორები",
    price: "150₾",
    unit: "საათში",
    location: "თბილისი, საქართველო",
    phone: "599 00 00 00",
    rating: 4.9,
    reviews: 24,
    description: "ქირავდება JCB 3CX ექსკავატორ-დამტვირთველი გამოცდილ ოპერატორთან ერთად. ტექნიკა არის იდეალურ მდგომარეობაში, გავლილი აქვს ყველა საჭირო ტექ-დათვალიერება. ვასრულებთ ნებისმიერი სირთულის მიწის სამუშაოებს: ტრანშეების ამოთხრა, საძირკვლის მომზადება, ტერიტორიის მოსწორება და ნანგრევების გატანა. ასევე გთავაზობთ მძიმე ტექნიკის სრულ სერვისს და შეკეთებას.",
    features: [
      "გამოცდილი ოპერატორი",
      "საწვავით უზრუნველყოფა",
      "მძიმე ტექნიკის შეკეთება",
      "სწრაფი რეაგირება",
      "დაზღვეული ტექნიკა"
    ],
    specs: {
      "წელი": "2021",
      "სიმძლავრე": "92 ცხ.ძ.",
      "წონა": "8.1 ტონა",
      "მაქს. სიღრმე": "5.46 მ"
    },
    provider: {
      name: "გიორგი ბერიძე",
      memberSince: "2022 წლის იანვარი",
      verified: true,
      image: "https://picsum.photos/seed/user1/100/100"
    },
    images: [
      "https://picsum.photos/seed/jcb1/800/600",
      "https://picsum.photos/seed/jcb2/800/600",
      "https://picsum.photos/seed/jcb3/800/600"
    ]
  };

  return (
    <div className="min-h-screen bg-brand-paper pb-24">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-brand-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-ink/40">
            <Link to="/" className="hover:text-brand-orange transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/categories" className="hover:text-brand-orange transition-colors">Listings</Link>
            <ChevronRight size={12} />
            <span className="text-brand-ink truncate uppercase tracking-tighter">{product.title}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <Link to="/categories" className="inline-flex items-center gap-2 text-[10px] font-black text-brand-ink/40 uppercase tracking-widest hover:text-brand-orange transition-colors mb-8 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Listings
        </Link>

        <div className="grid gap-12 lg:grid-cols-3">
          
          {/* Left Column: Images and Details */}
          <div className="lg:col-span-2 space-y-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-[16/9] overflow-hidden bg-brand-ink border-2 border-brand-ink">
                <img 
                  src={product.images[0]} 
                  alt={product.title}
                  className="h-full w-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((img, i) => (
                  <div key={i} className="aspect-[4/3] overflow-hidden bg-brand-ink border border-brand-ink cursor-pointer hover:opacity-80 transition-opacity">
                    <img src={img} alt="" className="h-full w-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>

            {/* Title and Stats */}
            <div className="crafted-card p-8 lg:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                <div className="inline-flex items-center gap-3 bg-brand-orange text-brand-ink px-4 py-2 text-[10px] font-black uppercase tracking-widest border border-brand-ink">
                  <CheckCircle2 size={14} />
                  Active Listing
                </div>
                <div className="flex gap-3">
                  <button className="h-12 w-12 border border-brand-ink flex items-center justify-center text-brand-ink hover:bg-brand-orange transition-colors">
                    <Heart size={20} />
                  </button>
                  <button className="h-12 w-12 border border-brand-ink flex items-center justify-center text-brand-ink hover:bg-brand-orange transition-colors">
                    <Share2 size={20} />
                  </button>
                </div>
              </div>

              <h1 className="text-4xl lg:text-5xl font-black text-brand-ink mb-8 leading-[0.9] uppercase tracking-tighter">{product.title}</h1>
              
              <div className="flex flex-wrap items-center gap-8 py-10 border-y border-brand-ink/10 mb-12">
                <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-brand-ink/60">
                  <MapPin size={18} className="text-brand-orange" />
                  {product.location}
                </div>
                <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-brand-ink/60">
                  <Star size={18} className="text-brand-orange" fill="currentColor" />
                  <span className="text-brand-ink">{product.rating}</span>
                  <span className="text-brand-ink/30">({product.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-brand-ink/60">
                  <Clock size={18} className="text-brand-orange" />
                  Updated 2h ago
                </div>
              </div>

              <div className="space-y-12">
                <div>
                  <h3 className="text-2xl font-black text-brand-ink mb-6 uppercase tracking-tighter">Description</h3>
                  <p className="text-brand-ink/70 leading-relaxed text-lg font-medium">
                    {product.description}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-2xl font-black text-brand-ink mb-8 uppercase tracking-tighter">Features</h3>
                    <ul className="space-y-4">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-4 text-[11px] font-black uppercase tracking-widest text-brand-ink/60">
                          <CheckCircle2 size={18} className="text-brand-orange" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-brand-ink mb-8 uppercase tracking-tighter">Specifications</h3>
                    <div className="space-y-2">
                      {Object.entries(product.specs).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between py-4 border-b border-brand-ink/10 last:border-0">
                          <span className="data-label">{key}</span>
                          <span className="text-sm font-black text-brand-ink uppercase tracking-tighter">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Card */}
          <div className="space-y-8">
            <div className="sticky top-24 space-y-8">
              {/* Price Card */}
              <div className="crafted-card p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-brand-orange" />
                <div className="flex items-baseline gap-2 mb-10">
                  <span className="text-5xl font-black text-brand-ink uppercase tracking-tighter">{product.price}</span>
                  <span className="text-brand-ink/30 font-black text-xs uppercase tracking-[0.2em]">/ {product.unit}</span>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="flex items-center gap-4 bg-brand-gray p-6 border border-brand-ink/10">
                    <Shield className="text-brand-orange" size={24} />
                    <div>
                      <p className="text-[10px] font-black text-brand-ink uppercase tracking-widest">Secure Transaction</p>
                      <p className="data-label">Protected Payment</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4">
                  <button 
                    onClick={() => setShowNumber(!showNumber)}
                    className={`industrial-btn-primary w-full flex items-center justify-center gap-4 !py-5 transition-all duration-300 ${showNumber ? '!bg-brand-orange !text-brand-ink' : ''}`}
                  >
                    <Phone size={20} />
                    {showNumber ? product.phone : "View Number"}
                  </button>
                  <button className="industrial-btn-secondary w-full flex items-center justify-center gap-4 !py-5">
                    <MessageSquare size={20} />
                    Message Provider
                  </button>
                </div>
              </div>

              {/* Provider Card */}
              <div className="crafted-card p-8 lg:p-10">
                <h3 className="data-label mb-8">Provider</h3>
                <div className="flex items-center gap-5 mb-10">
                  <div className="h-16 w-16 bg-brand-ink border border-brand-ink overflow-hidden">
                    <img src={product.provider.image} alt="" className="h-full w-full object-cover grayscale" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-black text-brand-ink uppercase tracking-tighter flex items-center gap-2">
                      {product.provider.name}
                      {product.provider.verified && <ShieldCheck size={16} className="text-brand-orange" />}
                    </h4>
                    <p className="text-[10px] font-black text-brand-ink/30 uppercase tracking-widest mt-1">{product.provider.memberSince}</p>
                  </div>
                </div>
                <Link to="/user/1" className="block w-full py-4 border border-brand-ink text-center text-[10px] font-black uppercase tracking-widest text-brand-ink hover:bg-brand-ink hover:text-white transition-all">
                  View Profile
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
