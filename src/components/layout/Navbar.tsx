import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 glass-nav"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          {/* LOGO UPDATE: Replaced gradient div with your new logo image */}
          <img 
            src="/ami-logo.png" 
            alt="ami logo" 
            className="w-10 h-10 object-contain" 
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <span className="font-serif text-2xl font-medium text-foreground lowercase">ami</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link 
            to="/" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Home
          </Link>
          <Link 
            to="/dashboard" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Dashboard
          </Link>
          <Link 
            to="/agent" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            AI Coach
          </Link>
        </nav>

        <Link to="/auth">
          <Button variant="outline" className="rounded-full px-6 border-primary/20 hover:bg-primary/5">
            Login
          </Button>
        </Link>
      </div>
    </motion.header>
  );
};

export default Navbar;