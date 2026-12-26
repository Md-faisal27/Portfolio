export type ThemeMode = 'dark' | 'light'

export type SkillCategory =
  | 'Languages'
  | 'Libraries'
  | 'Tools & Platforms'
  | 'Concepts'

export interface Profile {
  name: string
  headline: string
  oneLineIntro: string
  aboutLead: string
  aboutBody: string
  email: string
  githubUrl: string
  githubLabel: string
  linkedinUrl: string
  linkedinLabel: string
  photoUrl: string
  resumeUrl: string
  resumeFilename: string
}

export interface NavItem {
  id: string
  label: string
}

export interface SkillGroup {
  category: SkillCategory
  items: readonly string[]
}

export interface ProjectItem {
  id: string
  index: string
  name: string
  subtitle: string
  contextBadges: string[]
  summary: string
  highlights: string[]
  thumbnailUrl: string
  liveUrl: string
}

export type TimelineKind = 'experience' | 'education'

export interface TimelineItem {
  id: string
  kind: TimelineKind
  roleOrDegree: string
  organization: string
  location: string
  period: string
  details: string[]
  tags: string[]
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  credentialUrl?: string
}
