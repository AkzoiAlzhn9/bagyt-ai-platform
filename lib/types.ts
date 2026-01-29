export type Category = "STEM" | "Business" | "Humanities" | "Mixed";
export type Format = "Individual" | "Team" | "Hybrid";
export type Level = "Beginner" | "Intermediate" | "Advanced";
export type Region = "Kazakhstan" | "Global" | "Asia" | "Online";

export interface Competition {
  id: string;
  name: string;
  category: Category;
  format: Format;
  level: Level;
  region: Region;
  description: string;
  link?: string;
  deadline?: string;
}

export interface StudentProfile {
  grade: number;
  interests: Category[];
  experienceLevel: Level;
  preferredFormat: Format | "Both";
}

export interface SavedCompetition {
  competitionId: string;
  savedAt: Date;
}

export interface AIRecommendation {
  competition: Competition;
  suitabilityScore: number;
  explanation: string;
}
