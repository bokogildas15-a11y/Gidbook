import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Maximize2 } from "lucide-react";

const galleryImages = [
  { url: "https://i.ibb.co/Y4hH5nYM/IMG-0796-copy-1320x880-1.jpg", title: "Ferme AGRIDAOUD" },
  { url: "https://i.ibb.co/60DkWx4P/IMG-0843-copy-1320x880.jpg", title: "Équipement Avicole" },
  { url: "https://i.ibb.co/PG9f7QT2/IMG-0830-copy-1320x880.jpg", title: "Couveuse en Action" },
  { url: "https://i.ibb.co/BVm8rtft/IMG-0802-copy-1320x880.jpg", title: "Production Locale" },
  { url: "https://i.ibb.co/6J8XpsqR/IMG-0831-copy0-1320x786.jpg", title: "Contrôle Qualité" },
  { url: "https://i.ibb.co/ZzxT0YvK/photo-2023-10-25-19-31-44.jpg", title: "Notre Équipe" },
  { url: "https://i.ibb.co/Gv6rRpRN/IMG-20251130-WA0034-1.jpg", title: "Installation" },
  { url: "https://i.ibb.co/qFVhGDJ9/IMG-20251130-WA0035-1.jpg", title: "Maintenance" },
  // New images
  { url: "https://i.ibb.co/kgP0nnmL/Screenshot-20260316-233926-Whats-App.jpg", title: "Couveuse Automatique" },
  { url: "https://i.ibb.co/Qjn46CDR/Screenshot-20260316-233918-Whats-App.jpg", title: "Système de contrôle" },
  { url: "https://i.ibb.co/ccbc6XfX/Screenshot-20260316-233912-Whats-App.jpg", title: "Modèle AGRIDAOUD" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Image with Vibrant Green Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.ibb.co/Y4hH5nYM/IMG-0796-copy-1320x880-1.jpg" 
          alt="Gallery Background" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-agri-green/10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-agri-dark">
            Notre <span className="text-agri-green">Galerie</span>
          </h2>
          <p className="text-agri-dark/60 max-w-2xl mx-auto text-lg">
            Aperçu de nos installations, de nos équipements et de notre quotidien à la ferme.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative group overflow-hidden rounded-2xl bg-white border border-black/5 shadow-sm cursor-zoom-in"
              onClick={() => setSelectedImage(image.url)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-agri-green/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-bold">{image.title}</span>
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
