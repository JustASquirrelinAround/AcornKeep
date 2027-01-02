"""Run with Python, Playwright and Chromium from the repository root."""
import os
import shutil
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
    for width in (320, 390, 1060, 1440):
        for theme in ("light", "dark"):
            page = browser.new_page(viewport={"width": width, "height": 900}, color_scheme=theme)
            errors = []
            page.set_default_timeout(6000)
            page.on("pageerror", lambda error: errors.append(error))
            page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
            page.goto(os.getenv("SITE_URL", "http://127.0.0.1:8031/"))
            page.evaluate("document.fonts.ready")
            assert page.locator("html").get_attribute("data-theme") == theme
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.locator("figure:visible img").evaluate("img => { img.loading='eager'; return img.decode() }")
            if width in (390, 1440):
                page.screenshot(path=f"/tmp/acorn-{width}-{theme}.png", full_page=True)
            height = page.locator(".example").bounding_box()["height"]
            for index, button in enumerate(page.locator(".choices button").all()):
                button.click()
                assert page.locator(".example section").nth(index).is_visible()
                assert page.locator(".example section:visible").count() == 1
                assert page.locator(".example").bounding_box()["height"] == height
            assert index == 1
            page.keyboard.press("ArrowRight")
            assert page.locator('.choices [aria-selected=true]').inner_text() == "New entry"
            assert page.locator('.choices button:first-child').evaluate("b=>b===document.activeElement")
            page.context.grant_permissions(["clipboard-read", "clipboard-write"])
            page.locator("#purpose").fill("check disk space")
            page.keyboard.press("Enter")
            assert page.locator("#command").evaluate("field=>field===document.activeElement")
            page.locator("#command").fill("df -h")
            page.keyboard.press("Enter")
            assert page.locator("#check").evaluate("field=>field===document.activeElement")
            assert page.locator("#check").input_value() == ""
            page.locator("#check").fill("Look for <free> space.")
            page.click(".save")
            assert page.locator(".saved h2").inner_text() == "Check disk space"
            assert page.locator(".saved .check span").inner_text() == "Look for <free> space."
            assert page.locator(".saved code").text_content() == "df -h"
            page.click(".copy")
            page.wait_for_selector(".copy span:text-is('Copied')")
            assert page.evaluate("navigator.clipboard.readText()") == page.locator("pre code").first.text_content()
            page.locator(".check input").check()
            page.click(".edit")
            assert page.locator("#command").input_value() == "df -h"
            page.locator("#check").fill("")
            page.click(".save")
            assert page.locator(".saved .check").is_hidden()
            page.click(".edit")
            page.click(".reset")
            page.click(".save")
            assert not page.locator(".check input").is_checked()
            assert page.locator(".saved h2").inner_text() == "Back up my photos"
            assert page.locator(".saved code").text_content().startswith("rsync -a")
            assert page.locator(".example").bounding_box()["height"] == height
            page.click(".status a")
            assert page.locator("#testing").evaluate("details=>details.open")
            page.locator("#testing summary").click()
            page.click('.actions a[href="#screenshots"]')
            for index, tab in enumerate(page.locator(".view-list button").all()):
                tab.click()
                image = page.locator("figure:visible img")
                image.evaluate("img=>img.decode()")
                assert ("-dark.png" in image.get_attribute("src")) == (theme == "dark")
                assert page.locator("figure").nth(index).is_visible()
            page.click("figure:visible a")
            page.keyboard.press("ArrowRight")
            assert page.locator("dialog strong").inner_text() == "Entries"
            page.click(".zoom")
            assert page.locator(".canvas").evaluate("e=>e.scrollWidth > e.clientWidth")
            page.keyboard.press("Escape")
            page.wait_for_selector("dialog", state="hidden")
            page.wait_for_selector("figure:first-child a:focus")
            if width <= 1056:
                page.click(".menu")
                page.keyboard.press("Escape")
                assert not page.locator("#navigation").is_visible()
                page.click(".menu")
            page.click('nav a[href="#faq"]')
            for faq in page.locator("#faq details").all():
                faq.locator("summary").click()
                for paragraph in faq.locator("p").all():
                    assert paragraph.bounding_box()["width"] == faq.bounding_box()["width"]
            page.select_option(".theme select", "dark" if theme == "light" else "light")
            page.reload()
            assert page.locator("html").get_attribute("data-theme") != theme
            page.select_option(".theme select", "system")
            assert page.locator("html").get_attribute("data-theme") == theme
            assert not errors, errors
            page.close()
            print(width, theme, "passed")
