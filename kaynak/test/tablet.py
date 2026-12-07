import asyncio
from playwright.async_api import async_playwright
SIZES = [(820, 1180, 'p'), (1180, 820, 'l'), (800, 1280, 'a')]
async def run():
    async with async_playwright() as p:
        b = await p.chromium.launch(); errs = []
        for w, h, n in SIZES:
            ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1)
            pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto('file:///home/claude/hukum/dist/index.html'); await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'shots/tab_{n}_title.png')
            await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); document.querySelector('#hud').classList.remove('off'); dispatchEvent(new Event('resize')); newGame(); applyPlan(); renderMeters(); G.day=1; G.caseIdx=0; S={c:CASES[0],ev:60,ev2:0,notes:[],flags:{},press:{},time:4,max:4,done:new Set(),step:0,fired:new Set(),clock:600,vic:0}; Scene.court(); Scene.tone('morning'); Scene.audience(.8,3); Scene.lawyer('elif'); Scene.stand('katip'); renderTime(); tools(true); choose([{label:'Sanığı dinle',sub:'Yusuf Demir',icon:'speak',cost:1,value:1},{label:'Tanık: Market müdürü',sub:'Recep Aydın',icon:'witness',cost:1,value:2},{label:'Kamera kaydını izle',sub:'Market içi',icon:'video',cost:1,value:3},{label:'Duruşmayı kapat, hükme geç',icon:'scale',value:'END',cls:'stop'}],{prompt:'Duruşma senin. Nereden başlayacaksın?'}); 0")
            await pg.wait_for_timeout(1500); await pg.screenshot(path=f'shots/tab_{n}_court.png')
            await pg.evaluate("morningPaper(CASES[0]); 0"); await pg.wait_for_timeout(1200); await pg.screenshot(path=f'shots/tab_{n}_paper.png')
            await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); Scene.city(); Scene.tone('night'); choose(eveningOptions(),{prompt:'Bu akşam nereye?'}); 0"); await pg.wait_for_timeout(1200); await pg.screenshot(path=f'shots/tab_{n}_city.png')
            await ctx.close()
        print('errors', errs)
        await b.close()
asyncio.run(run())
