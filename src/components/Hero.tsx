import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";

const backgroundImages = [
  "https://i.ibb.co/ccbhFCCz/breeding-3739221-1280.jpg",
  "https://i.ibb.co/RTDFGPFH/IMG-20251130-WA0036-1.jpg",
  "https://i.ibb.co/gF6rnJg6/image-agrievolution-2023-10-31-17-24-23.jpg"
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => {
        let nextIndex = Math.floor(Math.random() * backgroundImages.length);
        // Ensure we don't pick the same image twice in a row if possible
        if (backgroundImages.length > 1) {
          while (nextIndex === prevIndex) {
            nextIndex = Math.floor(Math.random() * backgroundImages.length);
          }
        }
        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 md:pt-40">
      {/* Dynamic Background Carousel */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={backgroundImages[currentImageIndex]}
            src={backgroundImages[currentImageIndex]}
            alt="AGRIDAOUD Background"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.4, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-agri-green/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-agri-green/40 via-agri-dark/20 to-agri-dark/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: [0, -10, 0]
          }}
          transition={{ 
            duration: 0.5,
            y: {
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
          className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl relative overflow-hidden border-4 border-agri-brown"
        >
          <img 
            src="https://i.ibb.co/nqyD48r8/IMG-20251130-WA0039-1.jpg" 
            alt="AGRIDAOUD Logo" 
            className="w-full h-full object-contain p-1"
            referrerPolicy="no-referrer"
          />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-agri-green/10 rounded-full blur-xl"
          />
        </motion.div>

        <div className="text-lg md:text-2xl font-medium tracking-wide mb-4 flex flex-wrap items-baseline justify-center gap-x-3">
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 0.9, x: 0 }}
            transition={{ duration: 0.6 }}
            className="italic font-serif"
          >
            Bienvenue chez
          </motion.span>
          <div className="flex overflow-hidden">
            {"AGRIDAOUD".split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.2 + index * 0.05,
                  ease: [0.33, 1, 0.68, 1]
                }}
                className="font-bold uppercase tracking-[0.2em] inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-7xl font-display font-bold tracking-tight mb-8 leading-[1.1]"
        >
          Consultant agricole élevage <br />
          et vente de produits avicoles.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-3xl mx-auto text-lg md:text-xl text-white/95 mb-12 leading-relaxed font-medium"
        >
          AGRIDAOUD est une entreprise ambitieuse qui fournit divers services agricoles 
          pour créer de la richesse et relever les défis alimentaires en Afrique. 
          Nous croyons en une approche moderne de l'agriculture qui intègre la technologie, 
          l'innovation et la durabilité pour encourager la croissance des secteurs agricole et avicole.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex justify-center"
        >
          <button className="btn-primary group py-5 px-10 text-lg">
            <div className="bg-white rounded-full p-1 group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-5 h-5 text-agri-brown" />
            </div>
            Découvrez nos services
          </button>
        </motion.div>
      </div>
    </section>
  );
}
