import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Activity, Heart, TrendingUp } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-warm opacity-50" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full bg-accent/20 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6"
            >
              AI-Powered Wellness
            </motion.span>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-foreground leading-tight mb-6">
              Wellness,{" "}
              <span className="text-primary">Adapted</span>{" "}
              to You.
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Experience personalized health coaching powered by advanced AI. 
              Track your journey, unlock insights, and transform your wellbeing 
              with AroMi's adaptive intelligence.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/auth">
                <Button size="lg" className="rounded-full px-8 shadow-emerald">
                  Start Your Journey
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                size="lg" 
                className="rounded-full px-8"
              >
                Learn More
              </Button>
            </div>
          </motion.div>

          {/* Right: Floating Health Score Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card p-8 w-80"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-medium text-muted-foreground">Live Health Score</span>
                <span className="flex items-center gap-1 text-xs text-primary">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Live
                </span>
              </div>

              {/* Circular Progress */}
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg className="w-full h-full progress-ring">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="hsl(var(--accent))"
                    strokeWidth="8"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="440"
                    strokeDashoffset="88"
                    className="progress-ring-circle"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-serif text-4xl font-semibold text-foreground">87</span>
                  <span className="text-xs text-muted-foreground">Excellent</span>
                </div>
              </div>

              {/* Mini Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <Activity className="w-5 h-5 mx-auto mb-1 text-primary" />
                  <span className="text-xs text-muted-foreground">8.2k</span>
                </div>
                <div className="text-center">
                  <Heart className="w-5 h-5 mx-auto mb-1 text-primary" />
                  <span className="text-xs text-muted-foreground">72 bpm</span>
                </div>
                <div className="text-center">
                  <TrendingUp className="w-5 h-5 mx-auto mb-1 text-primary" />
                  <span className="text-xs text-muted-foreground">+12%</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
