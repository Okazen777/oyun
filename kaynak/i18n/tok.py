# Minimal JS tokenizer: finds string literals ('..', "..", `..`) with positions, including strings nested in ${} of templates.
import re
TR = re.compile(r"[çğıöşüÇĞİÖŞÜâîûÂÎÛ]")
def scan(src, i, end, out, depth=0):
    n = end
    prev_sig = ''
    while i < n:
        c = src[i]
        if c == '/' and i + 1 < n and src[i+1] == '/':
            j = src.find('\n', i); i = n if j < 0 else j; continue
        if c == '/' and i + 1 < n and src[i+1] == '*':
            j = src.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if c == '/' and prev_sig in '(,=:[!&|?{};+-*%<>~^' :
            # regex literal
            j = i + 1; cls = False
            while j < n:
                d = src[j]
                if d == '\\': j += 2; continue
                if d == '[': cls = True
                elif d == ']': cls = False
                elif d == '/' and not cls: break
                elif d == '\n': break
                j += 1
            i = j + 1
            while i < n and src[i].isalpha(): i += 1
            prev_sig = 'x'; continue
        if c in '\'"':
            j = i + 1
            while j < n and src[j] != c:
                j += 2 if src[j] == '\\' else 1
            out.append((i, j + 1, c, depth)); i = j + 1; prev_sig = 'x'; continue
        if c == '`':
            j = i + 1
            while j < n and src[j] != '`':
                if src[j] == '\\': j += 2; continue
                if src[j] == '$' and j + 1 < n and src[j+1] == '{':
                    # find matching brace, scanning nested
                    k = j + 2; lvl = 1; inner = []
                    k = scan_expr(src, k, inner, depth + 1)
                    out.extend(inner)
                    j = k + 1; continue
                j += 1
            out.append((i, j + 1, '`', depth)); i = j + 1; prev_sig = 'x'; continue
        if c == '}' and depth > 0 and end == -1:
            return i
        if not c.isspace():
            prev_sig = c if not (c.isalnum() or c in '_$') else 'x'
        i += 1
    return i
def scan_expr(src, k, out, depth):
    # scan until the matching } of a ${ expression
    lvl = 1; n = len(src); prev_sig = '('
    while k < n:
        c = src[k]
        if c in '\'"':
            j = k + 1
            while j < n and src[j] != c: j += 2 if src[j] == '\\' else 1
            out.append((k, j + 1, c, depth)); k = j + 1; prev_sig = 'x'; continue
        if c == '`':
            j = k + 1
            while j < n and src[j] != '`':
                if src[j] == '\\': j += 2; continue
                if src[j] == '$' and src[j+1] == '{':
                    inner = []; kk = scan_expr(src, j + 2, inner, depth + 1); out.extend(inner); j = kk + 1; continue
                j += 1
            out.append((k, j + 1, '`', depth)); k = j + 1; prev_sig = 'x'; continue
        if c == '/' and prev_sig in '(,=:[!&|?{};+-*%<>~^':
            j = k + 1; cls = False
            while j < n:
                d = src[j]
                if d == '\\': j += 2; continue
                if d == '[': cls = True
                elif d == ']': cls = False
                elif d == '/' and not cls: break
                j += 1
            k = j + 1; prev_sig = 'x'; continue
        if c == '{': lvl += 1
        elif c == '}':
            lvl -= 1
            if lvl == 0: return k
        if not c.isspace(): prev_sig = c if not (c.isalnum() or c in '_$') else 'x'
        k += 1
    return k
def strings(src):
    out = []; scan(src, 0, len(src), out)
    return sorted(out)
def wanted(raw):
    body = raw[1:-1]
    if TR.search(body): return True
    # plain english-looking / turkish ascii words: two+ words of letters
    t = re.sub(r'<[^>]*>|\$\{[^}]*\}', ' ', body)
    return bool(re.search(r'[A-Za-z]{3,} [A-Za-z]{3,}', t)) and not re.search(r'^[\s\w.#:-]*$', body) is None and False
