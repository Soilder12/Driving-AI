
export enum LessonStage {
  INTRO = 'INTRO',
  RULES = 'RULES',
  VISION = 'VISION',
  QUEST = 'QUEST'
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
