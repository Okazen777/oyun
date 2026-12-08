import pathlib
src = pathlib.Path('src')
html = (src/'index.html').read_text()
js = '\n'.join((src/f).read_text() for f in ['core.js','art.js','scene.js','ui.js','content.js','daycontent.js','politics.js','pool.js','gen.js','terror.js','trial.js','counts.js','days.js','cark.js','extras.js','plan.js','arcs.js','people.js','shop.js','friends.js','magaza.js','pool2.js','liman.js','intro.js','game.js'])
html = html.replace('/*@FONTS@*/', (src/'fonts.css').read_text()).replace('/*@CSS@*/', (src/'style.css').read_text()).replace('//@JS@', js)
pathlib.Path('dist').mkdir(exist_ok=True)
(pathlib.Path('dist')/'index.html').write_text(html)
(pathlib.Path('dist')/'_all.js').write_text(js)
print('built', len(html)//1024, 'KB')
