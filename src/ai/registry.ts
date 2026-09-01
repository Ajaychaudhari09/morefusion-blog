import { Skill, SkillCategory } from './types';

export const GLOBAL_SKILLS_PATH = 'C:/Users/AJAY CHAUDHARI/OneDrive/Downloads/most/.agents/skills';
export const LOCAL_SKILLS_PATH = 'C:/Users/AJAY CHAUDHARI/OneDrive/Downloads/most/morefusion-blog/.agents/skills';

export const criticalSkills: Skill[] = [
  {
    id: 'nextjs-best-practices',
    name: 'Next.js Best Practices',
    path: `${GLOBAL_SKILLS_PATH}/nextjs-best-practices`,
    category: 'frontend',
    tags: ['nextjs', 'react', 'performance']
  },
  {
    id: 'tailwind-patterns',
    name: 'Tailwind Patterns',
    path: `${GLOBAL_SKILLS_PATH}/tailwind-patterns`,
    category: 'uiux',
    tags: ['tailwind', 'css', 'design']
  },
  {
    id: 'seo-meta-optimizer',
    name: 'SEO Meta Optimizer',
    path: `${GLOBAL_SKILLS_PATH}/seo-meta-optimizer`,
    category: 'seo',
    tags: ['seo', 'marketing', 'metadata']
  },
  {
    id: 'tool-design',
    name: 'Tool Design',
    path: `${GLOBAL_SKILLS_PATH}/tool-design`,
    category: 'uiux',
    tags: ['tools', 'ux', 'interaction']
  },
  {
    id: 'resume-builder-patterns',
    name: 'Resume Builder Patterns',
    path: `${GLOBAL_SKILLS_PATH}/ui-pattern`, // Mapping to a general pattern if specific not found
    category: 'uiux',
    tags: ['resume', 'form', 'pdf']
  }
];

export class SkillManager {
  private skills: Map<string, Skill> = new Map();

  constructor() {
    criticalSkills.forEach(skill => this.register(skill));
  }

  register(skill: Skill) {
    // Basic merge strategy: newer/more specific path wins? 
    // Here we just prevent duplicates by ID
    this.skills.set(skill.id, skill);
  }

  getSkill(id: string): Skill | undefined {
    return this.skills.get(id);
  }

  getAllSkills(): Skill[] {
    return Array.from(this.skills.values());
  }

  getSkillsByCategory(category: SkillCategory): Skill[] {
    return this.getAllSkills().filter(s => s.category === category);
  }
}

export const skillManager = new SkillManager();
