"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { MapPin, Clock, DollarSign, Briefcase, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Job } from "@/types"; // We defined this earlier

interface JobCardProps {
  job: Job;
  index: number; // For staggered animation
}

export default function JobCard({ job, index }: JobCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300 border-l-4 border-l-transparent hover:border-l-blue-600 dark:hover:border-l-blue-500 group">
        
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg group-hover:text-blue-600 transition-colors line-clamp-1">
                {job.title}
              </h3>
              <p className="text-sm font-medium text-muted-foreground flex items-center gap-1 mt-1">
                <Briefcase className="h-3 w-3" /> {job.company}
              </p>
            </div>
            {/* Placeholder for Company Logo or Initials */}
            <div className="h-10 w-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 font-bold text-xs">
              {job.company.substring(0, 2).toUpperCase()}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 pb-3">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary" className="font-normal">
              {job.type}
            </Badge>
            <Badge variant="outline" className="font-normal border-blue-200 text-blue-700 dark:text-blue-300 dark:border-blue-800">
              {job.salary_range}
            </Badge>
          </div>
          
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gray-400" /> 
              {job.location}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gray-400" /> 
              Posted {job.posted_at}
            </div>
          </div>
        </CardContent>

        <CardFooter className="pt-2 flex gap-3 border-t bg-slate-50/50 dark:bg-slate-900/20 p-4">
          <Link href={`/jobs/${job.id}`} className="w-full">
            <Button className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition-colors">
              View Details
            </Button>
          </Link>
          
          {/* AI Feature Placeholder */}
          <Button variant="ghost" size="icon" className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20" title="Check AI Match">
            <Sparkles className="h-5 w-5" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}