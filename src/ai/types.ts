export type SkillCategory = 
  | 'development' 
  | 'frontend' 
  | 'backend' 
  | 'testing' 
  | 'security' 
  | 'performance' 
  | 'uiux' 
  | 'seo' 
  | 'ai' 
  | 'automation' 
  | 'other';

export interface Skill {
  id: string;
  name: string;
  path: string;
  category: SkillCategory;
  description?: string;
  tags?: string[];
}

export interface Workflow {
  id: string;
  name: string;
  skills: string[]; // references skill ids
  description: string;
}
