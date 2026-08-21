# Рекламное видео BioBalance Store

Ролик 30 секунд для покупателей безглютеновых продуктов: **«Без глютена. Без сложного поиска. С понятным составом.»**

Remotion живёт в папке `video` и не меняет логику Next.js-магазина.

## Форматы

| Файл | Размер |
| --- | --- |
| `output/biobalance-promo-16x9.mp4` | 1920×1080, 30 fps, 30 с |
| `output/biobalance-promo-9x16.mp4` | 1080×1920, 30 fps, 30 с |

## Установка и запуск

```bash
cd video
npm install
python scripts/generate_bgm.py
pip install edge-tts mutagen
python scripts/generate_voiceover.py
npm run preview
npm run render
npm run render:vertical
```

Из корня магазина: `npm run video:preview`, `npm run video:render`, `npm run video:render:vertical`.

## Озвучка

- Движок: бесплатный Microsoft Edge TTS (`edge-tts`), без API-ключа в репозитории.
- Голос: `ru-RU-SvetlanaNeural`, спокойный женский; темп `+20%` на большинстве реплик и чуть быстрее на финале, чтобы уложиться в 30 секунд.
- Клипы: `assets/voiceover/*.mp3`.
- Текст: `voiceover-script-ru.md`.

Чтобы заменить на студийный голос, положите свои mp3 с теми же именами (`problem.mp3`, `solution.mp3`, `product.mp3`, `purchase.mp3`, `trust.mp3`, `cta.mp3`) в `assets/voiceover/` и заново выполните `npm run render`.

Музыка автоматически приглушается на время речи.

## Музыка

- Файл: `assets/music/biobalance-bed.wav`
- Источник: оригинальный синтез `scripts/generate_bgm.py` (синусы, ~100 BPM, мягкая перкуссия и маримба).
- Лицензия: собственная композиция проекта, можно использовать коммерчески.
- Сторонних семплов нет.

## Данные в кадре

Маркировка **«без глютена»** только у товаров с таким сертификатом в `src/data/products.ts`:

- Протеин сывороточный
- Коллаген пептиды

Мюсли и овсяное молоко показаны как товары с аллергеном «глютен» и скрываются после фильтра. Производитель в данных не указан — в карточке выводятся срок годности и хранение из проекта. Нет заявлений о лечении, безопасности для всех или пригодности при целиакии без отдельной сертификации.
