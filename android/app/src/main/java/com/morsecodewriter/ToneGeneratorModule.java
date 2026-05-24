package com.morsecodewriter; 

import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioTrack;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class ToneGeneratorModule extends ReactContextBaseJavaModule {
    private AudioTrack audioTrack;
    private final int sampleRate = 44100;
    private boolean isRunning = false;

    public ToneGeneratorModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "ToneGenerator";
    }

    @ReactMethod
    public void start() {
        if (isRunning) return;

        int minBufferSize = AudioTrack.getMinBufferSize(
            sampleRate, 
            AudioFormat.CHANNEL_OUT_MONO, 
            AudioFormat.ENCODING_PCM_16BIT
        );

        audioTrack = new AudioTrack(
            AudioManager.STREAM_MUSIC,
            sampleRate,
            AudioFormat.CHANNEL_OUT_MONO,
            AudioFormat.ENCODING_PCM_16BIT,
            minBufferSize,
            AudioTrack.MODE_STREAM
        );

        audioTrack.play();
        isRunning = true;
    }

    @ReactMethod
    public void playTone(double frequency, String waveType, int durationMs) {
        if (!isRunning || audioTrack == null) return;

        int numSamples = (int) (durationMs * 0.001 * sampleRate);
        short[] sample = new short[numSamples];

        for (int i = 0; i < numSamples; i++) {
            double angle = 2.0 * Math.PI * i / (sampleRate / frequency);
            double value = 0;

            switch (waveType) {
                case "sine":
                    value = Math.sin(angle);
                    break;
                case "square":
                    value = Math.sin(angle) >= 0 ? 1.0 : -1.0;
                    break;
                case "triangle":
                    value = (Math.asin(Math.sin(angle)) * 2.0 / Math.PI);
                    break;
                default:
                    value = Math.sin(angle);
            }

            sample[i] = (short) (value * 32767); // Volume máximo em 16-bit PCM
        }

        // Injeta a onda direto no fluxo contínuo que já está aberto
        audioTrack.write(sample, 0, numSamples);
    }

    @ReactMethod
    public void stop() {
        if (audioTrack != null) {
            isRunning = false;
            audioTrack.stop();
            audioTrack.release();
            audioTrack = null;
        }
    }
}