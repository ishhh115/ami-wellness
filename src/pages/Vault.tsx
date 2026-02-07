import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import BackButton from "@/components/layout/BackButton";
import VitalsGrid from "@/components/vault/VitalsGrid";
import GoalsSection from "@/components/vault/GoalsSection";
import { useToast } from "@/hooks/use-toast";
import { Leaf, Bone } from "lucide-react";

const Vault = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [vitals, setVitals] = useState({
    height: "175",
    weight: "70",
    age: "20",
    gender: "",
    dietType: "veg" as "veg" | "non-veg",
  });

  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  const healthMetrics = useMemo(() => {
    const h = parseFloat(vitals.height) / 100;
    const w = parseFloat(vitals.weight);
    if (!h || !w) return null;
    const bmi = (w / (h * h)).toFixed(1);
    const cat = parseFloat(bmi) < 18.5 ? "UNDERWEIGHT" : parseFloat(bmi) < 25 ? "NORMAL" : "OVERWEIGHT";
    return { bmi, cat };
  }, [vitals.height, vitals.weight]);

  const handleSave = async () => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          height_cm: parseFloat(vitals.height),
          weight_kg: parseFloat(vitals.weight),
          age: parseInt(vitals.age),
          gender: vitals.gender,
          bmi: healthMetrics ? parseFloat(healthMetrics.bmi) : null,
          primary_goal: selectedGoal,
          diet_type: vitals.dietType 
        })
        .eq('id', user?.id);

      if (error) throw error;
      toast({ title: "ami Updated", description: "Your wellness profile is now live!" });
      navigate("/dashboard");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Update Failed", description: error.message });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-12">
      <div className="container mx-auto px-6 py-8">
        <BackButton />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 mb-12">
          <h1 className="font-serif text-4xl font-medium mb-4 text-foreground">Health Vault</h1>
          <p className="text-muted-foreground text-lg">
            Calculated Perspective: <span className="text-primary font-bold">{healthMetrics?.cat} (BMI: {healthMetrics?.bmi})</span>
          </p>
        </motion.div>

        <div className="space-y-12 max-w-4xl">
          <VitalsGrid vitals={vitals} onUpdate={setVitals} />
          
          <div className="glass-card p-6">
            <h3 className="font-serif text-xl font-medium text-foreground mb-4">Dietary Preference</h3>
            <div className="flex gap-4">
              <Button 
                variant={vitals.dietType === 'veg' ? 'default' : 'outline'}
                onClick={() => setVitals({...vitals, dietType: 'veg'})}
                className="flex-1 h-12 gap-2"
              >
                <Leaf className="w-4 h-4" /> Vegetarian
              </Button>
              <Button 
                variant={vitals.dietType === 'non-veg' ? 'default' : 'outline'}
                onClick={() => setVitals({...vitals, dietType: 'non-veg'})}
                className="flex-1 h-12 gap-2"
              >
                <Bone className="w-4 h-4" /> Non-Vegetarian
              </Button>
            </div>
          </div>
          
          <GoalsSection selectedGoal={selectedGoal} onGoalChange={setSelectedGoal} dietType={vitals.dietType} />

          <div className="flex justify-end">
            <Button onClick={handleSave} size="lg" className="rounded-full px-12 shadow-emerald">
              Save & Continue
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vault;