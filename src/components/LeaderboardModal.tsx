import React, { useEffect, useState } from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, X, Medal, Trash2 } from 'lucide-react';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({ isOpen, onClose }) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    if (isOpen) {
      const saved = localStorage.getItem('f1_leaderboard_data');
      if (saved) {
        try {
          setEntries(JSON.parse(saved));
        } catch (e) {
          setEntries([]);
        }
      }
    }
  }, [isOpen]);

  const handleClearLeaderboard = () => {
    if (confirm('Bạn có chắc chắn muốn xóa tất cả điểm số trong bảng xếp hạng?')) {
      localStorage.removeItem('f1_leaderboard_data');
      setEntries([]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl text-slate-100 space-y-5 animate-fadeIn">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-yellow-400">
            <Trophy className="w-6 h-6" />
            <h2 className="text-xl font-black uppercase tracking-wide">
              BẢNG XẾP HẠNG TAY ĐUA CAO ĐIỂM
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Entries List */}
        <div className="max-h-96 overflow-y-auto space-y-2 pr-1">
          {entries.length === 0 ? (
            <div className="text-center py-10 text-slate-500 italic text-sm">
              Chưa có kết quả đua nào được ghi nhận. Hãy là tay đua đầu tiên lập kỷ lục!
            </div>
          ) : (
            entries.map((entry, idx) => (
              <div
                key={entry.id || idx}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs hover:border-slate-700 transition"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-sm ${
                    idx === 0 ? 'bg-yellow-500 text-slate-950 shadow-md shadow-yellow-500/20' : idx === 1 ? 'bg-slate-300 text-slate-950' : idx === 2 ? 'bg-amber-700 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {idx + 1}
                  </span>
                  <div>
                    <div className="font-extrabold text-sm text-white">{entry.name}</div>
                    <div className="text-[11px] text-slate-400">
                      Lớp: <strong className="text-amber-400">{entry.className}</strong> • {entry.subjectName}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono text-base font-black text-amber-400">
                    {entry.score.toLocaleString()} Đ
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {'★'.repeat(entry.stars)} ({entry.correctPercentage}% Đúng) • {entry.date}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          {entries.length > 0 && (
            <button
              onClick={handleClearLeaderboard}
              className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 transition"
            >
              <Trash2 className="w-4 h-4" /> Xóa Bảng Xếp Hạng
            </button>
          )}

          <button
            onClick={onClose}
            className="ml-auto px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl transition"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
