"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Cropper from "react-easy-crop";
import { getCroppedImg } from "@/lib/cropImage";
import { motion, AnimatePresence } from "framer-motion"; 
import { Upload, Loader2, Save, MapPin, Github, Linkedin, Globe, Plus, Trash2, AlertCircle, X, Camera, User, Check, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@supabase/supabase-js";

// --- SKILL SUGGESTIONS ---
const COMMON_SKILLS = [
  "React", "Next.js", "Node.js", "Python", "Java", "C++", "TypeScript", 
  "JavaScript", "SQL", "PostgreSQL", "MongoDB", "AWS", "Docker", "Kubernetes",
  "Git", "Figma", "Tailwind CSS", "Redux", "GraphQL", "FastAPI", "Django"
];

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function CandidateDashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- CROP STATE ---
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);

  // Skill Autocomplete
  const [skillInput, setSkillInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSkills, setFilteredSkills] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Initialize with empty arrays to prevent crashes
  const [formData, setFormData] = useState<any>({
    personal: { name: "", email: "", phone: "", location: "", bio: "", headline: "", avatar_url: "" },
    social_links: { linkedin: "", github: "", portfolio: "" },
    preferences: { notice_period: "", expected_salary: "" },
    skills: [],
    education: [],
    experience: [],
    projects: [],
    certifications: []
  });

  const [hasProfile, setHasProfile] = useState(false);
  // ⚠️ HARDCODED ID FOR DEV MODE
  const USER_ID = "bc248254-4ac7-42a6-aff1-25279827412b";

  // 1. Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", USER_ID)
          .maybeSingle();

        if (error) {
          console.error("Error fetching profile:", error.message);
          return;
        }

        if (data) {
          // ✅ FIX: Fully map all database fields to state
          // Using '|| []' ensures arrays are never undefined
          setFormData({
            personal: {
              name: data.full_name || "",
              email: data.email || "",
              phone: data.phone || "",
              location: data.location || "",
              bio: data.bio || "",
              headline: data.resume_headline || "",
              avatar_url: data.avatar_url || "",
            },
            social_links: data.social_links || { linkedin: "", github: "", portfolio: "" },
            preferences: data.preferences || { notice_period: "", expected_salary: "" },
            skills: Array.isArray(data.skills) ? data.skills : [],
            education: Array.isArray(data.education) ? data.education : [],
            experience: Array.isArray(data.experience) ? data.experience : [],
            projects: Array.isArray(data.projects) ? data.projects : [],
            certifications: Array.isArray(data.certifications) ? data.certifications : []
          });
          setHasProfile(true);
        } else {
          console.log("No profile found, user needs to upload/create one.");
        }
      } catch (err) {
        console.log("Unexpected error:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // --- HANDLERS ---

  const onSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setImageSrc(reader.result?.toString() || null);
        setIsCropModalOpen(true);
      });
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleCropSave = async () => {
    try {
      if (!imageSrc || !croppedAreaPixels) return;
      const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
      if (!croppedBlob) return;

      const filePath = `${USER_ID}/${Date.now()}.jpg`; 
      const { error: uploadError } = await supabase.storage.from('avatars').upload(filePath, croppedBlob);
      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      
      setFormData((prev: any) => ({ ...prev, personal: { ...prev.personal, avatar_url: data.publicUrl } }));
      setIsCropModalOpen(false);
      setImageSrc(null);
    } catch (e: any) {
      alert("Error saving photo: " + e.message);
    }
  };

  // --- RESUME UPLOAD ---
  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    if (selectedFile.size === 0) {
      setError("The file is empty (0KB). Please upload a valid PDF.");
      e.target.value = ""; 
      return;
    }

    setFile(selectedFile);
    setIsParsing(true);
    setError(null);
    
    const payload = new FormData();
    payload.append("file", selectedFile);
    payload.append("user_id", USER_ID);

    try {
      const res = await fetch("http://localhost:8000/api/parse-resume", { method: "POST", body: payload });
      const result = await res.json();
      if (!res.ok) throw new Error(result.detail || "Parsing failed");
      
      const aiData = result.data;
      setFormData((prev: any) => ({
        ...prev,
        personal: { ...prev.personal, ...aiData.personal, name: aiData.name || prev.personal.name },
        social_links: aiData.social_links || prev.social_links,
        skills: aiData.skills || prev.skills,
        education: aiData.education || prev.education,
        experience: aiData.experience || prev.experience,
        projects: aiData.projects || prev.projects,
        certifications: aiData.certifications || prev.certifications
      }));
      setHasProfile(true);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsParsing(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      const { error } = await supabase.from("profiles").upsert({
        id: USER_ID,
        full_name: formData.personal?.name,
        email: formData.personal?.email,
        phone: formData.personal?.phone,
        location: formData.personal?.location,
        bio: formData.personal?.bio,
        resume_headline: formData.personal?.headline,
        avatar_url: formData.personal?.avatar_url,
        social_links: formData.social_links,
        preferences: formData.preferences,
        skills: formData.skills,
        education: formData.education,
        experience: formData.experience,
        projects: formData.projects,
        certifications: formData.certifications,
        updated_at: new Date().toISOString()
      });
      if (error) throw error;
      alert("Profile Saved!");
    } catch (err: any) {
      setError(err.message);
    }
  };

  // State Updaters
  const updatePersonal = (field: string, val: string) => 
    setFormData((prev: any) => ({ ...prev, personal: { ...prev.personal, [field]: val } }));
    
  const updateSocial = (field: string, val: string) => 
    setFormData((prev: any) => ({ ...prev, social_links: { ...prev.social_links, [field]: val } }));

  // Array Handlers
  const addEducation = () => setFormData((prev: any) => ({ ...prev, education: [...prev.education, { institution: "", degree: "", major: "", start_date: "", end_date: "", grade: "" }] }));
  const removeEducation = (index: number) => setFormData((prev: any) => ({ ...prev, education: prev.education.filter((_: any, i: number) => i !== index) }));
  const updateEducation = (index: number, field: string, value: string) => {
    const newEdu = [...formData.education]; newEdu[index] = { ...newEdu[index], [field]: value }; setFormData((prev: any) => ({ ...prev, education: newEdu }));
  };

  const addExperience = () => setFormData((prev: any) => ({ ...prev, experience: [...prev.experience, { role: "", company: "", description: "" }] }));
  const removeExperience = (index: number) => setFormData((prev: any) => ({ ...prev, experience: prev.experience.filter((_: any, i: number) => i !== index) }));
  const updateExperience = (index: number, field: string, value: string) => {
    const newExp = [...formData.experience]; newExp[index] = { ...newExp[index], [field]: value }; setFormData((prev: any) => ({ ...prev, experience: newExp }));
  };

  const addProject = () => setFormData((prev: any) => ({ ...prev, projects: [...prev.projects, { title: "", tech_stack: "", description: "" }] }));
  const removeProject = (index: number) => setFormData((prev: any) => ({ ...prev, projects: prev.projects.filter((_: any, i: number) => i !== index) }));
  const updateProject = (index: number, field: string, value: string) => {
    const newProj = [...formData.projects]; newProj[index] = { ...newProj[index], [field]: value }; setFormData((prev: any) => ({ ...prev, projects: newProj }));
  };

  const handleSkillInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSkillInput(val);
    if (val.length > 0) {
      setFilteredSkills(COMMON_SKILLS.filter(s => s.toLowerCase().includes(val.toLowerCase()) && !formData.skills.includes(s)));
      setShowSuggestions(true);
    } else setShowSuggestions(false);
  };
  const addSkill = (skill: string) => {
    if (!skill.trim() || formData.skills.includes(skill)) return;
    setFormData((prev: any) => ({ ...prev, skills: [...prev.skills, skill] }));
    setSkillInput(""); setShowSuggestions(false);
  };
  const removeSkill = (index: number) => setFormData((prev: any) => ({ ...prev, skills: prev.skills.filter((_: any, i: number) => i !== index) }));

  // Close suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  if (isLoading) return <div className="h-screen flex items-center justify-center bg-background"><Loader2 className="animate-spin text-primary" /></div>;

  return (
    <div className="min-h-screen bg-background p-8 pb-32">
      
      {/* --- CROP MODAL --- */}
      {isCropModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-card w-full max-w-md rounded-xl overflow-hidden border border-border shadow-2xl">
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-bold text-lg text-foreground">Adjust Photo</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsCropModalOpen(false)}><X className="w-5 h-5" /></Button>
            </div>
            
            <div className="relative w-full h-80 bg-black">
              <Cropper
                image={imageSrc || ""}
                crop={crop}
                zoom={zoom}
                aspect={1}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>
            
            <div className="p-6 space-y-4">
               <div className="flex items-center gap-4">
                 <ZoomIn className="w-4 h-4 text-muted-foreground" />
                 <input 
                   type="range" min={1} max={3} step={0.1} 
                   value={zoom} onChange={(e) => setZoom(Number(e.target.value))}
                   className="w-full h-1 bg-muted rounded-lg appearance-none cursor-pointer"
                 />
               </div>
               <div className="flex justify-end gap-3">
                 <Button variant="outline" onClick={() => setIsCropModalOpen(false)}>Cancel</Button>
                 <Button onClick={handleCropSave}><Check className="w-4 h-4 mr-2" /> Save</Button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* --- MAIN DASHBOARD --- */}
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Your Profile</h1>
            <p className="text-muted-foreground mt-1">Manage your professional identity.</p>
          </div>
          {hasProfile && (
            <Button onClick={handleSaveProfile} className="shadow-md">
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
          )}
        </div>

        {error && <div className="p-4 bg-destructive/10 text-destructive border border-destructive/20 rounded-lg flex items-center gap-2"><AlertCircle className="w-4 h-4" /> {error}</div>}

        <AnimatePresence mode="wait">
          {/* UPLOAD STATE */}
          {!hasProfile && !isParsing && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="border-2 border-dashed border-muted-foreground/25 rounded-2xl p-12 text-center bg-card hover:bg-muted/50 transition-all cursor-pointer"
            >
              <input type="file" id="resume" className="hidden" onChange={handleResumeUpload} accept=".pdf" />
              <label htmlFor="resume" className="cursor-pointer">
                <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground">Upload Resume</h3>
                <p className="text-sm text-muted-foreground mt-1">We'll extract your details automatically.</p>
              </label>
            </motion.div>
          )}

          {/* SCANNING STATE (With Animation) */}
          {isParsing && (
            <motion.div
              key="parsing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-64 flex flex-col items-center justify-center space-y-4 bg-card rounded-3xl border border-border relative overflow-hidden shadow-lg"
            >
              {/* SCANNING LINE EFFECT */}
              <motion.div 
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent z-10 opacity-70"
              />
              
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <div className="text-center z-20">
                <h3 className="text-lg font-bold text-foreground">AI is Analyzing Your Resume...</h3>
                <p className="text-sm text-muted-foreground">Extracting skills, education, and experience.</p>
              </div>
            </motion.div>
          )}

          {/* EDITOR MODE */}
          {hasProfile && !isParsing && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              
              {/* 1. Basic Info Card */}
              <section className="bg-card p-6 rounded-xl border border-border shadow-sm space-y-6">
                <h3 className="font-semibold text-card-foreground border-b border-border pb-2">Basic Information</h3>
                <div className="flex items-start gap-6">
                  {/* AVATAR UPLOAD */}
                  <div className="relative group shrink-0">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-border bg-muted flex items-center justify-center">
                      {formData.personal.avatar_url ? (
                        <img src={formData.personal.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-10 h-10 text-muted-foreground" />
                      )}
                    </div>
                    <label className="absolute bottom-0 right-0 bg-primary text-primary-foreground p-1.5 rounded-full cursor-pointer hover:bg-primary/90 shadow-sm transition-transform hover:scale-105">
                      <Camera className="w-4 h-4" />
                      <input type="file" className="hidden" accept="image/*" onChange={onSelectFile} />
                    </label>
                  </div>
                  {/* Inputs */}
                  <div className="grid grid-cols-2 gap-4 flex-1">
                    <div className="space-y-1">
                      <Label>Full Name</Label>
                      <Input value={formData.personal.name} onChange={(e) => updatePersonal("name", e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label>Headline</Label>
                      <Input value={formData.personal.headline} onChange={(e) => updatePersonal("headline", e.target.value)} placeholder="e.g. Senior Frontend Engineer" />
                    </div>
                    <div className="col-span-2 space-y-1">
                      <Label>Bio</Label>
                      <Textarea value={formData.personal.bio} onChange={(e) => updatePersonal("bio", e.target.value)} placeholder="Short professional summary..." rows={3} />
                    </div>
                    <div className="space-y-1">
                      <Label>Email</Label>
                      <Input value={formData.personal.email} disabled className="bg-muted opacity-70" />
                    </div>
                    <div className="space-y-1">
                      <Label>Phone</Label>
                      <Input value={formData.personal.phone} onChange={(e) => updatePersonal("phone", e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label>Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                        <Input className="pl-9" value={formData.personal.location} onChange={(e) => updatePersonal("location", e.target.value)} />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. Education Card */}
              <section className="bg-card p-6 rounded-xl border border-border shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <h3 className="font-semibold text-card-foreground">Education</h3>
                  <Button variant="ghost" size="sm" onClick={addEducation} className="text-primary hover:text-primary/80">
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
                {/* SAFE MAPPING: Optional Chaining ?. ensures no crash if undefined */}
                {formData.education?.map((edu: any, i: number) => (
                  <div key={i} className="p-4 bg-muted/50 rounded-lg relative group border border-border space-y-4">
                    <button onClick={() => removeEducation(i)} className="absolute top-2 right-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-4 h-4"/>
                    </button>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="col-span-2 md:col-span-1 space-y-1">
                        <Label className="text-xs text-muted-foreground">School / University</Label>
                        <Input placeholder="e.g. Stanford University" value={edu.institution} onChange={(e) => updateEducation(i, "institution", e.target.value)} className="bg-background" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Degree</Label>
                        <Input placeholder="e.g. B.Tech" value={edu.degree} onChange={(e) => updateEducation(i, "degree", e.target.value)} className="bg-background" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Major</Label>
                        <Input placeholder="e.g. Computer Science" value={edu.major} onChange={(e) => updateEducation(i, "major", e.target.value)} className="bg-background" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Grade / GPA</Label>
                        <Input placeholder="e.g. 9.0 CGPA" value={edu.grade} onChange={(e) => updateEducation(i, "grade", e.target.value)} className="bg-background" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Start Date</Label>
                        <Input type="date" value={edu.start_date} onChange={(e) => updateEducation(i, "start_date", e.target.value)} className="bg-background" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">End Date</Label>
                        <Input type="date" value={edu.end_date} onChange={(e) => updateEducation(i, "end_date", e.target.value)} className="bg-background" />
                      </div>
                    </div>
                  </div>
                ))}
              </section>

              {/* 3. Experience Card */}
              <section className="bg-card p-6 rounded-xl border border-border shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <h3 className="font-semibold text-card-foreground">Experience</h3>
                  <Button variant="ghost" size="sm" onClick={addExperience} className="text-primary hover:text-primary/80">
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
                {formData.experience?.map((exp: any, i: number) => (
                  <div key={i} className="p-4 bg-muted/50 rounded-lg relative group border border-border">
                    <div className="grid grid-cols-2 gap-4 mb-2">
                      <Input value={exp.role} placeholder="Job Title" onChange={(e) => updateExperience(i, "role", e.target.value)} className="font-semibold bg-background" />
                      <Input value={exp.company} placeholder="Company" onChange={(e) => updateExperience(i, "company", e.target.value)} className="bg-background" />
                    </div>
                    <Textarea value={exp.description} placeholder="Description" onChange={(e) => updateExperience(i, "description", e.target.value)} className="text-sm text-muted-foreground bg-background" />
                    <button onClick={() => removeExperience(i)} className="absolute top-2 right-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-4 h-4"/>
                    </button>
                  </div>
                ))}
              </section>

              {/* 4. Projects Card */}
              <section className="bg-card p-6 rounded-xl border border-border shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <h3 className="font-semibold text-card-foreground">Projects</h3>
                  <Button variant="ghost" size="sm" onClick={addProject} className="text-primary hover:text-primary/80">
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
                {formData.projects?.map((proj: any, i: number) => (
                  <div key={i} className="p-4 bg-muted/50 rounded-lg relative group border border-border">
                    <Input value={proj.title} placeholder="Project Title" className="mb-2 font-medium bg-background" onChange={(e) => updateProject(i, "title", e.target.value)} />
                    <Input value={proj.tech_stack} placeholder="Tech Stack (e.g. React, Supabase)" className="mb-2 text-sm bg-background" onChange={(e) => updateProject(i, "tech_stack", e.target.value)} />
                    <Textarea value={proj.description} placeholder="What did you build?" rows={2} className="text-sm bg-background" onChange={(e) => updateProject(i, "description", e.target.value)} />
                    <button onClick={() => removeProject(i)} className="absolute top-2 right-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-4 h-4"/>
                    </button>
                  </div>
                ))}
              </section>

              {/* 5. Skills Card */}
              <section className="bg-card p-6 rounded-xl border border-border shadow-sm space-y-4">
                <h3 className="font-semibold text-card-foreground border-b border-border pb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {formData.skills?.map((skill: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/20 flex items-center gap-1">
                      {skill}
                      <button onClick={() => removeSkill(i)} className="hover:text-destructive">
                        <X className="w-3 h-3"/>
                      </button>
                    </span>
                  ))}
                </div>
                <div className="relative" ref={dropdownRef}>
                  <div className="flex gap-2 mt-2">
                    <Input 
                      value={skillInput} 
                      onChange={handleSkillInput} 
                      placeholder="Type a skill..." 
                      className="h-9 text-sm"
                      onFocus={() => skillInput && setShowSuggestions(true)}
                      onKeyDown={(e) => e.key === "Enter" && addSkill(skillInput)}
                    />
                    <Button size="sm" variant="outline" onClick={() => addSkill(skillInput)} className="h-9 px-2">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  {showSuggestions && filteredSkills.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-popover border border-border rounded-md shadow-lg max-h-48 overflow-auto">
                      {filteredSkills.map((skill) => (
                        <div key={skill} className="px-4 py-2 hover:bg-muted cursor-pointer text-sm" onClick={() => addSkill(skill)}>
                          {skill}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* 6. Links & Preferences */}
              <section className="bg-card p-6 rounded-xl border border-border shadow-sm space-y-4">
                <h3 className="font-semibold text-card-foreground border-b border-border pb-2">Links & Preferences</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Github className="w-5 h-5 text-muted-foreground" />
                      <Input placeholder="GitHub URL" value={formData.social_links?.github || ""} onChange={(e) => updateSocial("github", e.target.value)} />
                    </div>
                    <div className="flex items-center gap-2">
                      <Linkedin className="w-5 h-5 text-blue-600" />
                      <Input placeholder="LinkedIn URL" value={formData.social_links?.linkedin || ""} onChange={(e) => updateSocial("linkedin", e.target.value)} />
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="w-5 h-5 text-green-600" />
                      <Input placeholder="Portfolio URL" value={formData.social_links?.portfolio || ""} onChange={(e) => updateSocial("portfolio", e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs text-muted-foreground">Notice Period</Label>
                      <Input value={formData.preferences?.notice_period || ""} onChange={(e) => setFormData({...formData, preferences: {...formData.preferences, notice_period: e.target.value}})} placeholder="e.g. 15 Days" />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Expected Salary</Label>
                      <Input value={formData.preferences?.expected_salary || ""} onChange={(e) => setFormData({...formData, preferences: {...formData.preferences, expected_salary: e.target.value}})} placeholder="e.g. 12 LPA" />
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}