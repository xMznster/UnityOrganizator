"""Step 2: turn vehicles.py + photo_picks.py into the app resource App/Resources/Catalog.

- compares production years with the Wikipedia infobox and derives the verification status
- adds engines and powertrains from the technical tables (engines.py)
- adds the lessons (lessons.py) after checking their facts against the source articles
- downloads the chosen photos (1280 px standard size), stores them as WebP
- cuts headlight, grille and rear light out of larger versions (details.py)
- cuts an excerpt out of each engine recording (sounds.py), needs ffmpeg
- reads author and licence from each file page; a photo or recording without a free licence is refused

usage: build_catalog.py <work dir containing candidates.json>
"""
import datetime, html, io, json, os, re, subprocess, sys, tempfile
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from PIL import Image
import commons
from details import DETAILS
from photo_picks import picks
from engines import plain_text, variants
from lessons import lessons
from sounds import ELSEWHERE, SOUNDS
from vehicles import BRANDS, vehicles

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../App/Resources/Catalog")
TODAY = datetime.date.today().strftime("%d.%m.%Y")
FREE = re.compile(r"^(cc0|cc[- ]by([- ]sa)?[- ]?\d|public domain|pd\b|copyrighted free use|fal|free art|attribution)", re.I)


def text_of(fragment):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"(?s)<(style|script|sup)\b.*?</\1>", "", fragment)))).strip()


def credit(title):
    """Author, licence and licence URL from the machine-readable part of a Commons file page."""
    body = commons.page("File:" + title).replace("&#95;", "_")
    author = re.search(r'id="fileinfotpl_aut".*?</td>\s*<td[^>]*>(.*?)</td>', body, re.S)
    licenses = [(text_of(n), None) for n in re.findall(r'class="licensetpl_short"[^>]*>(.*?)</span>', body, re.S)]
    urls = [html.unescape(text_of(u)) for u in re.findall(r'class="licensetpl_link"[^>]*>(.*?)</span>', body, re.S)]
    # Files with several licences may be used under any one of them; prefer the newest CC licence over GFDL.
    options = [(n, urls[i] if len(urls) == len(licenses) else None) for i, (n, _) in enumerate(licenses) if FREE.match(n)]
    if not options:
        raise SystemExit(f"no free licence found for {title}: {licenses}")
    name, url = sorted(options, key=lambda o: o[0], reverse=True)[0]
    who = text_of(author.group(1)) if author else ""
    who = re.sub(r"^No machine-readable author provided\. (.*?) assumed.*", r"\1", who)
    who = re.sub(r"\s*\((talk|Diskussion|discussion).*", "", who)[:80].strip() or "Unbekannt (siehe Dateiseite)"
    if url and url.startswith("//"):
        url = "https:" + url
    return who, name, url


def photo(title, view, facelift, stem):
    path = f"{OUT}/photos/{stem}.webp"
    if not os.path.exists(path):
        body = commons.fetch(commons.thumb_url(title, 1280), media=True)
        im = Image.open(io.BytesIO(body)).convert("RGB")
        im.thumbnail((1120, 1120), Image.LANCZOS)
        im.save(path, quality=70, method=6)
    who, name, url = credit(title)
    entry = dict(file=f"{stem}.webp", view=view, author=who, license=name, pageURL=page_url("File:" + title))
    if url:
        entry["licenseURL"] = url
    if facelift is not None:
        entry["facelift"] = facelift
    return entry


def details(entry, title):
    """Close-ups for the detail quiz. Author and licence are those of the whole photo."""
    source, result = None, []
    for part, (left, top, right, bottom) in DETAILS.get(title, {}).items():
        name = entry["file"].replace(".webp", f"-{part}.webp")
        if not os.path.exists(f"{OUT}/photos/{name}"):
            source = source or large(title)
            w, h = source.size
            # Some margin, always 3:2, and never beyond the edge of the photo.
            width = max((right - left) * w, (bottom - top) * h * 1.5) / 100 * 1.12
            height = min(width / 1.5, h)
            width = min(width, w)
            x = min(max(((left + right) * w / 100 - width) / 2, 0), w - width)
            y = min(max(((top + bottom) * h / 100 - height) / 2, 0), h - height)
            im = source.crop(tuple(round(v) for v in (x, y, x + width, y + height)))
            im.thumbnail((800, 800), Image.LANCZOS)
            im.save(f"{OUT}/photos/{name}", quality=76, method=6)
        result.append({k: v for k, v in entry.items() if k != "facelift"} | dict(file=name, view=part))
    return result


def sound(vehicle, version, layout, title, start, length):
    """An excerpt of `length` seconds from `start`, mono, equally loud for every car."""
    path = f"{OUT}/sounds/{vehicle}.m4a"
    if not os.path.exists(path):
        os.makedirs(f"{OUT}/sounds", exist_ok=True)
        with tempfile.NamedTemporaryFile(suffix=os.path.splitext(title)[1]) as source:
            source.write(commons.fetch(title if title in ELSEWHERE else commons.original_url(title), media=True))
            source.flush()
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-t", str(length), "-i", source.name, "-vn", "-ac", "1", "-ar", "44100",
                            "-af", "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100,afade=t=in:d=0.15,areverse,afade=t=in:d=0.6,areverse",
                            "-c:a", "aac", "-b:a", "80k", "-map_metadata", "-1", "-movflags", "+faststart", path], check=True)
    who, name, url, page = ELSEWHERE.get(title) or (*credit(title), page_url("File:" + title))
    entry = dict(file=f"{vehicle}.m4a", version=version, layout=layout, author=re.sub(r"\s*\(YouTube\)$", "", who), license=name,
                 pageURL=page)
    if url:
        entry["licenseURL"] = url
    return entry


def large(title):
    """1920 px, or 1280 px where the original is smaller."""
    try:
        body = commons.fetch(commons.thumb_url(title, 1920), media=True, tries=1)
    except Exception:
        body = None
    return Image.open(io.BytesIO(body or commons.fetch(commons.thumb_url(title, 1280), media=True))).convert("RGB")


def page_url(title, host="commons.wikimedia.org"):
    return f"https://{host}/wiki/" + commons.urllib.parse.quote(title.replace(" ", "_"), safe=":/(),")


def production_spans(article):
    """All (start, end) year pairs given under "Production" or "Model years" in the article's infoboxes. end None = present."""
    body = commons.page(article, "en.wikipedia.org")
    if body is None:
        raise SystemExit(f"no article {article}")
    spans = []
    for cell in re.findall(r"<th[^>]*>\s*(?:<[^>]+>)*\s*(?:Production|Model years|Model&#160;years)\s*(?:<[^>]+>)*\s*</th>\s*<td[^>]*>(.*?)</td>", body, re.S):
        for line in re.split(r"<br\s*/?>|</li>|</p>", cell):
            t = text_of(line)
            years = [int(y) for y in re.findall(r"\b(1[89]\d\d|20\d\d)\b", t)]
            if years:
                spans.append((years[0], None if re.search(r"present", t, re.I) else years[-1]))
    return spans


def verify(v):
    spans = production_spans(v["article"])
    start, end = v["start"], v["end"]
    if (start, end) in spans:
        return "verified", None
    if any(s == start for s, _ in spans):
        return "partial", "Der Produktionsbeginn stimmt mit der Quelle überein, das Ende nicht eindeutig."
    if end and any(e == end for _, e in spans):
        return "partial", "Das Produktionsende stimmt mit der Quelle überein, der Beginn nicht eindeutig."
    return "unverified", "Die Bauzeit ließ sich nicht automatisch mit der Quelle abgleichen."


def logo(brand):
    """Brand logos that Commons hosts as free of copyright. Trademark rights remain."""
    title = LOGOS.get(brand)
    if title is None:
        print("no free logo, the app shows the initial:", brand)
        return None
    path = f"{OUT}/photos/logo-{brand}.webp"
    body = commons.fetch(commons.thumb_url(title, 330), media=True)
    if not body:
        print("logo not found:", brand, title)
        return None
    im = Image.open(io.BytesIO(body)).convert("RGBA")
    im = im.crop(im.getbbox())
    im.thumbnail((220, 220), Image.LANCZOS)
    im.save(path, quality=90, method=6)
    who, name, url = credit(title)
    entry = dict(file=f"logo-{brand}.webp", view="logo", author=who, license=name, pageURL=page_url("File:" + title))
    if url:
        entry["licenseURL"] = url
    return entry


LOGOS = {
    "audi": "Audi-Logo 2016.svg", "bmw": "BMW.svg", "mercedes": "Mercedes-Logo.svg", "volkswagen": "Volkswagen logo 2019.svg",
    "porsche": "Porsche Wortmarke.svg", "ferrari": "Ferrari wordmark.svg", "lamborghini": "Automobili lamborghini.png",
    "mclaren": "McLaren Automotive logo.svg", "toyota": "Toyota EU.svg", "nissan": "Nissan 2020 logo.svg", "honda": "Honda.svg",
    "mazda": "Mazda logo.svg", "subaru": "Subaru (2019).svg", "mitsubishi": "Mitsubishi logo.svg", "ford": "Ford logo flat.svg",
    "chevrolet": "Chevrolet-logo.png", "dodge": "Dodge black logo.svg", "tesla": "Tesla T symbol.svg",
    "bugatti": "2022 Bugatti wordmark.svg", "astonmartin": "Aston Martin wordmark.svg", "jaguar": "Jaguar wordmark 2021.svg",
    "lancia": "Lancia Logo White.png", "pagani": "IMGPAGANI25.png",
}


slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower().replace("ü", "ue").replace("+", "plus")).strip("-")


def add_powertrain(file, engines, v, p):
    """Splits one variant into the engine, which several cars may share, and its use in this car."""
    engine = dict(manufacturerID=v["brand"], codes=p["codes"], family=p["family"], displacementCC=p["cc"], cylinders=p["cylinders"],
                  layout=p["layout"], fuel=p["fuel"], induction=p["induction"])
    engine = {k: x for k, x in engine.items() if x is not None}
    key = json.dumps(engine, sort_keys=True)
    if key not in engines:
        name = slug(f"{v['brand']} {p['codes'][0] if p['codes'] else p['fuel']} {p['cc'] or ''}")
        taken = {e["id"] for e in engines.values()}
        engines[key] = dict(id=next(i for i in [name] + [f"{name}-{n}" for n in range(2, 999)] if i not in taken), **engine)
    base = slug(f"{v['id']} {p['badge']} {p['kw']}")
    taken = {x["id"] for x in file["powertrains"]}
    row = dict(id=next(i for i in [base] + [f"{base}-{n}" for n in range(2, 99)] if i not in taken), generationID=v["id"], engineID=engines[key]["id"],
               badge=p["badge"], drive=p["drive"], productionStart=p["start"], productionEnd=p["end"], powerKW=p["kw"], torqueNm=p["nm"],
               zeroToHundred=p["sprint"], topSpeedKmh=p["speed"], verification="verified" if p["verified"] else "partial")
    file["powertrains"].append({k: x for k, x in row.items() if x is not None})


WORKSHOP = {
    "hall": "Classic Mustang at Garage, West Miami Florida August 2024.jpg",
    "engine": "Chery A1 - service shop in Ukraine (7).jpg",
    "exhaust": "Auspuff-gras-audi-r8 (3577855445).jpg",
    "wheels": "Wheel alignment on a Ford Focus 1.jpg",
    "diagnostics": "Ford Diagnosis Test Set pic3.JPG",
    "paint": "Palatine Spray (4788371744).jpg",
    "testing": "FXX-Programm5.jpg",
    "dyno": "005 Chassis dynamometer car testing in car factory - Opel Factory in Gliwice, Poland - Rollenprüfstand.jpg",
}


def lesson(l):
    texts = [plain_text(a, "de.wikipedia.org") for a in l["articles"]]
    for check in l.pop("checks"):
        if not any(re.search(check, t) for t in texts):
            raise SystemExit(f"lesson {l['id']}: {check!r} is not in {l['articles']}")
    l["photo"] = photo(l["photo"], "detail", None, "lesson-" + l["id"])
    l["sources"] = [dict(title=f"Wikipedia: {a}", url=page_url(a, "de.wikipedia.org"), retrieved=TODAY) for a in l.pop("articles")]
    return l


def write(file):
    """One entry per line for the large tables keeps the file small and its history readable."""
    with open(f"{OUT}/catalog.json", "w") as out:
        out.write("{\n")
        for n, (key, value) in enumerate(file.items()):
            out.write(f"{',' if n else ' '}{json.dumps(key)}: ")
            if isinstance(value, list):
                out.write("[\n" + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in value) + "\n]\n")
            else:
                out.write(json.dumps(value) + "\n")
        out.write("}\n")


def main():
    work = sys.argv[1]
    found = json.load(open(f"{work}/candidates.json"))
    os.makedirs(f"{OUT}/photos", exist_ok=True)
    chosen = picks()
    jobs = []
    for v in vehicles():
        for n, (index, view, phase) in enumerate(chosen.get(v["id"], [])):
            c = found[v["id"]][index]
            jobs.append((v["id"], (c["title"], view, c["facelift"] if phase is None else phase, f"{v['id']}-{n + 1}")))
    with ThreadPoolExecutor(4) as ex:
        entries = list(ex.map(lambda j: photo(*j[1]), jobs))
        closeups = list(ex.map(lambda j, e: details(e, j[1][0]), jobs, entries))
        status = dict(zip([v["id"] for v in vehicles()], ex.map(verify, vehicles())))
        logos = dict(zip(BRANDS, ex.map(logo, BRANDS)))
    photos, parts = {}, {}
    for (vid, _), e, d in zip(jobs, entries, closeups):
        photos.setdefault(vid, []).append(e)
        parts.setdefault(vid, []).extend(d)
    unused = set(DETAILS) - {j[1][0] for j in jobs}
    if unused:
        print("details.py names photos that are no longer used:", sorted(unused))

    with ProcessPoolExecutor(4) as ex:
        technical = dict(zip([v["id"] for v in vehicles()], ex.map(variants, vehicles())))

    sounds = {s[0]: sound(*s) for s in SOUNDS}
    unknown = set(sounds) - {v["id"] for v in vehicles()}
    if unknown:
        raise SystemExit(f"sounds.py names unknown vehicles: {sorted(unknown)}")

    def source(article, language="en"):
        return dict(title=f"Wikipedia: {article}", url=page_url(article, f"{language}.wikipedia.org"), retrieved=TODAY)

    file = dict(schema=1, version=datetime.date.today().isoformat(), manufacturers=[], models=[], generations=[], engines=[], powertrains=[])
    for b, (name, country, founded, article) in BRANDS.items():
        m = dict(id=b, name=name, country=country, founded=founded, sources=[source(article)])
        if logos[b]:
            m["logo"] = logos[b]
        file["manufacturers"].append(m)
    models, engines = {}, {}
    for v in vehicles():
        if v["id"] not in photos:
            print("no photo, left out:", v["id"])
            continue
        mid = f"{v['brand']}-{slug(v['model'])}"
        models.setdefault(mid, dict(id=mid, manufacturerID=v["brand"], name=v["model"]))
        state, note = status[v["id"]]
        g = dict(id=v["id"], modelID=mid, code=v["generation"], productionStart=v["start"], productionEnd=v["end"], faceliftYear=v["facelift"],
                 bodyStyles=v["bodies"], segment=v["segment"], rarity=v["rarity"], photos=photos[v["id"]], details=parts[v["id"]] or None,
                 sources=[source(v["article"])], verification=state, verificationNote=note)
        origin, found, _ = technical[v["id"]]
        if v["id"] in sounds:
            g["sound"] = sounds[v["id"]]
        if found:
            g["engineSource"] = source(origin[1], origin[0])
        for p in found:
            add_powertrain(file, engines, v, p)
        file["generations"].append({k: x for k, x in g.items() if x is not None})
        if state != "verified":
            print(f"{state:10} {v['id']:34} {v['start']}-{v['end']}  source: {sorted(set(production_spans(v['article'])), key=str)[:14]}")
    file["models"] = list(models.values())
    file["engines"] = list(engines.values())
    file["lessons"] = [lesson(l) for l in lessons()]
    file["workshop"] = {k: photo(title, "detail", None, "workshop-" + k) for k, title in WORKSHOP.items()}
    write(file)
    used = {e["file"] for e in entries} | {d["file"] for c in closeups for d in c} | {l["photo"]["file"] for l in file["lessons"]} | {p["file"] for p in file["workshop"].values()} | {l["file"] for l in logos.values() if l}
    for f in set(os.listdir(f"{OUT}/photos")) - used:
        os.remove(f"{OUT}/photos/{f}")
    for f in set(os.listdir(f"{OUT}/sounds")) - {s["file"] for s in sounds.values()}:
        os.remove(f"{OUT}/sounds/{f}")
    print(len(file["generations"]), "vehicles,", len(entries), "photos,", sum(map(len, closeups)), "details,", len(sounds), "sounds,", sum(1 for l in logos.values() if l), "logos")


if __name__ == "__main__":
    main()
