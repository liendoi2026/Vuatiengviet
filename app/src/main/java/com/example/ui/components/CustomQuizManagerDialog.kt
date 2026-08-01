package com.example.ui.components

import android.widget.Toast
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Close
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import com.example.model.GameMode

@Composable
fun CustomQuizManagerDialog(
    onAddQuestion: (GameMode, String, String, String, String, String) -> Unit,
    onDismiss: () -> Unit
) {
    val context = LocalContext.current
    var selectedMode by remember { mutableStateOf(GameMode.VUA_TIENG_VIET) }
    var subject by remember { mutableStateOf("Tiếng Việt") }
    var targetWord by remember { mutableStateOf("") }
    var hint by remember { mutableStateOf("") }
    var explanation by remember { mutableStateOf("") }

    Dialog(onDismissRequest = onDismiss) {
        Surface(
            modifier = Modifier
                .fillMaxWidth()
                .padding(12.dp),
            shape = RoundedCornerShape(20.dp),
            color = MaterialTheme.colorScheme.surface,
            tonalElevation = 8.dp
        ) {
            Column(
                modifier = Modifier.padding(20.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "✏️ THÊM CÂU HỎI MỚI (GIÁO VIÊN)",
                        fontWeight = FontWeight.Bold,
                        fontSize = 16.sp,
                        color = MaterialTheme.colorScheme.primary
                    )
                    IconButton(onClick = onDismiss) {
                        Icon(imageVector = Icons.Default.Close, contentDescription = "Đóng")
                    }
                }

                // Mode Selector
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    FilterChip(
                        selected = selectedMode == GameMode.VUA_TIENG_VIET,
                        onClick = { selectedMode = GameMode.VUA_TIENG_VIET },
                        label = { Text("Vua Tiếng Việt") },
                        modifier = Modifier.weight(1f)
                    )
                    FilterChip(
                        selected = selectedMode == GameMode.WORDLE_ENGLISH,
                        onClick = { selectedMode = GameMode.WORDLE_ENGLISH },
                        label = { Text("Wordle Tiếng Anh") },
                        modifier = Modifier.weight(1f)
                    )
                }

                OutlinedTextField(
                    value = subject,
                    onValueChange = { subject = it },
                    label = { Text("Môn học / Chủ đề (Ví dụ: Lịch sử, Khoa học)") },
                    modifier = Modifier.fillMaxWidth(),
                    singleLine = true
                )

                OutlinedTextField(
                    value = targetWord,
                    onValueChange = { targetWord = it.uppercase() },
                    label = { Text("Từ khóa cần đoán (Viết hoa, không dấu nếu tiếng Anh)") },
                    modifier = Modifier.fillMaxWidth(),
                    singleLine = true
                )

                OutlinedTextField(
                    value = hint,
                    onValueChange = { hint = it },
                    label = { Text("Gợi ý ngắn (Gợi ý học sinh)") },
                    modifier = Modifier.fillMaxWidth(),
                    maxLines = 2
                )

                OutlinedTextField(
                    value = explanation,
                    onValueChange = { explanation = it },
                    label = { Text("Lời giải thích chi tiết (Hiển thị khi giải xong)") },
                    modifier = Modifier.fillMaxWidth(),
                    maxLines = 3
                )

                Button(
                    onClick = {
                        if (targetWord.isBlank() || hint.isBlank()) {
                            Toast.makeText(context, "Vui lòng nhập Từ khóa và Gợi ý!", Toast.LENGTH_SHORT).show()
                        } else {
                            onAddQuestion(selectedMode, subject, "Mọi lứa tuổi", targetWord.trim(), hint.trim(), explanation.trim())
                            Toast.makeText(context, "Đã thêm câu hỏi mới thành công!", Toast.LENGTH_SHORT).show()
                            onDismiss()
                        }
                    },
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Icon(imageVector = Icons.Default.Add, contentDescription = null)
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("Thêm Vào Bộ Câu Hỏi", fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}
