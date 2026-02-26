import { Star, MapPin, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const listings = [
  {
    id: 1,
    title: "JCB 3CX ექსკავატორ-დამტვირთველი",
    category: "ექსკავატორები",
    price: "80₾ / სთ",
    location: "თბილისი",
    rating: 4.9,
    reviews: 24,
    image: "https://picsum.photos/seed/jcb/400/300",
    time: "2 სთ წინ"
  },
  {
    id: 2,
    title: "ჰიდრავლიკის შეკეთება და დიაგნოსტიკა",
    category: "ტექნიკის შეკეთება",
    price: "შეთანხმებით",
    location: "ბათუმი",
    rating: 5.0,
    reviews: 12,
    image: "https://picsum.photos/seed/repair/400/300",
    time: "5 სთ წინ"
  },
  {
    id: 3,
    title: "CAT D6 ბულდოზერი (25 ტონა)",
    category: "ბულდოზერები",
    price: "120₾ / სთ",
    location: "თბილისი",
    rating: 4.7,
    reviews: 38,
    image: "https://picsum.photos/seed/bulldozer/400/300",
    time: "1 დღის წინ"
  },
  {
    id: 4,
    title: "ამწე კალათა (22 მეტრი)",
    category: "ამწეები",
    price: "150₾ / სთ",
    location: "რუსთავი",
    rating: 4.8,
    reviews: 15,
    image: "https://picsum.photos/seed/crane/400/300",
    time: "3 სთ წინ"
  }
];

export default function FeaturedListings() {
  return (
    <section className="py-24 bg-white border-b border-brand-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <p className="data-label mb-4">Marketplace Highlights</p>
            <h2 className="text-5xl font-black tracking-tighter text-brand-ink uppercase">რეკომენდირებული ტექნიკა</h2>
          </div>
          <Link to="/listings" className="group flex items-center gap-3 text-xs font-black uppercase tracking-widest text-brand-orange">
            ყველა განცხადება
            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid gap-px bg-brand-ink border border-brand-ink sm:grid-cols-2 lg:grid-cols-4">
          {listings.map((listing) => (
            <Link 
              key={listing.id} 
              to={`/product/${listing.id}`} 
              className="bg-white group overflow-hidden relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-gray border-b border-brand-ink">
                <img 
                  src={listing.image} 
                  alt={listing.title}
                  className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-0 left-0">
                  <span className="px-4 py-2 bg-brand-ink text-[9px] font-black text-white uppercase tracking-[0.2em]">
                    {listing.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 text-[10px] font-black text-brand-ink/40 uppercase tracking-widest">
                    <MapPin size={14} className="text-brand-orange" />
                    {listing.location}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-black text-brand-ink uppercase tracking-widest">
                    <Star size={14} className="text-brand-orange" fill="currentColor" />
                    {listing.rating}
                  </div>
                </div>
                <h3 className="text-xl font-black text-brand-ink group-hover:text-brand-orange transition-colors leading-none mb-8 uppercase tracking-tighter">
                  {listing.title}
                </h3>
                <div className="flex items-center justify-between pt-6 border-t border-brand-ink/10">
                  <div className="flex flex-col">
                    <span className="data-label !mb-1">Rate</span>
                    <span className="text-2xl font-black text-brand-ink tracking-tighter">{listing.price}</span>
                  </div>
                  <div className="h-12 w-12 bg-brand-gray border border-brand-ink flex items-center justify-center text-brand-ink group-hover:bg-brand-orange transition-all">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
