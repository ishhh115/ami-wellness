import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Brain, Dumbbell, ChevronRight, Home, Building2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const goals = [
  {
    id: "weight-loss",
    title: "Weight Loss",
    icon: Target,
    description: "Sustainable fat loss with balanced nutrition",
    color: "from-orange-500/10 to-yellow-500/10",
  },
  {
    id: "mental-health",
    title: "Mental Health",
    icon: Brain,
    description: "Stress management and emotional wellness",
    color: "from-purple-500/10 to-pink-500/10",
  },
  {
    id: "muscle-gain",
    title: "Muscle Gain",
    icon: Dumbbell,
    description: "Build lean muscle with proper training",
    color: "from-blue-500/10 to-cyan-500/10",
  },
];

// 1. DYNAMIC DATA MAP: This is the "Brain" of your blueprints
const BLUEPRINT_DATA = {
  "weight-loss": {
    home: {
      plan: ["Mon/Wed/Fri: 30-min HIIT", "Tue/Thu: Yoga & mobility", "Sat: Active 10k walk"],
      veg: ["Oats with Almond Milk", "Paneer & Sprout Salad", "Moong Dal & Sabzi"],
      nonVeg: ["Egg White Omelet", "Grilled Chicken Salad", "Baked Fish & Veggies"]
    },
    gym: {
      plan: ["High-Intensity Cardio", "Full Body Circuit Training", "Inclined Treadmill Walks"],
      veg: ["Protein Smoothie", "Quinoa with Tofu", "Lentil Soup"],
      nonVeg: ["Pre-workout Eggs", "Chicken & Brown Rice", "Tuna Steaks"]
    }
  },
  "mental-health": {
    home: {
      plan: ["Daily 15-min Meditation", "Evening Nature Walk", "Digital Detox after 9PM"],
      veg: ["Walnuts & Berries", "Chamomile Tea", "Leafy Green Salads"],
      nonVeg: ["Salmon (Omega-3)", "Greek Yogurt", "Turkey Breast"]
    },
    gym: {
      plan: ["Mindful Yoga Flow", "Low-Intensity Swimming", "Rhythmic Rowing"],
      veg: ["Almond Butter Toast", "Dark Chocolate (70%)", "Banana Smoothie"],
      nonVeg: ["Hard Boiled Eggs", "Steamed Fish", "Chicken Broth"]
    }
  },
  "muscle-gain": {
    home: {
      plan: ["Bodyweight Strength Training", "Resistance Band Rows", "Push-up Variations"],
      veg: ["Soya Chunk Stir-fry", "Whey & Oats", "Peanut Butter Sandwich"],
      nonVeg: ["Whole Eggs & Toast", "Chicken Breast", "Milk & Bananas"]
    },
    gym: {
      plan: ["Heavy Compound Lifts", "Progressive Overload", "Muscle-specific Splits"],
      veg: ["Post-workout Paneer", "Tofu Power Bowl", "Seitan Curry"],
      nonVeg: ["Post-workout Shake", "Lean Beef/Chicken", "Egg Salad"]
    }
  }
};

interface GoalsSectionProps {
  selectedGoal: string | null;
  onGoalChange: (goal: string | null) => void;
  dietType: "veg" | "non-veg"; // 2. New Prop for Diet Preference
}

const GoalsSection = ({ selectedGoal, onGoalChange, dietType }: GoalsSectionProps) => {
  // Get content based on selection
  const activeContent = selectedGoal ? BLUEPRINT_DATA[selectedGoal as keyof typeof BLUEPRINT_DATA] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-6"
    >
      <h3 className="font-serif text-xl font-medium text-foreground mb-4">Your Goals</h3>
      <p className="text-sm text-muted-foreground mb-6">
        Select your primary wellness goal for a personalized blueprint.
      </p>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {goals.map((goal) => {
          const isSelected = selectedGoal === goal.id;
          return (
            <motion.button
              key={goal.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onGoalChange(isSelected ? null : goal.id)}
              className={`relative p-6 rounded-2xl text-left transition-all overflow-hidden ${
                isSelected ? "ring-2 ring-primary shadow-emerald" : "hover:shadow-medium"
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${goal.color}`} />
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  isSelected ? "bg-primary text-primary-foreground" : "bg-secondary"
                }`}>
                  <goal.icon className="w-6 h-6" />
                </div>
                <h4 className="font-medium text-foreground mb-1">{goal.title}</h4>
                <p className="text-sm text-muted-foreground">{goal.description}</p>
                <ChevronRight className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform ${
                  isSelected ? "text-primary rotate-90" : "text-muted-foreground"
                }`} />
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {selectedGoal && activeContent && (
          <motion.div
            key={selectedGoal} // Force re-animation on goal change
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-6 border-t border-border">
              <h4 className="font-serif text-lg font-medium text-foreground mb-4">
                Your Personalized Blueprint ({dietType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'})
              </h4>

              <Tabs defaultValue="home" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="home" className="gap-2">
                    <Home className="w-4 h-4" /> Home Workouts
                  </TabsTrigger>
                  <TabsTrigger value="gym" className="gap-2">
                    <Building2 className="w-4 h-4" /> Gym Workouts
                  </TabsTrigger>
                </TabsList>

                {/* DYNAMIC TABS CONTENT */}
                {['home', 'gym'].map((mode) => (
                  <TabsContent key={mode} value={mode} className="space-y-4">
                    <div className="bg-secondary/50 rounded-xl p-4">
                      <h5 className="font-medium text-foreground mb-2">Weekly Plan</h5>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        {activeContent[mode as 'home' | 'gym'].plan.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-secondary/50 rounded-xl p-4">
                      <h5 className="font-medium text-foreground mb-2">
                        {dietType === 'veg' ? 'Vegetarian' : 'High-Protein'} Diet Plan
                      </h5>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        {(dietType === 'veg' ? activeContent[mode as 'home' | 'gym'].veg : activeContent[mode as 'home' | 'gym'].nonVeg).map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default GoalsSection;