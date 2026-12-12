import glob, sys, re, json, os, hashlib
sys.path.insert(0, os.path.dirname(__file__))
from tok import strings, TR
FILES = ['core','art','scene','ui','content','daycontent','politics','pool','gen','terror','trial','counts','days','cark','extras','plan','arcs','people','shop','friends','magaza','pool2','liman','armutlu','haber','basamak','unify','balance','intro','game']
CODEY = re.compile(r'^[\w$.#:/%-]*$')
def want(raw):
    if TR.search(raw): return True
    body = raw[1:-1]
    txt = re.sub(r'<[^>]*>|\$\{[^}]*\}', ' ', body).strip()
    if not re.search(r'[A-Za-z]{2,}', txt): return False
    if re.search(r'[{};]|url\(|rgba?\(|#[0-9a-fA-F]{3}|^M\d|\d+ \d+ \d+', body) and ' ' not in txt.replace('  ', ''): return False
    if re.fullmatch(r'[A-Z_]+', body) or re.fullmatch(r'[a-z0-9_$.-]+', body): return False
    if re.search(r'(sans-serif|serif|monospace|ease|cubic|translate|scale\(|rotate\(|px|%)', body) and not re.search(r'[a-z]{3,} [a-z]{3,}', txt): return False
    if re.fullmatch(r'[A-Z][a-zâîûç]+', body) : return True
    return ' ' in txt and bool(re.search(r'[A-Za-z]{3,}', txt)) and not CODEY.match(body)
def frags(raw):
    out = []
    for m in re.finditer(r'(?<=")([^"<>]*)(?=")|(?<=>)([^<>`]+)(?=<)', raw):
        t = m.group(0)
        if '${' in t or '?' in t and "'" in t: continue
        if TR.search(t) or (re.search(r'[A-Za-z]{3,}', t) and not re.fullmatch(r'[\w.#:%-]+', t.strip()) or re.fullmatch(r'[A-ZÇĞİÖŞÜ][a-zçğıöşü]{2,}', t.strip() or 'x')): out.append(t)
    return out
def collect():
    full, frag, seen = [], [], set()
    for f in FILES:
        s = open(f'../src/{f}.js').read()
        for (a, b, q, d) in strings(s):
            raw = s[a:b]
            if raw in seen or not want(raw): continue
            seen.add(raw)
            if len(raw) > 500 and '<' in raw and raw.count('<') > 8:
                for t in frags(raw):
                    if t not in seen: seen.add(t); frag.append((f, t))
            else: full.append((f, raw))
    return full, frag
if __name__ == '__main__':
    full, frag = collect()
    from collections import Counter
    c = Counter(); 
    for f, r in full: c[f] += len(r)
    for f, r in frag: c[f] += len(r)
    print(len(full), len(frag), sum(c.values())); print(c.most_common())
    # write per-file source listings
    os.makedirs('src', exist_ok=True)
    by = {}
    for f, r in full: by.setdefault(f, []).append(('S', r))
    for f, r in frag: by.setdefault(f, []).append(('F', r))
    for f, L in by.items():
        with open(f'src/{f}.txt', 'w') as o:
            for (k, r) in L:
                h = hashlib.md5(r.encode()).hexdigest()[:7]
                o.write(f'@@{k}{h}\n{r}\n')
