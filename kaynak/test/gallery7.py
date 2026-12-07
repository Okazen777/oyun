import asyncio
from playwright.async_api import async_playwright
async def run():
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/hukum/dist/index.html'); await pg.wait_for_timeout(1500)
        await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); document.querySelector('#hud').classList.remove('off'); newGame(); applyPlan(); renderMeters(); G.day=1; G.caseIdx=0; 0")
        await pg.evaluate("morningPaper(CASES[0]); 0"); await pg.wait_for_timeout(1200); await pg.screenshot(path='shots/v7_paper.png')
        await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); Scene.court(); Scene.stand('katip'); A.lines([['katip','Başkanım, büyük davadan önce kısa bir seri dosya var.'],['katip','İkinci satır.'],['katip','Üçüncü satır.']]); 0"); await pg.wait_for_timeout(1500); await pg.screenshot(path='shots/v7_skip.png')
        await pg.evaluate("phoneHub(); 0"); await pg.wait_for_timeout(500)
        await pg.evaluate("document.querySelector('[data-app=kisi]').click(); 0"); await pg.wait_for_timeout(500); await pg.screenshot(path='shots/v7_kisi.png')
        print('errors', errs)
        await b.close()
asyncio.run(run())
