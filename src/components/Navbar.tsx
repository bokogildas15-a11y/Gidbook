import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, MapPin, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navLinks = [
    { name: "Accueil", href: isHome ? "#" : "/" },
    { name: "Services", href: isHome ? "#services" : "/#services" },
    { name: "Produits", href: isHome ? "#products" : "/#products" },
    { name: "Contact", href: isHome ? "#contact" : "/#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-black/5 shadow-sm">
      {/* Top Info Bar - Brown Background like the image */}
      <div className="bg-agri-brown text-white py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs md:text-sm font-bold">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-1.5 rounded-full">
              <Phone className="w-4 h-4 text-white" />
            </div>
            <a href="tel:+221772791369" className="hover:text-white/80 transition-colors">
              +221 77 279 13 69
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-1.5 rounded-full">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span>Mbour, Sénégal</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <div className="flex flex-col">
              <div className="flex items-baseline text-2xl font-display font-bold text-agri-dark leading-none tracking-tight">
                <span>AGRIDAOUD</span>
              </div>
              <span className="text-[10px] text-agri-green font-medium uppercase tracking-[0.2em] mt-1">Ici, c'est du concret</span>
            </div>
          </Link>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-agri-dark hover:text-agri-green px-3 py-2 rounded-md text-sm font-semibold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={isHome ? "#contact" : "/#contact"}
                className="bg-agri-brown hover:bg-agri-brown/90 text-white px-6 py-2 rounded-full text-sm font-bold transition-all shadow-md"
              >
                Contactez-nous
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-agri-dark hover:text-agri-green focus:outline-none transition-all"
              aria-expanded={isOpen}
            >
              <span className="sr-only">{isOpen ? "Fermer le menu" : "Ouvrir le menu"}</span>
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white overflow-hidden border-t border-black/5 shadow-xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-agri-dark hover:text-agri-green block px-3 py-3 rounded-xl hover:bg-agri-green/5 text-lg font-bold transition-all"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <div className="pt-4 border-t border-black/5 space-y-4">
                <div className="space-y-3 px-3">
                  <a href="tel:+221772791369" className="flex items-center gap-3 text-agri-dark font-medium">
                    <Phone className="w-5 h-5 text-agri-green" />
                    <span>+221 77 279 13 69</span>
                  </a>
                  <div className="flex items-center gap-3 text-agri-dark font-medium">
                    <MapPin className="w-5 h-5 text-agri-green" />
                    <span>Mbour, Sénégal</span>
                  </div>
                </div>
                <a 
                  href={isHome ? "#contact" : "/#contact"}
                  className="w-full block text-center bg-agri-brown hover:bg-agri-brown/90 text-white px-4 py-4 rounded-xl text-lg font-bold transition-all shadow-lg"
                  onClick={() => setIsOpen(false)}
                >
                  Contactez-nous
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
