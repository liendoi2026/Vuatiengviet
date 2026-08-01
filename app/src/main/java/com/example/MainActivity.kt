package com.example

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.ui.components.CustomQuizManagerDialog
import com.example.ui.components.ReportCardDialog
import com.example.ui.screens.EndGameScreen
import com.example.ui.screens.GameplayScreen
import com.example.ui.screens.StartScreen
import com.example.ui.theme.MyApplicationTheme
import com.example.viewmodel.GameScreen
import com.example.viewmodel.GameViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MyApplicationTheme {
                Surface(
                    modifier = Modifier
                        .fillMaxSize()
                        .safeDrawingPadding()
                ) {
                    VuaTiengVietApp()
                }
            }
        }
    }
}

@Composable
fun VuaTiengVietApp(viewModel: GameViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()
    val topScores by viewModel.topScores.collectAsState()

    when (uiState.screen) {
        GameScreen.START -> {
            StartScreen(
                playerName = uiState.playerInfo.name,
                className = uiState.playerInfo.className,
                selectedAvatarIndex = uiState.playerInfo.avatarIndex,
                selectedMode = uiState.selectedMode,
                selectedSubject = uiState.selectedSubject,
                topScores = topScores,
                onNameChange = viewModel::setPlayerName,
                onClassChange = viewModel::setClassName,
                onAvatarSelect = viewModel::setAvatarIndex,
                onModeSelect = viewModel::setGameMode,
                onSubjectSelect = viewModel::setSubjectFilter,
                onStartGame = viewModel::startGame,
                onOpenCustomQuiz = viewModel::showCustomQuizDialog
            )
        }

        GameScreen.GAMEPLAY -> {
            GameplayScreen(
                currentQuestion = uiState.currentQuestion,
                guesses = uiState.guesses,
                tileStates = uiState.tileStates,
                currentInput = uiState.currentInput,
                keyStates = uiState.keyStates,
                disabledKeys = uiState.disabledKeys,
                lives = uiState.lives,
                score = uiState.score,
                comboCount = uiState.comboCount,
                timeLeft = uiState.timeLeft,
                selectedMode = uiState.selectedMode,
                fiftyFiftyAvailable = uiState.fiftyFiftyAvailable,
                addTimeAvailable = uiState.addTimeAvailable,
                hintAvailable = uiState.hintAvailable,
                showWrongDialog = uiState.showWrongDialog,
                lastCorrectAnswer = uiState.lastCorrectAnswer,
                lastExplanation = uiState.lastExplanation,
                onKeyClick = viewModel::onKeyInput,
                onBackspace = viewModel::onBackspace,
                onSubmit = viewModel::submitGuess,
                onUseFiftyFifty = viewModel::useFiftyFifty,
                onUseAddTime = viewModel::useAddTime,
                onUseHint = viewModel::useHint,
                onDismissWrongDialog = viewModel::dismissWrongDialog
            )
        }

        GameScreen.END_GAME -> {
            EndGameScreen(
                playerName = uiState.playerInfo.name,
                className = uiState.playerInfo.className,
                gameMode = uiState.selectedMode,
                score = uiState.score,
                correctCount = uiState.correctAnswersCount,
                totalQuestions = uiState.questions.size,
                totalTimeSeconds = uiState.totalTimeSeconds,
                onRestartGame = viewModel::restartGame,
                onGoToStartScreen = viewModel::goToStartScreen,
                onShowReportCard = viewModel::showReportCard
            )
        }
    }

    // Dialogs
    if (uiState.showReportCard) {
        ReportCardDialog(
            playerName = uiState.playerInfo.name,
            className = uiState.playerInfo.className,
            avatarIndex = uiState.playerInfo.avatarIndex,
            gameMode = uiState.selectedMode.displayName,
            score = uiState.score,
            stars = when {
                (uiState.correctAnswersCount * 100) / uiState.questions.size.coerceAtLeast(1) >= 80 -> 3
                (uiState.correctAnswersCount * 100) / uiState.questions.size.coerceAtLeast(1) >= 50 -> 2
                else -> 1
            },
            correctCount = uiState.correctAnswersCount,
            totalQuestions = uiState.questions.size,
            totalTimeSeconds = uiState.totalTimeSeconds,
            onDismiss = viewModel::hideReportCard
        )
    }

    if (uiState.showCustomQuizDialog) {
        CustomQuizManagerDialog(
            onAddQuestion = { mode, subject, grade, targetWord, hint, explanation ->
                viewModel.addCustomQuestion(mode, subject, grade, targetWord, hint, explanation)
            },
            onDismiss = viewModel::hideCustomQuizDialog
        )
    }
}
