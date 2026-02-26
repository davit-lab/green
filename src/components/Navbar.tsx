import { Menu, User, HardHat, Plus, LogOut, X, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { userRole, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-brand-ink bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="flex h-12 w-12 items-center justify-center bg-brand-ink text-brand-orange border border-brand-ink transition-all group-hover:-translate-y-1 group-hover:shadow-[4px_4px_0px_0px_rgba(242,125,38,1)]">
            <HardHat size={28} strokeWidth={2} />
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="text-2xl font-black tracking-tighter text-brand-ink uppercase leading-none">Equip<span className="text-brand-orange">Geo</span></span>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-brand-ink/40 font-black">Industrial Hub</span>
          </div>
        </Link>

        <div className="hidden md:flex md:items-center md:gap-12">
          {["მთავარი", "კატეგორიები", "როგორ მუშაობს", "კონტაქტი"].map((item, idx) => (
            <Link 
              key={item}
              to={idx === 0 ? "/" : idx === 1 ? "/categories" : idx === 2 ? "/how-it-works" : "#"} 
              className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-ink/60 hover:text-brand-ink transition-all relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-orange transition-all group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {!userRole ? (
            <>
              <Link to="/login" className="hidden sm:flex items-center gap-2 px-4 py-2 text-[11px] font-black uppercase tracking-widest text-brand-ink/60 hover:text-brand-ink transition-colors">
                შესვლა
              </Link>
              <Link to="/register" className="industrial-btn-primary !py-3 !px-6">
                რეგისტრაცია
              </Link>
            </>
          ) : (
            <>
              <Link to="/profile" className="hidden sm:flex items-center gap-2 px-4 py-2 text-[11px] font-black uppercase tracking-widest text-brand-ink/60 hover:text-brand-ink transition-colors">
                პროფილი
              </Link>
              {userRole === "provider" && (
                <Link to="/add-listing" className="industrial-btn-primary !py-3 !px-6 flex items-center gap-2">
                  <Plus size={16} strokeWidth={3} />
                  დამატება
                </Link>
              )}
              <button 
                onClick={handleLogout}
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-[11px] font-black uppercase tracking-widest text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut size={16} />
              </button>
            </>
          )}
          <button 
            className="md:hidden p-2 text-brand-ink"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden border-t-2 border-brand-ink bg-white p-6 space-y-6 shadow-2xl"
          >
            <div className="space-y-2">
              {["მთავარი", "კატეგორიები", "როგორ მუშაობს", "კონტაქტი"].map((item, idx) => (
                <Link 
                  key={item}
                  to={idx === 0 ? "/" : idx === 1 ? "/categories" : idx === 2 ? "/how-it-works" : "#"} 
                  className="block px-4 py-4 text-sm font-black uppercase tracking-[0.2em] text-brand-ink hover:bg-brand-orange transition-all border border-transparent hover:border-brand-ink"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </Link>
              ))}
            </div>
            
            <div className="pt-6 border-t border-brand-ink/10 space-y-4">
              {!userRole ? (
                <>
                  <Link 
                    to="/login" 
                    className="block w-full px-4 py-4 text-center text-sm font-black uppercase tracking-widest text-brand-ink border-2 border-brand-ink"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    შესვლა
                  </Link>
                  <Link 
                    to="/register" 
                    className="block w-full px-4 py-4 text-center text-sm font-black uppercase tracking-widest bg-brand-orange text-brand-ink border-2 border-brand-ink shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    რეგისტრაცია
                  </Link>
                </>
              ) : (
                <>
                  <Link 
                    to="/profile" 
                    className="block w-full px-4 py-4 text-center text-sm font-black uppercase tracking-widest text-brand-ink border-2 border-brand-ink"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    პროფილი
                  </Link>
                  {userRole === "provider" && (
                    <Link 
                      to="/add-listing" 
                      className="block w-full px-4 py-4 text-center text-sm font-black uppercase tracking-widest bg-brand-orange text-brand-ink border-2 border-brand-ink shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      დამატება
                    </Link>
                  )}
                  <button 
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }} 
                    className="w-full px-4 py-4 text-center text-sm font-black uppercase tracking-widest text-red-600 border-2 border-red-600/20 hover:bg-red-50"
                  >
                    გამოსვლა
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
