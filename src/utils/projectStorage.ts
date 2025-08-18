export interface StoredProject {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  status: 'published' | 'draft' | 'coming-soon';
  clientName?: string;
  clientReview?: string;
  clientRating?: number;
  projectUrl?: string;
  githubUrl?: string;
  technologies: string[];
  features: string[];
  createdAt: string; // ISO string for storage
  updatedAt: string; // ISO string for storage
}

const STORAGE_KEY = 'projects';

export function loadProjects(): StoredProject[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as StoredProject[];
  } catch {
    return [];
  }
}

export function saveProjects(projects: StoredProject[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}


