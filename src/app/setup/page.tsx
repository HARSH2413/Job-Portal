"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, UserSearch, ArrowRight, Sparkles } from "lucide-react";
import Logo from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

// ... (keep imports the same)

export default function RoleSelectionPage() {
  const [role, setRole] = useState<"candidate" | "recruiter" | null>(null);
  const router = useRouter();

  const handleSelection = () => {
    if (role === "candidate") {
      router.push("/dashboard/candidate"); 
    } else {
      router.push("/dashboard/recruiter"); 
    }
  };

  return (
    // Changed bg-slate-950 to bg-background to follow your theme
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-background transition-colors duration-300 px-4">
      
      {/* Dynamic Background Orbs */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-purple-500/10 to-transparent dark:from-blue-900/20 dark:via-purple-900/20" />
      
      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center">
        {/* We removed text-white from Logo inside the component, so it works here automatically */}
        <Logo size="large" className="mb-8" />
        
        <div className="text-center mb-12 space-y-3">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            // Changed text-white to text-foreground
            className="text-4xl md:text-5xl font-bold text-foreground tracking-tight"
          >
            How will you use <span className="text-blue-600">Clasifyd?</span>
          </motion.h1>
          <p className="text-muted-foreground text-lg">Choose your path to get started.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 w-full">
          <RoleCard
            title="I'm a Candidate"
            description="Looking for my next dream job. I want AI to match me with top companies."
            icon={<Briefcase className="h-8 w-8 text-blue-500" />}
            isSelected={role === "candidate"}
            onClick={() => setRole("candidate")}
          />

          <RoleCard
            title="I'm a Recruiter"
            description="Hiring top talent. I want to post jobs and use AI to find the best matches."
            icon={<UserSearch className="h-8 w-8 text-purple-500" />}
            isSelected={role === "recruiter"}
            onClick={() => setRole("recruiter")}
          />
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: role ? 1 : 0 }}
          className="mt-12"
        >
          <Button 
            onClick={handleSelection}
            size="lg" 
            className="h-14 px-12 text-lg rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/20 group"
          >
            Complete Setup <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

function RoleCard({ title, description, icon, isSelected, onClick }: any) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      onClick={onClick}
      // Adjusted card colors for Light/Dark blending
      className={`relative cursor-pointer p-8 rounded-3xl border-2 transition-all duration-300 flex flex-col h-full ${
        isSelected 
          ? "bg-blue-500/5 dark:bg-blue-600/10 border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.15)]" 
          : "bg-card border-border hover:border-blue-300 dark:hover:border-white/20 backdrop-blur-sm"
      }`}
    >
      {isSelected && (
        <div className="absolute top-4 right-4">
          <Sparkles className="h-5 w-5 text-blue-500 animate-pulse" />
        </div>
      )}
      <div className={`p-3 rounded-2xl w-fit mb-6 ${isSelected ? 'bg-blue-500/20' : 'bg-secondary'}`}>
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}