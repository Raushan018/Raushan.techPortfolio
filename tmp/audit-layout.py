import json
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path(__file__).resolve().parent
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    for width in [1440, 1024, 820, 768, 390]:
        page.set_viewport_size({'width': width, 'height': 950})
        page.goto('http://localhost:3000', wait_until='networkidle')
        page.wait_for_timeout(4000)
        page.screenshot(path=str(out / f'layout-{width}.png'), full_page=True)
        print(json.dumps(page.evaluate('''() => ({width: innerWidth, pageWidth: document.documentElement.scrollWidth, sections: [...document.querySelectorAll('.site-header, main > section, .hero-actions, .project-grid, .contact-inner')].map(e=>({name:e.id||e.className,x:Math.round(e.getBoundingClientRect().x),width:Math.round(e.getBoundingClientRect().width),height:Math.round(e.getBoundingClientRect().height)}))})''')))
    print('Errors:', errors)
    browser.close()
