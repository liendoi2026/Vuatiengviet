package com.example.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Bolt
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Lightbulb
import androidx.compose.material.icons.filled.Timer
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
import androidx.compose.ui.window.Dialog
import com.example.model.GameMode
import com.example.model.QuizQuestion
import com.example.model.TileState
import com.example.ui.components.VirtualKeyboard
import com.example.ui.theme.WordleEmptyBorder
import com.example.ui.theme.WordleGray
import com.example.ui.theme.WordleGreen
import com.example.ui.theme.WordleYellow

@Composable
fun GameplayScreen(
    currentQuestion: QuizQuestion?,
    guesses: List<String>,
    tileStates: List<List<TileState>>,
    currentInput: String,
    keyStates: Map<Char, TileState>,
    disabledKeys: Set<Char>,
    lives: Int,
    score: Int,
    comboCount: Int,
    timeLeft: Int,
    selectedMode: GameMode,
    fiftyFiftyAvailable: Boolean,
    addTimeAvailable: Boolean,
    hintAvailable: Boolean,
    showWrongDialog: Boolean,
    lastCorrectAnswer: String,
    lastExplanation: String,
    onKeyClick: (Char) -> Unit,
    onBackspace: () -> Unit,
    onSubmit: () -> Unit,
    onUseFiftyFifty: () -> Unit,
    onUseAddTime: () -> Unit,
    onUseHint: () -> Unit,
    onDismissWrongDialog: () -> Unit
) {
    val rawTargetWord = currentQuestion?.targetWord?.replace(" ", "")?.uppercase() ?: "WORD"
    val wordLength = rawTargetWord.length

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(Color(0xFF0F172A), Color(0xFF1E1B4B))
                )
            )
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 12.dp, vertical = 10.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            // TOP STATUS BAR
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    // Lives (Hearts)
                    Row(
                        horizontalArrangement = Arrangement.spacedBy(4.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        repeat(3) { index ->
                            Icon(
                                imageVector = Icons.Default.Favorite,
                                contentDescription = "Heart",
                                tint = if (index < lives) Color(0xFFEF4444) else Color(0xFF475569),
                                modifier = Modifier.size(24.dp)
                            )
                        }
                    }

                    // Combo Badge
                    if (comboCount > 1) {
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(50))
                                .background(Color(0xFFF59E0B))
                                .padding(horizontal = 10.dp, vertical = 4.dp)
                        ) {
                            Text(
                                text = "🔥 COMBO x$comboCount",
                                color = Color.Black,
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 12.sp
                            )
                        }
                    }

                    // Score Display
                    Text(
                        text = "$score ĐIỂM",
                        fontWeight = FontWeight.Black,
                        fontSize = 18.sp,
                        color = Color(0xFF22C55E)
                    )
                }

                // Timer Bar
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        imageVector = Icons.Default.Timer,
                        contentDescription = "Timer",
                        tint = if (timeLeft <= 5) Color(0xFFEF4444) else Color(0xFF38BDF8),
                        modifier = Modifier.size(20.dp)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    LinearProgressIndicator(
                        progress = { (timeLeft / 20f).coerceIn(0f, 1f) },
                        modifier = Modifier
                            .weight(1f)
                            .height(8.dp)
                            .clip(RoundedCornerShape(4.dp)),
                        color = if (timeLeft <= 5) Color(0xFFEF4444) else Color(0xFF38BDF8),
                        trackColor = Color(0xFF1E293B)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = "${timeLeft}s",
                        fontWeight = FontWeight.Bold,
                        color = if (timeLeft <= 5) Color(0xFFEF4444) else Color.White,
                        fontSize = 13.sp
                    )
                }
            }

            // QUESTION HINT & CLUE CARD
            currentQuestion?.let { q ->
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = Color(0x331E293B))
                ) {
                    Column(
                        modifier = Modifier.padding(12.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Row(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            AssistChip(
                                onClick = {},
                                label = { Text(q.subject, fontSize = 11.sp, color = Color.White) },
                                colors = AssistChipDefaults.assistChipColors(
                                    containerColor = Color(0xFF4F46E5)
                                )
                            )

                            if (q.mode == GameMode.VUA_TIENG_VIET && q.scrambledWord.isNotBlank()) {
                                Text(
                                    text = "🔀 ${q.scrambledWord}",
                                    fontWeight = FontWeight.Bold,
                                    color = Color(0xFFFDE047),
                                    fontSize = 14.sp
                                )
                            }
                        }

                        Text(
                            text = "💡 ${q.hint}",
                            color = Color(0xFFE2E8F0),
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Medium,
                            textAlign = TextAlign.Center
                        )
                    }
                }
            }

            // WORDLE TILES GRID (5 Rows max)
            Column(
                modifier = Modifier
                    .weight(1f)
                    .padding(vertical = 8.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp, Alignment.CenterVertically),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                repeat(5) { rowIndex ->
                    val rowGuess = guesses.getOrNull(rowIndex)
                    val rowStates = tileStates.getOrNull(rowIndex)
                    val isCurrentRow = rowIndex == guesses.size

                    Row(
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        repeat(wordLength) { colIndex ->
                            val letterChar = when {
                                rowGuess != null -> rowGuess.getOrNull(colIndex)
                                isCurrentRow -> currentInput.getOrNull(colIndex)
                                else -> null
                            }

                            val tileState = rowStates?.getOrNull(colIndex) ?: TileState.EMPTY

                            TileBox(
                                char = letterChar,
                                tileState = tileState,
                                isCurrentRow = isCurrentRow
                            )
                        }
                    }
                }
            }

            // LIFELINES / POWERUPS BAR
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 8.dp, vertical = 4.dp),
                horizontalArrangement = Arrangement.SpaceEvenly
            ) {
                PowerupChip(
                    label = "50:50",
                    icon = Icons.Default.Bolt,
                    available = fiftyFiftyAvailable,
                    onClick = onUseFiftyFifty
                )

                PowerupChip(
                    label = "+15s",
                    icon = Icons.Default.Timer,
                    available = addTimeAvailable,
                    onClick = onUseAddTime
                )

                PowerupChip(
                    label = "Gợi Ý",
                    icon = Icons.Default.Lightbulb,
                    available = hintAvailable,
                    onClick = onUseHint
                )
            }

            // VIRTUAL KEYBOARD
            VirtualKeyboard(
                mode = selectedMode,
                keyStates = keyStates,
                disabledKeys = disabledKeys,
                onKeyClick = onKeyClick,
                onBackspace = onBackspace,
                onSubmit = onSubmit
            )
        }

        // WRONG ANSWER & EXPLANATION MODAL
        if (showWrongDialog) {
            Dialog(onDismissRequest = onDismissWrongDialog) {
                Surface(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    shape = RoundedCornerShape(24.dp),
                    color = MaterialTheme.colorScheme.surface,
                    tonalElevation = 8.dp
                ) {
                    Column(
                        modifier = Modifier.padding(20.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(14.dp)
                    ) {
                        Text(
                            text = "❌ BẠN ĐÃ TRẢ LỜI SAI HOẶC HẾT GIỜ!",
                            fontWeight = FontWeight.ExtraBold,
                            color = Color(0xFFEF4444),
                            fontSize = 15.sp,
                            textAlign = TextAlign.Center
                        )

                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(16.dp))
                                .background(Color(0xFF0F172A))
                                .padding(14.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Text(
                                text = "ĐÁP ÁN ĐÚNG:",
                                color = Color(0xFF94A3B8),
                                fontSize = 12.sp,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = lastCorrectAnswer,
                                color = Color(0xFF22C55E),
                                fontWeight = FontWeight.Black,
                                fontSize = 22.sp,
                                textAlign = TextAlign.Center
                            )

                            HorizontalDivider(color = Color(0xFF1E293B))

                            Text(
                                text = "📖 LỜI GIẢI THÍCH CHI TIẾT:",
                                color = Color(0xFF38BDF8),
                                fontSize = 12.sp,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = lastExplanation,
                                color = Color(0xFFE2E8F0),
                                fontSize = 13.sp,
                                textAlign = TextAlign.Center,
                                lineHeight = 18.sp
                            )
                        }

                        Button(
                            onClick = onDismissWrongDialog,
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Text("TIẾP TỤC", fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun TileBox(
    char: Char?,
    tileState: TileState,
    isCurrentRow: Boolean
) {
    val bgColor = when (tileState) {
        TileState.CORRECT -> WordleGreen
        TileState.PRESENT -> WordleYellow
        TileState.ABSENT -> WordleGray
        else -> if (char != null) Color(0xFF334155) else Color(0xFF0F172A)
    }

    val borderColor = when {
        tileState != TileState.EMPTY -> bgColor
        char != null -> Color(0xFF818CF8)
        isCurrentRow -> WordleEmptyBorder
        else -> Color(0xFF1E293B)
    }

    Box(
        modifier = Modifier
            .size(46.dp)
            .clip(RoundedCornerShape(10.dp))
            .background(bgColor)
            .border(1.5.dp, borderColor, RoundedCornerShape(10.dp)),
        contentAlignment = Alignment.Center
    ) {
        if (char != null) {
            Text(
                text = char.toString(),
                fontWeight = FontWeight.ExtraBold,
                color = Color.White,
                fontSize = 20.sp
            )
        }
    }
}

@Composable
private fun PowerupChip(
    label: String,
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    available: Boolean,
    onClick: () -> Unit
) {
    ElevatedButton(
        onClick = onClick,
        enabled = available,
        colors = ButtonDefaults.elevatedButtonColors(
            containerColor = Color(0xFF312E81),
            disabledContainerColor = Color(0xFF1E293B)
        ),
        contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
    ) {
        Icon(
            imageVector = icon,
            contentDescription = label,
            tint = if (available) Color(0xFFFDE047) else Color.Gray,
            modifier = Modifier.size(16.dp)
        )
        Spacer(modifier = Modifier.width(4.dp))
        Text(
            text = label,
            fontSize = 12.sp,
            fontWeight = FontWeight.Bold,
            color = if (available) Color.White else Color.Gray
        )
    }
}
