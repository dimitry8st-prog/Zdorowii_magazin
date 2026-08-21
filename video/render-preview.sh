#!/usr/bin/env bash
set -euo pipefail

mkdir -p output

FONT_BOLD=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
FONT_REGULAR=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf

ffmpeg -y -hide_banner -loglevel error \
  -f lavfi -i "color=c=#F7F9FC:s=1920x1080:r=30:d=4" \
  -f lavfi -i "color=c=#FFFFFF:s=1920x1080:r=30:d=4" \
  -f lavfi -i "color=c=#F7F9FC:s=1920x1080:r=30:d=6" \
  -f lavfi -i "color=c=#FFFFFF:s=1920x1080:r=30:d=6" \
  -f lavfi -i "color=c=#F7F9FC:s=1920x1080:r=30:d=4" \
  -f lavfi -i "color=c=#123B6D:s=1920x1080:r=30:d=6" \
  -i public/video/voiceover.mp3 \
  -i public/video/music.mp3 \
  -filter_complex "\
    [0:v]drawtext=fontfile=${FONT_BOLD}:text='ПИТАНИЕ БЕЗ ГЛЮТЕНА':fontcolor=#F47C20:fontsize=34:x=150:y=235,drawtext=fontfile=${FONT_BOLD}:text='Сложно найти':fontcolor=#1F2937:fontsize=104:x=150:y=360,drawtext=fontfile=${FONT_BOLD}:text='подходящий продукт?':fontcolor=#123B6D:fontsize=104:x=150:y=485,drawtext=fontfile=${FONT_REGULAR}:text='Составы и маркировки приходится проверять вручную':fontcolor=#5B6470:fontsize=42:x=150:y=655,fade=t=in:st=0:d=0.35,fade=t=out:st=3.65:d=0.35[v0];\
    [1:v]drawtext=fontfile=${FONT_BOLD}:text='BIOBALANCE STORE':fontcolor=#2E9B63:fontsize=34:x=150:y=235,drawtext=fontfile=${FONT_BOLD}:text='Нужные продукты —':fontcolor=#123B6D:fontsize=96:x=150:y=375,drawtext=fontfile=${FONT_BOLD}:text='в одном каталоге':fontcolor=#123B6D:fontsize=96:x=150:y=490,drawtext=fontfile=${FONT_REGULAR}:text='Фильтр «Без глютена» сокращает время поиска':fontcolor=#5B6470:fontsize=42:x=150:y=660,fade=t=in:st=0:d=0.35,fade=t=out:st=3.65:d=0.35[v1];\
    [2:v]drawtext=fontfile=${FONT_BOLD}:text='ВСЁ ВАЖНОЕ ПЕРЕД ГЛАЗАМИ':fontcolor=#F47C20:fontsize=34:x=150:y=205,drawtext=fontfile=${FONT_BOLD}:text='Проверяйте до покупки':fontcolor=#123B6D:fontsize=92:x=150:y=330,drawtext=fontfile=${FONT_REGULAR}:text='СОСТАВ':fontcolor=#2E9B63:fontsize=36:x=180:y=545,drawtext=fontfile=${FONT_REGULAR}:text='АЛЛЕРГЕНЫ':fontcolor=#2E9B63:fontsize=36:x=550:y=545,drawtext=fontfile=${FONT_REGULAR}:text='БЖУ':fontcolor=#2E9B63:fontsize=36:x=980:y=545,drawtext=fontfile=${FONT_REGULAR}:text='ПРОИЗВОДИТЕЛЬ':fontcolor=#2E9B63:fontsize=36:x=1240:y=545,drawtext=fontfile=${FONT_REGULAR}:text='Понятная информация собрана в карточке товара':fontcolor=#5B6470:fontsize=42:x=150:y=700,fade=t=in:st=0:d=0.35,fade=t=out:st=5.65:d=0.35[v2];\
    [3:v]drawtext=fontfile=${FONT_BOLD}:text='ТРИ ПРОСТЫХ ШАГА':fontcolor=#2E9B63:fontsize=34:x=150:y=225,drawtext=fontfile=${FONT_BOLD}:text='Выбрали. Проверили.':fontcolor=#123B6D:fontsize=92:x=150:y=350,drawtext=fontfile=${FONT_BOLD}:text='Заказали.':fontcolor=#123B6D:fontsize=92:x=150:y=465,drawbox=x=150:y=640:w=480:h=105:color=#F47C20:t=fill,drawtext=fontfile=${FONT_BOLD}:text='Добавить в корзину':fontcolor=white:fontsize=34:x=205:y=673,fade=t=in:st=0:d=0.35,fade=t=out:st=5.65:d=0.35[v3];\
    [4:v]drawtext=fontfile=${FONT_BOLD}:text='ОСОЗНАННЫЙ ВЫБОР':fontcolor=#F47C20:fontsize=34:x=150:y=220,drawtext=fontfile=${FONT_BOLD}:text='Больше уверенности':fontcolor=#123B6D:fontsize=100:x=150:y=360,drawtext=fontfile=${FONT_REGULAR}:text='Удобный фильтр  •  прозрачный состав  •  доставка':fontcolor=#5B6470:fontsize=42:x=150:y=545,drawtext=fontfile=${FONT_REGULAR}:text='При целиакии проверяйте сертификацию и риск перекрёстного загрязнения':fontcolor=#8A4514:fontsize=30:x=150:y=720,fade=t=in:st=0:d=0.35,fade=t=out:st=3.65:d=0.35[v4];\
    [5:v]drawtext=fontfile=${FONT_BOLD}:text='СКИДКА 15 ПРОЦЕНТОВ  •  HEALTHY15':fontcolor=#FFD2AE:fontsize=34:x=150:y=215,drawtext=fontfile=${FONT_BOLD}:text='Без глютена.':fontcolor=white:fontsize=104:x=150:y=340,drawtext=fontfile=${FONT_BOLD}:text='С понятным составом.':fontcolor=white:fontsize=90:x=150:y=465,drawtext=fontfile=${FONT_REGULAR}:text='BioBalance Store':fontcolor=#D9E9F7:fontsize=44:x=150:y=610,drawbox=x=150:y=710:w=660:h=108:color=#F47C20:t=fill,drawtext=fontfile=${FONT_BOLD}:text='Найти безглютеновые продукты':fontcolor=white:fontsize=34:x=202:y=748,fade=t=in:st=0:d=0.35,fade=t=out:st=5.65:d=0.35[v5];\
    [v0][v1][v2][v3][v4][v5]concat=n=6:v=1:a=0[v];\
    [6:a]volume=1[voice];[7:a]volume=.16[music];[voice][music]amix=inputs=2:duration=longest:normalize=0[a]" \
  -map "[v]" -map "[a]" -t 30 -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart \
  output/biobalance-gluten-free-preview.mp4

echo "Created output/biobalance-gluten-free-preview.mp4"