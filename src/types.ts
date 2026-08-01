export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0, 1, 2, 3
  explanation: string;
  hint: string;
  category?: string;
}

export interface QuizSubject {
  id: string;
  name: string;
  description: string;
  iconName: string; // Lucide icon identifier name
  gradeLevel: string;
  questions: QuizQuestion[];
}

export interface RacerCharacter {
  id: string;
  name: string;
  title: string;
  color: string; // TailWind primary color or hex
  accentBg: string;
  carSvgColor: string;
  avatarIcon: string;
  description: string;
  speedStat: number; // 1-5 rating visual
}

export interface PlayerProfile {
  name: string;
  className: string;
  character: RacerCharacter;
  selectedSubjectId: string;
}

export interface GameStats {
  score: number;
  combo: number;
  maxCombo: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  heartsLeft: number;
  timeSpentSec: number;
  speedKmh: number;
  position: number; // 1 = 1st place, 2 = 2nd place, etc.
  lapProgress: number; // 0 to 100 percentage
  stars: number; // 1, 2, or 3
  history: {
    questionId: string;
    isCorrect: boolean;
    userAnswer: number;
    timeTaken: number;
  }[];
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  className: string;
  characterName: string;
  subjectName: string;
  score: number;
  stars: number;
  correctPercentage: number;
  date: string;
}

export type GameStage = 'START' | 'PLAYING' | 'EXPLANATION' | 'END';
