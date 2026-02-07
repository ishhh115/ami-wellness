import { motion } from "framer-motion";
import { Brain, Shield, Utensils, Heart } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Adaptive AI Coaching",
    description: "Intelligent guidance that learns your patterns and evolves with your journey.",
    className: "bento-item-lg",
    gradient: "from-primary/10 to-accent/20",
  },
  {
    icon: Shield,
    title: "Health Vault",
    description: "Medical-grade privacy for your sensitive health data.",
    className: "",
    gradient: "from-accent/20 to-secondary",
  },
  {
    icon: Utensils,
    title: "Dynamic Nutrition",
    description: "Personalized meal plans that adapt to your location—home or gym.",
    className: "bento-item-wide",
    gradient: "from-secondary to-accent/10",
  },
  {
    icon: Heart,
    title: "Mental Health Insights",
    description: "Track mood patterns and receive compassionate AI support.",
    className: "",
    gradient: "from-primary/5 to-accent/15",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const BentoGrid = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-4">
            Everything You Need
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive wellness ecosystem designed for the modern individual.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bento-grid"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`glass-card p-6 md:p-8 group cursor-pointer hover:shadow-emerald transition-all duration-300 ${feature.className}`}
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="font-serif text-xl md:text-2xl font-medium text-foreground mb-2">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BentoGrid;
