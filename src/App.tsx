import React, { useState } from 'react';
import { GameStage, GameStats, PlayerProfile, QuizQuestion, QuizSubject } from './types';
import { StartScreen } from './components/StartScreen';
import { GameScreen } from './components/GameScreen';
import { EndScreen } from './components/EndScreen';
import { TeacherQuizEditor } from './components/TeacherQuizEditor';
import { LeaderboardModal } from './components/LeaderboardModal';
import { PRESET_SUBJECTS } from './data/quizData';

export default function App() {
  const [stage, setStage] = useState<GameStage>('START');
  const [playerProfile, setPlayerProfile] = useState<PlayerProfile | null>(null);
  const [activeSubject, setActiveSubject] = useState<QuizSubject>(PRESET_SUBJECTS[0]);
  const [gameStats, setGameStats] = useState<GameStats | null>(null);

  // Modals
  const [isTeacherEditorOpen, setIsTeacherEditorOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);

  const handleStartGame = (profile: PlayerProfile, subject: QuizSubject) => {
    setPlayerProfile(profile);
    setActiveSubject(subject);
    setStage('PLAYING');
  };

  const handleGameComplete = (stats: GameStats) => {
    setGameStats(stats);
    setStage('END');
  };

  const handlePlayAgain = () => {
    setStage('PLAYING');
  };

  const handleBackToStart = () => {
    setStage('START');
  };

  const handleSaveTeacherQuestions = (questions: QuizQuestion[]) => {
    // Update active custom questions
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      {stage === 'START' && (
        <StartScreen
          onStartGame={handleStartGame}
          onOpenTeacherEditor={() => setIsTeacherEditorOpen(true)}
          onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
        />
      )}

      {stage === 'PLAYING' && playerProfile && (
        <GameScreen
          playerProfile={playerProfile}
          subject={activeSubject}
          onGameComplete={handleGameComplete}
          onExitGame={handleBackToStart}
        />
      )}

      {stage === 'END' && playerProfile && gameStats && (
        <EndScreen
          playerProfile={playerProfile}
          subject={activeSubject}
          stats={gameStats}
          onPlayAgain={handlePlayAgain}
          onBackToStart={handleBackToStart}
        />
      )}

      {/* Teacher Customization Editor Modal */}
      <TeacherQuizEditor
        isOpen={isTeacherEditorOpen}
        onClose={() => setIsTeacherEditorOpen(false)}
        onSaveQuestions={handleSaveTeacherQuestions}
        currentQuestions={activeSubject.questions}
      />

      {/* Global Local Leaderboard Modal */}
      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
      />
    </div>
  );
}
