package com.example.model

enum class GameMode(val displayName: String, val description: String) {
    VUA_TIENG_VIET("Vua Tiếng Việt", "Ghép từ & Đoán từ khóa tiếng Việt trong 5 lượt"),
    WORDLE_ENGLISH("Wordle Tiếng Anh", "Đoán từ vựng tiếng Anh 5-6 ký tự chuẩn Wordle")
}

enum class TileState {
    EMPTY,
    TYPING,
    CORRECT,   // Green
    PRESENT,   // Yellow
    ABSENT     // Gray
}

data class QuizQuestion(
    val id: String,
    val mode: GameMode,
    val subject: String,        // e.g. "Tiếng Anh", "Tiếng Việt", "Khoa học", "Lịch sử", "Địa lý", "Toán học"
    val grade: String,          // e.g. "Tiểu học", "THCS", "THPT", "Mọi lứa tuổi"
    val targetWord: String,     // e.g. "DIEN BIEN", "PLANET", "OXYGEN"
    val scrambledWord: String = "", // e.g. "D/I/Ê/N/B/I/Ê/N"
    val hint: String,           // Clue / Definition
    val explanation: String     // Detailed explanation shown on wrong guess or answer
)

data class PlayerInfo(
    val name: String = "",
    val className: String = "",
    val avatarIndex: Int = 0
)

data class GuessResult(
    val word: String,
    val tileStates: List<TileState>
)

data class Avatar(
    val id: Int,
    val name: String,
    val emoji: String,
    val title: String
)

val AVATAR_LIST = listOf(
    Avatar(0, "Dũng Sĩ Tinh Tú", "🧙‍♂️", "Nhà Khai Thám"),
    Avatar(1, "Thầy Phù Thủy", "🧙‍♀️", "Bậc Thầy Từ Vựng"),
    Avatar(2, "Robot Thông Thái", "🤖", "Chuyên Gia Từ Khóa"),
    Avatar(3, "Phi Hành Gia", "👨‍🚀", "Chinh Phục Tri Thức"),
    Avatar(4, "Ninja Tốc Độ", "🥷", "Vua Phản Xạ")
)
