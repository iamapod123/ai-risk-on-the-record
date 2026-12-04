"""Render the seven X-thread images from social/slides.html.

Usage, from the repo root:  pip install playwright && playwright install chromium && python social/render.py
Writes social/AI-risk-thread-1.png ... -7.png (1080x1350). Every number comes from data.js.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
with sync_playwright() as p:
    browser = p.chromium.launch(args=["--allow-file-access-from-files"])
    page = browser.new_page(viewport={"width": 1080, "height": 1350})
    page.goto((here / "slides.html").as_uri())
    page.evaluate("async () => { await document.fonts.ready }")
    page.wait_for_timeout(200)
    for i in range(1, 8):
        page.locator(f"#s{i}").screenshot(path=str(here / f"AI-risk-thread-{i}.png"))
        print("wrote", f"AI-risk-thread-{i}.png")
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    page.goto((here / "og.html").as_uri())
    page.evaluate("async () => { await document.fonts.ready }")
    page.wait_for_timeout(200)
    page.locator("#og").screenshot(path=str(here / "og.png"))
    print("wrote og.png (link preview)")
    browser.close()
