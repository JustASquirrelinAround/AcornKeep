"""Run with Python, Playwright and Chromium from the repository root."""
import shutil
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
    for width in (320, 390, 1060, 1440):
        for theme in ("light", "dark"):
            page = browser.new_page(viewport={"width": width, "height": 900}, color_scheme=theme)
            errors = []
            page.set_default_timeout(2000)
            page.on("pageerror", lambda error: errors.append(error))
            page.goto("http://127.0.0.1:8031/")
            page.evaluate("document.fonts.ready")
            assert page.locator("html").get_attribute("data-theme") == theme
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            if width in (390, 1440):
                page.screenshot(path=f"/tmp/acorn-{width}-{theme}.png", full_page=True)
            height = page.locator(".example").bounding_box()["height"]
            for index, button in enumerate(page.locator(".choices button").all()):
                button.click()
                assert page.locator(".example section").nth(index).is_visible()
                assert page.locator(".example section:visible").count() == 1
                assert page.locator(".example").bounding_box()["height"] == height
            assert index == 3
            page.context.grant_permissions(["clipboard-read", "clipboard-write"])
            page.click(".choices button:first-child")
            page.click("pre button:visible")
            page.wait_for_selector("button:text-is('Copied')")
            assert page.evaluate("navigator.clipboard.readText()") == page.locator("pre code").first.text_content()
            if width <= 1056:
                page.click(".menu")
                page.keyboard.press("Escape")
                assert not page.locator("#navigation").is_visible()
                page.click(".menu")
            page.click('nav a[href="#faq"]')
            for faq in page.locator("#faq details").all():
                faq.locator("summary").click()
                assert faq.locator("p").bounding_box()["width"] == faq.bounding_box()["width"]
            page.click(".theme")
            page.reload()
            assert page.locator("html").get_attribute("data-theme") != theme
            assert not errors, errors
            page.close()
            print(width, theme, "passed")
