import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import BentoGrid from "@/components/home/BentoGrid";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <BentoGrid />
      
      {/* Footer - Updated for ami branding */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <img 
              src="/ami-logo.png" 
              alt="ami logo" 
              className="w-8 h-8 object-contain" 
            />
            <span className="font-serif text-2xl font-medium text-foreground lowercase">ami</span>
          </div>
          <p className="text-muted-foreground text-sm">
            © 2026 ami. Wellness reimagined.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;