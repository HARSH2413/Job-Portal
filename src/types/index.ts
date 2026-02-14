export interface User {
  id: string;
  email: string;
  role: 'candidate' | 'recruiter';
  name?: string;
  avatar?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary_range: string;
  type: 'Full-time' | 'Contract' | 'Remote';
  description: string;
  posted_at: string;
  skills: string[]; // e.g. ["Python", "React"]
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}