"""Step 1: collect photo candidates from Wikimedia Commons and draw contact sheets for a manual choice.

usage: find_photos.py <work dir> [vehicle id ...]
Writes candidates.json and sheet-NN.jpg. The choice goes into photo_picks.py, build_catalog.py does the rest.
"""
import io, json, os, re, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw
import commons
from categories import categories
from vehicles import vehicles

BAD = re.compile(
    r"interi|innenraum|cockpit|engine|motor\b|motorraum|badge|logo|emblem|wheel|felge|rall(y|ye)|\brac(e|ing)|police|poliz|policía|policja|"
    r"miniatur|model car|\btoys?\b|lego|dashboard|armaturen|crash|wreck|headl|scheinwerfer|taill|light|detail|sketch|render|concept|cutaway|"
    r"chassis|safety|taxi|liberty|mansory|novitec|tuning|tuned|custom|modif|replica|drift|gt3|gt4|gt2|gte\b|dtm|steering|seat|convoy|"
    r"burn|accident|unfall|ambulance|hearse|pace car|limo\b|pickup|trunk|boot|door|plate|key|clay|mule|prototype|erlkönig|dash|"
    r"in service|competition|parts|production|museum|automobiles in|speedo|gauge|radio|console|kofferraum|cropped|black and white|cup\b|"
    r"brabus|techart|gemballa|hamann|abt\b|alpina|\bm3\b|\brs ?[34567]|s/n|mirror|exhaust|side view|profile|spoiler|vandal|stolen|snow|\bruf\b|singer|gunther|theon|burago|clone", re.I)
REAR = re.compile(r"rear|heck|back\b|arri[eè]re|hinten|posteriore|tail", re.I)
YEAR = re.compile(r"^(19|20)\d\d ")  # "2008 Audi TT …" is how the careful photographers name their series
GOOD = re.compile(r"front|\(\d{4}\)|1x7a|img|dsc|auto zuerich|iaa|\bmsp|washington|\d{4}-\d\d-\d\d", re.I)
FIRST = re.compile(r"frontansicht|front", re.I)


def files_of(name, deep, seen):
    if name in seen:
        return {}
    seen.add(name)
    files, subs = commons.category(name) or ({}, [])
    files = dict(files)
    if deep and len(files) < 40:
        for s in subs:
            if not BAD.search(s):
                files.update(files_of(s, deep - 1, seen))
    return files


def candidates(vid):
    """Up to eight candidates, fronts before rears, evenly from both facelift phases where Commons separates them."""
    phases, taken = {}, set()
    allow = re.compile(r"\brs ?[367]", re.I) if "rs" in vid else None
    for name, phase, deep in categories()[vid]:
        for title, (w, h) in files_of(name, 2 if deep else 0, set()).items():
            test = allow.sub("", title) if allow else title
            if title in taken or w < 1280 or not 1.2 <= w / h <= 2.0 or BAD.search(test) or not re.search(r"\.jpe?g$", title, re.I):
                continue
            taken.add(title)
            phases.setdefault(phase, []).append(title)
    if len(phases) > 2:
        phases.pop(None)
    result = []
    n = {1: (5, 3), 2: (2, 2)}.get(len(phases), (0, 0))
    for phase, titles in phases.items():
        titles.sort(key=lambda t: (not FIRST.search(t), not YEAR.search(t), not GOOD.search(t)))
        fronts = [t for t in titles if not REAR.search(t)]
        rears = [t for t in titles if REAR.search(t)]
        # spread over the category instead of eight pictures of the same car
        spread = lambda l, k: [l[i * max(1, min(len(l), 40) // k)] for i in range(k) if i * max(1, min(len(l), 40) // k) < len(l)]
        result += [dict(title=t, facelift=phase) for t in spread(fronts, n[0]) + spread(rears, n[1])]
    return result


W, H, COLS, ROWS = 180, 122, 8, 11


def thumb(title):
    body = commons.fetch(commons.thumb_url(title, 250), media=True)
    im = Image.open(io.BytesIO(body)).convert("RGB")
    im.thumbnail((W, H - 12))
    return im


def main():
    work, only = sys.argv[1], sys.argv[2:]
    os.makedirs(work, exist_ok=True)
    path = f"{work}/candidates.json"
    found = json.load(open(path)) if os.path.exists(path) else {}
    ids = only or [v["id"] for v in vehicles()]
    with ThreadPoolExecutor(4) as ex:
        found.update(zip(ids, ex.map(candidates, ids)))
    json.dump(found, open(path, "w"), indent=1, ensure_ascii=False)
    print({i: len(found[i]) for i in ids if len(found[i]) < 5}, flush=True)
    start = 100 + sum(f.startswith("sheet-1") and len(f) == 13 for f in os.listdir(work)) if only else 0  # do not overwrite the full run
    for n in range(0, len(ids), ROWS):
        part = ids[n:n + ROWS]
        jobs = [(r, i, c) for r, vid in enumerate(part) for i, c in enumerate(found[vid])]
        with ThreadPoolExecutor(2) as ex:
            images = list(ex.map(lambda j: thumb(j[2]["title"]), jobs))
        sheet = Image.new("RGB", (W * COLS, H * len(part)), "white")
        d = ImageDraw.Draw(sheet)
        for (r, i, c), im in zip(jobs, images):
            sheet.paste(im, (i * W, r * H + 12))
            mark = {True: ">", False: "<", None: ""}[c["facelift"]]
            d.text((i * W + 2, r * H), f"{i}{mark} {c['title'][:27]}", fill="black")
        for r, vid in enumerate(part):
            d.rectangle((W * COLS - 150, r * H, W * COLS, r * H + 11), fill="yellow")
            d.text((W * COLS - 148, r * H), vid, fill="red")
        sheet.save(f"{work}/sheet-{start + n // ROWS:02d}.jpg", quality=80)
        print("sheet", start + n // ROWS, flush=True)


if __name__ == "__main__":
    main()
