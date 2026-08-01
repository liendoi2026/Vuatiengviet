package com.example.sound

import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioTrack
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlin.math.sin

class SoundSynth {
    private val scope = CoroutineScope(Dispatchers.Default)

    fun playTone(frequency: Double, durationMs: Int, volume: Float = 0.5f) {
        scope.launch {
            try {
                val sampleRate = 22050
                val numSamples = (sampleRate * (durationMs / 1000.0)).toInt()
                val samples = DoubleArray(numSamples)
                val buffer = ByteArray(2 * numSamples)

                for (i in 0 until numSamples) {
                    val angle = 2.0 * Math.PI * i / (sampleRate / frequency)
                    samples[i] = sin(angle)
                    val sample = (samples[i] * 32767 * volume).toInt().coerceIn(-32768, 32767)
                    buffer[2 * i] = (sample and 0x00FF).toByte()
                    buffer[2 * i + 1] = ((sample and 0xFF00) shr 8).toByte()
                }

                val audioTrack = AudioTrack.Builder()
                    .setAudioAttributes(
                        AudioAttributes.Builder()
                            .setUsage(AudioAttributes.USAGE_GAME)
                            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                            .build()
                    )
                    .setAudioFormat(
                        AudioFormat.Builder()
                            .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                            .setSampleRate(sampleRate)
                            .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                            .build()
                    )
                    .setBufferSizeInBytes(buffer.size)
                    .setTransferMode(AudioTrack.MODE_STATIC)
                    .build()

                audioTrack.write(buffer, 0, buffer.size)
                audioTrack.play()
                
                kotlinx.coroutines.delay(durationMs.toLong() + 50)
                audioTrack.release()
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }
    }

    fun playKeyPress() {
        playTone(523.25, 40, 0.3f) // C5 short
    }

    fun playTileCorrect() {
        playTone(659.25, 100, 0.5f) // E5
    }

    fun playTilePresent() {
        playTone(440.0, 90, 0.4f) // A4
    }

    fun playTileAbsent() {
        playTone(220.0, 80, 0.3f) // A3
    }

    fun playVictory() {
        scope.launch {
            playTone(523.25, 120, 0.6f) // C5
            kotlinx.coroutines.delay(100)
            playTone(659.25, 120, 0.6f) // E5
            kotlinx.coroutines.delay(100)
            playTone(783.99, 120, 0.6f) // G5
            kotlinx.coroutines.delay(100)
            playTone(1046.50, 250, 0.7f) // C6
        }
    }

    fun playWrong() {
        scope.launch {
            playTone(220.0, 150, 0.6f) // Low buzz A3
            kotlinx.coroutines.delay(120)
            playTone(185.0, 220, 0.6f) // F#3
        }
    }

    fun playPowerup() {
        scope.launch {
            playTone(880.0, 80, 0.5f)
            kotlinx.coroutines.delay(70)
            playTone(1174.66, 120, 0.6f)
        }
    }
}
