package com.example.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.data.QuizRepository
import com.example.data.database.AppDatabase
import com.example.data.database.CustomQuestionEntity
import com.example.data.database.ScoreEntity
import com.example.model.*
import com.example.sound.SoundSynth
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch

data class GameUiState(
    val screen: GameScreen = GameScreen.START,
    val playerInfo: PlayerInfo = PlayerInfo(),
    val selectedMode: GameMode = GameMode.VUA_TIENG_VIET,
    val selectedSubject: String = "Tất cả",
    
    // Quiz state
    val questions: List<QuizQuestion> = emptyList(),
    val currentQuestionIndex: Int = 0,
    val currentQuestion: QuizQuestion? = null,
    val guesses: List<String> = emptyList(),
    val tileStates: List<List<TileState>> = emptyList(),
    val currentInput: String = "",
    val keyStates: Map<Char, TileState> = emptyMap(),
    val disabledKeys: Set<Char> = emptySet(),
    
    // Gameplay stats
    val lives: Int = 3,
    val score: Int = 0,
    val comboCount: Int = 0,
    val correctAnswersCount: Int = 0,
    val timeLeft: Int = 20,
    val totalTimeSeconds: Int = 0,
    
    // Powerups
    val fiftyFiftyAvailable: Boolean = true,
    val addTimeAvailable: Boolean = true,
    val hintAvailable: Boolean = true,
    
    // UI feedback modals & animations
    val showWrongDialog: Boolean = false,
    val showReportCard: Boolean = false,
    val showCustomQuizDialog: Boolean = false,
    val lastCorrectAnswer: String = "",
    val lastExplanation: String = "",
    val isVictory: Boolean = false
)

enum class GameScreen {
    START,
    GAMEPLAY,
    END_GAME
}

class GameViewModel(application: Application) : AndroidViewModel(application) {
    private val repository = QuizRepository()
    private val db = AppDatabase.getDatabase(application)
    private val gameDao = db.gameDao()
    val soundSynth = SoundSynth()

    private val _uiState = MutableStateFlow(GameUiState())
    val uiState: StateFlow<GameUiState> = _uiState.asStateFlow()

    val topScores: StateFlow<List<ScoreEntity>> = gameDao.getTopScores()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    private var timerJob: Job? = null

    fun setPlayerName(name: String) {
        _uiState.update { it.copy(playerInfo = it.playerInfo.copy(name = name)) }
    }

    fun setClassName(className: String) {
        _uiState.update { it.copy(playerInfo = it.playerInfo.copy(className = className)) }
    }

    fun setAvatarIndex(index: Int) {
        _uiState.update { it.copy(playerInfo = it.playerInfo.copy(avatarIndex = index)) }
    }

    fun setGameMode(mode: GameMode) {
        _uiState.update { it.copy(selectedMode = mode) }
    }

    fun setSubjectFilter(subject: String) {
        _uiState.update { it.copy(selectedSubject = subject) }
    }

    fun startGame() {
        val mode = _uiState.value.selectedMode
        val subject = _uiState.value.selectedSubject
        val loadedQuestions = repository.getQuestions(mode, subject)

        _uiState.update {
            it.copy(
                screen = GameScreen.GAMEPLAY,
                questions = loadedQuestions,
                currentQuestionIndex = 0,
                lives = 3,
                score = 0,
                comboCount = 0,
                correctAnswersCount = 0,
                totalTimeSeconds = 0,
                fiftyFiftyAvailable = true,
                addTimeAvailable = true,
                hintAvailable = true,
                isVictory = false
            )
        }

        if (loadedQuestions.isNotEmpty()) {
            loadQuestion(0)
        }
    }

    private fun loadQuestion(index: Int) {
        val questions = _uiState.value.questions
        if (index >= questions.size) {
            finishGame()
            return
        }

        val q = questions[index]
        _uiState.update {
            it.copy(
                currentQuestionIndex = index,
                currentQuestion = q,
                guesses = emptyList(),
                tileStates = emptyList(),
                currentInput = "",
                keyStates = emptyMap(),
                disabledKeys = emptySet(),
                timeLeft = 20,
                showWrongDialog = false
            )
        }

        startTimer()
    }

    private fun startTimer() {
        timerJob?.cancel()
        timerJob = viewModelScope.launch {
            while (_uiState.value.timeLeft > 0 && _uiState.value.screen == GameScreen.GAMEPLAY && !_uiState.value.showWrongDialog) {
                delay(1000)
                _uiState.update {
                    it.copy(
                        timeLeft = it.timeLeft - 1,
                        totalTimeSeconds = it.totalTimeSeconds + 1
                    )
                }
            }

            if (_uiState.value.timeLeft <= 0 && !_uiState.value.showWrongDialog) {
                soundSynth.playWrong()
                handleTimeoutOrWrongGuess()
            }
        }
    }

    fun onKeyInput(char: Char) {
        soundSynth.playKeyPress()
        val currentQ = _uiState.value.currentQuestion ?: return
        val targetLength = currentQ.targetWord.replace(" ", "").length

        if (_uiState.value.currentInput.length < targetLength) {
            _uiState.update { it.copy(currentInput = it.currentInput + char.uppercaseChar()) }
        }
    }

    fun onBackspace() {
        soundSynth.playKeyPress()
        if (_uiState.value.currentInput.isNotEmpty()) {
            _uiState.update { it.copy(currentInput = it.currentInput.dropLast(1)) }
        }
    }

    fun submitGuess() {
        val currentQ = _uiState.value.currentQuestion ?: return
        val rawTarget = currentQ.targetWord.replace(" ", "").uppercase()
        val guess = _uiState.value.currentInput.uppercase()

        if (guess.length < rawTarget.length) {
            return
        }

        val (states, isExactMatch) = evaluateGuess(guess, rawTarget)

        val newGuesses = _uiState.value.guesses + guess
        val newTileStates = _uiState.value.tileStates + listOf(states)

        // Update key states
        val updatedKeyStates = _uiState.value.keyStates.toMutableMap()
        guess.forEachIndexed { i, c ->
            val currentState = updatedKeyStates[c]
            val newState = states[i]
            if (currentState == null || newState == TileState.CORRECT || (newState == TileState.PRESENT && currentState != TileState.CORRECT)) {
                updatedKeyStates[c] = newState
            }
        }

        _uiState.update {
            it.copy(
                guesses = newGuesses,
                tileStates = newTileStates,
                currentInput = "",
                keyStates = updatedKeyStates
            )
        }

        if (isExactMatch) {
            soundSynth.playVictory()
            handleCorrectGuess()
        } else {
            soundSynth.playTileAbsent()
            if (newGuesses.size >= 5) { // 5 attempts used
                soundSynth.playWrong()
                handleTimeoutOrWrongGuess()
            }
        }
    }

    private fun evaluateGuess(guess: String, target: String): Pair<List<TileState>, Boolean> {
        val result = MutableList(guess.length) { TileState.ABSENT }
        val targetCharCounts = mutableMapOf<Char, Int>()

        target.forEach { c -> targetCharCounts[c] = (targetCharCounts[c] ?: 0) + 1 }

        var isExact = true

        // First pass: Green CORRECT
        for (i in guess.indices) {
            if (guess[i] == target[i]) {
                result[i] = TileState.CORRECT
                targetCharCounts[guess[i]] = targetCharCounts[guess[i]]!! - 1
            } else {
                isExact = false
            }
        }

        // Second pass: Yellow PRESENT
        for (i in guess.indices) {
            if (result[i] != TileState.CORRECT) {
                val c = guess[i]
                if ((targetCharCounts[c] ?: 0) > 0) {
                    result[i] = TileState.PRESENT
                    targetCharCounts[c] = targetCharCounts[c]!! - 1
                }
            }
        }

        return Pair(result, isExact)
    }

    private fun handleCorrectGuess() {
        timerJob?.cancel()
        val currentCombo = _uiState.value.comboCount + 1
        val comboMultiplier = currentCombo.coerceAtMost(4)
        val gainedScore = 100 * comboMultiplier + (_uiState.value.timeLeft * 10)

        _uiState.update {
            it.copy(
                score = it.score + gainedScore,
                comboCount = currentCombo,
                correctAnswersCount = it.correctAnswersCount + 1,
                isVictory = true
            )
        }

        viewModelScope.launch {
            delay(1500)
            val nextIndex = _uiState.value.currentQuestionIndex + 1
            if (nextIndex < _uiState.value.questions.size) {
                loadQuestion(nextIndex)
            } else {
                finishGame()
            }
        }
    }

    private fun handleTimeoutOrWrongGuess() {
        timerJob?.cancel()
        val newLives = _uiState.value.lives - 1
        val currentQ = _uiState.value.currentQuestion

        _uiState.update {
            it.copy(
                lives = newLives,
                comboCount = 0,
                showWrongDialog = true,
                lastCorrectAnswer = currentQ?.targetWord ?: "",
                lastExplanation = currentQ?.explanation ?: "Lời giải thích chi tiết cho đáp án."
            )
        }
    }

    fun dismissWrongDialog() {
        _uiState.update { it.copy(showWrongDialog = false) }
        if (_uiState.value.lives <= 0) {
            finishGame()
        } else {
            val nextIndex = _uiState.value.currentQuestionIndex + 1
            if (nextIndex < _uiState.value.questions.size) {
                loadQuestion(nextIndex)
            } else {
                finishGame()
            }
        }
    }

    // ----- POWERUPS -----
    fun useFiftyFifty() {
        if (!_uiState.value.fiftyFiftyAvailable) return
        soundSynth.playPowerup()

        val target = _uiState.value.currentQuestion?.targetWord?.replace(" ", "")?.uppercase() ?: return
        val allLetters = if (_uiState.value.selectedMode == GameMode.WORDLE_ENGLISH) {
            ('A'..'Z').toList()
        } else {
            listOf('A', 'Ă', 'Â', 'B', 'C', 'D', 'Đ', 'E', 'Ê', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'Ô', 'Ơ', 'P', 'Q', 'R', 'S', 'T', 'U', 'Ư', 'V', 'X', 'Y')
        }

        val absentLetters = allLetters.filter { !target.contains(it) }.shuffled().take(6).toSet()

        _uiState.update {
            it.copy(
                fiftyFiftyAvailable = false,
                disabledKeys = it.disabledKeys + absentLetters
            )
        }
    }

    fun useAddTime() {
        if (!_uiState.value.addTimeAvailable) return
        soundSynth.playPowerup()

        _uiState.update {
            it.copy(
                addTimeAvailable = false,
                timeLeft = it.timeLeft + 15
            )
        }
    }

    fun useHint() {
        if (!_uiState.value.hintAvailable) return
        soundSynth.playPowerup()

        val target = _uiState.value.currentQuestion?.targetWord?.replace(" ", "")?.uppercase() ?: return
        if (target.isNotEmpty()) {
            val firstChar = target[0]
            _uiState.update {
                it.copy(
                    hintAvailable = false,
                    currentInput = if (it.currentInput.isEmpty()) firstChar.toString() else it.currentInput
                )
            }
        }
    }

    private fun finishGame() {
        timerJob?.cancel()
        soundSynth.playVictory()

        val state = _uiState.value
        val totalQ = state.questions.size.coerceAtLeast(1)
        val accuracy = (state.correctAnswersCount * 100) / totalQ
        val calculatedStars = when {
            accuracy >= 80 -> 3
            accuracy >= 50 -> 2
            accuracy > 0 -> 1
            else -> 0
        }

        // Save to Room DB
        viewModelScope.launch {
            gameDao.insertScore(
                ScoreEntity(
                    playerName = if (state.playerInfo.name.isBlank()) "Học Sinh Khuyết Danh" else state.playerInfo.name,
                    className = if (state.playerInfo.className.isBlank()) "Chưa điền" else state.playerInfo.className,
                    avatarIndex = state.playerInfo.avatarIndex,
                    gameMode = state.selectedMode.displayName,
                    score = state.score,
                    stars = calculatedStars,
                    correctAnswers = state.correctAnswersCount,
                    totalQuestions = totalQ,
                    timestamp = System.currentTimeMillis()
                )
            )
        }

        _uiState.update {
            it.copy(screen = GameScreen.END_GAME)
        }
    }

    fun restartGame() {
        startGame()
    }

    fun goToStartScreen() {
        _uiState.update { it.copy(screen = GameScreen.START) }
    }

    fun showReportCard() {
        _uiState.update { it.copy(showReportCard = true) }
    }

    fun hideReportCard() {
        _uiState.update { it.copy(showReportCard = false) }
    }

    fun showCustomQuizDialog() {
        _uiState.update { it.copy(showCustomQuizDialog = true) }
    }

    fun hideCustomQuizDialog() {
        _uiState.update { it.copy(showCustomQuizDialog = false) }
    }

    fun addCustomQuestion(mode: GameMode, subject: String, grade: String, targetWord: String, hint: String, explanation: String) {
        viewModelScope.launch {
            gameDao.insertCustomQuestion(
                CustomQuestionEntity(
                    mode = mode.name,
                    subject = subject,
                    grade = grade,
                    targetWord = targetWord,
                    scrambledWord = targetWord.toCharArray().toList().shuffled().joinToString(" "),
                    hint = hint,
                    explanation = explanation
                )
            )
        }
    }
}
