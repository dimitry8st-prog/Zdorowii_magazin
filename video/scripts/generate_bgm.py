"""Prepare a 32s public-domain Vivaldi Four Seasons bed + UI sfx."""

from __future__ import annotations

import math
import subprocess
import urllib.request
import wave
from pathlib import Path

import numpy as np

SAMPLE_RATE = 44100
ROOT = Path(__file__).resolve().parents[1]
MUSIC_DIR = ROOT / "assets" / "music"
SOURCE = MUSIC_DIR / "vivaldi-spring-source.ogg"
BED = MUSIC_DIR / "biobalance-bed.wav"

# Public-domain recording: Spring, RV 269, I. Allegro — Modena Chamber Orchestra / Musopen
VIVALDI_URL = (
    "https://upload.wikimedia.org/wikipedia/commons/8/8d/"
    "The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Spring%2C_RV_269_-_I._Allegro.ogg"
)
# Fallback via Commons special path
VIVALDI_URL_FALLBACK = (
    "https://commons.wikimedia.org/wiki/Special:FilePath/"
    "The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Spring,_RV_269_-_I._Allegro.ogg"
)


def env(n: int, attack: float, release: float) -> np.ndarray:
    a = max(1, int(attack * SAMPLE_RATE))
    r = max(1, int(release * SAMPLE_RATE))
    out = np.ones(n, dtype=np.float64)
    out[:a] = np.linspace(0, 1, a)
    if r < n:
        out[-r:] = np.linspace(1, 0, r)
    return out


def write_wav(path: Path, left: np.ndarray, right: np.ndarray | None = None) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    right = left if right is None else right
    n = len(left)
    interleaved = np.empty(n * 2, dtype=np.int16)
    interleaved[0::2] = np.clip(left, -0.89, 0.89) * 32767
    interleaved[1::2] = np.clip(right, -0.89, 0.89) * 32767
    with wave.open(str(path), "w") as wav:
        wav.setnchannels(2)
        wav.setsampwidth(2)
        wav.setframerate(SAMPLE_RATE)
        wav.writeframes(interleaved.astype(np.int16).tobytes())
    print(f"Wrote {path}")


def find_ffmpeg() -> Path | None:
    remotion = ROOT / "node_modules" / "@remotion"
    for pattern in ("compositor-*/ffmpeg.exe", "compositor-*/ffmpeg"):
        matches = sorted(remotion.glob(pattern))
        if matches:
            return matches[0]
    return None


def download_vivaldi() -> None:
    MUSIC_DIR.mkdir(parents=True, exist_ok=True)
    if SOURCE.exists() and SOURCE.stat().st_size > 100_000:
        print(f"Using cached {SOURCE}")
        return
    req = urllib.request.Request(
        VIVALDI_URL_FALLBACK,
        headers={"User-Agent": "ZdorowiiMagazin/1.0 (educational video bed)"},
    )
    print(f"Downloading Vivaldi Spring from Wikimedia Commons...")
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            SOURCE.write_bytes(resp.read())
    except Exception:
        req = urllib.request.Request(
            VIVALDI_URL,
            headers={"User-Agent": "ZdorowiiMagazin/1.0 (educational video bed)"},
        )
        with urllib.request.urlopen(req, timeout=60) as resp:
            SOURCE.write_bytes(resp.read())
    print(f"Wrote {SOURCE} ({SOURCE.stat().st_size} bytes)")


def make_bed() -> None:
    download_vivaldi()
    ffmpeg = find_ffmpeg()
    if not ffmpeg:
        raise SystemExit("ffmpeg not found in @remotion compositor")
    tmp = MUSIC_DIR / "vivaldi-spring-32s.wav"
    proc = subprocess.run(
        [
            str(ffmpeg),
            "-y",
            "-i",
            str(SOURCE),
            "-ss",
            "0",
            "-t",
            "32",
            "-af",
            "loudnorm=I=-18:TP=-1.5:LRA=11",
            "-ar",
            str(SAMPLE_RATE),
            "-ac",
            "2",
            str(tmp),
        ],
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        raise SystemExit(proc.stderr[-2000:])
    with wave.open(str(tmp), "r") as wav:
        nch = wav.getnchannels()
        frames = np.frombuffer(wav.readframes(wav.getnframes()), dtype=np.int16).astype(np.float64) / 32767.0
        stereo = frames.reshape(-1, nch)
        left = stereo[:, 0]
        right = stereo[:, 1] if nch > 1 else stereo[:, 0]
    fade = env(len(left), 0.8, 1.5)
    write_wav(BED, left * fade, right * fade)
    tmp.unlink(missing_ok=True)


def make_sfx() -> None:
    sfx_dir = ROOT / "assets" / "sfx"

    n = int(0.18 * SAMPLE_RATE)
    t = np.arange(n) / SAMPLE_RATE
    click = np.sin(2 * math.pi * 920 * t) * np.exp(-18 * t)
    click += 0.35 * np.sin(2 * math.pi * 1380 * t) * np.exp(-22 * t)
    click *= env(n, 0.002, 0.09) * 0.42
    write_wav(sfx_dir / "filter-click.wav", click)

    n = int(0.28 * SAMPLE_RATE)
    t = np.arange(n) / SAMPLE_RATE
    chime = 0.55 * np.sin(2 * math.pi * 523.25 * t) * np.exp(-8 * t)
    chime += 0.4 * np.sin(2 * math.pi * 659.25 * t) * np.exp(-7 * (t - 0.04).clip(min=0))
    chime *= env(n, 0.004, 0.12) * 0.38
    write_wav(sfx_dir / "cart-add.wav", chime)


def main() -> None:
    make_bed()
    make_sfx()


if __name__ == "__main__":
    main()
