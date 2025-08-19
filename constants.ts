
import { ResumeData, Template, ColorOption, FontSizeOption, TemplateId } from './types';
import ClassicTemplate from './templates/ClassicTemplate';
import ModernTemplate from './templates/ModernTemplate';
import CreativeTemplate from './templates/CreativeTemplate';

export const DEFAULT_RESUME_DATA: ResumeData = {
  personalDetails: {
    fullName: "Jane Doe",
    jobTitle: "Senior Software Engineer",
    email: "jane.doe@example.com",
    phone: "(123) 456-7890",
    website: "janedoe.dev",
    location: "San Francisco, CA",
  },
  summary: "Innovative Senior Software Engineer with over 8 years of experience in developing scalable web applications and leading cross-functional teams. Proficient in JavaScript, React, and Node.js with a proven track record of delivering high-quality software solutions.",
  workExperience: [
    {
      id: 'work1',
      company: "Tech Solutions Inc.",
      role: "Senior Software Engineer",
      startDate: "Jan 2018",
      endDate: "Present",
      description: "- Led the development of a new customer-facing analytics dashboard, improving user engagement by 25%.\n- Mentored junior developers, fostering a culture of growth and knowledge sharing.\n- Optimized application performance, resulting in a 40% reduction in page load times.",
    },
    {
      id: 'work2',
      company: "Web Innovators",
      role: "Software Engineer",
      startDate: "Jun 2015",
      endDate: "Dec 2017",
      description: "- Developed and maintained full-stack features for a SaaS platform using React and Python.\n- Collaborated with product managers to define feature requirements and timelines.\n- Contributed to a 15% increase in test coverage by implementing a new testing framework.",
    },
  ],
  education: [
    {
      id: 'edu1',
      institution: "State University",
      degree: "B.S. in Computer Science",
      startDate: "Sep 2011",
      endDate: "May 2015",
    },
  ],
  skills: [
    { id: 'skill1', name: "JavaScript (ES6+)" },
    { id: 'skill2', name: "TypeScript" },
    { id: 'skill3', name: "React & Redux" },
    { id: 'skill4', name: "Node.js & Express" },
    { id: 'skill5', name: "Python" },
    { id: 'skill6', name: "SQL & NoSQL" },
    { id: 'skill7', name: "AWS & Docker" },
    { id: 'skill8', name: "Agile Methodologies" },
  ],
  projects: [
    {
      id: 'proj1',
      name: "Portfolio Website",
      description: "Personal portfolio website built with Next.js and deployed on Vercel to showcase projects and skills.",
    },
  ],
};

export const TEMPLATES: Template[] = [
  { id: 'modern', name: 'Modern', component: ModernTemplate },
  { id: 'classic', name: 'Classic', component: ClassicTemplate },
  { id: 'creative', name: 'Creative', component: CreativeTemplate },
];

export const CUSTOMIZATION_COLORS: ColorOption[] = [
    { name: "Indigo", hex: "#4f46e5" },
    { name: "Sky", hex: "#0ea5e9" },
    { name: "Emerald", hex: "#10b981" },
    { name: "Rose", hex: "#f43f5e" },
    { name: "Slate", hex: "#475569" },
];

export const FONT_SIZES: FontSizeOption[] = [
    { id: 'small', name: 'Small', className: 'text-sm' },
    { id: 'medium', name: 'Medium', className: 'text-base' },
    { id: 'large', name: 'Large', className: 'text-lg' },
];
