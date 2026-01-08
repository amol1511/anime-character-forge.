export interface CharacterInputs {
  genre: string;
  role: string;
  gender: string;
  personality: string;
  appearance: string;
  specialAbility: string;
}

export interface GeneratedCharacter {
  name: string;
  title: string;
  tagline: string;
  backstory: string;
  abilities: string[];
  personalityTraits: string[];
  visualPrompt: string; // Used for regeneration or debugging
  imageUrl?: string;
  audioBase64?: string; // For TTS
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum AppState {
  INPUT = 'INPUT',
  GENERATING_TEXT = 'GENERATING_TEXT',
  GENERATING_IMAGE = 'GENERATING_IMAGE',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export interface CharacterResponseSchema {
  name: string;
  title: string;
  tagline: string;
  backstory: string;
  abilities: string[];
  personalityTraits: string[];
  visualPrompt: string;
}