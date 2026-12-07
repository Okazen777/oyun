import asyncio
from playwright.async_api import async_playwright
async def run():
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/hukum/dist/index.html'); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='shots/v5_title.png')
        await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); document.querySelector('#hud').classList.remove('off'); newGame(); renderMeters(); store.set('hk_ach',{ilk:1,vicdan:1,sabah:1}); 0")
        async def shot(js, name, w=1200):
            await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); " + js + "; 0"); await pg.wait_for_timeout(w); await pg.screenshot(path=f'shots/v5_{name}.png')
        await shot("pickDiff()", 'diff')
        await shot("achView()", 'ach')
        await shot("Scene.home(); G.nightmare='yusuf'; nightmare()", 'dream', 1600)
        await shot("eventCard(EVENTS.find(e=>e.id==='zeynep1'))", 'zeynep')
        print('errors', errs)
        await b.close()
asyncio.run(run())
