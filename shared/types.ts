// Shared TypeScript interfaces for CV data structures
// Example: CV, PersonalInfo, Education, Experience, Skill, etc.

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  summary?: string;
}

export interface Education {
  institution: string;
  degree: string;
  startDate: string; // ISO date string
  endDate?: string; // ISO date string or undefined for ongoing
  description?: string;
}

export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  responsibilities: string[];
}

export interface Skill {
  name: string;
  level?: number; // 1-5 rating
}

export interface CV {
  personal: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  template?: string; // selected template id
  // Additional sections can be added as needed
}
