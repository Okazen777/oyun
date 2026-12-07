# Subset local OFL fonts to Latin + Turkish and embed them as base64 WOFF so the game works offline (APK too).
import base64, io
from fontTools import subset
from fontTools.ttLib import TTFont
G = '/usr/share/fonts/truetype/google-fonts/'
FONTS = [
  ('Cardo', G+'ofl/cardo/Cardo-Regular.ttf', '400', 'normal'),
  ('Cardo', G+'ofl/cardo/Cardo-Bold.ttf', '700', 'normal'),
  ('Lora', G+'Lora-Variable.ttf', '400 700', 'normal'),
  ('Lora', G+'Lora-Italic-Variable.ttf', '400 700', 'italic'),
  ('Inter', '/usr/share/fonts/opentype/inter/Inter-Medium.otf', '500', 'normal'),
  ('Inter', '/usr/share/fonts/opentype/inter/Inter-Bold.otf', '700', 'normal'),
  ('Anton', G+'ofl/anton/Anton-Regular.ttf', '400', 'normal'),
]
uni = list(range(0x20,0x7F)) + list(range(0xA0,0x180)) + [0x2013,0x2014,0x2018,0x2019,0x201A,0x201C,0x201D,0x201E,0x2022,0x2026,0x20BA,0x2190,0x2191,0x2192,0x2193,0x2032,0x2033,0x00B7,0x2116,0x2212,0x2605,0x2713]
css = []
total = 0
for fam, path, w, st in FONTS:
    f = TTFont(path)
    opts = subset.Options(); opts.flavor = 'woff'; opts.layout_features = ['kern','liga','calt','ccmp','locl','mark','mkmk']; opts.name_IDs=['*']; opts.notdef_outline=True; opts.hinting=False; opts.desubroutinize=True
    s = subset.Subsetter(opts); s.populate(unicodes=uni); s.subset(f)
    b = io.BytesIO(); f.flavor='woff'; f.save(b); data = b.getvalue(); total += len(data)
    css.append("@font-face{font-family:'%s';src:url(data:font/woff;base64,%s) format('woff');font-weight:%s;font-style:%s;font-display:swap}" % (fam+'H', base64.b64encode(data).decode(), w, st))
    print(fam, w, st, len(data))
open('src/fonts.css','w').write('\n'.join(css))
print('total KB', total//1024)
