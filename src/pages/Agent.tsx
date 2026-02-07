import { motion } from "framer-motion";
import BackButton from "@/components/layout/BackButton";
import ChatInterface from "@/components/agent/ChatInterface";

const Agent = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <BackButton />
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-primary font-serif text-sm font-semibold">AI</span>
            </div>
            <div>
              <span className="font-medium text-foreground text-sm">AroMi Coach</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Online
              </span>
            </div>
          </motion.div>

          <div className="w-16" /> {/* Spacer for centering */}
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 container mx-auto max-w-3xl">
        <ChatInterface />
      </div>
    </div>
  );
};

export default Agent;
