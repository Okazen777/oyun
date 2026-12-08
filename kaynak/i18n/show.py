import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from apply import read_blocks
f = sys.argv[1]; s = read_blocks(f'src/{f}.txt'); t = read_blocks(f'en/{f}.txt') if os.path.exists(f'en/{f}.txt') else {}
skip = set(sys.argv[2:])
for k, v in s.items():
    if k in t: continue
    print(f'@@{k} ' + v.replace('\n', '⏎'))
