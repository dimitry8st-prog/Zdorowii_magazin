# Рекламное видео BioBalance Store

Ролик 30 секунд для покупателей безглютеновых продуктов: **«Без глютена. С понятным составом.»**

Remotion живёт в папке `video` и не меняет логику Next.js-магазина.

## Форматы

| Файл | Размер |
| --- | --- |
| `output/biobalance-promo-16x9.mp4` | 1920×1080, 30 fps, 30 с |
| `output/biobalance-promo-9x16.mp4` | 1080×1920, 30 fps, 30 с |
| `output/biobalance-promo-ru.srt` | русские субтитры |

Вертикальная композиция собирается отдельно (`BioBalancePromoVertical`), а не кадрируется из горизонтальной.

## Установка и запуск

```bash
cd video
npm install
python -m pip install edge-tts mutagen
python scripts/generate_bgm.py
python scripts/generate_voiceover.py
npm run type-check
npm run preview
npm run render:all
```

На системах, где команда называется `python3`, замените `python` на `python3`.

Из корня магазина: `npm run video:preview`, `npm run video:render`, `npm run video:render:vertical`.

## Озвучка

- Движок: бесплатный Microsoft Edge TTS (`edge-tts`), без API-ключа в репозитории.
- Голос: `ru-RU-SvetlanaNeural`, спокойный женский; темп `+12%` с повышением до `+18%`, если реплика не укладывается в сцену.
- Клипы: `assets/voiceover/*.mp3`.
- Текст: `voiceover-script-ru.md`.
- Тайминги пишутся в `src/vo-timings.json` после генерации.

Чтобы заменить на студийный голос, положите свои mp3 с теми же именами (`problem.mp3`, `solution.mp3`, `product.mp3`, `purchase.mp3`, `trust.mp3`, `cta.mp3`) в `assets/voiceover/` и заново выполните `npm run render`.

Музыка автоматически приглушается на время речи. Если файла музыки или озвучки нет, композиция не падает.

## Музыка и UI-звуки

- Файл: `assets/music/biobalance-bed.wav`
- Источник: Антонио Вивальди, «Времена года», концерт «Весна» RV 269, I. Allegro. Запись The Modena Chamber Orchestra (Musopen / Wikimedia Commons, public domain).
- Скрипт нарезки: `python scripts/generate_bgm.py` (32 с с fade-in/fade-out).
- UI: `assets/sfx/filter-click.wav`, `assets/sfx/cart-add.wav`
- Fade-in в начале, fade-out в последние 1,5 секунды.

## Данные в кадре

Маркировка **«без глютена»** только у товаров с таким сертификатом в `src/data/products.ts`:

- Протеин сывороточный
- Коллаген пептиды

Мюсли и овсяное молоко показаны как товары с аллергеном «глютен» и скрываются после фильтра. Производитель в данных не указан — в карточке выводятся состав, аллергены, БЖУ, срок годности, хранение и сертификаты из проекта. Нет заявлений о лечении, безопасности для всех или пригодности при целиакии без отдельной сертификации.
