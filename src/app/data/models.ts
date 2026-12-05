export type DomainId =
  | 'cs'
  | 'systems'
  | 'networking'
  | 'cloud'
  | 'devops'
  | 'aiml'
  | 'gpu'
  | 'mlops'
  | 'llm'
  | 'monitoring';

export interface LearningDomain {
  id: DomainId;
  order: number;
  name: string;
  shortLabel: string;
  phase: 'Foundations' | 'Platform' | 'AI & Silicon' | 'Production';
  summary: string;
  subcategories: string[];
}

export interface GroundStage {
  step: number;
  title: string;
  badge?: string;
  summary: string;
  mappedDomains: DomainId[];
  targetRoute: '/docs' | '/labs';
  targetTopic?: DomainId;
}

export interface StackPillar {
  id: DomainId;
  name: string;
  shortLabel: string;
  description: string;
}

export interface DocSection {
  id: string;
  heading: string;
  body: string;
  bullets?: string[];
  codeTitle?: string;
  codeSnippet?: string;
}

export interface DailyDoc {
  id: string;
  day: number;
  date: string;
  title: string;
  category: DomainId;
  categoryLabel: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  readTime: string;
  summary: string;
  sections: DocSection[];
  tags: string[];
}

export interface LabDocSection {
  heading: string;
  content: string;
  bullets?: string[];
}

export interface InfraLab {
  id: string;
  day: number;
  domain: DomainId;
  domainLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  accentLabel: string;
  metricBadge: string;
  difficulty: 'Starter' | 'Intermediate' | 'Production';
  duration: string;
  hardware: string;
  videoType: 'mp4' | 'youtube' | 'placeholder';
  videoUrl: string;
  videoDuration: string;
  videoCaption: string;
  tags: string[];
  docSections: LabDocSection[];
  steps: {
    title: string;
    command: string;
    note: string;
  }[];
}

export interface LearningTrack {
  id: string;
  badge: string;
  title: string;
  modulesCount: string;
  focus: string;
}

export interface RoadmapPhase {
  id: string;
  phase: string;
  timeframe: string;
  summary: string;
}
