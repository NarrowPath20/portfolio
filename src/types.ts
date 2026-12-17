export interface Profile {
  greeting: string;
  name: string;
  title: string;
  blurb: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  otherSocial?: { label: string; url: string };
  locationUrl: string;
  locationText: string;
  resume: string;
  projectsLabel: string;
  contactLabel: string;
}

export interface Project {
  id: string;
  name: string;
  description: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}
