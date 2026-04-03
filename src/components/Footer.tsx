import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative bg-agri-dark text-white pt-20 pb-10 overflow-hidden">
      {/* Background Image with Vibrant Green Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.ibb.co/ccbhFCCz/breeding-3739221-1280.jpg" 
          alt="Footer Background" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-agri-green/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-agri-dark via-agri-dark/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex flex-col mb-8">
              <div className="flex items-baseline text-3xl font-display font-bold text-white leading-none tracking-tight">
                <span>AGRIDAOUD</span>
              </div>
              <span className="text-xs text-agri-green font-medium uppercase tracking-[0.3em] mt-2">Ici, c'est du concret</span>
            </div>
            <p className="text-white/60 max-w-sm mb-8 text-lg">
              Entreprise béninoise d'expertise agricole. Spécialisée dans le conseil, 
              l'élevage avicole et la fabrication de couveuses.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-agri-green transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-agri-green transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-agri-green transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-8 text-xl">Liens Rapides</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-white/60 hover:text-agri-green transition-colors">Accueil</Link></li>
              <li><a href="#services" className="text-white/60 hover:text-agri-green transition-colors">Expertises</a></li>
              <li><a href="#products" className="text-white/60 hover:text-agri-green transition-colors">Produits</a></li>
              <li><a href="#contact" className="text-white/60 hover:text-agri-green transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 text-xl">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-3 text-white/60">
                <Mail className="w-5 h-5 text-agri-green mt-1" />
                <span>Agridaouduniver@gmail.com</span>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <div className="w-5 h-5 text-agri-green mt-1">📍</div>
                <span>Mbour, Sénégal</span>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <div className="w-5 h-5 text-agri-green mt-1">📞</div>
                <span>Tél: +221 77 279 13 69</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} AGRIDAOUD. Tous droits réservés.
          </p>
          <div className="flex space-x-8 text-sm text-white/40">
            <Link to="/privacy" className="hover:text-white transition-colors">Politique de confidentialité</Link>
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
