export type ExamLevel = 'A1' | 'A2' | 'B1';

export type SpeakingTaskType = 'dialogue' | 'picture' | 'monologue';

export type SpeakingSceneId = 'cafe' | 'clinic' | 'station';

export type WritingFormType = 'email' | 'ogloszenie' | 'zaproszenie';

export interface ExamCheckpoint {
  id: string;
  labelRu: string;
  patterns: string[];
  hintPl: string;
}

export interface SpeakingTask {
  id: string;
  type: SpeakingTaskType;
  zadanieNumber: 1 | 2 | 3;
  level: ExamLevel;
  titleRu: string;
  titlePl: string;
  prepTimeSec: number;
  speakTimeSec: number;
  promptPl: string;
  promptRu: string;
  bulletPointsPl?: string[];
  examinerQuestionsPl?: string[];
  sceneId?: SpeakingSceneId;
  minWords: number;
  targetWpm?: number;
  checkpoints: ExamCheckpoint[];
  sampleAnswer: {
    textPl: string;
    translationRu: string;
  };
}

export interface WritingTask {
  id: string;
  formType: WritingFormType;
  level: ExamLevel;
  titleRu: string;
  titlePl: string;
  promptPl: string;
  promptRu: string;
  requirementsRu: string[];
  minWords: number;
  maxWords: number;
  checkpoints: ExamCheckpoint[];
  sampleAnswer: {
    textPl: string;
    translationRu: string;
  };
}
