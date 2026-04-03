import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Products from "./components/Products";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import PrivacyPolicy from "./components/PrivacyPolicy";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-agri-green z-[100] origin-left shadow-[0_0_10px_rgba(118,184,42,0.5)]"
        style={{ scaleX }}
      />
      <main>
        <Hero />
        <Features />
        <Products />
        <Gallery />
        
        {/* Contact CTA Section */}
        <section id="contact" className="relative py-24 overflow-hidden">
          {/* Background Image with Vibrant Green Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://i.ibb.co/gF6rnJg6/image-agrievolution-2023-10-31-17-24-23.jpg" 
              alt="Contact Background" 
              className="w-full h-full object-cover opacity-20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-agri-green/10" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-agri-green/90 backdrop-blur-sm rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl border border-white/20"
            >
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 90, 0]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48" 
              />
              <motion.div 
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [0, -90, 0]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-0 left-0 w-96 h-96 bg-agri-brown/10 rounded-full blur-3xl -ml-48 -mb-48" 
              />
              
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 text-white leading-tight">
                  Prêt à booster votre <br />
                  <span className="text-agri-dark">production agricole ?</span>
                </h2>
                <p className="text-white/90 text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
                  Discutons de vos besoins en conseil, élevage ou couveuses. 
                  Notre équipe d'experts est à votre écoute à Mbour et partout en Afrique.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <motion.a 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="mailto:Agridaouduniver@gmail.com"
                    className="w-full sm:w-auto bg-white text-agri-green hover:bg-emerald-50 px-12 py-5 rounded-full font-bold transition-all shadow-xl text-lg"
                  >
                    Envoyer un Email
                  </motion.a>
                  <motion.a 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="tel:+221772791369"
                    className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 px-12 py-5 rounded-full font-bold transition-all text-lg"
                  >
                    Appeler le +221 77 279 13 69
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
        </Routes>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}
