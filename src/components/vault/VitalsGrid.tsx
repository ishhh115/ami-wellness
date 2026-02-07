import { motion } from "framer-motion";
import { Ruler, Weight, Calendar, Users } from "lucide-react";

interface VitalsGridProps {
  vitals: { height: string; weight: string; age: string; gender: string; bloodGroup: string };
  onUpdate: (vitals: any) => void;
}

const VitalsGrid = ({ vitals, onUpdate }: VitalsGridProps) => {
  const inputs = [
    { label: "Height (cm)", icon: Ruler, key: "height", placeholder: "175" },
    { label: "Weight (kg)", icon: Weight, key: "weight", placeholder: "70" },
    { label: "Age", icon: Calendar, key: "age", placeholder: "20" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {inputs.map((item) => (
        <div key={item.key} className="glass-card p-4 space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground">
            <item.icon className="w-4 h-4" />
            <label className="text-sm font-medium">{item.label}</label>
          </div>
          <input
            type="number"
            value={vitals[item.key as keyof typeof vitals]}
            onChange={(e) => onUpdate({ ...vitals, [item.key]: e.target.value })}
            className="w-full bg-transparent border-b border-border py-1 focus:outline-none focus:border-primary transition-colors"
            placeholder={item.placeholder}
          />
        </div>
      ))}

      <div className="glass-card p-4 space-y-2">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="w-4 h-4" />
          <label className="text-sm font-medium">Gender</label>
        </div>
        <select
          value={vitals.gender}
          onChange={(e) => onUpdate({ ...vitals, gender: e.target.value })}
          className="w-full bg-transparent border-b border-border py-1 focus:outline-none focus:border-primary transition-colors"
        >
          <option value="">Select</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>
    </div>
  );
};

export default VitalsGrid;