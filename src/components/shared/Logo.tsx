"use client";

import React from "react";

export default function Logo({ className = "", size = "default" }: { className?: string, size?: "small" | "default" | "large" }) {
  const dimension = size === "small" ? "h-6 w-6" : size === "large" ? "h-12 w-12" : "h-8 w-8";
  const textSize = size === "small" ? "text-lg" : size === "large" ? "text-4xl" : "text-xl";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* The Icon Box - Always Blue/Purple Gradient */}
      <div className={`${dimension} bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white shadow-md shrink-0`}>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="w-2/3 h-2/3"
        >
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      </div>
      
      {/* DYNAMIC TEXT COLOR: Slate-900 for Light Mode, White for Dark Mode */}
      <span className={`font-bold tracking-tight ${textSize} text-slate-900 dark:text-white transition-colors duration-300`}>
        Clasifyd<span className="text-blue-600">.</span>
      </span>
    </div>
  );
}