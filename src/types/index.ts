export interface WordPrediction {
  word: string;
  probability: number; // 0 to 1
  rank: number;
  confidence: 'high' | 'medium' | 'low';
  partOfSpeech?: string;
  grammarTip?: string;
}

export interface ModelMetrics {
  vocabSize: number;
  embeddingDim: number;
  lstmUnits: number;
  totalParams: number;
  lastLoss: number | null;
  epochsTrained: number;
  isTraining: boolean;
  trainingProgress?: {
    epoch: number;
    totalEpochs: number;
    loss: number;
    accuracy?: number;
  };
}

export interface LstmGateState {
  forgetGateAvg: number;
  inputGateAvg: number;
  outputGateAvg: number;
  cellStateNorm: number;
  hiddenStateNorm: number;
}

export type KeyboardLayout = 'letters' | 'numbers' | 'symbols';

export type KeyboardTheme = 'ios' | 'android' | 'cyber';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'robot';
  text: string;
  timestamp: string;
  predictedWordsUsed?: string[];
}

export interface CorpusOption {
  id: string;
  name: string;
  description: string;
  sampleCount: number;
  text: string;
}
