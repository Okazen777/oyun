# report untranslated literals per file (those in src listing but missing in en)
import os, sys
sys.path.insert(0, '.')
from apply import read_blocks
tot = 0
for f in sorted(os.listdir('src')):
    s = read_blocks('src/' + f); t = read_blocks('en/' + f) if os.path.exists('en/' + f) else {}
    miss = [k for k in s if k not in t]
    tot += sum(len(s[k]) for k in miss)
    print(f, len(s), 'missing', len(miss))
print('chars left', tot)
