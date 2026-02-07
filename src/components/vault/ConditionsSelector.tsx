import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const defaultConditions = [
  "Diabetes",
  "Hypertension",
  "Asthma",
  "Lactose Intolerant",
  "Gluten Sensitivity",
  "Peanut Allergy",
  "Shellfish Allergy",
  "Heart Condition",
];

interface ConditionsSelectorProps {
  selectedConditions: string[];
  customNotes: string;
  onConditionsChange: (conditions: string[]) => void;
  onNotesChange: (notes: string) => void;
}

const ConditionsSelector = ({
  selectedConditions,
  customNotes,
  onConditionsChange,
  onNotesChange,
}: ConditionsSelectorProps) => {
  const [showOthers, setShowOthers] = useState(selectedConditions.includes("Others"));

  const toggleCondition = (condition: string) => {
    if (condition === "Others") {
      setShowOthers(!showOthers);
      if (!showOthers) {
        onConditionsChange([...selectedConditions, "Others"]);
      } else {
        onConditionsChange(selectedConditions.filter((c) => c !== "Others"));
        onNotesChange("");
      }
      return;
    }

    if (selectedConditions.includes(condition)) {
      onConditionsChange(selectedConditions.filter((c) => c !== condition));
    } else {
      onConditionsChange([...selectedConditions, condition]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card p-6"
    >
      <h3 className="font-serif text-xl font-medium text-foreground mb-4">
        Allergies & Conditions
      </h3>
      <p className="text-sm text-muted-foreground mb-6">
        Select any conditions that apply to you for personalized recommendations.
      </p>

      <div className="flex flex-wrap gap-3 mb-6">
        {defaultConditions.map((condition) => {
          const isSelected = selectedConditions.includes(condition);
          return (
            <motion.button
              key={condition}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleCondition(condition)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-emerald"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              {isSelected && <X className="w-3 h-3 inline mr-1" />}
              {condition}
            </motion.button>
          );
        })}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => toggleCondition("Others")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1 ${
            showOthers
              ? "bg-primary text-primary-foreground shadow-emerald"
              : "bg-secondary text-secondary-foreground hover:bg-accent border-2 border-dashed border-border"
          }`}
        >
          {showOthers ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
          Others
        </motion.button>
      </div>

      <AnimatePresence>
        {showOthers && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Textarea
              placeholder="Please describe any other medical conditions, allergies, or notes your AI coach should know about..."
              value={customNotes}
              onChange={(e) => onNotesChange(e.target.value)}
              className="bg-background/50 min-h-[120px]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ConditionsSelector;
