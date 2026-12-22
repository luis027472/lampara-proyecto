#!/bin/bash
cd /home/user/videos-nuevos/bg3d
mkdir -p ../pieces/lampara/assets
for s in pueblo mercado pozo casa azotea; do
  [ -f lp_${s}_raw.png ] || blender -b --python lampara_bg.py -- $s $PWD/lp_${s}_raw.png 96 100 > lp_$s.log 2>&1
  python3 - "$s" <<'PY'
import sys
from PIL import Image, ImageFilter
s=sys.argv[1]
im=Image.open(f'lp_{s}_raw.png').convert('RGB').filter(ImageFilter.MedianFilter(5))
g=im.convert('L').filter(ImageFilter.GaussianBlur(1.5)).filter(ImageFilter.FIND_EDGES).point(lambda v:255 if v>14 else 0).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1))
Image.composite(Image.new('RGB',im.size,(40,25,35)),im,g.point(lambda v:int(v*0.75))).save(f'../pieces/lampara/assets/{s}.jpg',quality=90)
PY
done
echo DONE
