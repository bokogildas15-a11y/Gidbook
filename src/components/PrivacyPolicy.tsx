import { motion } from "motion/react";
import { ArrowLeft, Shield, Lock, Eye, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-agri-green font-bold hover:text-agri-green/80 transition-all mb-12 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
            Retour à l'accueil
          </Link>

          <h1 className="text-4xl md:text-6xl font-display font-bold mb-8 text-agri-dark">
            Politique de <span className="text-agri-green italic">Confidentialité</span>
          </h1>

          <div className="prose prose-lg max-w-none text-agri-dark/70 space-y-12">
            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-agri-green/10 rounded-xl flex items-center justify-center text-agri-green">
                  <Shield className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-display font-bold text-agri-dark m-0">Introduction</h2>
              </div>
              <p>
                Chez AGRIDAOUD, nous accordons une importance capitale à la protection de vos données personnelles. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations lorsque vous visitez notre site web.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-agri-green/10 rounded-xl flex items-center justify-center text-agri-green">
                  <FileText className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-display font-bold text-agri-dark m-0">Collecte des Données</h2>
              </div>
              <p>
                Nous ne collectons que les informations que vous choisissez de nous fournir volontairement, notamment via nos formulaires de contact ou par email. Ces informations peuvent inclure votre nom, votre adresse email et votre numéro de téléphone.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-agri-green/10 rounded-xl flex items-center justify-center text-agri-green">
                  <Eye className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-display font-bold text-agri-dark m-0">Utilisation des Données</h2>
              </div>
              <p>
                Vos données sont exclusivement utilisées pour répondre à vos demandes de renseignements, traiter vos commandes de couveuses ou de produits avicoles, et vous fournir nos services de conseil agricole. Nous ne vendons ni ne louons vos informations à des tiers.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-agri-green/10 rounded-xl flex items-center justify-center text-agri-green">
                  <Lock className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-display font-bold text-agri-dark m-0">Sécurité</h2>
              </div>
              <p>
                Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données contre tout accès non autorisé, modification, divulgation ou destruction. Notre site utilise des protocoles de sécurité standards pour garantir la confidentialité de vos échanges.
              </p>
            </section>

            <section className="bg-agri-green/5 p-8 rounded-3xl border border-agri-green/10">
              <h2 className="text-2xl font-display font-bold text-agri-dark mb-4 m-0">Contact</h2>
              <p className="m-0">
                Pour toute question concernant notre politique de confidentialité, vous pouvez nous contacter à l'adresse suivante : <br />
                <a href="mailto:Agridaouduniver@gmail.com" className="text-agri-green font-bold hover:underline">Agridaouduniver@gmail.com</a>
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
