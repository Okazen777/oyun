# Render individual screens directly (exhibits, home, two-defendant verdict, ending) for visual review.
import asyncio
from playwright.async_api import async_playwright
URL = 'file:///home/claude/hukum/dist/index.html'
async def run():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(1200)
        await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); document.querySelector('#hud').classList.remove('off'); newGame(); renderMeters();")
        async def ex(spec, name):
            await pg.evaluate(f"showExhibit({spec}); 0"); await pg.wait_for_timeout(700); await pg.screenshot(path=f'shots/g_{name}.png')
        await ex("{t:'lineup'}", 'lineup'); await ex("{t:'env'}", 'env'); await ex("{t:'map',kind:'lake'}", 'map'); await ex("{t:'wave',name:'KAYIT_0412',dur:'00:47'}", 'wave')
        await ex("CASES[4].actions[3].exhibit", 'chat'); await ex("CASES[3].actions[0].exhibit", 'doc'); await ex("{t:'cctv',scene:'jewel',ts:'09.11.2026 21:47:12',cam:'KAM-01'}", 'jewel'); await ex("{t:'cctv',scene:'street',ts:'02.10.2026 01:10:44',cam:'MOBESE-14'}", 'street')
        await pg.evaluate("hideExhibit(); Scene.court(); Scene.audience(1, 67); Scene.lawyer('murat'); Scene.complainant('ahmet'); Scene.tone('evening'); Scene.stand('cevdet','smug'); Scene.detained(false); 0")
        await pg.wait_for_timeout(900); await pg.screenshot(path='shots/g_court6.png')
        await pg.evaluate("Scene.detained(true); Scene.stand('emre','scared'); Scene.tone('noon'); 0"); await pg.wait_for_timeout(900); await pg.screenshot(path='shots/g_court3.png')
        await pg.evaluate("Scene.home(); Scene.tone('night')"); await pg.wait_for_timeout(600); await pg.screenshot(path='shots/g_home.png')
        await pg.evaluate("""S={c:CASES[5],ev:65,ev2:88,notes:['Ucuz çelik, Cevdet Karahan\\'ın imzasıyla alınmış.'],flags:{},press:{devlet:{label:'Yukarısı: mühendis mahkûm, Karahan beraat',reply:'law'},kamuoyu:{label:'Kamuoyu: Karahan\\'a mahkûmiyet istiyor'},bribe:{taken:false}},time:0,max:6,done:new Set(),step:0,fired:new Set(),clock:700,vic:0}; Scene.court(); verdictScreen(CASES[5]); 0""")
        await pg.wait_for_timeout(1800); await pg.screenshot(path='shots/g_verdict6.png')
        await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); G.history=[{id:'mama',title:'Bir Kutu Mama',v:'Ceza verilmedi (TCK 147)',legal:true,truth:CASES[0].truth,epi:'Haberi gören bir müteahhit Yusuf\\'a iş verdi.'},{id:'vitrin',title:'Vitrindeki İz',v:'Mahkûmiyet, 12 yıl',legal:false,truth:CASES[2].truth,epi:'Emre yedi ay cezaevinde kaldı.'}]; G.vicdan=78; endingScreen(ENDINGS.adalet); 0")
        await pg.wait_for_timeout(1200); await pg.screenshot(path='shots/g_ending.png')
        print('errors', errs)
        await b.close()
asyncio.run(run())
