"""Original soft organic-electronic bed, ~100 BPM. No third-party samples."""

from __future__ import annotations

import math
import wave
from pathlib import Path

import numpy as np

SAMPLE_RATE = 44100
DURATION = 32.0
BPM = 100.0


def env(n: int, attack: float, release: float) -> np.ndarray:
    a = max(1, int(attack * SAMPLE_RATE))
    r = max(1, int(release * SAMPLE_RATE))
    out = np.ones(n, dtype=np.float64)
    out[:a] = np.linspace(0, 1, a)
    if r < n:
        out[-r:] = np.linspace(1, 0, r)
    return out


def sine(freq: float, n: int) -> np.ndarray:
    t = np.arange(n) / SAMPLE_RATE
    return np.sin(2 * math.pi * freq * t)


def place(dest: np.ndarray, start: int, src: np.ndarray) -> None:
    end = min(len(dest), start + len(src))
    dest[start:end] += src[: end - start]


def main() -> None:
    n = int(DURATION * SAMPLE_RATE)
    beat = 60.0 / BPM
    left = np.zeros(n)
    right = np.zeros(n)
    chords = [
        [130.81, 164.81, 196.00, 261.63],
        [174.61, 220.00, 261.63, 349.23],
        [196.00, 246.94, 293.66, 392.00],
        [146.83, 196.00, 246.94, 329.63],
    ]
    bar = beat * 4

    for bar_i in range(int(DURATION / bar) + 1):
        chord = chords[bar_i % 4]
        start = int(bar_i * bar * SAMPLE_RATE)
        length = int(bar * SAMPLE_RATE * 1.08)
        pad = np.zeros(length)
        for freq in chord:
            pad += 0.055 * sine(freq, length)
            pad += 0.02 * sine(freq * 2.003, length)
        pad *= env(length, 0.18, 0.55)
        place(left, start, pad * 0.95)
        place(right, start, pad)

    marimba = [523.25, 659.25, 587.33, 784.0, 659.25, 523.25, 392.0, 440.0]
    for i, t0 in enumerate(np.arange(0, DURATION, beat)):
        start = int(t0 * SAMPLE_RATE)
        kn = int(0.1 * SAMPLE_RATE)
        t = np.arange(kn) / SAMPLE_RATE
        if i % 2 == 0:
            kick = np.sin(2 * math.pi * (58 * np.exp(-14 * t)) * t) * env(kn, 0.003, 0.09)
            place(left, start, kick * 0.09)
            place(right, start, kick * 0.09)
        ln = int(0.22 * SAMPLE_RATE)
        note = 0.035 * sine(marimba[i % len(marimba)], ln) * env(ln, 0.004, 0.16)
        place(left, start, note)
        place(right, start + 60, note * 0.85)

    fade = env(n, 1.2, 2.6)
    mix_l = np.clip(left * fade * 0.72, -0.9, 0.9)
    mix_r = np.clip(right * fade * 0.72, -0.9, 0.9)
    path = Path(__file__).resolve().parents[1] / "assets" / "music" / "biobalance-bed.wav"
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "w") as wav:
        wav.setnchannels(2)
        wav.setsampwidth(2)
        wav.setframerate(SAMPLE_RATE)
        interleaved = np.empty(n * 2, dtype=np.int16)
        interleaved[0::2] = (mix_l * 32767).astype(np.int16)
        interleaved[1::2] = (mix_r * 32767).astype(np.int16)
        wav.writeframes(interleaved.tobytes())
    print(f"Wrote {path}")


if __name__ == "__main__":
    main()
