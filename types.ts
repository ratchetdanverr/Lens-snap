export interface IdentificationResult {
  name: string;
  scientificName: string;
  category: string;
  origin: string;
  description: string;
  confidence: number;
  funFact: string;
  careInstructions?: string;
  warning?: string;
}

export interface HistoryItem extends IdentificationResult {
  id: string;
  timestamp: number;
  imageUrl: string;
}

export enum AppView {
  CAMERA = 'CAMERA',
  RESULT = 'RESULT',
  HISTORY = 'HISTORY',
  ABOUT = 'ABOUT',
  OWNER_TOOLS = 'OWNER_TOOLS',
  SUBSCRIPTION = 'SUBSCRIPTION',
  LEGAL = 'LEGAL',
  BANKING = 'BANKING',
}

export interface CameraConfig {
  facingMode: 'user' | 'environment';
  flash: boolean;
}