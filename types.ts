import React from 'react';

export interface PersonalDetails {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  website: string;
  location: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate:string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
}

export interface Skill {
  id: string;
  name: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
}

export interface ResumeData {
  personalDetails: PersonalDetails;
  summary: string;
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
}

export type TemplateId = 'classic' | 'modern' | 'creative';

export interface Template {
  id: TemplateId;
  name: string;
  component: React.FC<{ resumeData: ResumeData; customization: CustomizationOptions }>;
}

export type FontSize = 'small' | 'medium' | 'large';

export interface CustomizationOptions {
  themeColor: string;
  fontSize: FontSize;
}

export interface ColorOption {
    name: string;
    hex: string;
}

export interface FontSizeOption {
    id: FontSize;
    name: string;
    className: string;
}