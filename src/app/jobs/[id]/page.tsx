"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Clock, DollarSign, Briefcase, CheckCircle2, Share2 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

// Mock Data (In real life, we fetch this from Python Backend using the ID)
const JOB_DETAILS = {
  id: "1",
  title: "Senior Full Stack Engineer",
  company: "Clasifyd AI",
  location: "Remote",
  type: "Full-time",
  salary: "$120k - $150k",
  posted: "2 days ago",
  description: `
    We are looking for an experienced Full Stack Engineer to join our core team. 
    You will be responsible for building scalable microservices in Python and responsive UIs in React.
    
    You should be passionate about AI, clean code, and system design.
  `,
  responsibilities: [
    "Design and implement RESTful APIs using FastAPI.",
    "Build interactive frontends with Next.js and Tailwind CSS.",
    "Optimize database queries for PostgreSQL and Redis.",
    "Collaborate with AI researchers to integrate ML models.",
  ],
  requirements: [
    "5+ years of experience in Software Engineering.",
    "Strong proficiency in Python and JavaScript/TypeScript.",
    "Experience with Docker, Kubernetes, and AWS.",
    "Knowledge of Vector Databases is a plus.",
  ],
  benefits: [
    "Competitive Salary & Equity",
    "Remote-first culture",
    "Health & Dental Insurance",
    "Unlimited PTO",
  ]
};

export default function JobDetailsPage() {
  const params = useParams();
  
  // In a real app, use: const { data: job } = useQuery(['job', params.id], fetchJob);
  const job = JOB_DETAILS; 

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black/20 pb-20">
      
      {/* 1. Header Section */}
      <div className="bg-white dark:bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <Link href="/jobs" className="inline-flex items-center text-sm text-muted-foreground hover:text-blue-600 mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Jobs
          </Link>
          
          <div className="flex flex-col md:flex-row justify-between items-start gap-6">
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-bold text-2xl">
                {job.company.substring(0, 1)}
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                  {job.title}
                </h1>
                <div className="flex items-center gap-2 mt-2 text-lg font-medium text-blue-600">
                  <Briefcase className="h-5 w-5" /> {job.company}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" size="lg" className="gap-2">
                <Share2 className="h-4 w-4" /> Share
              </Button>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
                Apply Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Content Grid */}
      <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        
        {/* LEFT COLUMN (Details) */}
        <div className="md:col-span-2 space-y-8">
          
          {/* Description */}
          <section className="bg-white dark:bg-card p-6 rounded-xl border shadow-sm">
            <h3 className="text-xl font-bold mb-4">About the Role</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {job.description}
            </p>
          </section>

          {/* Responsibilities */}
          <section className="bg-white dark:bg-card p-6 rounded-xl border shadow-sm">
            <h3 className="text-xl font-bold mb-4">Key Responsibilities</h3>
            <ul className="space-y-3">
              {job.responsibilities.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-gray-600 dark:text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Requirements */}
          <section className="bg-white dark:bg-card p-6 rounded-xl border shadow-sm">
            <h3 className="text-xl font-bold mb-4">Requirements</h3>
            <ul className="space-y-3">
              {job.requirements.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 shrink-0" />
                  <span className="text-gray-600 dark:text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </section>

        </div>

        {/* RIGHT COLUMN (Summary Card) */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-card p-6 rounded-xl border shadow-sm sticky top-24">
            <h3 className="font-semibold text-lg mb-6">Job Overview</h3>
            
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600">
                  <DollarSign className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Salary</p>
                  <p className="font-medium">{job.salary}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{job.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p className="font-medium">{job.type}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-orange-600">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Posted</p>
                  <p className="font-medium">{job.posted}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t">
              <h4 className="font-medium mb-3">Job Tags</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Python</Badge>
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">AWS</Badge>
              </div>
            </div>

            <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 h-12 text-lg">
              Apply Now
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}