import React, { useEffect, useState } from 'react';
import { GameStats, LeaderboardEntry, PlayerProfile, QuizSubject } from '../types';
import { generateCertificateImage } from '../utils/certificateGenerator';
import { soundFx } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Trophy, Star, Download, RotateCcw, Medal, CheckCircle2, XCircle, Clock, Zap, UserCheck } from 'lucide-react';

interface EndScreenProps {
  playerProfile: PlayerProfile;
  subject: QuizSubject;
  stats: GameStats;
  onPlayAgain: () => void;
  onBackToStart: () => void;
}

export const EndScreen: React.FC<EndScreenProps> = ({
  playerProfile,
  subject,
  stats,
  onPlayAgain,
  onBackToStart
}) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isGeneratingCert, setIsGeneratingCert] = useState(false);

  useEffect(() => {
    // Play grand celebration sound
    soundFx.playWinCelebration();

    // Trigger grand victory confetti cannon
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });

    // Save to LocalStorage Leaderboard
    const savedLeaderboardStr = localStorage.getItem('f1_leaderboard_data');
    let currentEntries: LeaderboardEntry[] = [];
    if (savedLeaderboardStr) {
      try {
        currentEntries = JSON.parse(savedLeaderboardStr);
      } catch (e) {
        currentEntries = [];
      }
    }

    const accuracyPct = Math.round((stats.correctCount / stats.totalQuestions) * 100);

    const newEntry: LeaderboardEntry = {
      id: `entry_${Date.now()}`,
      name: playerProfile.name,
      className: playerProfile.className || 'F1 Class',
      characterName: playerProfile.character.name,
      subjectName: subject.name,
      score: stats.score,
      stars: stats.stars,
      correctPercentage: accuracyPct,
      date: new Date().toLocaleDateString('vi-VN')
    };

    const updated = [...currentEntries, newEntry].sort((a, b) => b.score - a.score).slice(0, 20); // Keep top 20
    localStorage.setItem('f1_leaderboard_data', JSON.stringify(updated));
    setLeaderboard(updated);

  }, []);

  // Download Certificate PNG
  const handleDownloadReport = async () => {
    setIsGeneratingCert(true);
    try {
      const imageUrl = await generateCertificateImage(playerProfile, subject, stats);
      const downloadAnchor = document.createElement('a');
      downloadAnchor.href = imageUrl;
      downloadAnchor.download = `BaoCao_F1_${playerProfile.name.replace(/\s+/g, '_')}_${Date.now()}.png`;
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (err) {
      console.error('Error generating certificate', err);
      alert('Đã xảy ra lỗi khi tạo file báo cáo. Vui lòng thử lại!');
    } finally {
      setIsGeneratingCert(false);
    }
  };

  const accuracyPercentage = Math.round((stats.correctCount / stats.totalQuestions) * 100);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-4xl glass-panel p-6 sm:p-8 rounded-3xl border border-slate-700/80 shadow-2xl my-6 space-y-8 animate-fadeIn">
        
        {/* PODIUM VICTORY HEADER */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-black uppercase">
            <Trophy className="w-4 h-4 text-yellow-400" /> HOÀN THÀNH CHẶNG ĐUA F1 TRI THỨC
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            XIN CHÚC MỪNG, <span className="text-amber-400">{playerProfile.name}!</span>
          </h1>

          {/* Star Rating Display */}
          <div className="flex items-center justify-center gap-2 py-2">
            {[1, 2, 3].map((starIdx) => (
              <Star
                key={starIdx}
                className={`w-10 h-10 transition-all ${
                  starIdx <= stats.stars
                    ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)] scale-110 animate-bounce'
                    : 'text-slate-700 fill-slate-800'
                }`}
              />
            ))}
          </div>

          <p className="text-sm text-slate-300 max-w-lg mx-auto">
            {stats.stars === 3
              ? '🏆 XUẤT SẮC! Bạn là Nhà Vô Địch F1 Tri Thức với phong độ tuyệt vời!'
              : stats.stars === 2
              ? '🥈 RẤT TỐT! Kỹ năng lái xe đua tri thức của bạn rất ấn tượng!'
              : '🥉 CỐ GẮNG LÊN! Hãy luyện tập thêm để chinh phục trọn vẹn 3 Sao!'}
          </p>
        </div>

        {/* PERFORMANCE STATS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-center">
            <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">TỔNG ĐIỂM SỐ</div>
            <div className="text-2xl font-black text-amber-400 font-mono text-glow-yellow">
              {stats.score.toLocaleString()}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">ĐIỂM CHẶNG</div>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-center">
            <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">ĐỘ CHÍNH XÁC</div>
            <div className="text-2xl font-black text-emerald-400 font-mono">
              {accuracyPercentage}%
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">{stats.correctCount}/{stats.totalQuestions} Câu đúng</div>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-center">
            <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">THỜI GIAN ĐUA</div>
            <div className="text-2xl font-black text-cyan-400 font-mono">
              {stats.timeSpentSec}s
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">Giây hoàn thành</div>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-center">
            <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">COMBO TỐI ĐA</div>
            <div className="text-2xl font-black text-orange-400 font-mono">
              x{stats.maxCombo}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">Chuỗi Nitro liên tiếp</div>
          </div>
        </div>

        {/* LOCAL LEADERBOARD */}
        <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Medal className="w-5 h-5 text-yellow-400" />
              BẢNG XẾP HẠNG TAY ĐUA CAO ĐIỂM NHẤT (LOCAL)
            </h3>
            <span className="text-xs text-slate-400">Lưu trên thiết bị này</span>
          </div>

          <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
            {leaderboard.map((entry, idx) => {
              const isCurrentPlayer = entry.name === playerProfile.name && entry.score === stats.score;

              return (
                <div
                  key={entry.id || idx}
                  className={`flex items-center justify-between p-3 rounded-xl border text-xs ${
                    isCurrentPlayer
                      ? 'bg-amber-500/20 border-amber-400/80 text-white font-extrabold shadow-md'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-black ${
                      idx === 0 ? 'bg-yellow-500 text-slate-950' : idx === 1 ? 'bg-slate-300 text-slate-950' : idx === 2 ? 'bg-amber-700 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {idx + 1}
                    </span>
                    <div>
                      <div className="font-extrabold text-sm text-white">
                        {entry.name} {isCurrentPlayer && '(BẠN)'}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {entry.className} • {entry.subjectName}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-mono text-sm font-black text-amber-400">
                      {entry.score.toLocaleString()} Đ
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {'★'.repeat(entry.stars)} ({entry.correctPercentage}%)
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          
          {/* Download Certificate PDF/Image */}
          <button
            onClick={handleDownloadReport}
            disabled={isGeneratingCert}
            className="w-full sm:flex-1 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-base rounded-2xl shadow-xl transition flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            {isGeneratingCert ? 'ĐANG TẠO BÁO CÁO...' : 'TẢI BÁO CÁO KẾT QUẢ (ẢNH/PDF)'}
          </button>

          {/* Play Again */}
          <button
            onClick={onPlayAgain}
            className="w-full sm:flex-1 py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-base rounded-2xl shadow-xl transition flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" /> CHƠI LAI CÙNG BÀI HỌC
          </button>

          {/* Return to Start Screen */}
          <button
            onClick={onBackToStart}
            className="w-full sm:w-auto px-6 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm rounded-2xl border border-slate-700 transition"
          >
            Trở Về
          </button>

        </div>

      </div>
    </div>
  );
};
