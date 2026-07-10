export type ContactIcon = "github" | "linkedin" | "mail";

export interface ContactLink {
  label: string;
  href: string;
  icon: ContactIcon;
}

export interface PortfolioData {
  name: string;
  title: string;
  location: string;
  education: string;
  about: string;
  infoCard: string[];
  focusAreas: string[];
  skills: string[];
  contact: ContactLink[];
}