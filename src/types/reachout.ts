export type OutreachChannel = "LINKEDIN_DM" | "COLD_EMAIL";

export type OutreachTone =
  | "POLITE_DIRECT"
  | "WARM_ENTHUSIASTIC"
  | "MUTUAL_REFERRAL";

export interface MessageVariation {
  id: string;
  styleLabel: string;
  subject: string;
  body: string;
}

export interface SavedDraft {
  id: string;
  channel: OutreachChannel;
  recruiterRole: string;
  companyName: string;
  openRole: string;
  styleLabel: string;
  subject: string;
  body: string;
  tone: OutreachTone;
  createdAt: number;
}

export interface UserProfile {
  defaultRole: string;
  coreSkills: string;
  keyAchievement: string;
  portfolioOrLinkedInUrl: string;
}

export type AndroidFileLayer =
  | "Gradle & Manifest"
  | "Domain & DI"
  | "Data & AI"
  | "ViewModels"
  | "Compose UI";

export interface AndroidProjectFile {
  path: string;
  name: string;
  layer: AndroidFileLayer;
  language: "kotlin" | "xml" | "toml";
  summary: string;
  content: string;
}
