import asyncio, sys
from playwright.async_api import async_playwright
URL = 'file:///home/claude/hukum/dist/index.html'
W, H = int(sys.argv[1]) if len(sys.argv) > 1 else 390, int(sys.argv[2]) if len(sys.argv) > 2 else 844
STOP_AFTER_CASES = int(sys.argv[3]) if len(sys.argv) > 3 else 2
seen = {}
async def shot(pg, name, force=False):
    n = seen.get(name, 0)
    if n >= 2 and not force: return
    seen[name] = n + 1
    await pg.screenshot(path=f'shots/{W}_{name}{"" if n == 0 else n}.png')
async def run():
    async with async_playwright() as p:
        try: b = await p.chromium.launch()
        except Exception: b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        ctx = await b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2)
        pg = await ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        await pg.goto(URL)
        await pg.evaluate("localStorage.setItem('hk_fast','true')")
        await pg.reload(); await pg.wait_for_timeout(1500)
        results_seen = 0
        for it in range(900):
            st = await pg.evaluate("""(()=>{const o=[...document.querySelectorAll('#ovs .ov')].pop();
              const q=s=>o&&o.querySelector(s);
              return {ov:o?o.className:'', kind: !o?'':q('.ttl')?'title':q('.howto')?'howto':q('.wk')?'week':q('.file')?'file':q('.phone')?'phone':q('.vd')?'verdict':q('.dec')?'decree':q('.news')?'news':q('.res')?'res':q('.card')?'card':q('.rcpt')?'rcpt':q('.end')?'end':q('.pad')?'pad':'other',
              ch:[...document.querySelectorAll('#ch .c')].map(b=>b.textContent), notif: document.querySelector('#notif').classList.contains('on'),
              ex: document.querySelector('#exhibit').classList.contains('on'), wait: document.querySelector('#dlg').classList.contains('wait'), stand: !!document.querySelector('#sc-stand g'), home: !!document.querySelector('#scene svg[aria-label="Ev, gece"]')}})()""")
            k = st['kind']
            if k == 'title': await shot(pg, 'title'); await pg.click('[data-a=new]'); await pg.wait_for_timeout(600); continue
            if k == 'howto': await shot(pg, 'howto'); await pg.click('.howto .btn'); await pg.wait_for_timeout(500); continue
            if k == 'week': await pg.wait_for_timeout(900); await shot(pg, 'week'); await pg.click('.ov-wk'); await pg.wait_for_timeout(500); continue
            if k == 'file': await pg.wait_for_timeout(700); await shot(pg, 'file'); await pg.click('.file .go'); await pg.wait_for_timeout(500); continue
            if k == 'phone':
                try: await pg.wait_for_selector('.rp', timeout=8000)
                except Exception: pass
                await pg.wait_for_timeout(500); await shot(pg, 'phone'); await pg.click('.rp >> nth=0'); await pg.wait_for_timeout(1300); continue
            if k == 'verdict':
                await pg.wait_for_timeout(1800); await shot(pg, 'verdict')
                n = await pg.evaluate("document.querySelectorAll('.vb').length")
                if n > 1:
                    await pg.click('.vo button[data-b="0"] >> nth=1'); await pg.click('.vo button[data-b="1"] >> nth=0'); await shot(pg, 'verdict_sel'); await pg.click('.vd .go')
                else:
                    await pg.click('.vo button:not(.dis) >> nth=0')
                await pg.wait_for_timeout(700); continue
            if k == 'decree':
                await shot(pg, 'decree')
                box = await pg.locator('.hold').bounding_box()
                await pg.mouse.move(box['x'] + 20, box['y'] + 20); await pg.mouse.down(); await pg.wait_for_timeout(1400); await pg.mouse.up()
                await pg.wait_for_timeout(1500); await shot(pg, 'sealed'); await pg.wait_for_timeout(1200); continue
            if k == 'news': await pg.wait_for_timeout(1300); await shot(pg, 'news'); await pg.click('.news'); await pg.wait_for_timeout(500); continue
            if k == 'res':
                await pg.wait_for_timeout(2200); await shot(pg, 'results'); await pg.click('.res .btn'); await pg.wait_for_timeout(600)
                results_seen += 1
                continue
            if k == 'card':
                await pg.wait_for_timeout(700); await shot(pg, 'card'); await pg.click('.copt >> nth=0'); await pg.wait_for_timeout(900)
                if await pg.locator('.card-a').count(): await shot(pg, 'card_after'); await pg.click('.card')
                await pg.wait_for_timeout(500)
                continue
            if k == 'rcpt': await pg.wait_for_timeout(900); await shot(pg, 'receipt'); await pg.click('.rcpt'); await pg.wait_for_timeout(500); continue
            if k == 'end': await pg.wait_for_timeout(1000); await shot(pg, 'ending'); break
            if k in ('pad', 'other'): await pg.wait_for_timeout(300); continue
            if results_seen >= STOP_AFTER_CASES and st['home'] is False and not st['ch'] and not st['wait']:
                pass
            if st['notif']: await shot(pg, 'notif'); await pg.click('#notif'); await pg.wait_for_timeout(600); continue
            if st['ch']:
                if st['ex']: await shot(pg, 'exhibit_choice')
                labels = st['ch']
                if results_seen >= STOP_AFTER_CASES: break
                await shot(pg, 'hearing' if st['stand'] else 'choice')
                # prefer evidence/witness actions so we see exhibits; avoid ending the hearing early
                idx = 0
                for i, l in enumerate(labels):
                    if 'hükme geç' in l: continue
                    idx = i; break
                await pg.click(f'#ch .c >> nth={idx}'); await pg.wait_for_timeout(450); continue
            if st['ex']: await shot(pg, 'exhibit')
            await pg.click('#dlg'); await pg.wait_for_timeout(120)
            if st['wait']: await pg.wait_for_timeout(60)
        print('iterations', it, 'errors', errs[:8])
        print(sorted(seen.items()))
        await b.close()
asyncio.run(run())
