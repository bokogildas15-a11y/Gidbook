import { motion } from "motion/react";
import { Zap, Shield, Bird, Lightbulb, Settings, Users } from "lucide-react";

const features = [
  {
    title: "Conseil Agricole",
    description: "Expertise et accompagnement personnalisé pour optimiser vos rendements et votre rentabilité.",
    icon: Lightbulb,
    color: "text-yellow-400",
  },
  {
    title: "Élevage Avicole",
    description: "Production et élevage de volailles de qualité supérieure, respectant les normes sanitaires.",
    icon: Bird,
    color: "text-emerald-400",
  },
  {
    title: "Vente de Produits Avicoles",
    description: "Large gamme de produits issus de notre élevage : œufs, poulets et produits dérivés.",
    icon: Users,
    color: "text-blue-400",
  },
  {
    title: "Fabrication de Couveuses",
    description: "Conception et fabrication de couveuses automatiques et semi-automatiques haute performance.",
    icon: Settings,
    color: "text-orange-400",
  },
  {
    title: "Innovation Technique",
    description: "Utilisation de technologies modernes pour améliorer les processus de production agricole.",
    icon: Zap,
    color: "text-purple-400",
  },
  {
    title: "Accompagnement Durable",
    description: "Engagement pour une agriculture responsable et durable au Bénin et au Sénégal.",
    icon: Shield,
    color: "text-green-400",
  },
];

export default function Features() {
  return (
    <section id="services" className="relative py-32 overflow-hidden bg-transparent">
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
              Expertises
            </motion.span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-agri-dark/60 max-w-3xl mx-auto text-xl leading-relaxed"
          >
            Découvrez nos solutions spécialisées pour booster votre activité agricole et avicole avec une expertise de pointe.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/40 backdrop-blur-md p-8 rounded-3xl border border-agri-green/10 shadow-sm hover:shadow-2xl hover:bg-white/60 hover:border-agri-green/20 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-agri-green/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-agri-green group-hover:rotate-6 transition-all duration-300">
                <feature.icon className={`w-8 h-8 ${feature.color} group-hover:text-white transition-colors`} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 text-agri-dark group-hover:text-agri-green transition-colors">{feature.title}</h3>
              <p className="text-agri-dark/60 leading-relaxed text-lg">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
