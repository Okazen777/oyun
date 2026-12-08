"""Apply translations to JS sources. Usage from build.py: translate(name, src_text, lang) -> text."""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from tok import strings
D = os.path.dirname(__file__)
def read_blocks(path):
    out = {}
    if not os.path.exists(path): return out
    txt = open(path).read()
    parts = re.split(r'^@@([SF][0-9a-f]+)\n', txt, flags=re.M)
    for i in range(1, len(parts), 2):
        out[parts[i]] = parts[i + 1][:-1] if parts[i + 1].endswith('\n') else parts[i + 1]
    return out
def fix_quotes(t):
    if len(t) < 2: return t
    q = t[0]
    if q not in '\'"`' or t[-1] != q: return t
    inner = t[1:-1]; out = []; i = 0
    while i < len(inner):
        c = inner[i]
        if c == '\\': out.append(inner[i:i+2]); i += 2; continue
        if c == q: out.append('\\' + q); i += 1; continue
        if q == '`' and c == '$' and inner[i+1:i+2] == '{':
            # copy the expression verbatim
            lvl = 0; j = i + 1
            while j < len(inner):
                if inner[j] == '{': lvl += 1
                elif inner[j] == '}':
                    lvl -= 1
                    if lvl == 0: break
                j += 1
            out.append(inner[i:j+1]); i = j + 1; continue
        out.append(c); i += 1
    return q + ''.join(out) + q
STATS = {'missing': 0}
_CACHE = {}
def maps(lang):
    if lang in _CACHE: return _CACHE[lang]
    full, frag = {}, []
    for f in os.listdir(f'{D}/src'):
        src = read_blocks(f'{D}/src/{f}'); tr = read_blocks(f'{D}/{lang}/{f}')
        for k, v in tr.items():
            if k not in src: continue
            if k[0] == 'S': full[src[k]] = fix_quotes(v.strip('\n'))
            else: frag.append((src[k], v.strip('\n').replace("'", '’')))
    frag.sort(key=lambda x: -len(x[0]))
    _CACHE[lang] = (full, frag)
    return full, frag
def translate(name, text, lang):
    full, frag = maps(lang)
    for _ in range(5):
        toks = sorted(strings(text)); changed = False; out = []; pos = 0; end_cut = -1
        for (a, b, q, d) in toks:
            if a < end_cut: continue  # inside something already handled this pass
            raw = text[a:b]; rep = None
            if raw in full and full[raw] != raw: rep = full[raw]
            elif frag and len(raw) > 200:
                new = raw
                for o, n in frag:
                    if o.strip() and o in new:
                        new = new.replace('>' + o + '<', '>' + n + '<').replace('"' + o + '"', '"' + n + '"')
                if new != raw: rep = new
            if rep is None: continue
            out.append(text[pos:a]); out.append(rep); pos = b; end_cut = b; changed = True
        out.append(text[pos:]); text = ''.join(out)
        if not changed: break
    return text
