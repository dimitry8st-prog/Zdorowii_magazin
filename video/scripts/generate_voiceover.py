"""Calm Russian TTS for BioBalance gluten-free promo. Uses free edge-tts."""

from __future__ import annotations

import asyncio
from pathlib import Path

CLIPS = [
    ("problem.mp3", "Безглютеновое питание не должно превращаться в сложный поиск.", "+20%"),
    ("solution.mp3", "BioBalance помогает быстро найти подходящие продукты.", "+20%"),
    ("product.mp3", "Проверяйте состав, аллергены, пищевую ценность и сведения производителя.", "+20%"),
    ("purchase.mp3", "Добавляйте подходящие товары в корзину и оформляйте заказ за несколько шагов.", "+20%"),
    ("trust.mp3", "Понятная информация помогает выбирать внимательнее и увереннее.", "+24%"),
    (
        "cta.mp3",
        "BioBalance Store. Без глютена, с понятным составом. Выбирайте осознанно.",
        "+42%",
    ),
]

VOICE = "ru-RU-SvetlanaNeural"
OUT = Path(__file__).resolve().parents[1] / "assets" / "voiceover"


async def synthesize() -> None:
    try:
        import edge_tts
    except ImportError as exc:
        raise SystemExit("pip install edge-tts") from exc

    OUT.mkdir(parents=True, exist_ok=True)
    for name, text, rate in CLIPS:
        path = OUT / name
        communicate = edge_tts.Communicate(text, VOICE, rate=rate)
        await communicate.save(str(path))
        try:
            from mutagen.mp3 import MP3

            length = MP3(str(path)).info.length
        except Exception:
            length = 0.0
        print(f"Wrote {path} ({length:.2f}s)")


if __name__ == "__main__":
    asyncio.run(synthesize())
