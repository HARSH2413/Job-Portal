"use client";

import Logo from "@/components/shared/Logo";
import { motion } from "framer-motion";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-slate-950">
      
      {/* --- 1. THE UNIFIED BACKGROUND (Covers Everything) --- */}
      
      {/* Deep Base Layer */}
      <div className="absolute inset-0 bg-slate-950" />

      {/* Animated Aurora Gradient (Blue/Purple) */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 via-purple-900/30 to-slate-900/10" />
      
      {/* Moving Orb 1 (Top Left) */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3], 
          x: [-50, 50, -50],
          y: [-50, 50, -50]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 w-[800px] h-[800px] bg-blue-600/30 rounded-full blur-[120px]" 
      />

      {/* Moving Orb 2 (Bottom Right) */}
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1], 
          opacity: [0.3, 0.5, 0.3],
          x: [50, -50, 50],
          y: [50, -50, 50]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[120px]" 
      />

      {/* Grid Pattern (Subtle Tech Feel) */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 bg-center" />


      {/* --- 2. THE GLASS CONTENT CARD --- */}
      <div className="relative z-10 w-full max-w-5xl grid lg:grid-cols-2 gap-8 p-4 items-center">
        
        {/* LEFT SIDE: Text (Floating on Background) */}
        <div className="hidden lg:flex flex-col justify-center space-y-6 text-white p-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Logo size="large" className="drop-shadow-lg mb-6" />
            
            <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
              Hiring, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Reimagined.
              </span>
            </h1>
            
            <p className="mt-6 text-lg text-blue-100/80 leading-relaxed max-w-md">
              Experience the first job platform where AI doesn't just scan resumes—it understands potential.
            </p>

            <div className="mt-8 flex items-center gap-4 text-sm text-blue-200/60 font-medium">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className={`h-8 w-8 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs`}>
                     User
                  </div>
                ))}
              </div>
              <p>Joined by 10,000+ top candidates</p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT SIDE: The Form (Glass Card) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md mx-auto"
        >
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-8 dark:bg-black/40">
            {/* Note: The 'children' here is your Login/Register form. 
              Since the form usually has a white background, we need to make sure 
              the form components are transparent or styled to fit this dark theme.
            */}
            <div className="bg-transparent"> 
              {children}
            </div>
          </div>
          
          <div className="mt-6 text-center text-xs text-slate-500">
             &copy; 2026 Clasifyd AI. Secure & Verified.
          </div>
        </motion.div>

      </div>
    </div>
  );
}