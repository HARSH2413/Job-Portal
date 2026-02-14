"use client";

import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { 
  Briefcase, Users, Plus, Search, Building2, 
  CheckCircle, AlertTriangle, Loader2, MoreHorizontal 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

// Initialize Supabase
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function RecruiterDashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [company, setCompany] = useState<any>(null);
  const [jobs, setJobs] = useState<any[]>([]);
  
  // Hardcoded ID for dev (In real app, use auth.uid())
  const USER_ID = "bc248254-4ac7-42a6-aff1-25279827412b";

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Get Recruiter's Company ID
        const { data: profile } = await supabase
          .from("profiles")
          .select("company_id")
          .eq("id", USER_ID)
          .single();

        if (profile?.company_id) {
          // 2. Get Company Details
          const { data: companyData } = await supabase
            .from("companies")
            .select("*")
            .eq("id", profile.company_id)
            .single();
          
          setCompany(companyData);

          // 3. Get Active Jobs (Placeholder for now)
          // const { data: jobsData } = await supabase.from("jobs").select("*").eq("recruiter_id", USER_ID);
          // setJobs(jobsData || []);
        }
      } catch (error) {
        console.error("Error fetching dashboard:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-blue-600" /></div>;

  return (
    <div className="min-h-screen bg-gray-50/50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Recruiter Dashboard</h1>
            <p className="text-gray-500 mt-1">Manage your job postings and candidates.</p>
          </div>
          
          {/* Post Job Button (Disabled if not verified) */}
          <Link href={company?.is_verified ? "/recruiter/post-job" : "#"}>
            <Button 
              className={`shadow-md ${company?.is_verified ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300 cursor-not-allowed'}`}
              disabled={!company?.is_verified}
            >
              <Plus className="w-4 h-4 mr-2" /> Post New Job
            </Button>
          </Link>
        </div>

        {/* VERIFICATION STATUS BANNER */}
        {company && !company.is_verified ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-center gap-4 text-yellow-800">
             <AlertTriangle className="w-6 h-6 shrink-0" />
             <div>
               <h3 className="font-semibold">Verification Pending</h3>
               <p className="text-sm opacity-90">Your company <strong>{company.name}</strong> is currently under review. You cannot post jobs until verified.</p>
             </div>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-4 text-green-800">
             <CheckCircle className="w-6 h-6 shrink-0" />
             <div>
               <h3 className="font-semibold">Verified Company</h3>
               <p className="text-sm opacity-90">You are posting as <strong>{company?.name}</strong>. Your job listings will be live immediately.</p>
             </div>
          </div>
        )}

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-gray-500 font-medium text-sm">Active Jobs</h3>
               <Briefcase className="w-5 h-5 text-blue-600" />
             </div>
             <p className="text-3xl font-bold text-gray-900">{jobs.length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-gray-500 font-medium text-sm">Total Applicants</h3>
               <Users className="w-5 h-5 text-purple-600" />
             </div>
             <p className="text-3xl font-bold text-gray-900">0</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-gray-500 font-medium text-sm">Company Profile</h3>
               <Building2 className="w-5 h-5 text-gray-400" />
             </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium text-gray-700">Active</span>
             </div>
          </div>
        </div>

        {/* JOBS LIST */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-900">Recent Job Postings</h3>
            <div className="relative w-64">
               <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
               <Input placeholder="Search jobs..." className="pl-9 h-9" />
            </div>
          </div>

          {jobs.length === 0 ? (
            <div className="text-center py-16">
               <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Briefcase className="w-8 h-8 text-gray-300" />
               </div>
               <h3 className="text-lg font-medium text-gray-900">No jobs posted yet</h3>
               <p className="text-gray-500 mb-6 max-w-sm mx-auto">Create your first job posting to start finding the perfect candidates.</p>
               {company?.is_verified && (
                 <Link href="/recruiter/post-job">
                   <Button variant="outline">Create First Job</Button>
                 </Link>
               )}
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
               {/* Job rows will go here later */}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}