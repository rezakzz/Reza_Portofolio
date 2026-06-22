export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: 'Web' | 'Mobile' | 'Experiments' | 'UI/UX';
  image: string;
  technologies: string[];
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  featured: boolean;
  metrics?: string;
}

export interface Achievement {
  id: string;
  title: string;
  role: string;
  organization: string;
  description: string;
  date: string;
  icon: string;
}

export type CategoryFilter = 'All' | 'Web' | 'Mobile' | 'Experiments' | 'UI/UX';
