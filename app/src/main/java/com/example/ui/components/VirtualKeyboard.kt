package com.example.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Backspace
import androidx.compose.material.icons.filled.Check
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.model.GameMode
import com.example.model.TileState
import com.example.ui.theme.WordleGray
import com.example.ui.theme.WordleGreen
import com.example.ui.theme.WordleYellow

@Composable
fun VirtualKeyboard(
    mode: GameMode,
    keyStates: Map<Char, TileState>,
    disabledKeys: Set<Char>,
    onKeyClick: (Char) -> Unit,
    onBackspace: () -> Unit,
    onSubmit: () -> Unit,
    modifier: Modifier = Modifier
) {
    val rows = if (mode == GameMode.WORDLE_ENGLISH) {
        listOf(
            listOf('Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'),
            listOf('A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'),
            listOf('Z', 'X', 'C', 'V', 'B', 'N', 'M')
        )
    } else {
        listOf(
            listOf('A', 'Ă', 'Â', 'B', 'C', 'D', 'Đ', 'E', 'Ê'),
            listOf('G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'Ô'),
            listOf('Ơ', 'P', 'Q', 'R', 'S', 'T', 'U', 'Ư', 'V', 'X', 'Y')
        )
    }

    Column(
        modifier = modifier
            .fillMaxWidth()
            .padding(horizontal = 4.dp, vertical = 6.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        rows.forEachIndexed { index, rowKeys ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.Center,
                verticalAlignment = Alignment.CenterVertically
            ) {
                // Submit button on last row
                if (index == rows.size - 1) {
                    KeyButton(
                        modifier = Modifier
                            .weight(1.5f)
                            .height(44.dp)
                            .padding(horizontal = 2.dp),
                        backgroundColor = MaterialTheme.colorScheme.primary,
                        onClick = onSubmit
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.Center
                        ) {
                            Icon(
                                imageVector = Icons.Default.Check,
                                contentDescription = "Gửi",
                                tint = Color.White,
                                modifier = Modifier.size(18.dp)
                            )
                            Spacer(modifier = Modifier.width(2.dp))
                            Text(
                                text = "GỬI",
                                fontWeight = FontWeight.Bold,
                                color = Color.White,
                                fontSize = 12.sp
                            )
                        }
                    }
                }

                rowKeys.forEach { charKey ->
                    val state = keyStates[charKey] ?: TileState.EMPTY
                    val isDisabled = disabledKeys.contains(charKey)

                    val bgColor = when {
                        isDisabled -> Color(0xFF334155)
                        state == TileState.CORRECT -> WordleGreen
                        state == TileState.PRESENT -> WordleYellow
                        state == TileState.ABSENT -> WordleGray
                        else -> Color(0xFF1E293B)
                    }

                    KeyButton(
                        modifier = Modifier
                            .weight(1f)
                            .height(44.dp)
                            .padding(horizontal = 2.dp),
                        backgroundColor = bgColor,
                        enabled = !isDisabled,
                        onClick = { onKeyClick(charKey) }
                    ) {
                        Text(
                            text = charKey.toString(),
                            fontWeight = FontWeight.Bold,
                            color = if (isDisabled) Color.Gray else Color.White,
                            fontSize = 15.sp
                        )
                    }
                }

                // Backspace button on last row
                if (index == rows.size - 1) {
                    KeyButton(
                        modifier = Modifier
                            .weight(1.5f)
                            .height(44.dp)
                            .padding(horizontal = 2.dp),
                        backgroundColor = Color(0xFF475569),
                        onClick = onBackspace
                    ) {
                        Icon(
                            imageVector = Icons.AutoMirrored.Filled.Backspace,
                            contentDescription = "Xóa",
                            tint = Color.White,
                            modifier = Modifier.size(20.dp)
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun KeyButton(
    modifier: Modifier = Modifier,
    backgroundColor: Color,
    enabled: Boolean = true,
    onClick: () -> Unit,
    content: @Composable () -> Unit
) {
    Box(
        modifier = modifier
            .clip(RoundedCornerShape(8.dp))
            .background(backgroundColor)
            .clickable(enabled = enabled, onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        content()
    }
}
