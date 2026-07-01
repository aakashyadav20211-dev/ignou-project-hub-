export type CourseCode = 'BCA' | 'MCA' | 'MBA' | 'BAG' | 'BCOMG' | 'MCOM' | 'PGDCA' | 'BSc' | 'MSc' | 'MA';

export interface Project {
  id: string;
  title: string;
  courseCode: CourseCode;
  subjectCode: string;
  category: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  isPremium: boolean;
  isFree: boolean;
  downloads: number;
  lastUpdated: string;
  features: string[];
  whatsIncluded: string[];
  technologies: string[];
  synopsisPages: number;
  projectReportPages: number;
  hasSourceCode: boolean;
  screenshots: string[];
}

export interface Category {
  code: CourseCode;
  name: string;
  projectCount: number;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  course: string;
  rating: number;
  text: string;
  avatar: string;
  date: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  project: Project;
  format: 'complete' | 'synopsis_only';
  price: number;
}
