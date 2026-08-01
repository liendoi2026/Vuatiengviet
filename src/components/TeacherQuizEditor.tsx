import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { QUIZ_DATA, saveCustomTeacherQuestions } from '../data/quizData';
import { Plus, Trash2, Edit2, Save, Download, Upload, CheckCircle2, X } from 'lucide-react';

interface TeacherQuizEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveQuestions: (questions: QuizQuestion[]) => void;
  currentQuestions: QuizQuestion[];
}

export const TeacherQuizEditor: React.FC<TeacherQuizEditorProps> = ({
  isOpen,
  onClose,
  onSaveQuestions,
  currentQuestions
}) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>(
    currentQuestions.length > 0 ? currentQuestions : QUIZ_DATA
  );
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Form State for editing / adding
  const [questionText, setQuestionText] = useState('');
  const [optionA, setOptionA] = useState('');
  const [optionB, setOptionB] = useState('');
  const [optionC, setOptionC] = useState('');
  const [optionD, setOptionD] = useState('');
  const [correctIdx, setCorrectIdx] = useState<number>(0);
  const [explanationText, setExplanationText] = useState('');
  const [hintText, setHintText] = useState('');

  if (!isOpen) return null;

  const handleEditClick = (idx: number) => {
    const q = questions[idx];
    setEditingIndex(idx);
    setQuestionText(q.question);
    setOptionA(q.options[0] || '');
    setOptionB(q.options[1] || '');
    setOptionC(q.options[2] || '');
    setOptionD(q.options[3] || '');
    setCorrectIdx(q.correctAnswer);
    setExplanationText(q.explanation);
    setHintText(q.hint);
  };

  const handleAddNewClick = () => {
    setEditingIndex(-1); // -1 means new
    setQuestionText('');
    setOptionA('');
    setOptionB('');
    setOptionC('');
    setOptionD('');
    setCorrectIdx(0);
    setExplanationText('');
    setHintText('');
  };

  const handleSaveItem = () => {
    if (!questionText.trim() || !optionA.trim() || !optionB.trim()) {
      alert('Vui lòng điền nội dung câu hỏi và ít nhất 2 đáp án (A và B)!');
      return;
    }

    const newQuestionObj: QuizQuestion = {
      id: `custom_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      question: questionText,
      options: [optionA, optionB, optionC, optionD],
      correctAnswer: correctIdx,
      explanation: explanationText || 'Không có giải thích chi tiết.',
      hint: hintText || 'Hãy đọc kỹ câu hỏi.',
      category: 'Giáo viên thiết kế'
    };

    if (editingIndex === -1) {
      setQuestions([...questions, newQuestionObj]);
    } else if (editingIndex !== null && editingIndex >= 0) {
      const updated = [...questions];
      updated[editingIndex] = newQuestionObj;
      setQuestions(updated);
    }

    setEditingIndex(null);
  };

  const handleDeleteItem = (idx: number) => {
    if (confirm('Bạn có chắc chắn muốn xóa câu hỏi này?')) {
      const updated = questions.filter((_, i) => i !== idx);
      setQuestions(updated);
    }
  };

  const handleSaveAndApply = () => {
    saveCustomTeacherQuestions(questions);
    onSaveQuestions(questions);
    alert(`Đã lưu thành công ${questions.length} câu hỏi vào bộ đề trò chơi!`);
    onClose();
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(questions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `F1_TriThuc_BoDe_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].question) {
            setQuestions(parsed);
            alert(`Đã nhập thành công ${parsed.length} câu hỏi từ file!`);
          } else {
            alert('File JSON không đúng định dạng bộ đề!');
          }
        } catch (err) {
          alert('Không thể đọc file JSON!');
        }
      };
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/50">
          <div>
            <h2 className="text-xl font-black text-amber-400 flex items-center gap-2">
              <Edit2 className="w-6 h-6 text-amber-400" />
              QUẢN LÝ & THIẾT KẾ BỘ CÂU HỎI (GIÁO VIÊN)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Thêm, sửa, xóa câu hỏi và đáp án cho trò chơi Đua Xe Công Thức 1 Tri Thức
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-800/60 p-4 rounded-xl border border-slate-700">
            <div>
              <div className="text-sm font-bold text-slate-200">
                Tổng số câu hỏi: <span className="text-cyan-400 text-base font-extrabold">{questions.length}</span> câu
              </div>
              <p className="text-[11px] text-amber-400 font-medium mt-0.5">
                🔀 Đáp án đúng và các vị trí A, B, C, D sẽ tự động được xáo trộn ngẫu nhiên mỗi lượt chơi!
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleAddNewClick}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-2 rounded-lg text-xs transition shadow-md"
              >
                <Plus className="w-4 h-4" /> Thêm Câu Hỏi Mới
              </button>

              <button
                onClick={handleExportJSON}
                className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold px-3 py-2 rounded-lg text-xs transition border border-slate-600"
              >
                <Download className="w-4 h-4" /> Tải File JSON
              </button>

              <label className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold px-3 py-2 rounded-lg text-xs transition border border-slate-600 cursor-pointer">
                <Upload className="w-4 h-4" /> Nhập từ File
                <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
              </label>
            </div>
          </div>

          {/* Form Editor when Adding/Editing */}
          {editingIndex !== null && (
            <div className="bg-slate-800/90 p-5 rounded-xl border border-amber-500/50 space-y-4 shadow-lg animate-fadeIn">
              <h3 className="text-base font-extrabold text-amber-300 border-b border-slate-700 pb-2">
                {editingIndex === -1 ? 'Thêm câu hỏi mới' : `Chỉnh sửa câu hỏi #${editingIndex + 1}`}
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nội dung câu hỏi *</label>
                <textarea
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Nhập nội dung câu hỏi trắc nghiệm..."
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              {/* 4 Choices */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { label: 'Đáp án A', val: optionA, set: setOptionA, idx: 0 },
                  { label: 'Đáp án B', val: optionB, set: setOptionB, idx: 1 },
                  { label: 'Đáp án C', val: optionC, set: setOptionC, idx: 2 },
                  { label: 'Đáp án D', val: optionD, set: setOptionD, idx: 3 }
                ].map((opt) => (
                  <div key={opt.label} className="bg-slate-900/60 p-3 rounded-lg border border-slate-700/80">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-bold text-slate-300">{opt.label}</label>
                      <label className="flex items-center gap-1 text-xs text-amber-400 cursor-pointer font-semibold">
                        <input
                          type="radio"
                          name="correctOption"
                          checked={correctIdx === opt.idx}
                          onChange={() => setCorrectIdx(opt.idx)}
                          className="accent-amber-400"
                        />
                        Chọn làm Đáp án Đúng
                      </label>
                    </div>
                    <input
                      type="text"
                      value={opt.val}
                      onChange={(e) => opt.set(e.target.value)}
                      placeholder={`Nhập lựa chọn ${opt.label.split(' ')[1]}`}
                      className={`w-full bg-slate-950 border ${correctIdx === opt.idx ? 'border-emerald-500 bg-emerald-950/20' : 'border-slate-700'} rounded p-2 text-sm text-white focus:outline-none`}
                    />
                  </div>
                ))}
              </div>

              {/* Explanation & Hint */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Lời giải thích chi tiết (hiển thị khi học sinh làm sai)</label>
                  <input
                    type="text"
                    value={explanationText}
                    onChange={(e) => setExplanationText(e.target.value)}
                    placeholder="Giải thích vì sao đáp án này đúng..."
                    className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Gợi ý trợ giúp</label>
                  <input
                    type="text"
                    value={hintText}
                    onChange={(e) => setHintText(e.target.value)}
                    placeholder="Gợi ý ngắn cho quyền trợ giúp Gợi Ý..."
                    className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Save / Cancel buttons */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setEditingIndex(null)}
                  className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-bold transition"
                >
                  Hủy
                </button>
                <button
                  onClick={handleSaveItem}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg text-xs font-black transition flex items-center gap-1 shadow"
                >
                  <CheckCircle2 className="w-4 h-4" /> Lưu Câu Hỏi Này
                </button>
              </div>
            </div>
          )}

          {/* List of Questions */}
          <div className="space-y-3">
            {questions.map((q, idx) => (
              <div
                key={q.id || idx}
                className="flex items-start justify-between gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 hover:border-slate-700 transition"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-black rounded-md">
                      Câu #{idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-slate-100">{q.question}</h4>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    {q.options.map((opt, oIdx) => (
                      <div
                        key={oIdx}
                        className={`p-1.5 rounded border ${
                          q.correctAnswer === oIdx
                            ? 'bg-emerald-950/50 border-emerald-500 text-emerald-300 font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt} {q.correctAnswer === oIdx ? '✓' : ''}
                      </div>
                    ))}
                  </div>

                  {q.explanation && (
                    <div className="text-xs text-slate-400 italic">
                      💡 Lời giải thích: {q.explanation}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleEditClick(idx)}
                    className="p-2 text-cyan-400 hover:bg-slate-800 rounded-lg transition"
                    title="Sửa câu hỏi"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteItem(idx)}
                    className="p-2 text-rose-400 hover:bg-slate-800 rounded-lg transition"
                    title="Xóa câu hỏi"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-5 border-t border-slate-800 bg-slate-950/80">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold text-xs transition"
          >
            Đóng Không Lưu
          </button>
          
          <button
            onClick={handleSaveAndApply}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black rounded-xl text-sm transition shadow-lg shadow-emerald-500/20"
          >
            <Save className="w-5 h-5" /> ÁP DỤNG VÀO TRÒ CHƠI
          </button>
        </div>

      </div>
    </div>
  );
};
