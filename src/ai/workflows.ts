import { Workflow } from './types';

export const commonWorkflows: Workflow[] = [
  {
    id: 'tool-generation',
    name: 'Dynamic Tool Generation',
    skills: ['nextjs-best-practices', 'tailwind-patterns', 'tool-design'],
    description: 'Workflow for generating a new functional tool component with optimal UI/UX.'
  },
  {
    id: 'seo-optimization',
    name: 'SEO & Metadata Tuning',
    skills: ['seo-meta-optimizer'],
    description: 'Workflow for optimizing tool and blog page metadata for search engines.'
  },
  {
    id: 'resume-creation',
    name: 'Professional Resume Generation',
    skills: ['resume-builder-patterns', 'tailwind-patterns'],
    description: 'Workflow for building and styling PDF-ready resumes.'
  }
];
