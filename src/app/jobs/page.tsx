"use client";

import JobCard from "@/components/jobs/JobCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal } from "lucide-react";
import { Job } from "@/types";

// --- MOCK DATA (Temporary until Backend is ready) ---
const MOCK_JOBS: Job[] = [
  {
    id: "1",
    title: "Senior Full Stack Engineer",
    company: "TechFlow AI",
    location: "Remote",
    salary_range: "$120k - $150k",
    type: "Full-time",
    description: "Building the future of AI...",
    posted_at: "2 days ago",
    skills: ["React", "Python", "AWS"]
  },
  {
    id: "2",
    title: "Python Backend Developer",
    company: "DataCorp",
    location: "New York, NY",
    salary_range: "$100k - $130k",
    type: "Contract",
    description: "High scale data processing...",
    posted_at: "4 hours ago",
    skills: ["FastAPI", "PostgreSQL", "Redis"]
  },
  {
    id: "3",
    title: "AI Research Scientist",
    company: "FutureScale",
    location: "San Francisco, CA",
    salary_range: "$160k - $200k",
    type: "Full-time",
    description: "LLM training and fine-tuning...",
    posted_at: "Just now",
    skills: ["PyTorch", "Transformers", "CUDA"]
  },
  {
    id: "4",
    title: "Frontend Architect",
    company: "Creative Studio",
    location: "London, UK",
    salary_range: "£80k - £110k",
    type: "Full-time",
    description: "Leading the frontend team...",
    posted_at: "1 day ago",
    skills: ["Next.js", "TypeScript", "Tailwind"]
  },
  {
    id: "5",
    title: "DevOps Engineer",
    company: "CloudSystems",
    location: "Remote",
    salary_range: "$110k - $140k",
    type: "Full-time",
    description: "Managing K8s clusters...",
    posted_at: "3 days ago",
    skills: ["Kubernetes", "Docker", "Terraform"]
  },
  {
    id: "6",
    title: "Product Designer",
    company: "PixelPerfect",
    location: "Berlin, DE",
    salary_range: "€60k - €80k",
    type: "Full-time",
    description: "Designing user interfaces...",
    posted_at: "5 days ago",
    skills: ["Figma", "UI/UX", "Prototyping"]
  }
];

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black/20 pb-20">
      
      {/* 1. Page Header (Gradient Background) */}
      <div className="bg-white dark:bg-background border-b py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">
            Find Your <span className="text-blue-600">Next Role</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mb-8">
            Browse thousands of active job postings. Our AI matches you with companies that fit your skills perfectly.
          </p>

          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-3 max-w-3xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input 
                placeholder="Search by title, skill, or company..." 
                className="pl-10 h-12 text-lg shadow-sm"
              />
            </div>
            <div className="relative w-full md:w-48">
              <Input 
                placeholder="Location" 
                className="h-12 shadow-sm" 
              />
            </div>
            <Button size="lg" className="h-12 px-8 bg-blue-600 hover:bg-blue-700 shadow-md">
              Search
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-4 shadow-sm">
              <SlidersHorizontal className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* 2. Job Grid */}
      <div className="container mx-auto px-4 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Latest Opportunities</h2>
          <span className="text-sm text-muted-foreground">Showing {MOCK_JOBS.length} jobs</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_JOBS.map((job, index) => (
            <JobCard key={job.id} job={job} index={index} />
          ))}
        </div>
        
        {/* Load More (Placeholder) */}
        <div className="mt-12 flex justify-center">
          <Button variant="secondary" size="lg" className="px-8">Load More Jobs</Button>
        </div>
      </div>
    </div>
  );
}