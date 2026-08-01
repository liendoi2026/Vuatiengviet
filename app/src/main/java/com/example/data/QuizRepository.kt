package com.example.data

import com.example.model.GameMode
import com.example.model.QuizQuestion

/**
 * =========================================================================
 *  BẢNG DỮ LIỆU CÂU HỎI (QUIZ_DATA) - DỄ DÀNG CHỈNH SỬA & THÊM MỚI BỞI GIÁO VIÊN
 * =========================================================================
 */
val QUIZ_DATA = listOf(
    // ----- WORDLE TIẾNG ANH (ENGLISH WORDLE - 5 & 6 LETTER WORDS) -----
    QuizQuestion(
        id = "eng_1",
        mode = GameMode.WORDLE_ENGLISH,
        subject = "Tiếng Anh",
        grade = "Mọi lứa tuổi",
        targetWord = "APPLE",
        scrambledWord = "P A L P E",
        hint = "A round sweet red or green fruit that keeps the doctor away!",
        explanation = "Apple (Quả táo): Loại trái cây giàu vitamin C và chất xơ phổ biến nhất thế giới."
    ),
    QuizQuestion(
        id = "eng_2",
        mode = GameMode.WORDLE_ENGLISH,
        subject = "Tiếng Anh",
        grade = "Mọi lứa tuổi",
        targetWord = "EARTH",
        scrambledWord = "R E T H A",
        hint = "The third planet from the Sun and our home planet.",
        explanation = "Earth (Trái Đất): Hành tinh duy nhất trong Hệ Mặt Trời được biết đến là có sự sống."
    ),
    QuizQuestion(
        id = "eng_3",
        mode = GameMode.WORDLE_ENGLISH,
        subject = "Khoa học",
        grade = "THCS",
        targetWord = "PLANT",
        scrambledWord = "L A N T P",
        hint = "A living organism that converts sunlight into food via photosynthesis.",
        explanation = "Plant (Thực vật): Sinh vật quang hợp tạo ra khí Oxy cho bầu khí quyển Trái Đất."
    ),
    QuizQuestion(
        id = "eng_4",
        mode = GameMode.WORDLE_ENGLISH,
        subject = "Tiếng Anh",
        grade = "Mọi lứa tuổi",
        targetWord = "WATER",
        scrambledWord = "T E R W A",
        hint = "Essential clear liquid with chemical formula H2O.",
        explanation = "Water (Nước): Hợp chất hóa học H2O thiết yếu chiếm hơn 70% bề mặt Trái Đất."
    ),
    QuizQuestion(
        id = "eng_5",
        mode = GameMode.WORDLE_ENGLISH,
        subject = "Tiếng Anh",
        grade = "THCS",
        targetWord = "SOLAR",
        scrambledWord = "L O R A S",
        hint = "Relating to or determined by the Sun energy.",
        explanation = "Solar (Thuộc Mặt Trời): Năng lượng Mặt Trời là nguồn năng lượng tái tạo sạch và vô tận."
    ),
    QuizQuestion(
        id = "eng_6",
        mode = GameMode.WORDLE_ENGLISH,
        subject = "Tiếng Anh",
        grade = "Mọi lứa tuổi",
        targetWord = "SMART",
        scrambledWord = "M A R T S",
        hint = "Having or showing quick intelligence or cleverness.",
        explanation = "Smart (Thông minh / Sáng trí): Từ miêu tả khả năng tư duy và phản xạ trí tuệ tốt."
    ),
    QuizQuestion(
        id = "eng_7",
        mode = GameMode.WORDLE_ENGLISH,
        subject = "Khoa học",
        grade = "THCS",
        targetWord = "OXYGEN",
        scrambledWord = "G E N Y X O",
        hint = "Colorless gas essential for human respiration (Chemical symbol O).",
        explanation = "Oxygen (Khí Oxy): Nguyên tố hóa học duy trì sự sống cho động vật và con người."
    ),
    QuizQuestion(
        id = "eng_8",
        mode = GameMode.WORDLE_ENGLISH,
        subject = "Lịch sử",
        grade = "THCS",
        targetWord = "LEADER",
        scrambledWord = "E D A R L E",
        hint = "A person who leads or commands a group, organization, or country.",
        explanation = "Leader (Lãnh đạo / Người dẫn đường): Người có tầm nhìn và định hướng cho tập thể."
    ),

    // ----- VUA TIẾNG VIỆT (VIETNAMESE WORDLE & UNSCRAMBLE) -----
    QuizQuestion(
        id = "vn_1",
        mode = GameMode.VUA_TIENG_VIET,
        subject = "Lịch sử",
        grade = "Mọi lứa tuổi",
        targetWord = "DIEN BIEN",
        scrambledWord = "Đ I Ệ N B I Ế N",
        hint = "Chiến thắng lừng lẫy năm 1954 'chấn động địa cầu'.",
        explanation = "Chiến dịch Điện Biên Phủ (1954): Chiến thắng lịch sử chấm dứt ách thống trị của thực dân Pháp tại Đông Dương."
    ),
    QuizQuestion(
        id = "vn_2",
        mode = GameMode.VUA_TIENG_VIET,
        subject = "Địa lý",
        grade = "Mọi lứa tuổi",
        targetWord = "SONG HONG",
        scrambledWord = "S Ô N G H Ồ N G",
        hint = "Dòng sông lớn nhất miền Bắc Việt Nam bồi đắp phù sa cho đồng bằng sông Hồng.",
        explanation = "Sông Hồng: Dòng sông mang phù sa màu mỡ và là nôi văn minh lúa nước của dân tộc Việt Nam."
    ),
    QuizQuestion(
        id = "vn_3",
        mode = GameMode.VUA_TIENG_VIET,
        subject = "Tiếng Việt",
        grade = "Tiểu học",
        targetWord = "TRUONG SON",
        scrambledWord = "T R Ư Ờ N G S Ơ N",
        hint = "Dãy núi dài nhất Việt Nam được mệnh danh là 'xương sống' của Bán đảo Đông Dương.",
        explanation = "Dãy Trường Sơn: Dãy núi hùng vĩ gắn liền với Đường Trường Sơn huyền thoại trong kháng chiến."
    ),
    QuizQuestion(
        id = "vn_4",
        mode = GameMode.VUA_TIENG_VIET,
        subject = "Khoa học",
        grade = "THCS",
        targetWord = "QUANG HOP",
        scrambledWord = "Q U A N G H Ợ P",
        hint = "Quá trình cây xanh dùng ánh sáng Mặt Trời tổng hợp chất dinh dưỡng và giải phóng Oxy.",
        explanation = "Quang hợp: Phản ứng sinh học giúp cây xanh tạo chất hữu cơ và hấp thụ khí CO2."
    ),
    QuizQuestion(
        id = "vn_5",
        mode = GameMode.VUA_TIENG_VIET,
        subject = "Toán học",
        grade = "Tiểu học",
        targetWord = "HINH TRU",
        scrambledWord = "H Ì N H T R Ụ",
        hint = "Hình khối không gian có 2 đáy là 2 hình tròn bằng nhau (ví dụ: lon nước, ống cống).",
        explanation = "Hình trụ: Khối không gian học trong chương trình Toán hình học cơ bản."
    ),
    QuizQuestion(
        id = "vn_6",
        mode = GameMode.VUA_TIENG_VIET,
        subject = "Tiếng Việt",
        grade = "Mọi lứa tuổi",
        targetWord = "DOAN KET",
        scrambledWord = "Đ O Ạ N K Ế T",
        hint = "Truyền thống quý báu của dân tộc Việt Nam giúp vượt qua mọi khó khăn thử thách.",
        explanation = "Đoàn kết: 'Đoàn kết, đoàn kết, đại đoàn kết - Thành công, thành công, đại thành công'."
    ),
    QuizQuestion(
        id = "vn_7",
        mode = GameMode.VUA_TIENG_VIET,
        subject = "Tiếng Việt",
        grade = "Tiểu học",
        targetWord = "HIU THAO",
        scrambledWord = "H I Ế U T H Ả O",
        hint = "Phẩm chất tôn kính, chăm sóc ông bà cha mẹ của con cháu.",
        explanation = "Hiếu thảo: Đức tính hàng đầu trong đạo lý làm người của dân tộc Việt Nam."
    ),
    QuizQuestion(
        id = "vn_8",
        mode = GameMode.VUA_TIENG_VIET,
        subject = "Khoa học",
        grade = "THCS",
        targetWord = "KHI OXY",
        scrambledWord = "K H Í O X Y",
        hint = "Khí chiếm khoảng 21% thể tích không khí, cần thiết cho sự sống duy trì hô hấp.",
        explanation = "Khí Oxy (O2): Dạng đơn chất giúp duy trì sự sống và sự cháy."
    )
)

class QuizRepository {
    fun getQuestions(mode: GameMode, subjectFilter: String = "Tất cả"): List<QuizQuestion> {
        val filtered = QUIZ_DATA.filter { it.mode == mode }
        if (subjectFilter == "Tất cả") {
            return filtered.shuffled()
        }
        val bySubject = filtered.filter { it.subject.equals(subjectFilter, ignoreCase = true) }
        return if (bySubject.isNotEmpty()) bySubject.shuffled() else filtered.shuffled()
    }
}
