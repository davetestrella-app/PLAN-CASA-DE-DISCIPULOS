export interface ConceptItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export interface TimelinePhase {
  year: string;
  theme: string;
  description: string;
  milestones: string[];
  isCurrent?: boolean;
}

export interface FundingChannel {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  highlight?: string;
}

export interface ValueLadderStep {
  step: number;
  title: string;
  scope: string;
  description: string;
  badge: string;
}

export interface SeasonItem {
  id: string;
  emoji: string;
  name: string;
  question: string;
  focus: string;
  purpose: string;
  color: string;
}

export interface WayToParticipate {
  id: string;
  action: string;
  tagline: string;
  description: string;
  icon: string;
  recommendedFor: string;
}

export interface TransparencyItem {
  title: string;
  date: string;
  status: 'Publicado' | 'En preparación' | 'Programado';
  description: string;
  tag: string;
}
