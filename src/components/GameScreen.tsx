import React, { useState, useEffect, useRef } from 'react';
import { PlayerProfile, QuizQuestion, QuizSubject, GameStats } from '../types';
import { F1RaceTrack } from './F1RaceTrack';
import { soundFx } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Heart, Clock, Zap, HelpCircle, AlertTriangle, ArrowRight, Volume2, VolumeX, CheckCircle, XCircle, Sparkles } from 'lucide-react';

interface GameScreenProps {
  playerProfile: PlayerProfile;
  subject: QuizSubject;
  onGameComplete: (stats: GameStats) => void;
  onExitGame: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  playerProfile,
  subject,
  onGameComplete,
  onExitGame
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [speedKmh, setSpeedKmh] = useState(120);
  const [position, setPosition] = useState(3); // Start at 3rd place
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  
  // Timer State (20s per question)
  const [timeLeft, setTimeLeft] = useState(20);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  // Lifelines
  const [lifeline5050Used, setLifeline5050Used] = useState(false);
  const [lifelineTimeUsed, setLifelineTimeUsed] = useState(false);
  const [lifelineHintUsed, setLifelineHintUsed] = useState(false);
  const [disabledOptions, setDisabledOptions] = useState<number[]>([]);
  const [activeHint, setActiveHint] = useState<string | null>(null);

  // FX & Modals
  const [isNitroActive, setIsNitroActive] = useState(false);
  const [isFlatTire, setIsFlatTire] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [explanationReason, setExplanationReason] = useState<'WRONG' | 'TIMEOUT' | null>(null);
  const [isMuted, setIsMuted] = useState(soundFx.isMuted);

  // Helper function to shuffle question options while preserving correct answer logic
  const shuffleQuestionOptions = (question: QuizQuestion): QuizQuestion => {
    const indexedOptions = question.options.map((opt, originalIndex) => ({
      text: opt,
      isCorrect: originalIndex === question.correctAnswer,
    }));

    const shuffled = [...indexedOptions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const newOptions = shuffled.map((item) => item.text);
    const newCorrectIndex = shuffled.findIndex((item) => item.isCorrect);

    return {
      ...question,
      options: newOptions,
      correctAnswer: newCorrectIndex >= 0 ? newCorrectIndex : 0,
    };
  };

  // State for questions with randomized options
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    subject.questions.map((q) => shuffleQuestionOptions(q))
  );

  useEffect(() => {
    setQuestions(subject.questions.map((q) => shuffleQuestionOptions(q)));
  }, [subject]);

  // History log
  const historyRef = useRef<{ questionId: string; isCorrect: boolean; userAnswer: number; timeTaken: number }[]>([]);
  const startTimeRef = useRef<number>(Date.now());

  const currentQuestion: QuizQuestion = questions[currentIndex] || subject.questions[currentIndex];
  const totalQuestions = questions.length;
  const lapProgress = ((currentIndex) / totalQuestions) * 100;

  // Countdown Timer Effect
  useEffect(() => {
    if (!isTimerRunning || showExplanation) return;

    if (timeLeft <= 0) {
      handleTimeOut();
      return;
    }

    if (timeLeft <= 5 && timeLeft > 0) {
      soundFx.playCountdownBeep(true);
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isTimerRunning, showExplanation]);

  // Handle Timeout
  const handleTimeOut = () => {
    setIsTimerRunning(false);
    setIsFlatTire(true);
    soundFx.playFlatTireSound();

    const newHearts = hearts - 1;
    setHearts(newHearts);
    setWrongCount((prev) => prev + 1);
    setCombo(0);
    setSpeedKmh(80); // Speed drops on flat tire
    setPosition(Math.min(4, position + 1)); // Dropped in position

    historyRef.current.push({
      questionId: currentQuestion.id,
      isCorrect: false,
      userAnswer: -1, // Timeout
      timeTaken: 20
    });

    setExplanationReason('TIMEOUT');
    setShowExplanation(true);
  };

  // Handle Answer Select
  const handleSelectAnswer = (optionIdx: number) => {
    if (selectedAnswer !== null || !isTimerRunning) return;

    setSelectedAnswer(optionIdx);
    setIsTimerRunning(false);

    const isCorrect = optionIdx === currentQuestion.correctAnswer;
    const timeTaken = 20 - timeLeft;

    if (isCorrect) {
      // CORRECT ANSWER!
      soundFx.playCorrectSound();
      soundFx.playTurboNitroSound();

      // Trigger Confetti Fireworks!
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 }
      });

      const newCombo = combo + 1;
      setCombo(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);

      // Score calculation: 100 base + combo bonus + speed bonus
      const comboMultiplier = newCombo >= 3 ? 2 : newCombo === 2 ? 1.5 : 1;
      const speedBonus = Math.max(0, timeLeft * 5);
      const pointsEarned = Math.round((100 + speedBonus) * comboMultiplier);

      setScore((prev) => prev + pointsEarned);
      setCorrectCount((prev) => prev + 1);

      // Accelerate Car!
      setIsNitroActive(true);
      setSpeedKmh(Math.min(350, 240 + newCombo * 25));
      setPosition(Math.max(1, position - 1)); // Gain position

      historyRef.current.push({
        questionId: currentQuestion.id,
        isCorrect: true,
        userAnswer: optionIdx,
        timeTaken
      });

      // Auto advance to next question after 1.8s
      setTimeout(() => {
        setIsNitroActive(false);
        advanceToNextQuestion();
      }, 1800);

    } else {
      // WRONG ANSWER!
      setIsFlatTire(true);
      soundFx.playFlatTireSound();

      const newHearts = hearts - 1;
      setHearts(newHearts);
      setWrongCount((prev) => prev + 1);
      setCombo(0);
      setSpeedKmh(70); // Flat tire slowdown
      setPosition(Math.min(4, position + 1));

      historyRef.current.push({
        questionId: currentQuestion.id,
        isCorrect: false,
        userAnswer: optionIdx,
        timeTaken
      });

      setExplanationReason('WRONG');
      setShowExplanation(true);
    }
  };

  // Advance to Next Question or End Game
  const advanceToNextQuestion = () => {
    setShowExplanation(false);
    setSelectedAnswer(null);
    setIsFlatTire(false);
    setIsNitroActive(false);
    setDisabledOptions([]);
    setActiveHint(null);

    const nextIndex = currentIndex + 1;

    // Check game over conditions: 0 hearts or completed all questions
    if (hearts <= 0 || nextIndex >= totalQuestions) {
      finishGame();
    } else {
      setCurrentIndex(nextIndex);
      setTimeLeft(20);
      setIsTimerRunning(true);
    }
  };

  const finishGame = () => {
    const totalTimeSec = Math.round((Date.now() - startTimeRef.current) / 1000);
    const totalQs = subject.questions.length;
    const accuracy = (correctCount / totalQs) * 100;

    let calculatedStars = 1;
    if (accuracy >= 80 && hearts > 0) calculatedStars = 3;
    else if (accuracy >= 50) calculatedStars = 2;

    const stats: GameStats = {
      score,
      combo,
      maxCombo,
      correctCount,
      wrongCount,
      totalQuestions: totalQs,
      heartsLeft: hearts,
      timeSpentSec: totalTimeSec,
      speedKmh,
      position,
      lapProgress: 100,
      stars: calculatedStars,
      history: historyRef.current
    };

    onGameComplete(stats);
  };

  // Lifeline: 50:50
  const handleUse5050 = () => {
    if (lifeline5050Used || !isTimerRunning) return;
    setLifeline5050Used(true);

    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== currentQuestion.correctAnswer);
    // Shuffle and pick 2 to disable
    const shuffled = wrongIndices.sort(() => 0.5 - Math.random());
    setDisabledOptions([shuffled[0], shuffled[1]]);
    soundFx.playCountdownBeep(false);
  };

  // Lifeline: +15s Time
  const handleUseAddTime = () => {
    if (lifelineTimeUsed || !isTimerRunning) return;
    setLifelineTimeUsed(true);
    setTimeLeft((prev) => prev + 15);
    soundFx.playCorrectSound();
  };

  // Lifeline: Hint
  const handleUseHint = () => {
    if (lifelineHintUsed || !isTimerRunning) return;
    setLifelineHintUsed(true);
    setActiveHint(currentQuestion.hint || 'Hãy suy nghĩ cẩn thận và đọc kỹ đề bài.');
    soundFx.playCountdownBeep(false);
  };

  const handleToggleSound = () => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col justify-between p-3 sm:p-6 overflow-x-hidden">
      
      {/* TOP HEADER: Lives, Score, Timer, Mute */}
      <div className="w-full max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-3 sm:p-4 rounded-2xl border border-slate-800 shadow-xl">
        
        {/* Hearts / Lives */}
        <div className="flex items-center gap-1.5 bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800">
          <span className="text-xs font-bold text-slate-400 mr-1 hidden sm:inline">MẠNG:</span>
          {[1, 2, 3].map((h) => (
            <Heart
              key={h}
              className={`w-6 h-6 transition-all ${
                h <= hearts
                  ? 'text-rose-500 fill-rose-500 animate-pulse'
                  : 'text-slate-700 fill-slate-800 opacity-40'
              }`}
            />
          ))}
        </div>

        {/* Score & Combo */}
        <div className="text-center">
          <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">ĐIỂM SỐ RACER</div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-amber-400 text-glow-yellow">
            {score.toLocaleString()} <span className="text-xs font-bold text-slate-400">ĐIỂM</span>
          </div>
        </div>

        {/* Question Counter */}
        <div className="bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800 text-center">
          <div className="text-[10px] font-bold text-slate-400 uppercase">CÂU HỎI</div>
          <div className="text-lg font-black text-cyan-400 font-mono">
            {currentIndex + 1} <span className="text-xs font-normal text-slate-500">/ {totalQuestions}</span>
          </div>
        </div>

        {/* Circular Animated Timer */}
        <div className="flex items-center gap-2 bg-slate-950/80 px-4 py-2 rounded-xl border border-slate-800">
          <Clock className={`w-5 h-5 ${timeLeft <= 5 ? 'text-red-500 animate-bounce' : 'text-amber-400'}`} />
          <div className={`text-xl font-black font-mono ${timeLeft <= 5 ? 'text-red-500 text-glow-red' : 'text-white'}`}>
            {timeLeft}s
          </div>
        </div>

        {/* Mute / Sound Toggle & Exit */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleSound}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-rose-400" /> : <Volume2 className="w-5 h-5 text-emerald-400" />}
          </button>
          <button
            onClick={onExitGame}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl border border-slate-700 transition"
          >
            Thoát
          </button>
        </div>
      </div>

      {/* F1 RACE TRACK ANIMATION */}
      <div className="w-full max-w-5xl mx-auto my-3">
        <F1RaceTrack
          playerCharacter={playerProfile.character}
          speedKmh={speedKmh}
          position={position}
          lapProgress={lapProgress}
          isNitroActive={isNitroActive}
          isFlatTire={isFlatTire}
          comboCount={combo}
        />
      </div>

      {/* QUESTION CARD & OPTIONS */}
      <div className="w-full max-w-5xl mx-auto glass-panel p-5 sm:p-7 rounded-3xl border border-slate-700/80 shadow-2xl space-y-6">
        
        {/* Lifelines Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-amber-400" /> QUYỀN TRỢ GIÚP F1:
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleUse5050}
              disabled={lifeline5050Used || !isTimerRunning}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition border flex items-center gap-1 ${
                lifeline5050Used
                  ? 'bg-slate-900 text-slate-600 border-slate-800 cursor-not-allowed opacity-50'
                  : 'bg-slate-800 hover:bg-cyan-950 text-cyan-300 border-cyan-500/50 shadow-sm'
              }`}
            >
              ⚡ 50:50
            </button>

            <button
              onClick={handleUseAddTime}
              disabled={lifelineTimeUsed || !isTimerRunning}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition border flex items-center gap-1 ${
                lifelineTimeUsed
                  ? 'bg-slate-900 text-slate-600 border-slate-800 cursor-not-allowed opacity-50'
                  : 'bg-slate-800 hover:bg-emerald-950 text-emerald-300 border-emerald-500/50 shadow-sm'
              }`}
            >
              ⏱️ +15s
            </button>

            <button
              onClick={handleUseHint}
              disabled={lifelineHintUsed || !isTimerRunning}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition border flex items-center gap-1 ${
                lifelineHintUsed
                  ? 'bg-slate-900 text-slate-600 border-slate-800 cursor-not-allowed opacity-50'
                  : 'bg-slate-800 hover:bg-amber-950 text-amber-300 border-amber-500/50 shadow-sm'
              }`}
            >
              💡 Gợi Ý
            </button>
          </div>
        </div>

        {/* Hint Box (if active) */}
        {activeHint && (
          <div className="bg-amber-500/10 border border-amber-500/40 p-3 rounded-xl text-xs text-amber-300 font-semibold flex items-center gap-2 animate-fadeIn">
            <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span><strong>GỢI Ý TAY ĐUA:</strong> {activeHint}</span>
          </div>
        )}

        {/* Question Text */}
        <div className="text-center py-2">
          <h2 className="text-lg sm:text-2xl font-extrabold text-white leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        {/* 4 Multiple Choice Option Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {currentQuestion.options.map((optionText, idx) => {
            const isDisabled = disabledOptions.includes(idx);
            const isSelected = selectedAnswer === idx;
            const isCorrectAnswer = idx === currentQuestion.correctAnswer;

            let buttonStyle = 'bg-slate-900/80 border-slate-800 hover:border-amber-400/80 hover:bg-slate-800 text-slate-100';

            if (selectedAnswer !== null) {
              if (isCorrectAnswer) {
                buttonStyle = 'bg-emerald-950/90 border-emerald-400 text-emerald-200 shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-400';
              } else if (isSelected && !isCorrectAnswer) {
                buttonStyle = 'bg-rose-950/90 border-rose-500 text-rose-200 shadow-lg shadow-rose-500/20';
              } else {
                buttonStyle = 'bg-slate-950/40 border-slate-900 text-slate-600 opacity-40';
              }
            } else if (isDisabled) {
              buttonStyle = 'bg-slate-950/30 border-slate-900 text-slate-700 line-through opacity-30 cursor-not-allowed';
            }

            return (
              <button
                key={idx}
                disabled={isDisabled || selectedAnswer !== null || !isTimerRunning}
                onClick={() => handleSelectAnswer(idx)}
                className={`p-4 rounded-2xl border text-left font-bold transition-all duration-200 flex items-center gap-3 ${buttonStyle}`}
              >
                <div className="w-8 h-8 rounded-xl bg-slate-950 border border-slate-700 flex items-center justify-center text-xs font-black text-amber-400 shrink-0">
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="text-sm sm:text-base flex-1">{optionText}</span>
                {selectedAnswer !== null && isCorrectAnswer && (
                  <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />
                )}
                {selectedAnswer !== null && isSelected && !isCorrectAnswer && (
                  <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* EXPLANATION MODAL (ON WRONG OR TIMEOUT) */}
      {showExplanation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-slate-900 border border-rose-500/50 rounded-3xl p-6 shadow-2xl text-slate-100 space-y-5 animate-shake">
            
            <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
              <div className="p-3 bg-rose-500/20 rounded-2xl border border-rose-500/40 text-rose-400">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-black text-rose-400 uppercase">
                  {explanationReason === 'TIMEOUT' ? 'HẾT GIỜ! XE BỊ XỊT LỐP 💨' : 'SAI RỒI! XE BỊ XỊT LỐP 💨'}
                </h3>
                <p className="text-xs text-slate-400">Hãy ghi nhớ lời giải thích để sẵn sàng cho câu tiếp theo!</p>
              </div>
            </div>

            {/* Question Recap */}
            <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
              <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">CÂU HỎI:</div>
              <div className="text-sm font-extrabold text-slate-200">{currentQuestion.question}</div>
            </div>

            {/* Correct Answer Highlight */}
            <div className="bg-emerald-950/60 p-4 rounded-xl border border-emerald-500/50">
              <div className="text-xs font-bold text-emerald-400 uppercase mb-1">
                ✓ ĐÁP ÁN ĐÚNG CHÍNH XÁC:
              </div>
              <div className="text-base font-black text-white">
                {String.fromCharCode(65 + currentQuestion.correctAnswer)}. {currentQuestion.options[currentQuestion.correctAnswer]}
              </div>
            </div>

            {/* Detailed Explanation */}
            <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
              <div className="text-xs font-bold text-amber-400 uppercase mb-1">
                💡 LỜI GIẢI THÍCH CHI TIẾT:
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>

            {/* Next Button */}
            <button
              onClick={advanceToNextQuestion}
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-base rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
            >
              TIẾP TỤC ĐUA F1 <ArrowRight className="w-5 h-5" />
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
