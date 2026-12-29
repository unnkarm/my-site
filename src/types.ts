/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProjectCategory =
  | "AI / ML"
  | "Research"
  | "Software Engineering"
  | "Product Development";

export interface Project {
  id: string;
  title: string;
  tagline?: string;
  category?: ProjectCategory;
  status?: string;
  role: string;
  date?: string;
  problem: string;
  solution: string;
  details?: { label: string; value: string }[];
  tech: string[];
  github?: string;
  demo?: string;
  image: string;
  coverImage?: string;
  fallbackImage?: string;
  collaboration?: string;
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Cert {
  id: string;
  name: string;
  platform: string;
  year: string;
  link: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  duration: string;
  description: string;
  skills?: string[];
  offerLetterUrl?: string;
}

export interface Hackathon {
  id: string;
  name: string;
  year: string;
  marker: string; // 'flag', 'P2', 'P3', etc.
  category?: string;
  awardOrRank?: string;
  certificateDriveUrl?: string;
  certificateDetails?: {
    issuer?: string;
    issueDate?: string;
    credentialId?: string;
    skills?: string[];
  };
}
