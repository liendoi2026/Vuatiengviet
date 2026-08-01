package com.example.data.database

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface GameDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertScore(score: ScoreEntity)

    @Query("SELECT * FROM scores ORDER BY score DESC LIMIT 20")
    fun getTopScores(): Flow<List<ScoreEntity>>

    @Query("SELECT * FROM scores WHERE gameMode = :mode ORDER BY score DESC LIMIT 10")
    fun getTopScoresByMode(mode: String): Flow<List<ScoreEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertCustomQuestion(question: CustomQuestionEntity)

    @Query("SELECT * FROM custom_questions")
    suspend fun getAllCustomQuestions(): List<CustomQuestionEntity>
}
