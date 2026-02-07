import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageSquare, FileHeart, LogOut, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProgressRing from "@/components/dashboard/ProgressRing";
import MoodChart from "@/components/dashboard/MoodChart";
import InsightCard from "@/components/dashboard/InsightCard";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (!user) return;
        const { data } = await supabase.from('profiles').select('*').single();
        if (data) setProfile(data);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserData();
  }, [user]);

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src="/ami-logo.png" alt="ami" className="w-10 h-10 object-contain" />
            <span className="font-serif text-2xl font-medium text-foreground lowercase">ami</span>
          </Link>
          <Button variant="ghost" size="sm" onClick={() => signOut()}>
            <LogOut className="w-4 h-4 mr-2" /> Sign Out
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <h1 className="font-serif text-4xl font-medium mb-2">Welcome back{profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}</h1>
        <p className="text-muted-foreground mb-8">Perspective: {profile?.primary_goal || 'General Wellness'}</p>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-card p-6 flex justify-around">
              <ProgressRing progress={70} label="Steps" value="6,500" color="hsl(var(--primary))" />
              <ProgressRing progress={100} label="BMI Index" value={profile?.bmi || "N/A"} color="hsl(200 80% 50%)" />
              <ProgressRing progress={90} label="Sleep" value="7.2 hrs" color="hsl(280 60% 55%)" />
            </div>
            <MoodChart />
          </div>
          <div className="space-y-6">
            <InsightCard message={profile?.bmi ? `Based on your BMI of ${profile.bmi}, focus on balanced ${profile.diet_type || 'veg'} meals.` : undefined} />
            <Link to="/agent"><Button className="w-full h-14 justify-start gap-4">Talk to AI Coach</Button></Link>
            <Link to="/vault"><Button variant="outline" className="w-full h-14 justify-start gap-4 text-foreground">Update Health Vault</Button></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;