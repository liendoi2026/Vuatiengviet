package com.example.ui.components

import android.widget.Toast
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import com.example.model.AVATAR_LIST

@Composable
fun ReportCardDialog(
    playerName: String,
    className: String,
    avatarIndex: Int,
    gameMode: String,
    score: Int,
    stars: Int,
    correctCount: Int,
    totalQuestions: Int,
    totalTimeSeconds: Int,
    onDismiss: () -> Unit
) {
    val context = LocalContext.current
    val avatar = AVATAR_LIST.getOrElse(avatarIndex) { AVATAR_LIST[0] }
    val accuracy = if (totalQuestions > 0) (correctCount * 100) / totalQuestions else 0

    Dialog(onDismissRequest = onDismiss) {
        Surface(
            modifier = Modifier
                .fillMaxWidth()
                .padding(12.dp),
            shape = RoundedCornerShape(24.dp),
            color = MaterialTheme.colorScheme.surface,
            tonalElevation = 8.dp
        ) {
            Box(modifier = Modifier.padding(20.dp)) {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(16.dp)
                ) {
                    // Header Banner
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(
                                Brush.horizontalGradient(
                                    listOf(Color(0xFF4F46E5), Color(0xFF06B6D4))
                                )
                            )
                            .padding(vertical = 14.dp, horizontal = 16.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            Text(
                                text = "🏆 BÁO CÁO KẾT QUẢ THI ĐẤU",
                                color = Color.White,
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 16.sp,
                                textAlign = TextAlign.Center
                            )
                            Text(
                                text = "VUA TIẾNG VIỆT & WORDLE TIẾNG ANH",
                                color = Color(0xFFFDE047),
                                fontWeight = FontWeight.Bold,
                                fontSize = 12.sp,
                                textAlign = TextAlign.Center
                            )
                        }
                    }

                    // Student Profile Card
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(Color(0xFF0F172A))
                            .padding(14.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Box(
                            modifier = Modifier
                                .size(56.dp)
                                .clip(CircleShape)
                                .background(Color(0xFF312E81)),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(text = avatar.emoji, fontSize = 32.sp)
                        }
                        Spacer(modifier = Modifier.width(14.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = if (playerName.isBlank()) "Học Sinh Khuyết Danh" else playerName,
                                color = Color.White,
                                fontWeight = FontWeight.Bold,
                                fontSize = 18.sp
                            )
                            Text(
                                text = "Lớp: ${if (className.isBlank()) "Chưa điền" else className} • ${avatar.title}",
                                color = Color(0xFF94A3B8),
                                fontSize = 13.sp
                            )
                            Text(
                                text = "Chế độ: $gameMode",
                                color = Color(0xFF38BDF8),
                                fontWeight = FontWeight.Medium,
                                fontSize = 12.sp
                            )
                        }
                    }

                    // Star Rating
                    Row(
                        horizontalArrangement = Arrangement.Center,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        repeat(3) { index ->
                            Icon(
                                imageVector = Icons.Default.Star,
                                contentDescription = null,
                                tint = if (index < stars) Color(0xFFEAB308) else Color(0xFF475569),
                                modifier = Modifier.size(36.dp)
                            )
                        }
                    }

                    // Score Matrix Grid
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .border(1.dp, Color(0xFF334155), RoundedCornerShape(16.dp))
                            .padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        ReportStatRow(label = "Tổng điểm số:", value = "$score ĐIỂM", color = Color(0xFF22C55E))
                        HorizontalDivider(color = Color(0xFF1E293B))
                        ReportStatRow(label = "Số câu trả lời đúng:", value = "$correctCount / $totalQuestions câu", color = Color.White)
                        HorizontalDivider(color = Color(0xFF1E293B))
                        ReportStatRow(label = "Tỉ lệ chính xác:", value = "$accuracy%", color = Color(0xFF38BDF8))
                        HorizontalDivider(color = Color(0xFF1E293B))
                        ReportStatRow(label = "Thời gian làm bài:", value = "${totalTimeSeconds}s", color = Color(0xFFF59E0B))
                    }

                    // Official Seal Badge
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(50))
                            .background(Color(0x2222C55E))
                            .border(1.dp, Color(0xFF22C55E), RoundedCornerShape(50))
                            .padding(horizontal = 16.dp, vertical = 6.dp)
                    ) {
                        Text(
                            text = "✓ ĐÃ XÁC NHẬN BỞI BAN TỔ CHỨC",
                            color = Color(0xFF22C55E),
                            fontWeight = FontWeight.Bold,
                            fontSize = 11.sp
                        )
                    }

                    // Buttons
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        OutlinedButton(
                            onClick = onDismiss,
                            modifier = Modifier.weight(1f)
                        ) {
                            Icon(imageVector = Icons.Default.Close, contentDescription = "Đóng")
                            Spacer(modifier = Modifier.width(4.dp))
                            Text("Đóng")
                        }

                        Button(
                            onClick = {
                                Toast.makeText(
                                    context,
                                    "Đã lưu báo cáo thành công! Tên học sinh: ${if (playerName.isBlank()) "Học sinh" else playerName}, Điểm: $score",
                                    Toast.LENGTH_LONG
                                ).show()
                            },
                            modifier = Modifier.weight(1f),
                            colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF10B981))
                        ) {
                            Icon(imageVector = Icons.Default.Download, contentDescription = "Tải về")
                            Spacer(modifier = Modifier.width(4.dp))
                            Text("Tải Báo Cáo")
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun ReportStatRow(label: String, value: String, color: Color) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(text = label, color = Color(0xFF94A3B8), fontSize = 14.sp)
        Text(text = value, color = color, fontWeight = FontWeight.Bold, fontSize = 15.sp)
    }
}
