export interface AchievementItem {
  id: string;
  label: string; // e.g., 'Happy Clients'
  value: number; // e.g., 150
  suffix?: string; // e.g., '+' or '%'
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number; // 1..5
  avatar: string;
}

const ACHIEVEMENTS_KEY = 'achievements';
const TESTIMONIALS_KEY = 'testimonials';

export function loadAchievements(): AchievementItem[] {
  try {
    const raw = localStorage.getItem(ACHIEVEMENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed as AchievementItem[] : [];
  } catch {
    return [];
  }
}

export function saveAchievements(items: AchievementItem[]): void {
  localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(items));
}

export function loadTestimonials(): TestimonialItem[] {
  try {
    const raw = localStorage.getItem(TESTIMONIALS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed as TestimonialItem[] : [];
  } catch {
    return [];
  }
}

export function saveTestimonials(items: TestimonialItem[]): void {
  localStorage.setItem(TESTIMONIALS_KEY, JSON.stringify(items));
}

export interface FounderItem {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  instagramUsername: string;
  discordUsername: string;
  description: string;
}

const FOUNDERS_KEY = 'founders';

export function loadFounders(): FounderItem[] {
  try {
    const raw = localStorage.getItem(FOUNDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed as FounderItem[] : [];
  } catch {
    return [];
  }
}

export function saveFounders(items: FounderItem[]): void {
  localStorage.setItem(FOUNDERS_KEY, JSON.stringify(items));
}

export interface EmployeeItem {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  instagramUsername?: string;
  discordUsername?: string;
  description: string;
}

const EMPLOYEES_KEY = 'employees';

export function loadEmployees(): EmployeeItem[] {
  try {
    const raw = localStorage.getItem(EMPLOYEES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed as EmployeeItem[] : [];
  } catch {
    return [];
  }
}

export function saveEmployees(items: EmployeeItem[]): void {
  localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(items));
}


