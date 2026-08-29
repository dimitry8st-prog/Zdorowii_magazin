"""Calm Russian TTS for BioBalance gluten-free promo. Uses free edge-tts."""

from __future__ import annotations

import asyncio
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "voiceover"
TIMINGS_PATH = ROOT / "src" / "vo-timings.json"
SRT_PATHS = [
    ROOT / "biobalance-promo-ru.srt",
    ROOT / "output" / "biobalance-promo-ru.srt",
]

VOICE = "ru-RU-SvetlanaNeural"
RATES = ("+12%", "+15%", "+18%")

CLIPS = [
    {
        "id": "problem",
        "file": "voiceover/problem.mp3",
        "text": "Безглютеновое питание не должно превращаться в сложный поиск.",
        "from": 0.20,
        "window_end": 3.95,
        "srt": "Безглютеновое питание не должно\nпревращаться в сложный поиск.",
    },
    {
        "id": "solution",
        "file": "voiceover/solution.mp3",
        "text": "BioBalance помогает быстро найти подходящие продукты.",
        "from": 4.12,
        "window_end": 7.95,
        "srt": "BioBalance помогает быстро\nнайти подходящие продукты.",
    },
    {
        "id": "product",
        "file": "voiceover/product.mp3",
        "text": "Проверяйте состав, аллергены, пищевую ценность, сроки хранения и сертификацию.",
        "from": 8.12,
        "window_end": 13.95,
        "srt": "Проверяйте состав, аллергены,\nпищевую ценность, сроки хранения и сертификацию.",
    },
    {
        "id": "purchase",
        "file": "voiceover/purchase.mp3",
        "text": "Добавляйте подходящие товары в корзину и оформляйте заказ за несколько шагов.",
        "from": 14.12,
        "window_end": 19.95,
        "srt": "Добавляйте подходящие товары в корзину\nи оформляйте заказ за несколько шагов.",
    },
    {
        "id": "trust",
        "file": "voiceover/trust.mp3",
        "text": "Понятная информация помогает выбирать внимательнее и увереннее.",
        "from": 20.08,
        "window_end": 23.95,
        "srt": "Понятная информация помогает\nвыбирать внимательнее и увереннее.",
    },
    {
        "id": "cta",
        "file": "voiceover/cta.mp3",
        "text": "BioBalance Store. Без глютена, с понятным составом. Выбирайте осознанно.",
        "from": 24.10,
        "window_end": 29.85,
        "srt": "BioBalance Store. Без глютена,\nс понятным составом. Выбирайте осознанно.",
    },
]


def find_ffmpeg() -> Path | None:
    remotion = ROOT / "node_modules" / "@remotion"
    for pattern in ("compositor-*/ffmpeg.exe", "compositor-*/ffmpeg"):
        matches = sorted(remotion.glob(pattern))
        if matches:
            return matches[0]
    return None


def mp3_length(path: Path) -> float:
    from mutagen.mp3 import MP3

    return float(MP3(str(path)).info.length)


def detect_edges(ffmpeg: Path, src: Path) -> tuple[float, float]:
    proc = subprocess.run(
        [str(ffmpeg), "-i", str(src), "-af", "silencedetect=noise=-32dB:d=0.08", "-f", "null", "-"],
        capture_output=True,
        text=True,
    )
    log = proc.stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", log)]
    ends = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", log)]
    duration = mp3_length(src)
    start = 0.0
    finish = duration
    if starts and starts[0] <= 0.05 and ends:
        start = max(0.0, ends[0] - 0.04)
    if starts and starts[-1] >= duration - 1.2:
        finish = min(duration, starts[-1] + 0.08)
    if finish - start < 0.4:
        return 0.0, duration
    return start, finish


def fit_clip(ffmpeg: Path, src: Path, budget: float) -> float:
    start, finish = detect_edges(ffmpeg, src)
    trimmed = finish - start
    tempo = 1.0
    if trimmed > budget:
        tempo = min(1.12, trimmed / max(budget, 0.4))
    filters = [f"atrim=start={start:.3f}:end={finish:.3f}", "asetpts=PTS-STARTPTS"]
    if tempo > 1.01:
        filters.append(f"atempo={tempo:.4f}")
    tmp = src.with_suffix(".fit.mp3")
    subprocess.run(
        [str(ffmpeg), "-y", "-i", str(src), "-af", ",".join(filters), str(tmp)],
        check=True,
        capture_output=True,
        text=True,
    )
    tmp.replace(src)
    return mp3_length(src)


def srt_timestamp(seconds: float) -> str:
    ms_total = max(0, int(round(seconds * 1000)))
    hours, rem = divmod(ms_total, 3_600_000)
    minutes, rem = divmod(rem, 60_000)
    secs, millis = divmod(rem, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{millis:03d}"


def write_srt(clips: list[dict]) -> None:
    lines = []
    for i, clip in enumerate(clips, start=1):
        start = clip["from"]
        end = min(clip["from"] + clip["duration"], clip["window_end"])
        lines.append(str(i))
        lines.append(f"{srt_timestamp(start)} --> {srt_timestamp(end)}")
        lines.append(clip["srt"])
        lines.append("")
    payload = "\n".join(lines)
    for path in SRT_PATHS:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(payload, encoding="utf-8")
        print(f"Wrote {path}")


async def synthesize_one(edge_tts, name: str, text: str, rate: str, dest: Path) -> float:
    communicate = edge_tts.Communicate(text, VOICE, rate=rate)
    await communicate.save(str(dest))
    return mp3_length(dest)


async def synthesize() -> None:
    try:
        import edge_tts
    except ImportError as exc:
        raise SystemExit("python -m pip install edge-tts mutagen") from exc

    OUT.mkdir(parents=True, exist_ok=True)
    measured: list[dict] = []
    ffmpeg = find_ffmpeg()
    if ffmpeg:
        print(f"Using ffmpeg at {ffmpeg}")

    for clip in CLIPS:
        dest = ROOT / "assets" / clip["file"]
        budget = clip["window_end"] - clip["from"] - 0.08
        chosen_rate = RATES[-1]
        length = 0.0
        for rate in RATES:
            length = await synthesize_one(edge_tts, clip["id"], clip["text"], rate, dest)
            chosen_rate = rate
            print(f"{clip['id']}: {length:.2f}s at {rate} (budget {budget:.2f}s)")
            if ffmpeg:
                length = fit_clip(ffmpeg, dest, budget)
                print(f"{clip['id']}: fitted to {length:.2f}s")
            if length <= budget:
                break
        if length > budget:
            earlier = max(clip["from"] - min(length - budget, 0.18), clip["from"] - 0.18)
            clip = {**clip, "from": round(earlier, 2)}
            print(f"{clip['id']}: shifted start to {clip['from']:.2f}s")
        measured.append(
            {
                "id": clip["id"],
                "file": clip["file"],
                "from": clip["from"],
                "duration": round(length, 3),
                "text": clip["text"],
                "srt": clip["srt"],
                "window_end": clip["window_end"],
                "rate": chosen_rate,
            }
        )
        print(f"Wrote {dest} ({length:.2f}s, {chosen_rate})")

    TIMINGS_PATH.write_text(json.dumps({"clips": measured}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {TIMINGS_PATH}")
    write_srt(measured)


if __name__ == "__main__":
    asyncio.run(synthesize())
