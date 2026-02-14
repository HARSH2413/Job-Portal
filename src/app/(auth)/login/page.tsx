"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogIn, Chrome, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-sm mx-auto space-y-6"
    >
      {/* Header Section */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-foreground flex items-center justify-center gap-2">
          Welcome back <LogIn className="h-5 w-5 text-blue-500" />
        </h1>
        <p className="text-sm text-muted-foreground">Sign in to access your dashboard.</p>
      </div>

      <div className="grid gap-4">
        {/* Social Buttons */}
        <Button 
          variant="outline" 
          className="w-full bg-background hover:bg-accent text-foreground border-border shadow-sm"
        >
          <Chrome className="mr-2 h-4 w-4" /> Continue with Google
        </Button>
        
        <Button 
          variant="outline" 
          className="w-full bg-background hover:bg-accent text-foreground border-border shadow-sm"
        >
          <Linkedin className="mr-2 h-4 w-4 fill-[#0077B5] text-[#0077B5]" /> Continue with LinkedIn
        </Button>

        {/* Separator */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-border"></div>
          <span className="flex-shrink mx-4 text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
            Or email link
          </span>
          <div className="flex-grow border-t border-border"></div>
        </div>

        {/* Magic Link Form */}
        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-foreground ml-1">
              Email Address
            </Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="name@example.com" 
              className="bg-background/50 border-border text-foreground focus:ring-2 focus:ring-blue-500 transition-all h-11" 
              required 
            />
          </div>
          
          <Button 
            variant="default" 
            className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20"
          >
            <Mail className="mr-2 h-4 w-4" /> Send Login Link
          </Button>
        </form>
      </div>

      {/* Footer Link */}
      <p className="text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <Link 
          href="/register" 
          className="underline underline-offset-4 font-medium text-foreground hover:text-blue-500 transition-colors"
        >
          Sign Up Free
        </Link>
      </p>
    </motion.div>
  );
}