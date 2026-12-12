import asyncio, sys, os
from playwright.async_api import async_playwright

BASE="http://localhost:8777/index.html"
# six views, three windows, and the height each one is actually built for.
VIEWS=["console","components","patterns","tokens","spec","gate"]
WIDTHS=[(1440,900),(1920,1080),(2560,1440)]
OUT=sys.argv[1] if len(sys.argv)>1 else "preview/baseline"

async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for w,h in WIDTHS:
            pg=await b.new_page(viewport={"width":w,"height":h}, device_scale_factor=1)
            await pg.goto(BASE, wait_until="networkidle")
            await pg.evaluate("document.fonts.ready")
            await pg.wait_for_timeout(400)
            for v in VIEWS:
                await pg.evaluate(f"document.body.dataset.view='{v}'")
                await pg.wait_for_timeout(250)
                path=os.path.join(OUT, f"{v}-{w}.png")
                await pg.screenshot(path=path, full_page=True)
                h=await pg.evaluate("document.documentElement.scrollHeight")
                print(f"{v}-{w}.png  {w}x{h}  {os.path.getsize(path)//1024}KB")
            await pg.close()
        await b.close()
asyncio.run(main())
