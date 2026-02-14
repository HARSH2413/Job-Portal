"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Mail, Chrome, Linkedin, UserPlus, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full max-w-sm mx-auto space-y-6"
    >
      {/* Header Section */}
      <div className="text-center space-y-2">
        <div className="mx-auto w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mb-4 border border-blue-500/20">
          <UserPlus className="h-6 w-6 text-blue-500" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
        <p className="text-sm text-muted-foreground italic">
          Join <span className="text-blue-500 font-semibold">Clasifyd</span> and start your AI-powered career journey.
        </p>
      </div>

      <div className="grid gap-4">
        {/* Social Registration */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="bg-background border-border text-foreground hover:bg-accent transition-all">
            <Chrome className="mr-2 h-4 w-4" /> Google
          </Button>
          <Button variant="outline" className="bg-background border-border text-foreground hover:bg-accent transition-all">
            <Linkedin className="mr-2 h-4 w-4 fill-[#0077B5] text-[#0077B5]" /> LinkedIn
          </Button>
        </div>

        {/* Separator */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-border"></div>
          <span className="flex-shrink mx-4 text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
            Registration Magic Link
          </span>
          <div className="flex-grow border-t border-border"></div>
        </div>

        {/* Magic Link Form */}
        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground ml-1 text-sm font-medium">Email Address</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="name@example.com" 
              className="bg-background/50 border-border text-foreground h-11 focus:ring-2 focus:ring-blue-500 transition-all" 
              required 
            />
          </div>
          <Button 
            className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 font-semibold group"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4 group-hover:animate-pulse" />
            )}
            Join Clasifyd
          </Button>
        </form>
      </div>

      {/* Footer Link */}
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link 
          href="/login" 
          className="underline underline-offset-4 font-medium text-foreground hover:text-blue-500 transition-colors"
        >
          Sign In
        </Link>
      </p>
    </motion.div>
  );
}