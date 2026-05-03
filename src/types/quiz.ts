export interface QuizQuestion {
  question: string;
  category: string;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  choices: string[];
  correct_answer: string;
  explanation: string;
}

export interface QuizData {
  title: string;
  minimum_score: number;
  success_message: string;
  failure_message: string;
  questions: QuizQuestion[];
}

export interface AnswerRecord {
  question: string;
  selectedAnswer: string;
  correctAnswer: string;
  explanation: string;
  isCorrect: boolean;
}

export type FlashType = 'success' | 'error' | 'info';

export interface FlashState {
  id: number;
  type: FlashType;
  title: string;
  message: string;
}
