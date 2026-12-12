import pathlib, sys
sys.path.insert(0, 'i18n')
src = pathlib.Path('src')
FILES = ['core.js','art.js','scene.js','ui.js','content.js','daycontent.js','politics.js','pool.js','gen.js','terror.js','trial.js','counts.js','days.js','cark.js','extras.js','plan.js','arcs.js','people.js','shop.js','friends.js','magaza.js','pool2.js','liman.js','armutlu.js','haber.js','basamak.js','unify.js','balance.js','intro.js','game.js']
def build(lang):
    html = (src/'index.html').read_text()
    parts = []
    for f in FILES:
        t = (src/f).read_text()
        if lang != 'tr':
            from apply import translate
            import patches_en as P
            for a, b in P.PRE: t = t.replace(a, b)
            t = translate(f[:-3], t, lang)
        parts.append(t)
    js = '\n'.join(parts)
    if lang != 'tr':
        import patches_en as P
        for a, b in P.JS: js = js.replace(a, b)
        for a, b in P.HTML: html = html.replace(a, b)
    html = html.replace('/*@FONTS@*/', (src/'fonts.css').read_text()).replace('/*@CSS@*/', (src/'style.css').read_text()).replace('//@JS@', js)
    out = pathlib.Path('dist') if lang == 'tr' else pathlib.Path('dist')/lang
    out.mkdir(parents=True, exist_ok=True)
    (out/'index.html').write_text(html)
    (out/'_all.js').write_text(js)
    print('built', lang, len(html)//1024, 'KB')
build('tr')
if '--en' in sys.argv or 'all' in sys.argv: build('en')
