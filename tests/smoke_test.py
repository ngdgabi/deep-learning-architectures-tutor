"""Headless smoke test for the static app (Playwright, Chromium).

Run from the repo root:
    pip install playwright && python -m playwright install chromium
    python tests/smoke_test.py
It serves the folder on a local port, opens the app in HU, EN and ZH, walks every
tab and lesson, drives the labs, answers every quiz and a full final test, and
checks every reconstructed figure (SVG with title and desc, caption, tags,
animation step button) in every language, and fails on any JS error or wrong score.
"""
import functools, http.server, json, os, re, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ["hu", "en", "zh"]
fails = []
VIDEO_ID = "wbc-oxFFV9c"
VIDEO_LEN = 4572
WATCH_RE = re.compile(r"^https://www\.youtube\.com/watch\?v=wbc-oxFFV9c&t=\d+s$")
MMSS_RE = re.compile(r"\b\d{1,2}:[0-5]\d\b")
TIMES = {}


def mmss(t):
    return f"{t // 60}:{t % 60:02d}"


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
    TIMES.update(page.evaluate("window.DL_FIGS.times"))
    print("Consistency across locales")
    V = page.evaluate("window.DL_FIGS.video")
    check(V["id"] == VIDEO_ID and V["url"] == f"https://www.youtube.com/watch?v={VIDEO_ID}" and V["title"] and V["channel"], f"video source: {V['title']} / {V['channel']}")
    figs_all = page.evaluate("window.DL_FIGS.all()")
    check(sorted(TIMES) == sorted(figs_all) and all(isinstance(TIMES[k], int) and 0 <= TIMES[k] < VIDEO_LEN for k in TIMES), f"every figure has an integer timestamp inside the video ({len(TIMES)})")
    LT = page.evaluate("window.DL_FIGS.lessonTimes")
    ids = [x["id"] for x in locs["hu"]["lessons"]]
    check(sorted(LT) == sorted(ids) and all(0 <= LT[i][0] < LT[i][1] <= VIDEO_LEN for i in ids), "every lesson has a valid video range")
    check(all(LT[ids[k]][1] == LT[ids[k + 1]][0] for k in range(len(ids) - 1)) and LT[ids[0]][0] == 0 and LT[ids[-1]][1] == VIDEO_LEN, "lesson ranges tile the whole video in order")
    for k in TIMES:
        lid = page.evaluate(f"(() => {{ const H = window.DL_LOCALES.hu.lessons; for (const l of H) if (window.DL_FIGS.placements(l.id).some(p => p[0] === '{k}')) return l.id; }})()")
        a, b = LT[lid]
        if k != "key" and not (a - 30 <= TIMES[k] <= b + 30):  # the legend is taught up front but first drawn at 4:20
            check(False, f"figure {k} timestamp {mmss(TIMES[k])} near its lesson {lid} ({mmss(a)}–{mmss(b)})")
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
    figs = page.evaluate("window.DL_FIGS.all()")
    placed = page.evaluate("[].concat.apply([], window.DL_LOCALES.hu.lessons.map(l => window.DL_FIGS.placements(l.id).map(p => [l.id, p[0], p[1]])))")
    for l in LANGS:
        o = locs[l]
        check(shape(o["figs"]) == shape(base["figs"]), f"{l}: figure texts/labels structure match hu")
        check(shape(o["ui"]["fig"]) == shape(base["ui"]["fig"]), f"{l}: ui.fig keys match hu")
        check(sorted(o["figs"].keys()) == sorted(figs), f"{l}: one text entry per drawn figure ({len(figs)})")
        short = [k for k, v in o["figs"].items() if len(v["cap"]) < 3 or len(v["ex"]) < 40]
        check(not short, f"{l}: every figure has a caption and an explanation {short}")
    check(sorted(x[1] for x in placed) == sorted(figs), f"every figure is placed exactly once ({len(placed)} placements)")
    for lid, fid, slot in placed:
        les = next(x for x in base["lessons"] if x["id"] == lid)
        n = int(slot[1:]); arr = les["b"] if slot[0] == "b" else les.get("p", [])
        if not n < len(arr):
            check(False, f"figure {fid} slot {slot} exists in lesson {lid}")
    n_less = len(base["lessons"]); n_q = sum(len(x["qz"]) for x in base["lessons"])
    check(n_less == 20, f"20 lessons (got {n_less})")
    print(f"  info lessons={n_less} quiz questions={n_q} flashcards={len(base['flash'])} timeline={len(base['timeline'])}")
    return locs


def check_figures(page, lang, li, les, L):
    want = page.evaluate(f"window.DL_FIGS.placements('{les['id']}').map(p => p[0])")
    got = page.evaluate("""() => [...document.querySelectorAll('section.lesson figure.fig')].map(f => {
        const svg = f.querySelector('svg.figsvg'), t = svg && svg.querySelector(':scope > title'), d = svg && svg.querySelector(':scope > desc');
        const r = svg ? svg.getBoundingClientRect() : {width: 0, height: 0};
        return {id: f.dataset.fig, cap: f.querySelector('.fig-cap').textContent, tags: [...f.querySelectorAll('.fig-tag')].map(x => x.textContent),
                title: t ? t.textContent : '', desc: d ? d.textContent : '', labelled: svg ? svg.getAttribute('aria-labelledby') : '',
                role: svg ? svg.getAttribute('role') : '', w: r.width, h: r.height, texts: svg ? svg.querySelectorAll('text').length : 0,
                anim: f.dataset.anim === '1', t: f.dataset.t,
                watch: [...f.querySelectorAll('a.fig-watch')].map(a => ({href: a.getAttribute('href'), target: a.target, rel: a.rel, text: a.textContent}))}; })""")
    check([g["id"] for g in got] == want, f"lesson {les['id']}: figures {want} in order")
    U = L["ui"]["fig"]
    for k, g in enumerate(got):
        F = L["figs"][g["id"]]
        num = U["label"].replace("{n}", f"{li}.{k + 1}")
        ok = (g["cap"].startswith(num) and F["cap"] in g["cap"] and g["title"] == F["cap"] and g["desc"] == F["ex"]
              and g["role"] == "img" and g["labelled"] and g["w"] > 300 and g["h"] > 60 and g["texts"] > 0)
        check(ok, f"{lang} figure {num} {g['id']}: svg + title/desc + caption")
        t = TIMES.get(g["id"]); ts = mmss(t) if t is not None else None
        check(t is not None and 0 <= t < VIDEO_LEN and g["t"] == str(t), f"{lang} figure {g['id']}: has a video timestamp ({ts})")
        check(U["recon"].replace("{t}", ts or "?") in g["tags"], f"{lang} figure {g['id']}: recon tag names {ts}")
        w = g["watch"]
        okw = (len(w) == 1 and WATCH_RE.match(w[0]["href"] or "") and w[0]["href"].endswith(f"&t={t}s") and w[0]["target"] == "_blank"
               and "noopener" in w[0]["rel"] and w[0]["text"] == U["watch"].replace("{t}", ts or "?") and MMSS_RE.search(w[0]["text"]))
        check(bool(okw), f"{lang} figure {g['id']}: watch link {w[0]['href'] if w else None}")
        if g["anim"]:
            fig = page.locator(f"#fig-{g['id']}")
            before = fig.get_attribute("data-frame")
            fig.locator(".fig-step").click()
            fig.locator(".fig-step").click()
            after = fig.get_attribute("data-frame")
            check(after is not None and after != before, f"{lang} figure {g['id']}: next-frame button advances ({before} -> {after})")
    if les["id"] == "back":
        v = page.locator("#fig-lossCurve svg").get_attribute("data-fig-loss").split(",")
        check(abs(float(v[0]) - 0.75) < 0.01 and abs(float(v[1]) - 0.14) < 0.01, f"loss curve recomputed: {v} ~ 0.75 -> 0.14")
    if les["id"] == "xor":
        for _ in range(3):
            page.locator("#fig-xorLines .fig-step").click()
            w = int(page.locator("#fig-xorLines svg").get_attribute("data-fig-wrong"))
            check(w >= 1, f"XOR line sweep: every line has >= 1 wrong point ({w})")


def check_video_section(page, lang, les, L):
    V = L["ui"]["vid"]
    vs = page.locator("section.lesson .vid-sec")
    check(vs.count() == 1, f"{lang} lesson {les['id']}: one video section")
    a, b = int(vs.get_attribute("data-start")), int(vs.get_attribute("data-end"))
    line = vs.locator(".vid-line").inner_text()
    check(line.startswith(V["section"].replace("{a}", mmss(a)).replace("{b}", mmss(b))), f"{lang} lesson {les['id']}: '{line[:40]}'")
    href = vs.locator("a.vid-open").get_attribute("href")
    check(WATCH_RE.match(href or "") is not None and href.endswith(f"&t={a}s") and vs.locator("a.vid-open").get_attribute("target") == "_blank", f"{lang} lesson {les['id']}: open link {href}")
    check(vs.locator("iframe").count() == 0, f"{lang} lesson {les['id']}: no iframe before click")
    if les["id"] in ("perc", "tf"):
        vs.locator("button.vid-play").click()
        src = vs.locator("iframe.vid-frame").get_attribute("src")
        check(src.startswith(f"https://www.youtube-nocookie.com/embed/{VIDEO_ID}?start={a}&end={b}"), f"{lang} lesson {les['id']}: click loads nocookie embed {src}")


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
    # about / source section
    page.click("button[data-tab=overview]")
    ab = page.locator("#about")
    check(ab.count() == 1 and U["about"]["title"] in ab.inner_text(), "about/source section on the overview")
    alink = ab.locator("a")
    check(alink.get_attribute("href") == f"https://www.youtube.com/watch?v={VIDEO_ID}" and alink.get_attribute("target") == "_blank" and "Zachary Huang" in ab.inner_text(), "about section links the video and names the channel")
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
        check_figures(page, lang, li, les, L)
        check_video_section(page, lang, les, L)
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
