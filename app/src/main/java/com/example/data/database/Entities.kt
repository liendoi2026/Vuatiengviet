package com.example.data.database

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "scores")
data class ScoreEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val playerName: String,
    val className: String,
    val avatarIndex: Int,
    val gameMode: String,
    val score: Int,
    val stars: Int,
    val correctAnswers: Int,
    val totalQuestions: Int,
    val timestamp: Long = System.currentTimeMillis()
)

@Entity(tableName = "custom_questions")
data class CustomQuestionEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val mode: String,
    val subject: String,
    val grade: String,
    val targetWord: String,
    val scrambledWord: String,
    val hint: String,
    val explanation: String
)
