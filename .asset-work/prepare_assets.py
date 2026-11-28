from pathlib import Path
from PIL import Image
from fontTools import subset

base=Path('.')
chars=''.join(p.read_text(encoding='utf-8') for p in Path('src').rglob('*') if p.suffix in ('.vue','.js','.css'))
chars+=''.join(chr(c) for c in range(32,127))+'①②③④⑤⑥↗↘↓✓＋锦点餐饮'
for source,target in [('.asset-work/smiley/SmileySans-Oblique.ttf.woff2','public/fonts/smiley-sans-site.woff2'),('.asset-work/NotoSansSC.ttf','public/fonts/noto-sans-sc-site.woff2')]:
    options=subset.Options()
    options.flavor='woff2'
    options.layout_features=['*']
    font=subset.load_font(source,options)
    sub=subset.Subsetter(options=options)
    sub.populate(text=chars)
    sub.subset(font)
    subset.save_font(font,target,options)
    print(target,Path(target).stat().st_size)

for source,target in [('.asset-work/lunch-break.png','public/images/lunch-break.webp'),('.asset-work/kitchen-team.png','public/images/kitchen-team.webp')]:
    im=Image.open(source).convert('RGB')
    im.save(target,'WEBP',quality=86,method=6)
    print(target,im.size,Path(target).stat().st_size)
