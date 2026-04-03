import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, X, Maximize2 } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Instrument d'Étude de Sol 4-en-1",
    description: "Un outil de précision indispensable pour l'analyse de votre sol. Il mesure le pH, l'humidité, la température et l'intensité lumineuse, vous permettant d'optimiser les conditions de culture pour des rendements maximaux.",
    image: "https://i.ibb.co/kgP0nnmL/Screenshot-20260316-233926-Whats-App.jpg",
    category: "Analyse de Sol",
  },
  {
    id: 2,
    name: "Couveuse Professionnelle AGRIDAOUD",
    description: "Le fleuron de notre ingénierie locale. Cette couveuse robuste intègre un système de retournement automatique des œufs et une gestion intelligente de l'hygrométrie, idéale pour les éleveurs exigeants cherchant la fiabilité.",
    image: "https://i.ibb.co/Qjn46CDR/Screenshot-20260316-233918-Whats-App.jpg",
    category: "Couveuses",
  },
  {
    id: 3,
    name: "Élevage Avicole Moderne",
    description: "Nos infrastructures d'élevage à Mbour utilisent des méthodes durables et respectueuses du bien-être animal. Nous produisons des volailles vigoureuses, nourries sainement pour offrir une qualité exceptionnelle.",
    image: "https://i.ibb.co/ccbhFCCz/breeding-3739221-1280.jpg",
    category: "Aviculture",
  },
  {
    id: 4,
    name: "Couveuse Semi-Automatique",
    description: "L'équilibre parfait entre technologie et accessibilité. Conçue pour les exploitations en pleine croissance, elle offre un contrôle précis tout en restant simple d'utilisation et facile à entretenir.",
    image: "https://i.ibb.co/ccbc6XfX/Screenshot-20260316-233912-Whats-App.jpg",
    category: "Couveuses",
  },
  {
    id: 5,
    name: "Production d'Œufs Frais",
    description: "Récoltés quotidiennement, nos œufs se distinguent par leur fraîcheur et leur richesse nutritionnelle. Issus de poules élevées avec soin, ils répondent aux plus hauts standards de goût et de santé.",
    image: "https://i.ibb.co/RTDFGPFH/IMG-20251130-WA0036-1.jpg",
    category: "Aviculture",
  },
  {
    id: 6,
    name: "Conseil et Expertise",
    description: "Plus qu'un fournisseur, nous sommes votre partenaire. Nos experts vous accompagnent dans l'installation de vos équipements, la gestion de votre cheptel et l'optimisation de votre rentabilité agricole.",
    image: "https://i.ibb.co/gF6rnJg6/image-agrievolution-2023-10-31-17-24-23.jpg",
    category: "Conseil",
  },
];

export default function Products() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="products" className="relative py-32 overflow-hidden">
      {/* Background Image with Green Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.ibb.co/gF6rnJg6/image-agrievolution-2023-10-31-17-24-23.jpg" 
          alt="Products Background" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-agri-green/10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6 text-agri-dark"
          >
            Nos <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-agri-green italic inline-block"
            >
              Produits
            </motion.span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-agri-dark/60 max-w-3xl mx-auto text-xl leading-relaxed"
          >
            Découvrez notre sélection de produits avicoles et nos équipements de pointe fabriqués localement pour votre réussite.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden border border-black/5 shadow-sm hover:shadow-2xl hover:border-agri-green/20 transition-all duration-300 group"
            >
              <div 
                className="relative h-72 overflow-hidden cursor-zoom-in"
                onClick={() => setSelectedImage(product.image)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1.5 rounded-full bg-agri-green text-white text-xs font-bold shadow-lg uppercase tracking-wider">
                    {product.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white transform scale-0 group-hover:scale-100 transition-transform duration-300">
                    <Maximize2 className="w-6 h-6" />
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-display font-bold mb-3 text-agri-dark group-hover:text-agri-green transition-colors">{product.name}</h3>
                <p className="text-agri-dark/60 mb-6 text-lg leading-relaxed">
                  {product.description}
                </p>
                <button className="flex items-center gap-2 text-agri-brown font-bold hover:text-agri-brown/80 transition-all group/btn text-lg">
                  En savoir plus
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
          >
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-[210]"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="w-8 h-8" />
            </motion.button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Full size view"
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
