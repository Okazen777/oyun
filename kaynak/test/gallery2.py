import asyncio
from playwright.async_api import async_playwright
URL = 'file:///home/claude/hukum/dist/index.html'
async def run():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='shots/v2_title.png')
        await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); document.querySelector('#hud').classList.remove('off'); newGame(); G.suphe=38; G.sicil=4; G.borc=20; renderMeters(); 0")
        async def shot(js, name, w=1200):
            await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); " + js + "; 0"); await pg.wait_for_timeout(w); await pg.screenshot(path=f'shots/v2_{name}.png')
        await shot("disclaimer()", 'discl')
        await shot("Scene.court(); Scene.tone('morning'); dayCard(CASES[1])", 'day', 900)
        await shot("G.day=2; G.caseIdx=1; G.lastPaper={kick:'Adliye',head:'Mama davasında beraat',sub:'Yusuf Demir serbest kaldı; karar sosyal medyada alkış aldı.',photo:'yusuf',body:'Mahkeme, sanığın zorunluluk hâlinde olduğunu kabul etti.\\nKarar istinafa gidecek.'}; G.casinoVisits=1; morningPaper(CASES[1])", 'paper')
        await shot("G.day=4; seriFile(SERI[6],0,2)", 'seri', 900)
        await pg.evaluate("document.querySelector('.sr-o button[data-k=\"1\"]').click(); 0"); await pg.wait_for_timeout(1500); await pg.screenshot(path='shots/v2_seri2.png')
        await shot("G.history=[{legal:true,v:'Beraat',title:'Bir Kutu Mama'},{legal:false,v:'Mahkûmiyet, 5 yıl'}]; G.seriLog={1:[true,false],2:[true,true]}; G.caseIdx=2; G.day=3; calendarView()", 'cal')
        await shot("menuView()", 'menu')
        await shot("Scene.city(); Scene.tone('night'); choose(eveningOptions(),{prompt:'Adliyeden çıktın. Şehrin ışıkları yanıyor. Bu akşam nereye?'})", 'city', 900)
        await shot("G.casinoVisits=0; casino()", 'casino', 900)
        await pg.evaluate("document.querySelector('.bet.red').click(); 0"); await pg.wait_for_timeout(5200); await pg.screenshot(path='shots/v2_casino2.png')
        await pg.evaluate("document.querySelector('[data-g=bj]').click(); 0"); await pg.wait_for_timeout(300)
        await pg.evaluate("document.querySelector('[data-x=deal]').click(); 0"); await pg.wait_for_timeout(900); await pg.screenshot(path='shots/v2_bj.png')
        await shot("Scene.home(); G.borc=20; payday()", 'receipt', 1000)
        print('errors', errs)
        await b.close()
asyncio.run(run())
