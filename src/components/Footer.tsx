import { HardHat, Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-brand-ink pt-32 pb-12 text-white border-t border-brand-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-24 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-4 group mb-12">
              <div className="flex h-12 w-12 items-center justify-center bg-brand-orange text-brand-ink border border-brand-ink transition-all group-hover:-translate-y-1 group-hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
                <HardHat size={28} strokeWidth={2} />
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-3xl font-black tracking-tighter text-white uppercase leading-none">Equip<span className="text-brand-orange">Geo</span></span>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30 font-black">Industrial Hub</span>
              </div>
            </Link>
            <p className="max-w-md text-xl text-white/50 leading-relaxed font-bold uppercase tracking-tight">
              საქართველოს წამყვანი პლატფორმა მძიმე ტექნიკის გაქირავებისა და ინდუსტრიული სერვისებისთვის. 
            </p>
            <div className="mt-12 flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="h-14 w-14 bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-brand-orange hover:text-brand-ink hover:border-brand-ink transition-all">
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-16 sm:grid-cols-3">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-orange mb-10">Platform</h4>
              <ul className="space-y-6 text-xs font-black uppercase tracking-widest text-white/40">
                <li><Link to="/how-it-works" className="hover:text-white transition-colors">როგორ მუშაობს</Link></li>
                <li><Link to="/register/provider" className="hover:text-white transition-colors">დამატება</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">ფასები</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-orange mb-10">Categories</h4>
              <ul className="space-y-6 text-xs font-black uppercase tracking-widest text-white/40">
                <li><Link to="/listings" className="hover:text-white transition-colors">ექსკავატორები</Link></li>
                <li><Link to="/listings" className="hover:text-white transition-colors">ამწეები</Link></li>
                <li><Link to="/listings" className="hover:text-white transition-colors">ყველა</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-orange mb-10">Contact</h4>
              <ul className="space-y-6 text-xs font-black uppercase tracking-widest text-white/40">
                <li className="flex items-center gap-3">
                  <Mail size={16} className="text-brand-orange" />
                  info@equipgeo.ge
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="text-brand-orange" />
                  +995 322 00 00 00
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em] font-black">
            &copy; {new Date().getFullYear()} EQUIPGEO. INDUSTRIAL NETWORK.
          </p>
          <div className="flex gap-12 text-[10px] font-black uppercase tracking-widest text-white/20">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
