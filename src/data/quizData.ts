import { QuizQuestion, QuizSubject, RacerCharacter } from '../types';

/**
 * ============================================================================
 * [DANH SÁCH CÂU HỎI QUIZ_DATA CHÍNH - GIÁO VIÊN CÓ THỂ CHỈNH SỬA TẠI ĐÂY]
 * ============================================================================
 * Cấu trúc mỗi câu hỏi:
 * - id: Mã định danh
 * - question: Nội dung câu hỏi
 * - options: Mảng 4 lựa chọn [A, B, C, D]
 * - correctAnswer: Chỉ số đáp án đúng (0 = A, 1 = B, 2 = C, 3 = D)
 * - explanation: Lời giải thích chi tiết khi học sinh làm sai
 * - hint: Gợi ý trợ giúp
 */
export const QUIZ_DATA: QuizQuestion[] = [
  {
    id: 'eng_1',
    question: 'Which word means "Xe đua Công thức 1" in English?',
    options: ['Formula 1 Racing Car', 'Bicycle', 'Helicopter', 'Submarine'],
    correctAnswer: 0,
    explanation: '"Formula 1 Racing Car" nghĩa là xe đua Công thức 1.',
    hint: 'Chữ cái đầu tiên bắt đầu bằng từ Formula.',
    category: 'Tiếng Anh'
  },
  {
    id: 'eng_2',
    question: 'Choose the correct sentence:',
    options: [
      'He drive very fast on the track.',
      'He drives very fast on the track.',
      'He driving very fast on the track.',
      'He drive fastly on the track.'
    ],
    correctAnswer: 1,
    explanation: 'Chủ ngữ ngôi thứ 3 số ít "He" trong thì Hiện tại đơn đi với động từ "drives" thêm -s.',
    hint: 'Chú ý chia động từ theo chủ ngữ ngôi thứ 3 số ít "He".',
    category: 'Tiếng Anh'
  },
  {
    id: 'eng_3',
    question: 'What is the opposite of "FAST"?',
    options: ['Quick', 'Rapid', 'Slow', 'Speedy'],
    correctAnswer: 2,
    explanation: 'Trái nghĩa với "Fast" (nhanh) là "Slow" (chậm).',
    hint: 'Từ này nghĩa là chậm chạp.',
    category: 'Tiếng Anh'
  },
  {
    id: 'eng_4',
    question: 'Fill in the blank: "Formula 1 drivers must stay ______ to react quickly."',
    options: ['focused', 'sleeping', 'bored', 'tired'],
    correctAnswer: 0,
    explanation: '"Stay focused" có nghĩa là luôn giữ tập trung cao độ.',
    hint: 'Các tay đua cần tập trung cao độ vào đường đua.',
    category: 'Tiếng Anh'
  },
  {
    id: 'eng_5',
    question: 'What is the highest speed unit used in F1 racing?',
    options: ['Kilometers per hour (km/h)', 'Litres', 'Grams', 'Meters'],
    correctAnswer: 0,
    explanation: 'Đơn vị đo tốc độ xe đua phổ biến là KM/H (Kilometers per hour).',
    hint: 'Đơn vị đo quãng đường chia cho thời gian.',
    category: 'Tiếng Anh'
  },
  {
    id: 'math_1',
    question: 'Một xe đua F1 chạy với vận tốc 300 km/h. Trong 30 phút xe đi được bao nhiêu km?',
    options: ['150 km', '300 km', '100 km', '600 km'],
    correctAnswer: 0,
    explanation: '30 phút = 0.5 giờ. Quãng đường s = v × t = 300 × 0.5 = 150 km.',
    hint: '30 phút bằng một nửa (1/2) giờ.',
    category: 'Toán Học'
  },
  {
    id: 'math_2',
    question: 'Giá trị của biểu thức 120 + 80 × 2 là bao nhiêu?',
    options: ['400', '280', '200', '360'],
    correctAnswer: 1,
    explanation: 'Thực hiện phép nhân trước: 80 × 2 = 160. Sau đó cộng: 120 + 160 = 280.',
    hint: 'Quy tắc tính: Nhân chia trước, cộng trừ sau!',
    category: 'Toán Học'
  },
  {
    id: 'math_3',
    question: 'Một vòng đua F1 dài 5 km. Xe đua phải chạy 50 vòng. Tổng quãng đường cuộc đua là:',
    options: ['25 km', '250 km', '500 km', '100 km'],
    correctAnswer: 1,
    explanation: 'Tổng quãng đường = Số vòng × Độ dài 1 vòng = 50 × 5 = 250 km.',
    hint: 'Lấy 50 nhân với 5.',
    category: 'Toán Học'
  },
  {
    id: 'sci_1',
    question: 'Lực nào giúp lốp xe bám chặt vào mặt đường đua khi xe tăng tốc?',
    options: ['Lực ma sát', 'Lực hấp dẫn', 'Lực đàn hồi', 'Lực từ'],
    correctAnswer: 0,
    explanation: 'Lực ma sát giữa lốp xe và mặt đường giúp xe không bị trượt và bám đường tốt hơn.',
    hint: 'Lực xuất hiện ở bề mặt tiếp xúc chống lại sự trượt.',
    category: 'Khoa Học'
  },
  {
    id: 'sci_2',
    question: 'Hành tinh nào trong Hệ Mặt Trời được mệnh danh là "Hành tinh Đỏ"?',
    options: ['Mặt Trăng', 'Hỏa Tinh (Mars)', 'Thủy Tinh', 'Mộc Tinh'],
    correctAnswer: 1,
    explanation: 'Hỏa Tinh (Mars) có bề mặt chứa nhiều sắt ô-xít nên có màu đỏ đặc trưng.',
    hint: 'Hành tinh thứ 4 tính từ Mặt Trời.',
    category: 'Khoa Học'
  },
  {
    id: 'his_1',
    question: 'Chiến thắng Điện Biên Phủ "lừng lẫy năm châu, chấn động địa cầu" diễn ra vào năm nào?',
    options: ['1945', '1954', '1975', '1930'],
    correctAnswer: 1,
    explanation: 'Chiến dịch Điện Biên Phủ toàn thắng vào ngày 7 tháng 5 năm 1954.',
    hint: 'Năm 1954 với hiệp định Giơ-ne-vơ.',
    category: 'Lịch Sử'
  },
  {
    id: 'his_2',
    question: 'Ai là vị vua đầu tiên của triều đại Nhà Lý ở Việt Nam?',
    options: ['Lý Thái Tổ (Lý Công Uẩn)', 'Lý Thánh Tông', 'Lý Nhân Tông', 'Lý Chiêu Hoàng'],
    correctAnswer: 0,
    explanation: 'Lý Thái Tổ (Lý Công Uẩn) lên ngôi năm 1009 và dời đô về Thăng Long năm 1010.',
    hint: 'Vị vua dời đô từ Hoa Lư về Thăng Long.',
    category: 'Lịch Sử'
  }
];

export const PRESET_SUBJECTS: QuizSubject[] = [
  {
    id: 'all_mix',
    name: 'Tri Thức Tổng Hợp F1',
    description: 'Thách thức trí tuệ đa lĩnh vực: Tiếng Anh, Toán, Khoa học & Lịch sử!',
    iconName: 'Zap',
    gradeLevel: 'Mọi lứa tuổi',
    questions: QUIZ_DATA
  },
  {
    id: 'english_f1',
    name: 'Tiếng Anh Đua Tốc Độ',
    description: 'Luyện từ vựng, ngữ pháp và mẫu câu Tiếng Anh siêu tốc.',
    iconName: 'Languages',
    gradeLevel: 'Tiểu học & THCS',
    questions: [
      {
        id: 'eng_101',
        question: 'Which word is a SYNONYM of "VICTORY"?',
        options: ['Win', 'Loss', 'Defeat', 'Failure'],
        correctAnswer: 0,
        explanation: '"Victory" đồng nghĩa với "Win" (chiến thắng).',
        hint: 'Nghĩa là giành chiến thắng.',
        category: 'Tiếng Anh'
      },
      {
        id: 'eng_102',
        question: 'Choose the correct form: "The F1 driver ______ the finish line first yesterday."',
        options: ['cross', 'crossed', 'is crossing', 'crosses'],
        correctAnswer: 1,
        explanation: 'Trạng từ "yesterday" chỉ thời gian quá khứ nên dùng thì Quá khứ đơn "crossed".',
        hint: 'Dấu hiệu "yesterday" (ngày hôm qua) dùng Quá khứ đơn.',
        category: 'Tiếng Anh'
      },
      {
        id: 'eng_103',
        question: 'What is the English word for "Đường đua"?',
        options: ['Racetrack', 'Airport', 'Harbor', 'Station'],
        correctAnswer: 0,
        explanation: '"Racetrack" hoặc "Race circuit" nghĩa là đường đua.',
        hint: 'Từ ghép gồm "Race" và "Track".',
        category: 'Tiếng Anh'
      },
      {
        id: 'eng_104',
        question: 'Complete the proverb: "Practice makes ______."',
        options: ['perfect', 'faster', 'slow', 'good'],
        correctAnswer: 0,
        explanation: 'Tục ngữ tiếng Anh: "Practice makes perfect" (Khổ luyện thành tài / Có công mài sắt có ngày nên kim).',
        hint: 'Có nghĩa là hoàn hảo.',
        category: 'Tiếng Anh'
      },
      {
        id: 'eng_105',
        question: 'Which sign means "Tăng tốc" in driving context?',
        options: ['Accelerate', 'Brake', 'Stop', 'Park'],
        correctAnswer: 0,
        explanation: '"Accelerate" nghĩa là đạp ga tăng tốc.',
        hint: 'Ngược nghĩa với "Brake" (hãm phanh).',
        category: 'Tiếng Anh'
      },
      {
        id: 'eng_106',
        question: 'Choose the correct pronoun: "My car is faster than ______."',
        options: ['yours', 'you', 'your', 'yourself'],
        correctAnswer: 0,
        explanation: '"Yours" là đại từ sở hữu thay thế cho "your car".',
        hint: 'Đại từ sở hữu đứng một mình ở cuối câu so sánh.',
        category: 'Tiếng Anh'
      },
      {
        id: 'eng_107',
        question: 'Select the word with correct spelling:',
        options: ['Champion', 'Champyon', 'Chanpion', 'Chambion'],
        correctAnswer: 0,
        explanation: '"Champion" nghĩa là nhà vô địch được viết chính xác là C-H-A-M-P-I-O-N.',
        hint: 'Bắt đầu bằng C-H-A-M-P.',
        category: 'Tiếng Anh'
      },
      {
        id: 'eng_108',
        question: 'What does "Pit Stop" mean in F1 racing?',
        options: [
          'Trạm kỹ thuật thay lốp & tiếp nhiên liệu',
          'Trạm thu phí đường bộ',
          'Điểm xuất phát cuộc đua',
          'Khách sạn cho tay đua'
        ],
        correctAnswer: 0,
        explanation: '"Pit stop" là trạm dừng kỹ thuật ngắn trên đường đua để thay lốp, kiểm tra xe.',
        hint: 'Nơi đội ngũ kỹ thuật thay lốp siêu tốc trong vài giây.',
        category: 'Tiếng Anh'
      }
    ]
  },
  {
    id: 'math_f1',
    name: 'Toán Học Siêu Tốc',
    description: 'Tính nhẩm nhanh, giải toán logic và vận tốc tăng tốc xe đua.',
    iconName: 'Calculator',
    gradeLevel: 'Lớp 3 - Lớp 7',
    questions: [
      {
        id: 'math_101',
        question: 'Một xe đua đi quãng đường 240 km trong 2 giờ. Vận tốc trung bình của xe là bao nhiêu?',
        options: ['120 km/h', '240 km/h', '100 km/h', '80 km/h'],
        correctAnswer: 0,
        explanation: 'Vận tốc v = s / t = 240 / 2 = 120 km/h.',
        hint: 'Lấy quãng đường chia cho thời gian.',
        category: 'Toán Học'
      },
      {
        id: 'math_102',
        question: 'Giá trị của x trong phép tính: 5x - 15 = 35 là:',
        options: ['10', '8', '5', '12'],
        correctAnswer: 0,
        explanation: '5x = 35 + 15 = 50 => x = 50 / 5 = 10.',
        hint: 'Chuyển -15 sang vế phải thành +15.',
        category: 'Toán Học'
      },
      {
        id: 'math_103',
        question: 'Một đội đua thay 4 lốp xe hết đúng 2.4 giây. Hỏi thời gian trung bình thay 1 lốp là bao nhiêu?',
        options: ['0.6 giây', '0.4 giây', '1.2 giây', '0.8 giây'],
        correctAnswer: 0,
        explanation: 'Thời gian 1 lốp = 2.4 / 4 = 0.6 giây.',
        hint: 'Lấy 2.4 chia cho 4.',
        category: 'Toán Học'
      },
      {
        id: 'math_104',
        question: 'Diện tích hình vuông có chu vi 36 cm là bao nhiêu?',
        options: ['81 cm²', '36 cm²', '64 cm²', '100 cm²'],
        correctAnswer: 0,
        explanation: 'Cạnh hình vuông = 36 / 4 = 9 cm. Diện tích S = 9 × 9 = 81 cm².',
        hint: 'Tìm độ dài cạnh bằng cách lấy chu vi chia 4, sau đó tính cạnh × cạnh.',
        category: 'Toán Học'
      },
      {
        id: 'math_105',
        question: 'Số nhỏ nhất có 3 chữ số khác nhau là số nào?',
        options: ['102', '100', '101', '123'],
        correctAnswer: 0,
        explanation: 'Số nhỏ nhất có 3 chữ số khác nhau là 102 (chữ số hàng trăm là 1, hàng chục là 0, hàng đơn vị là 2).',
        hint: 'Chữ số hàng trăm là 1, hàng chục là 0, hàng đơn vị là số khác 0 và 1.',
        category: 'Toán Học'
      },
      {
        id: 'math_106',
        question: 'Xe A chạy với vận tốc 90 km/h. Xe B chạy với 25 m/s. Xe nào chạy nhanh hơn?',
        options: ['Cả hai chạy bằng nhau', 'Xe A nhanh hơn', 'Xe B nhanh hơn', 'Không so sánh được'],
        correctAnswer: 0,
        explanation: 'Quy đổi: 25 m/s = 25 × 3.6 = 90 km/h. Như vậy vận tốc hai xe bằng nhau!',
        hint: 'Quy đổi m/s ra km/h bằng cách nhân với 3.6.',
        category: 'Toán Học'
      }
    ]
  },
  {
    id: 'science_f1',
    name: 'Khoa Học & Động Cơ',
    description: 'Khám phá thế giới tự nhiên, vật lý, lực ma sát và khí động học F1.',
    iconName: 'Atom',
    gradeLevel: 'Tiểu học & THCS',
    questions: [
      {
        id: 'sci_201',
        question: 'Cánh gió (Spoiler/Wing) trên xe F1 có tác dụng khí động học chính là gì?',
        options: [
          'Tạo lực ép xuống (Downforce) giúp xe bám đường ở tốc độ cao',
          'Giúp xe bay lên trên không',
          'Dùng để che nắng cho tay đua',
          'Làm xe chạy chậm lại hoàn toàn'
        ],
        correctAnswer: 0,
        explanation: 'Cánh gió tạo lực ép khí động học (Downforce) dìm xe xuống mặt đường, giữ xe bám cua cực tốt.',
        hint: 'Lực ép xe xuống mặt đường để không bị bay hay trật bánh khi cua gấp.',
        category: 'Khoa Học'
      },
      {
        id: 'sci_202',
        question: 'Chất nào chiếm tỉ lệ phần trăm nhiều nhất trong không khí trái đất?',
        options: ['Khí Nitơ (Nitrogen)', 'Khí Ôxy (Oxygen)', 'Khí Cacbonic (CO2)', 'Khí Hidro'],
        correctAnswer: 0,
        explanation: 'Khí Nitơ chiếm khoảng 78% thể tích không khí Trái Đất, Ôxy chiếm khoảng 21%.',
        hint: 'Chiếm khoảng 78% thể tích không khí.',
        category: 'Khoa Học'
      },
      {
        id: 'sci_203',
        question: 'Thức ăn được tiêu hóa chính và hấp thụ dinh dưỡng nhiều nhất ở bộ phận nào?',
        options: ['Ruột nhỏ (Ruột non)', 'Dạ dày', 'Ruột già', 'Thực quản'],
        correctAnswer: 0,
        explanation: 'Ruột non là nơi diễn ra quá trình tiêu hóa và hấp thụ phần lớn chất dinh dưỡng vào máu.',
        hint: 'Nằm giữa dạ dày và ruột già, có độ dài rất lớn.',
        category: 'Khoa Học'
      },
      {
        id: 'sci_204',
        question: 'Hiện tượng Trái Đất tự quay quanh trục sinh ra hiện tượng gì?',
        options: ['Ngày và Đêm', 'Bốn mùa trong năm', 'Thủy triều', 'Nhật thực'],
        correctAnswer: 0,
        explanation: 'Trái Đất tự quay quanh trục từ Tây sang Đông mất 24 giờ tạo ra hiện tượng Ngày và Đêm luân phiên.',
        hint: 'Xảy ra luân phiên trong chu kỳ 24 giờ.',
        category: 'Khoa Học'
      },
      {
        id: 'sci_205',
        question: 'Âm thanh không thể truyền qua môi trường nào sau đây?',
        options: ['Chân không', 'Nước', 'Không khí', 'Kim loại'],
        correctAnswer: 0,
        explanation: 'Âm thanh cần môi trường vật chất (rắn, lỏng, khí) để lan truyền sóng. Trong chân không không có hạt vật chất.',
        hint: 'Môi trường hoàn toàn không có không khí hay hạt vật chất nào (như ngoài vũ trụ).',
        category: 'Khoa Học'
      }
    ]
  },
  {
    id: 'history_f1',
    name: 'Lịch Sử Việt Nam & Thế Giới',
    description: 'Hành trình vượt thời gian cùng các chiến công hiển hách.',
    iconName: 'Landmark',
    gradeLevel: 'Tiểu học & THCS',
    questions: [
      {
        id: 'his_301',
        question: 'Ai là người cắm cờ chiến thắng trên mái hầm Đờ Cát (Castries) tại Điện Biên Phủ?',
        options: ['Tạ Quốc Luật', 'Bế Văn Đàn', 'Phan Đình Giót', 'Tô Vĩnh Diện'],
        correctAnswer: 0,
        explanation: 'Chiều ngày 7/5/1954, Đại đội trưởng Tạ Quốc Luật cùng đồng đội xông vào hầm bắt sống Đờ Cát và cắm cờ chiến thắng.',
        hint: 'Tên vị đại đội trưởng kiên cường.',
        category: 'Lịch Sử'
      },
      {
        id: 'his_302',
        question: 'Ngô Quyền đánh tan quân Nam Hán trên sông Bạch Đằng năm nào?',
        options: ['Năm 938', 'Năm 1010', 'Năm 1288', 'Năm 981'],
        correctAnswer: 0,
        explanation: 'Chiến thắng Bạch Đằng năm 938 kết thúc hơn 1000 năm Bắc thuộc, mở ra thời kỳ độc lập tự chủ lâu dài.',
        hint: 'Chiến thắng cọc gỗ nổi tiếng năm 938.',
        category: 'Lịch Sử'
      },
      {
        id: 'his_303',
        question: 'Chủ tịch Hồ Chí Minh đọc Bản Tuyên ngôn Độc lập tại đâu vào ngày 2/9/1945?',
        options: ['Quảng trường Ba Đình, Hà Nội', 'Bến Nhà Rồng, TPHCM', 'Tân Trào, Tuyên Quang', 'Cố đô Huế'],
        correctAnswer: 0,
        explanation: 'Ngày 2/9/1945 tại Quảng trường Ba Đình, Hà Nội, Bác Hồ đọc Bản Tuyên ngôn Độc lập khai sinh nước VNDCCH.',
        hint: 'Quảng trường lớn trung tâm thủ đô Hà Nội.',
        category: 'Lịch Sử'
      },
      {
        id: 'his_304',
        question: 'Triều đại phong kiến cuối cùng trong lịch sử Việt Nam là triều đại nào?',
        options: ['Triều Nguyễn', 'Triều Lê', 'Triều Trần', 'Triều Lý'],
        correctAnswer: 0,
        explanation: 'Triều Nguyễn (1802 - 1945) là triều đại phong kiến cuối cùng của Việt Nam.',
        hint: 'Triều đại gắn liền với Cố đô Huế.',
        category: 'Lịch Sử'
      }
    ]
  }
];

export const RACER_CHARACTERS: RacerCharacter[] = [
  {
    id: 'red_fire',
    name: 'Đoạt Mệnh Đỏ (Red Fire)',
    title: 'Thần Tốc Lửa',
    color: '#ef4444',
    accentBg: 'from-red-600 to-rose-900',
    carSvgColor: '#dc2626',
    avatarIcon: 'Flame',
    description: 'Siêu xe Công thức 1 trang bị động cơ Nitro kép cực mạnh.',
    speedStat: 5
  },
  {
    id: 'blue_lightning',
    name: 'Sấm Sét Xanh (Blue Lightning)',
    title: 'Xung Điện Tốc Độ',
    color: '#3b82f6',
    accentBg: 'from-blue-600 to-indigo-900',
    carSvgColor: '#2563eb',
    avatarIcon: 'Zap',
    description: 'Thiết kế khí động học vi mô giúp bám đường cực kỳ mượt mà.',
    speedStat: 5
  },
  {
    id: 'emerald_emerald',
    name: 'Mãng Xà Lục (Emerald Racer)',
    title: 'Cuồng Phong Xanh',
    color: '#10b981',
    accentBg: 'from-emerald-600 to-teal-900',
    carSvgColor: '#059669',
    avatarIcon: 'Wind',
    description: 'Trang bị cảm biến AI giúp cua góc cực ngọt và ổn định.',
    speedStat: 4
  },
  {
    id: 'cyber_gold',
    name: 'Hoàng Kim (Cyber Gold)',
    title: 'Huyền Thoại Vàng',
    color: '#eab308',
    accentBg: 'from-amber-500 to-yellow-800',
    carSvgColor: '#d97706',
    avatarIcon: 'Crown',
    description: 'Vỏ titan nguyên chất siêu nhẹ, tăng tốc vượt bậc ở mọi chặng.',
    speedStat: 5
  }
];

// Helper to save custom teacher quiz set to localStorage
export const getCustomTeacherQuestions = (): QuizQuestion[] | null => {
  try {
    const data = localStorage.getItem('f1_teacher_custom_questions');
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading custom questions', err);
  }
  return null;
};

export const saveCustomTeacherQuestions = (questions: QuizQuestion[]) => {
  try {
    localStorage.setItem('f1_teacher_custom_questions', JSON.stringify(questions));
  } catch (err) {
    console.error('Error saving custom questions', err);
  }
};
