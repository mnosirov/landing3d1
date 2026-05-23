/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SectionId = "preloader" | "hero" | "about" | "projects" | "contact";

export interface SkillItem {
  id: string;
  name: string;
  level: number; // Percentage, e.g. 95
  category: "3D & Animation" | "Core Front-end" | "Design & UX" | "Tools";
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  color: string; // Hex or style for neon glow
  url?: string;
  imageSeed: string; // Used for unique procedural canvas/shaders
}

export interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface PreloaderState {
  progress: number;
  loaded: boolean;
  active: boolean;
}
