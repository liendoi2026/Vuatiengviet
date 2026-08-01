import React, { useState } from 'react';
import { PlayerProfile, QuizSubject } from '../types';
import { PRESET_SUBJECTS, RACER_CHARACTERS, getCustomTeacherQuestions } from '../data/quizData';
import { Flag, Trophy, User, Sparkles, Volume2, VolumeX, Settings, Zap, Languages, Calculator, Atom, Landmark } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface StartScreenProps {
  onStartGame: (profile: PlayerProfile, subject: QuizSubject) => void;
  onOpenTeacherEditor: () => void;
  onOpenLeaderboard: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  onStartGame,
  onOpenTeacherEditor,
  onOpenLeaderboard
}) => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState(RACER_CHARACTERS[0]);
  const [selectedSubjectId, setSelectedSubjectId] = useState('all_mix');
  const [isMuted, setIsMuted] = useState(soundFx.isMuted);

  const customQuestions = getCustomTeacherQuestions();

  const handleToggleSound = () => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundFx.playCorrectSound();
    }
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Vui lòng nhập Tên của bạn để sẵn sàng đua!');
      return;
    }

    let activeSubject: QuizSubject;

    if (selectedSubjectId === 'custom_teacher' && customQuestions && customQuestions.length > 0) {
      activeSubject = {
        id: 'custom_teacher',
        name: 'Bộ Đề Giáo Viên Thiết Kế',
        description: 'Bộ câu hỏi tùy chỉnh do giáo viên tạo riêng cho lớp.',
        iconName: 'Edit3',
        gradeLevel: className || 'Tùy chỉnh',
        questions: customQuestions
      };
    } else {
      activeSubject = PRESET_SUBJECTS.find((s) => s.id === selectedSubjectId) || PRESET_SUBJECTS[0];
    }

    soundFx.playTurboNitroSound();

    onStartGame(
      {
        name: name.trim(),
        className: className.trim() || 'F1 Class',
        character: selectedCharacter,
        selectedSubjectId
      },
      activeSubject
    );
  };

  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'Languages': return <Languages className="w-5 h-5 text-amber-400" />;
      case 'Calculator': return <Calculator className="w-5 h-5 text-cyan-400" />;
      case 'Atom': return <Atom className="w-5 h-5 text-emerald-400" />;
      case 'Landmark': return <Landmark className="w-5 h-5 text-rose-400" />;
      default: return <Zap className="w-5 h-5 text-yellow-400" />;
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 bg-slate-950 text-slate-100 overflow-hidden">
      {/* Background Formula 1 Dynamic Grid & Glows */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 opacity-90" />
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.25) 0%, transparent 70%), linear-gradient(0deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 30px 30px'
        }}
      />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-4xl glass-panel p-6 sm:p-8 rounded-3xl border border-slate-700/80 shadow-2xl my-8">
        
        {/* Top Header Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-red-500 animate-ping" />
            <span className="text-xs font-black tracking-widest text-amber-400 uppercase">
              FORMULA 1 KNOWLEDGE CHAMPIONSHIP
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleSound}
              className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700 transition"
              title={isMuted ? 'Bật Âm Thanh' : 'Tắt Âm Thanh'}
            >
              {isMuted ? <VolumeX className="w-5 h-5 text-rose-400" /> : <Volume2 className="w-5 h-5 text-emerald-400" />}
            </button>

            <button
              onClick={onOpenLeaderboard}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-yellow-400 border border-yellow-500/30 transition text-xs font-bold"
            >
              <Trophy className="w-4 h-4 text-yellow-400" /> Bảng Xếp Hạng
            </button>

            <button
              onClick={onOpenTeacherEditor}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-cyan-400 border border-cyan-500/30 transition text-xs font-bold"
              title="Chỉnh sửa câu hỏi bài học"
            >
              <Settings className="w-4 h-4 text-cyan-400" /> Giáo Viên
            </button>
          </div>
        </div>

        {/* Hero Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-black tracking-wide mb-3">
            <Flag className="w-4 h-4" /> GAME TƯƠNG TÁC HỌC TẬP THẦN TỐC
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase drop-shadow-md">
            ĐUA XE CÔNG THỨC 1 <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">TRI THỨC</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mt-2 leading-relaxed">
            Mỗi câu trả lời đúng giúp xe F1 của bạn <strong className="text-amber-400">bứt phá Nitro vượt đối thủ</strong>. Trả lời sai sẽ bị <strong className="text-rose-400">xịt lốp giảm tốc</strong>!
          </p>
        </div>

        {/* Main Form */}
        <form onSubmit={handleStart} className="space-y-6">
          
          {/* Step 1: Student Information */}
          <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs uppercase font-extrabold text-amber-400 tracking-wider flex items-center gap-2">
              <User className="w-4 h-4" /> 1. NHẬP THÔNG TIN TAY ĐUA
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">Họ và Tên Học Sinh *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nhập tên của bạn (VD: Nguyễn Văn An)..."
                  className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">Lớp Học</label>
                <input
                  type="text"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="Nhập lớp (VD: Lớp 5A / Lớp 7B)..."
                  className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Choose F1 Racer Character / Car */}
          <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs uppercase font-extrabold text-amber-400 tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> 2. CHỌN SIÊU XE CÔNG THỨC 1
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {RACER_CHARACTERS.map((char) => {
                const isSelected = selectedCharacter.id === char.id;

                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => setSelectedCharacter(char)}
                    className={`relative p-4 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                      isSelected
                        ? 'bg-slate-800 border-amber-400 shadow-lg shadow-amber-500/10 scale-102 ring-2 ring-amber-400/50'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-black px-2 py-0.5 rounded bg-slate-900 text-slate-200 border border-slate-700">
                          {char.title}
                        </span>
                        {isSelected && <span className="text-amber-400 text-xs font-black">✓ ĐÃ CHỌN</span>}
                      </div>

                      <h4 className="text-sm font-extrabold text-white mb-1">{char.name}</h4>
                      <p className="text-[11px] text-slate-400 leading-tight">{char.description}</p>
                    </div>

                    {/* F1 Car Preview Icon */}
                    <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between">
                      <div className="w-12 h-6">
                        <svg viewBox="0 0 100 40" className="w-full h-full">
                          <rect x="10" y="2" width="16" height="8" rx="2" fill="#0f172a" />
                          <rect x="70" y="2" width="16" height="8" rx="2" fill="#0f172a" />
                          <rect x="10" y="30" width="16" height="8" rx="2" fill="#0f172a" />
                          <rect x="70" y="30" width="16" height="8" rx="2" fill="#0f172a" />
                          <path d="M 5,20 Q 30,10 60,10 L 85,16 Q 95,20 85,24 L 60,30 Q 30,30 5,20 Z" fill={char.carSvgColor} />
                          <ellipse cx="45" cy="20" rx="10" ry="5" fill="#1e293b" />
                        </svg>
                      </div>
                      <span className="text-[10px] font-bold text-amber-400">
                        ⚡ 350 KM/H
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Choose Lesson Subject */}
          <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs uppercase font-extrabold text-amber-400 tracking-wider flex items-center gap-2">
                <Flag className="w-4 h-4" /> 3. CHỌN MÔN HỌC / CHỦ ĐỀ BÀI HỌC
              </h3>
              {customQuestions && (
                <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                  ✓ Có đề giáo viên
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PRESET_SUBJECTS.map((sub) => {
                const isSelected = selectedSubjectId === sub.id;

                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedSubjectId(sub.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-400 text-white shadow-md'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-700">
                        {getSubjectIcon(sub.iconName)}
                      </div>
                      <span className="text-sm font-extrabold text-white">{sub.name}</span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2">{sub.description}</p>
                    <div className="mt-2 text-[10px] font-bold text-amber-400/90">
                      • {sub.questions.length} câu hỏi
                    </div>
                  </button>
                );
              })}

              {/* Custom Teacher Preset option if available */}
              {customQuestions && customQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedSubjectId('custom_teacher')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedSubjectId === 'custom_teacher'
                      ? 'bg-cyan-500/10 border-cyan-400 text-white shadow-md'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-700">
                      <Settings className="w-5 h-5 text-cyan-400" />
                    </div>
                    <span className="text-sm font-extrabold text-cyan-300">Đề Tùy Chỉnh Giáo Viên</span>
                  </div>
                  <p className="text-xs text-slate-400">Bộ câu hỏi do giáo viên cập nhật riêng trong máy.</p>
                  <div className="mt-2 text-[10px] font-bold text-cyan-400">
                    • {customQuestions.length} câu hỏi tùy chỉnh
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Rules Brief Box */}
          <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1.5">
            <div className="font-extrabold text-amber-400 flex items-center gap-1.5">
              <span>🏎️</span> LUẬT CHƠI DÀNH CHO TAY ĐUA TRI THỨC:
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-4 list-disc text-slate-400">
              <li>Có <strong>3 Trái tim</strong> (Mạng sống). Sai 1 câu mất 1 tim.</li>
              <li>Mỗi câu có <strong>20 giây</strong> đếm ngược để chọn đáp án.</li>
              <li>Trả lời đúng +100đ, duy trì <strong>Combo liên tiếp</strong> nhận Nitro!</li>
              <li>Sử dụng 3 Quyền trợ giúp: 50:50, +15s Thời gian, Gợi ý.</li>
            </ul>
          </div>

          {/* Start Race Button */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 hover:from-amber-400 hover:via-orange-400 hover:to-red-500 text-slate-950 font-black text-lg uppercase tracking-wider rounded-2xl shadow-xl shadow-orange-500/20 transform active:scale-98 transition flex items-center justify-center gap-3"
          >
            <Flag className="w-6 h-6 animate-bounce" />
            BẮT ĐẦU ĐUA XE F1 TRI THỨC
            <Zap className="w-6 h-6 fill-slate-950" />
          </button>

        </form>
      </div>
    </div>
  );
};
