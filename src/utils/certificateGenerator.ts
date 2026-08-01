import { GameStats, PlayerProfile, QuizSubject } from '../types';

export const generateCertificateImage = (
  playerProfile: PlayerProfile,
  subject: QuizSubject,
  stats: GameStats
): Promise<string> => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      resolve('');
      return;
    }

    // 1. Dark Formula 1 High-Tech Background
    const bgGradient = ctx.createLinearGradient(0, 0, 1200, 800);
    bgGradient.addColorStop(0, '#020617');
    bgGradient.addColorStop(0.5, '#0f172a');
    bgGradient.addColorStop(1, '#020617');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, 1200, 800);

    // Grid lines accent
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 1200; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 800);
      ctx.stroke();
    }
    for (let y = 0; y < 800; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1200, y);
      ctx.stroke();
    }

    // 2. Gold / Amber Frame Border
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#f59e0b';
    ctx.strokeRect(30, 30, 1140, 740);

    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
    ctx.strokeRect(40, 40, 1120, 720);

    // Corner decorative accents
    const corners = [
      [30, 30], [1170, 30], [30, 770], [1170, 770]
    ];
    corners.forEach(([cx, cy]) => {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fill();
    });

    // 3. Header Title
    ctx.fillStyle = '#f59e0b';
    ctx.font = '900 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FORMULA 1 KNOWLEDGE CHAMPIONSHIP', 600, 95);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 42px sans-serif';
    ctx.fillText('BÁO CÁO KẾT QUẢ & CHỨNG NHẬN TAY ĐUA', 600, 150);

    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 20px sans-serif';
    ctx.fillText(`Môn học / Bài học: ${subject.name}`, 600, 185);

    // Line Divider
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
    ctx.beginPath();
    ctx.moveTo(200, 210);
    ctx.lineTo(1000, 210);
    ctx.stroke();

    // 4. Student Details Card
    ctx.fillStyle = 'rgba(30, 41, 59, 0.7)';
    ctx.roundRect(150, 235, 900, 150, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 18px sans-serif';
    ctx.fillText('HỌ VÀ TÊN HỌC SINH:', 180, 280);
    ctx.fillText('LỚP HỌC:', 180, 320);
    ctx.fillText('NHÂN VẬT RACER:', 180, 360);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 24px sans-serif';
    ctx.fillText(playerProfile.name.toUpperCase(), 400, 280);

    ctx.fillStyle = '#f59e0b';
    ctx.font = '800 22px sans-serif';
    ctx.fillText(playerProfile.className || 'F1 Class', 400, 320);

    ctx.fillStyle = '#38bdf8';
    ctx.font = '800 22px sans-serif';
    ctx.fillText(playerProfile.character.name, 400, 360);

    // 5. Score & Performance Cards Grid
    const statBoxes = [
      { label: 'TỔNG ĐIỂM SỐ', val: `${stats.score.toLocaleString()} ĐIỂM`, color: '#f59e0b' },
      { label: 'SỐ CÂU ĐÚNG', val: `${stats.correctCount} / ${stats.totalQuestions} CÂU`, color: '#10b981' },
      { label: 'THỜI GIAN ĐUA', val: `${stats.timeSpentSec} GIÂY`, color: '#38bdf8' },
      { label: 'COMBO TỐI ĐA', val: `x${stats.maxCombo}`, color: '#ec4899' }
    ];

    statBoxes.forEach((box, idx) => {
      const bx = 150 + idx * 230;
      const by = 410;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
      ctx.roundRect(bx, by, 210, 120, 12);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 14px sans-serif';
      ctx.fillText(box.label, bx + 105, by + 35);

      ctx.fillStyle = box.color;
      ctx.font = '900 26px sans-serif';
      ctx.fillText(box.val, bx + 105, by + 80);
    });

    // 6. Star Rating Badge
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 20px sans-serif';
    ctx.fillText('XẾP HẠNG DANH HIỆU:', 600, 570);

    const starStr = '★ '.repeat(stats.stars) + '☆ '.repeat(3 - stats.stars);
    ctx.fillStyle = '#f59e0b';
    ctx.font = '900 40px sans-serif';
    ctx.fillText(starStr.trim(), 600, 620);

    // 7. Footer: Date & Stamp Area
    const todayStr = new Date().toLocaleDateString('vi-VN');
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748b';
    ctx.font = '600 16px sans-serif';
    ctx.fillText(`Ngày cấp: ${todayStr}`, 150, 710);
    ctx.fillText('Mã chứng nhận: F1-KNOWLEDGE-' + Math.floor(Math.random() * 899999 + 100000), 150, 735);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 16px sans-serif';
    ctx.fillText('BAN TỔ CHỨC GIẢI ĐUA F1 TRI THỨC', 1050, 710);
    ctx.font = 'italic 14px sans-serif';
    ctx.fillText('(Ký tên & Xác nhận kết quả)', 1050, 735);

    const dataUrl = canvas.toDataURL('image/png');
    resolve(dataUrl);
  });
};
