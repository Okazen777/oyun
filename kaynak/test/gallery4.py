import asyncio
from playwright.async_api import async_playwright
async def run():
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/hukum/dist/index.html'); await pg.wait_for_timeout(1500)
        await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); document.querySelector('#hud').classList.remove('off'); newGame(); renderMeters(); G.day=8; G.casinoVisits=1; Object.assign(G.flags,{cemTip2:1,cemTip4:1,cemTip5:1,cark1:1,muratZarf:1,photo:1,hint:1,karahan1:1}); G.history=['mama','gece','vitrin','ortak','kan','kopru','belgeler'].map(id=>({id,title:CASES.find(c=>c.id===id).title,v:'Beraat',legal:true})); G.msgs=[{from:'deniz',day:2,msgs:['Ada sana resim çizmiş. Akşam erken gelebilecek misin?'],reply:'Gelirim, söz.'},{from:'bilinmeyen',day:6,msgs:['Sayın Başkan. Karahan\\'ın adı bu işte geçmeyecek.'],reply:null}]; G.papers=[{day:7,kick:'Basın',head:'Gazeteciye beraat'},{day:7,kick:'Gündem',head:'İddianame kabul edildi'}]; 0")
        async def shot(js, name, w=1200):
            await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); " + js + "; 0"); await pg.wait_for_timeout(w); await pg.screenshot(path=f'shots/v4_{name}.png')
        await shot("boardView()", 'board')
        await shot("phoneHub()", 'hub', 800)
        for a in ['msg','soc','gal','bank']:
            await pg.evaluate(f"document.querySelector('[data-app=home]')?.click(); document.querySelector('[data-app={a}]').click(); 0"); await pg.wait_for_timeout(500); await pg.screenshot(path=f'shots/v4_{a}.png')
        await shot("finale()", 'fin0', 600)
        await shot("endingScreen(Object.assign({},ENDINGS.cark_basin,{x2:'Kariyerinin geri kalanı: “Bedel”. '+ENDINGS.bedel.x}))", 'end', 1200)
        print('errors', errs, await pg.evaluate("clueCount()"))
        await b.close()
asyncio.run(run())
