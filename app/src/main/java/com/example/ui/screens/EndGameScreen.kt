package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.model.GameMode
import com.example.ui.components.ConfettiEffect

@Composable
fun EndGameScreen(
    playerName: String,
    className: String,
    gameMode: GameMode,
    score: Int,
    correctCount: Int,
    totalQuestions: Int,
    totalTimeSeconds: Int,
    onRestartGame: () -> Unit,
    onGoToStartScreen: () -> Unit,
    onShowReportCard: () -> Unit
) {
    val totalQ = totalQuestions.coerceAtLeast(1)
    val accuracy = (correctCount * 100) / totalQ
    val stars = when {
        accuracy >= 80 -> 3
        accuracy >= 50 -> 2
        accuracy > 0 -> 1
        else -> 0
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(Color(0xFF0F172A), Color(0xFF1E1B4B), Color(0xFF312E81))
                )
            )
    ) {
        // Confetti Fireworks Animation
        if (stars > 0) {
            ConfettiEffect(particleCount = 60)
        }

        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(24.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.SpaceEvenly
        ) {
            // Header Banner
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text(
                    text = if (stars >= 2) "🎉 CHÚC MỪNG HOÀN THÀNH!" else "👏 BẠN ĐÃ CỐ GẮNG RẤT NHIỀU!",
                    fontWeight = FontWeight.Black,
                    fontSize = 20.sp,
                    color = Color.White,
                    textAlign = TextAlign.Center
                )
                Text(
                    text = "Kết quả thi đấu mode: ${gameMode.displayName}",
                    color = Color(0xFF38BDF8),
                    fontSize = 13.sp,
                    textAlign = TextAlign.Center
                )
            }

            // Star Rating Display
            Row(
                horizontalArrangement = Arrangement.Center,
                verticalAlignment = Alignment.CenterVertically
            ) {
                repeat(3) { index ->
                    Icon(
                        imageVector = Icons.Default.Star,
                        contentDescription = "Star",
                        tint = if (index < stars) Color(0xFFFDE047) else Color(0xFF475569),
                        modifier = Modifier.size(48.dp)
                    )
                }
            }

            // Score Summary Card
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color(0x331E293B))
            ) {
                Column(
                    modifier = Modifier.padding(20.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    Text(
                        text = "TỔNG KẾT TRẬN ĐẤU",
                        fontWeight = FontWeight.Bold,
                        color = Color.White,
                        fontSize = 16.sp,
                        textAlign = TextAlign.Center,
                        modifier = Modifier.fillMaxWidth()
                    )

                    StatRow(label = "Thí sinh:", value = if (playerName.isBlank()) "Học sinh" else playerName)
                    StatRow(label = "Lớp:", value = if (className.isBlank()) "Chưa điền" else className)
                    HorizontalDivider(color = Color(0xFF334155))
                    StatRow(label = "Tổng điểm số:", value = "$score ĐIỂM", valueColor = Color(0xFF22C55E))
                    StatRow(label = "Số câu đúng:", value = "$correctCount / $totalQ câu")
                    StatRow(label = "Tỉ lệ chính xác:", value = "$accuracy%", valueColor = Color(0xFF38BDF8))
                    StatRow(label = "Thời gian làm bài:", value = "${totalTimeSeconds}s", valueColor = Color(0xFFF59E0B))
                }
            }

            // Action Buttons
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Button(
                    onClick = onShowReportCard,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(50.dp),
                    shape = RoundedCornerShape(14.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF10B981))
                ) {
                    Icon(imageVector = Icons.Default.Download, contentDescription = null)
                    Spacer(modifier = Modifier.width(8.dp))
                    Text("TẢI BÁO CÁO KẾT QUẢ (ẢNH/CERT)", fontWeight = FontWeight.Bold, fontSize = 15.sp)
                }

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Button(
                        onClick = onRestartGame,
                        modifier = Modifier
                            .weight(1f)
                            .height(50.dp),
                        shape = RoundedCornerShape(14.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF4F46E5))
                    ) {
                        Icon(imageVector = Icons.Default.Refresh, contentDescription = null)
                        Spacer(modifier = Modifier.width(4.dp))
                        Text("Chơi Lại", fontWeight = FontWeight.Bold)
                    }

                    OutlinedButton(
                        onClick = onGoToStartScreen,
                        modifier = Modifier
                            .weight(1f)
                            .height(50.dp),
                        shape = RoundedCornerShape(14.dp)
                    ) {
                        Icon(imageVector = Icons.Default.Home, contentDescription = null)
                        Spacer(modifier = Modifier.width(4.dp))
                        Text("Màn Hình Chính", fontWeight = FontWeight.Bold)
                    }
                }
            }
        }
    }
}

@Composable
private fun StatRow(
    label: String,
    value: String,
    valueColor: Color = Color.White
) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(text = label, color = Color(0xFF94A3B8), fontSize = 14.sp)
        Text(text = value, color = valueColor, fontWeight = FontWeight.Bold, fontSize = 15.sp)
    }
}
