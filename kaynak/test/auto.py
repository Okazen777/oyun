import sys, json, asyncio
from playwright.async_api import async_playwright
N = int(sys.argv[1]) if len(sys.argv) > 1 else 10
URL = 'file:///home/claude/hukum/dist/index.html#auto' + (sys.argv[2] if len(sys.argv) > 2 else '')
async def run():
    async with async_playwright() as p:
        try:
            b = await p.chromium.launch()
        except Exception as e:
            b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        endings = {}
        fails = 0
        for i in range(N):
            ctx = await b.new_context(viewport={'width': 390, 'height': 844})
            pg = await ctx.new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
            pg.on('console', lambda m: errs.append('CONSOLE ' + m.text) if m.type == 'error' else None)
            await pg.goto(URL)
            try:
                await pg.wait_for_function('window.__done', timeout=240000)
                d = await pg.evaluate('window.__done')
                endings[d['ending']] = endings.get(d['ending'], 0) + 1
                print(i, d['ending'], d['m'], d.get('x', {}).get('day'), d['hist'][-3:])
            except Exception as e:
                fails += 1
                st = await pg.evaluate("({day: G.day, c: S && S.c.id, step: S && S.step, done: S && [...S.done], fired: S && [...S.fired], t: document.querySelector('#dlg-t')?.textContent, ov: [...document.querySelectorAll('#ovs .ov')].map(o=>o.className), ch: document.querySelector('#ch')?.children.length})")
                print(i, 'TIMEOUT', st)
            if errs: print(i, 'ERRORS', errs[:5]); fails += 1
            await ctx.close()
        print('endings', endings, 'fails', fails)
        await b.close()
asyncio.run(run())
