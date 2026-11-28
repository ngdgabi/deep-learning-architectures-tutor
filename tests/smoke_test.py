"""Headless smoke test for the static app (Playwright, Chromium).

Run from the repo root:
    pip install playwright && python -m playwright install chromium
    python tests/smoke_test.py
It serves the folder on a local port, opens the app in HU, EN and ZH, walks every
tab and lesson, drives the labs, answers every quiz and a full final test, and
fails on any JS error or wrong score.
"""
import functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ["hu", "en", "zh"]
fails = []


def check(cond, msg):
    print(("  ok   " if cond else "  FAIL ") + msg)
    if not cond:
        fails.append(msg)


def serve():
    handler = functools.partial(Quiet, directory=ROOT)
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def click_exact(page, selector, text):
    ok = page.evaluate("""([sel, t]) => { const b = [...document.querySelectorAll(sel)].find(x => x.textContent === t);
        if (!b) return false; b.click(); return true; }""", [selector, text])
    if not ok:
        raise AssertionError(f"option not found: {selector} {text!r}")


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def shape(x):
    if isinstance(x, dict):
        return {k: shape(v) for k, v in sorted(x.items())}
    if isinstance(x, list):
        return ["list", len(x)] if all(isinstance(i, str) for i in x) else [shape(i) for i in x]
    return type(x).__name__


def consistency(page):
    locs = page.evaluate("window.DL_LOCALES")
    print("Consistency across locales")
    base = locs["hu"]
    for l in LANGS[1:]:
        o = locs[l]
        check(shape(o["ui"]) == shape(base["ui"]), f"{l}: ui keys/structure match hu")
        check([x["id"] for x in o["lessons"]] == [x["id"] for x in base["lessons"]], f"{l}: lesson ids match")
        check([len(x["b"]) for x in o["lessons"]] == [len(x["b"]) for x in base["lessons"]], f"{l}: paragraph counts match")
        check([len(x.get("p", [])) for x in o["lessons"]] == [len(x.get("p", [])) for x in base["lessons"]], f"{l}: bullet counts match")
        check([[q[2] for q in x["qz"]] for x in o["lessons"]] == [[q[2] for q in x["qz"]] for x in base["lessons"]], f"{l}: quiz answer keys match")
        check([[len(q[1]) for q in x["qz"]] for x in o["lessons"]] == [[len(q[1]) for q in x["qz"]] for x in base["lessons"]], f"{l}: option counts match")
        check([c[2] for c in o["flash"]] == [c[2] for c in base["flash"]], f"{l}: flashcards ({len(o['flash'])}) match")
        check([t[0] for t in o["timeline"]] == [t[0] for t in base["timeline"]] and [t[3] for t in o["timeline"]] == [t[3] for t in base["timeline"]], f"{l}: timeline matches")
        check(len(o["groups"]) == len(base["groups"]), f"{l}: groups match")
    n_less = len(base["lessons"]); n_q = sum(len(x["qz"]) for x in base["lessons"])
    check(n_less == 20, f"20 lessons (got {n_less})")
    print(f"  info lessons={n_less} quiz questions={n_q} flashcards={len(base['flash'])} timeline={len(base['timeline'])}")
    return locs


def run_lang(browser, url, lang, locs):
    print(f"Language: {lang}")
    errors = []
    ctx = browser.new_context()
    ctx.add_init_script(f"try{{localStorage.setItem('dl-tanulo-lang','{lang}')}}catch(e){{}}")
    page = ctx.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.goto(url)
    L = locs[lang]; U = L["ui"]
    check(page.evaluate("window.DLApp.lang") == lang, "language applied")
    check(page.locator("h1").inner_text() == U["appTitle"], "title translated")
    # every tab
    for tab in ["overview", "lessons", "cards", "timeline", "test"]:
        page.click(f"button[data-tab={tab}]")
        check(page.locator("main section").count() == 1, f"tab {tab} renders")
    # every lesson + quiz
    page.click("button[data-tab=lessons]")
    for li, les in enumerate(L["lessons"]):
        page.select_option("main select.select", les["id"])
        sec = page.locator(f"section.lesson[data-id={les['id']}]")
        check(sec.count() == 1, f"lesson {li} {les['id']} opens")
        for qi, q in enumerate(les["qz"]):
            click_exact(page, f".quiz .qblock:nth-child({qi + 1}) button.opt", q[1][q[2]])
        score = page.locator(".quiz [data-score]").get_attribute("data-score")
        check(score == str(len(les["qz"])), f"lesson {les['id']} quiz scored {score}/{len(les['qz'])}")
        if les["id"] == "back":
            page.click(f"button:text-is('{U['labs']['perc']['step100']}')")
            dyn = page.locator("[data-loss]").first
            check(dyn.get_attribute("data-wrong") == "0" and dyn.get_attribute("data-loss") == "0.139", "perceptron AND: 100 steps -> 0 wrong, loss 0.139")
        if les["id"] == "xor":
            page.click(f"button:text-is('{U['labs']['perc']['step100']}')")
            dyn = page.locator("[data-loss]").first
            check(dyn.get_attribute("data-loss") == "0.693", "perceptron XOR: loss stuck at 0.693")
        if les["id"] == "cnn":
            check(page.locator("[data-result]").get_attribute("data-result") == "-1", "convolution at (2,2) = -1")
        if les["id"] == "moe":
            w = page.locator("[data-weights]").get_attribute("data-weights").split(",")
            check(sum(1 for x in w if float(x) > 0) == 2, "MoE router keeps exactly 2 experts")
    stored = json.loads(page.evaluate("localStorage.getItem('dl-tanulo-progress-v1')"))
    check(len(stored["scores"]) == 20, "progress saved to localStorage")
    # flashcards
    page.click("button[data-tab=cards]")
    page.click(".card")
    check(page.locator(".card.flipped").count() == 1, "flashcard flips")
    page.click(f"button:text-is('{U['know']}')")
    check(len(json.loads(page.evaluate("localStorage.getItem('dl-tanulo-progress-v1')"))["known"]) == 1, "flashcard 'know' saved")
    # timeline link
    page.click("button[data-tab=timeline]")
    check(page.locator(".tl").count() == len(L["timeline"]), "timeline entries rendered")
    page.locator(".tl button").first.click()
    check(page.locator("section.lesson").count() == 1, "timeline opens lesson")
    # final test: answer everything correctly
    page.click("button[data-tab=test]")
    page.click(f"button:text-is('{U['testStart']}')")
    for i in range(25):
        qtext = page.locator(".qtext.big").inner_text()
        ans = None
        for les in L["lessons"]:
            for q in les["qz"]:
                if q[0] == qtext:
                    ans = q[1][q[2]]
        click_exact(page, "#final-test button.opt", ans)
        page.locator("#final-test button.primary").click()
    check(page.locator("#final-score").get_attribute("data-score") == "25", "final test 25/25")
    check(json.loads(page.evaluate("localStorage.getItem('dl-tanulo-progress-v1')"))["best"] == 25, "best final score stored")
    page.screenshot(path=os.path.join(ROOT, "tests", f"screenshot-{lang}.png"), full_page=False)
    check(not errors, f"no JS errors ({errors[:3]})")
    ctx.close()


def default_lang(browser, url, locale, expected):
    ctx = browser.new_context(locale=locale)
    page = ctx.new_page()
    page.goto(url)
    got = page.evaluate("window.DLApp.lang")
    check(got == expected, f"browser locale {locale} -> {expected} (got {got})")
    page.click(f"button[data-lang={'hu' if expected != 'hu' else 'en'}]")
    page.reload()
    check(page.evaluate("window.DLApp.lang") != expected, "language choice remembered after reload")
    ctx.close()


def main():
    httpd = serve()
    url = f"http://127.0.0.1:{httpd.server_address[1]}/index.html"
    with sync_playwright() as p:
        browser = p.chromium.launch()
        pg = browser.new_page(); pg.goto(url); locs = consistency(pg); pg.close()
        for lang in LANGS:
            run_lang(browser, url, lang, locs)
        print("Default language detection")
        default_lang(browser, url, "hu-HU", "hu")
        default_lang(browser, url, "zh-CN", "zh")
        default_lang(browser, url, "en-US", "en")
        default_lang(browser, url, "de-DE", "en")
        browser.close()
    httpd.shutdown()
    print("\nRESULT:", "PASS" if not fails else f"FAIL ({len(fails)})")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
