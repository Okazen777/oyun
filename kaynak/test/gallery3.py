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
        await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); document.querySelector('#hud').classList.remove('off'); newGame(); renderMeters(); 0")
        async def shot(js, name, w=1200):
            await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); " + js + "; 0"); await pg.wait_for_timeout(w); await pg.screenshot(path=f'shots/v3_{name}.png')
        await shot("G.day=3; G.caseIdx=2; morningPaper(CASES[2])", 'paper3')
        await shot("G.day=9; G.caseIdx=8; G.mayor={h1:'tahliye',displeased:2,removed:false}; G.lastPaper={kick:'Ilgaz davası',head:'Ilgaz\\'a tahliye',sub:'Yedi ay sonra ilk kez evinde. Savcılık itiraz etti',photo:'ilgaz',expr:'happy',body:'x'}; morningPaper(CASES[8])", 'paper9')
        await shot("G.day=10; G.mayor={removed:false}; G.lastPaper={kick:'Ilgaz davası',head:'Beraat kararına el çektirme',sub:'Hâkim dosyadan alındı',photo:'reis',body:'x'}; morningPaper(null,{final:true})", 'paperF')
        await shot("Scene.court(); Scene.tone('noon'); Scene.audience(1,81); Scene.lawyer('elif'); Scene.detained(true); Scene.stand('ilgaz','stern')", 'court_ilgaz', 1200)
        await shot("Scene.stand('arda','scared'); Scene.complainant('hakan'); Scene.tone('evening')", 'court_arda', 1200)
        await shot("S={c:CASES[9],ev:54,ev2:0,notes:['Paranın çoğu Lale\\'den geçmiş.'],flags:{},press:{devlet:{label:'Yukarısı: mahkûmiyet. Karşılığında terfi',reply:'none'}},time:0,max:4,done:new Set(),step:0,fired:new Set(),clock:700,vic:0}; verdictScreen(CASES[9])", 'verdict_ilgaz', 1800)
        await shot("results({reasons:[{k:'devlet',d:-10,t:'Kurul olağanüstü toplandı: Dosyadan el çektirildin.'},{k:'kamuoyu',d:6,t:'Bir yarısı alkışlıyor.'}],ist:{cls:'no',text:'Karar yazılmadan Kurul seni dosyadan aldı. Dava sürüyor.'},legal:null})", 'res_ilgaz', 1500)
        print('errors', errs)
        await b.close()
asyncio.run(run())
