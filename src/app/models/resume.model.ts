export interface Address {
  street: string;
  area: string;
  city: string;
  pincode?: string;
}

export interface Contact {
  email: string;
  phone: string;
}

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  stackoverflow?: string;
  leetcode?: string;
}

export interface Profile {
  name: string;
  designation: string;
  address: Address;
  contact: Contact;
  socialLinks?: SocialLinks;
  photoUrl: string;
  resumeUrl: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  description?: string[];
  current?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  grade?: string;
}

export interface ResumeData {
  profile: Profile;
  skills: string[];
  languages: string[];
  experience: Experience[];
  education: Education[];
}

// Made with Bob
