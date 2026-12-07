import asyncio
from playwright.async_api import async_playwright
async def run():
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/hukum/dist/index.html'); await pg.wait_for_timeout(1500)
        await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); document.querySelector('#hud').classList.remove('off'); newGame(); renderMeters(); G.day=12; trialEvInit(); 0")
        await pg.evaluate("S={c:ALLC.cark2,ev:60,ev2:0,notes:['Necmi: Batuhan her ay Lale\\'ye gelirdi.'],flags:{},press:{},time:0,max:3,done:new Set(),step:0,fired:new Set(),clock:700,vic:0}; Scene.court(); window.__p = countsVerdict(ALLC.cark2); 0")
        await pg.wait_for_timeout(1200); await pg.screenshot(path='shots/v6_counts.png')
        await pg.evaluate("document.querySelectorAll('.cb').forEach(bl=>bl.querySelectorAll('.cn').forEach(cn=>cn.querySelector('button').click())); 0")
        await pg.wait_for_timeout(300)
        await pg.evaluate("document.querySelector('.ov-v').scrollTop=0; document.querySelector('.cb').scrollIntoView(); 0"); await pg.screenshot(path='shots/v6_counts2.png')
        await pg.evaluate("readVerdict(ALLC.cark2, trialBlocks(), (()=>{const s={}; trialBlocks().forEach(b=>{s[b.key]={}; b.counts.forEach(c=>s[b.key][c.id]='mahk')}); return s})()); 0")
        await pg.wait_for_timeout(6500); await pg.screenshot(path='shots/v6_read.png')
        await pg.evaluate("document.querySelectorAll('#ovs .ov').forEach(o=>o.remove()); G.day=1; S={c:ALLC.cete,ev:72,ev2:50,var:'bil',notes:[],flags:{},press:{},time:0,max:3,done:new Set(),step:0,fired:new Set(),clock:700,vic:0}; countsVerdict(ALLC.cete); 0")
        await pg.wait_for_timeout(1200); await pg.screenshot(path='shots/v6_cete.png')
        print('errors', errs)
        await b.close()
asyncio.run(run())
