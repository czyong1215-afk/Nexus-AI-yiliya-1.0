export interface Message {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
  groundingLinks?: { title: string; uri: string }[];
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  VOICE = 'VOICE',
  CHAT = 'CHAT',
  SETTINGS = 'SETTINGS'
}

export enum VisualPattern {
  SINGULARITY = 'SINGULARITY',
  NEURAL_FLOW = 'NEURAL_FLOW',
  QUANTUM_PULSE = 'QUANTUM_PULSE',
  ENTITY_ALPHA = 'ENTITY_ALPHA',
  ENTITY_BETA = 'ENTITY_BETA'
}

export interface AIState {
  isThinking: boolean;
  lastKnowledgeUpdate: string;
  personalityMode: string;
  isLive: boolean;
  visualPattern: VisualPattern;
}