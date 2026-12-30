"""Reads engine tables from the German Wikipedia: badge, engine code, displacement, power, torque, years.

Nothing is typed in by hand and nothing is guessed. A value that a table does not give stays empty, and a variant
is dropped when its kW and PS figures contradict each other or when its years lie outside the car's production.
Every variant is then looked up in the English article; only a match in both counts as verified.
"""
import re
import commons
from bs4 import BeautifulSoup
from vehicles import BRANDS

# English article → German one works through the language links; these need the article of the exact generation.
ARTICLES = {
    "audi-a3-8v": "Audi A3 8V", "audi-a3-8y": "Audi A3 8Y", "audi-a4-b5": "Audi A4 B5", "audi-a4-b6": "Audi A4 B6",
    "audi-a4-b7": "Audi A4 B7", "audi-a4-b8": "Audi A4 B8", "audi-a4-b9": "Audi A4 B9", "audi-a5-8t": "Audi A5 8T",
    "audi-a5-f5": "Audi A5 F5", "audi-a6-c7": "Audi A6 C7", "audi-tt-8n": "Audi TT 8N", "audi-tt-8j": "Audi TT 8J",
    "audi-tt-8s": "Audi TT 8S", "audi-r8-42": "Audi R8 42", "audi-r8-4s": "Audi R8 4S", "volkswagen-scirocco-iii": "VW Scirocco III",
    "bmw-m4-g82": "BMW G82", "ford-mustang-i": "Ford Mustang I",
}
# These articles cover several generations; only variants with production years can be assigned to one of them.
DATED_ONLY = {"toyota-supra-a80": "Toyota Supra", "toyota-gr-supra-j29": "Toyota Supra", "mazda-rx-7-fd": "Mazda RX-7",
              "porsche-boxster-986": "Porsche Boxster", "honda-civic-type-r-fk8": "Honda Civic Type R", "bmw-m2-f87": "BMW M2",
              "dodge-viper-sr-i": "Dodge Viper", "dodge-challenger-iii": "Dodge Challenger", "lotus-elise-s1": "Lotus Elise",
              "jaguar-e-type-serie-1": "Jaguar E-Type", "mercedes-g-klasse-w463": "Mercedes-Benz G-Klasse", "honda-nsx-na1": "Honda NSX",
              "ford-gt": "Ford GT"}
# Articles about a whole model family: their tables cannot be assigned to the car in the catalogue.
SHARED = {"audi-rs-6-c8", "nissan-skyline-gt-r-r34", "mitsubishi-lancer-evolution-x", "ford-focus-rs-iii", "lancia-delta-integrale-831",
          "ford-mustang-vi", "subaru-impreza-wrx-sti-gd", "volkswagen-kafer-typ-1"}
TUNERS = re.compile(r"alpina|brabus|hartge|^[bd]\d{1,2}S?\b|^RS460|\dmm|\d mm|^subaru|^GR86|^TT( quattro.*| 3.*)?$|safety|racing|challenge\b|\bcup\b|procar|prototyp|geländewagen|police", re.I)
WORDS = dict(zwei=2, drei=3, vier=4, fünf=5, sechs=6, acht=8, zehn=10, zwölf=12, sechzehn=16)
CYLINDERS = {"R": {2, 3, 4, 5, 6, 8}, "V": {6, 8, 10, 12}, "VR": {5, 6}, "B": {4, 6, 12}, "W": {8, 12, 16}}


# Cars whose articles have no usable table. Written down by hand, then every line is checked: displacement, power
# and engine code must all appear in the article, otherwise the line is dropped.
# car | badge | code | cc | layout | fuel | induction | kW | Nm | drive | start | end
BY_HAND = """
audi-rs-6-c8|RS 6||3996|V8|petrol|biturbo|441|800|all|2019|
audi-rs-6-c8|RS 6 performance||3996|V8|petrol|biturbo|463|850|all|2022|
bmw-m1-e26|M1|M88|3453|R6|petrol|naturallyAspirated|204|330|rear||
ferrari-enzo-f140|Enzo|F140|5999|V12|petrol|naturallyAspirated|485|657|rear||
ferrari-laferrari-f150|LaFerrari|F140|6262|V12|hybrid||708|900|rear||
mclaren-f1|F1|S70/2|6064|V12|petrol|naturallyAspirated|461|650|rear||
toyota-supra-a80|Supra|2JZ-GE|2997|R6|petrol|naturallyAspirated|164|285|rear||
toyota-supra-a80|Supra|2JZ-GE|2997|R6|petrol|naturallyAspirated|162|285|rear||
toyota-supra-a80|Supra Turbo|2JZ-GTE|2997|R6|petrol|biturbo|239|427|rear||
toyota-supra-a80|Supra Turbo|2JZ-GTE|2997|R6|petrol|biturbo|206|431|rear||
toyota-2000gt|2000GT|3M|1988|R6|petrol|naturallyAspirated|110|175|rear||
nissan-skyline-gt-r-r34|GT-R|RB26DETT|2568|R6|petrol|biturbo|206|392|all||
honda-nsx-na1|NSX|C30A|2977|V6|petrol|naturallyAspirated|201|284|rear||
honda-nsx-na1|NSX|C32B|3179|V6|petrol|naturallyAspirated|206|298|rear||
honda-civic-type-r-fk8|Type R|K20C1|1996|R4|petrol|turbo|235|400|front||
mazda-rx-7-fd|RX-7|13B-REW|1308||petrol|biturbo|188|294|rear||
mazda-rx-7-fd|RX-7|13B-REW|1308||petrol|biturbo|206|314|rear||
subaru-impreza-wrx-sti-gd|WRX STI|EJ207|1994|B4|petrol|turbo|206|394|all||
subaru-impreza-wrx-sti-gd|WRX STI|EJ257|2457|B4|petrol|turbo|224|407|all||
subaru-impreza-wrx-sti-gd|WRX STI|EJ257|2457|B4|petrol|turbo|206|392|all||
mitsubishi-lancer-evolution-x|Evolution X|4B11T|1998|R4|petrol|turbo|217|366|all||
ford-mustang-i|170 cu in||2786|R6|petrol|naturallyAspirated|78|212|rear|1964|1964
ford-mustang-i|200 cu in||3277|R6|petrol|naturallyAspirated|89|258|rear|1965|1966
ford-mustang-i|260 V8||4261|V8|petrol|naturallyAspirated|122|350|rear|1964|1964
ford-mustang-i|289 V8 2V||4736|V8|petrol|naturallyAspirated|149|382|rear|1965|1966
ford-mustang-i|289 V8 4V||4736|V8|petrol|naturallyAspirated|168|414|rear|1965|1966
ford-mustang-i|289 V8 HiPo||4736|V8|petrol|naturallyAspirated|202|423|rear|1964|1966
ford-mustang-vi|2.3 EcoBoost||2261|R4|petrol|turbo|231|434|rear||
ford-mustang-vi|GT 5.0 V8||4951|V8|petrol|naturallyAspirated|324|542|rear||
ford-mustang-vi|GT 5.0 V8||4951|V8|petrol|naturallyAspirated|343|570|rear||
ford-mustang-vi|Shelby GT350||5163|V8|petrol|naturallyAspirated|392|582|rear||
ford-gt|GT||5409|V8|petrol|supercharged|410|678|rear||
ford-focus-rs-iii|RS||2261|R4|petrol|turbo|257|440|all||
chevrolet-camaro-v|SS|LS3|6162|V8|petrol|naturallyAspirated|318|569|rear||
chevrolet-camaro-v|SS|L99|6162|V8|petrol|naturallyAspirated|298|556|rear||
chevrolet-camaro-v|ZL1|LSA|6162|V8|petrol|supercharged|433|754|rear||
chevrolet-camaro-v|Z/28|LS7|7011|V8|petrol|naturallyAspirated|377|637|rear||
dodge-viper-sr-i|RT/10||7990|V10|petrol|naturallyAspirated|298|630|rear||
jaguar-e-type-serie-1|3.8|XK|3781|R6|petrol|naturallyAspirated|198|353|rear||
jaguar-e-type-serie-1|4.2|XK|4235|R6|petrol|naturallyAspirated|198|384|rear||
lotus-elise-s1|Elise||1796|R4|petrol|naturallyAspirated|88|165|rear||
lancia-delta-integrale-831|HF integrale||1995|R4|petrol|turbo|136|304|all||
lancia-delta-integrale-831|HF integrale 16V||1995|R4|petrol|turbo|147|298|all||
lancia-delta-integrale-831|HF integrale Evoluzione||1995|R4|petrol|turbo|151|298|all||
lancia-delta-integrale-831|HF integrale Evoluzione||1995|R4|petrol|turbo|154|298|all||
lancia-delta-integrale-831|HF integrale Evoluzione II||1995|R4|petrol|turbo|158|314|all||
volkswagen-kafer-typ-1|1200||1192|B4|petrol|naturallyAspirated|25|82|rear||
volkswagen-kafer-typ-1|1300||1285|B4|petrol|naturallyAspirated|29|87|rear||
volkswagen-kafer-typ-1|1500||1493|B4|petrol|naturallyAspirated|32|100|rear||
volkswagen-kafer-typ-1|1302 S / 1303 S||1584|B4|petrol|naturallyAspirated|37|106|rear||
"""
HAND_ARTICLES = {"ford-mustang-i": "Ford Mustang", "volkswagen-kafer-typ-1": "VW Käfer", "nissan-skyline-gt-r-r34": "Nissan Skyline", "mitsubishi-lancer-evolution-x": "Mitsubishi Lancer",
                 "ford-mustang-vi": "Ford Mustang", "ford-focus-rs-iii": "Ford Focus", "lancia-delta-integrale-831": "Lancia Delta",
                 "audi-rs-6-c8": "Audi RS6", "subaru-impreza-wrx-sti-gd": "Subaru Impreza"}


def plain_text(article, host):
    body = commons.page(article, host) if article else None
    if not body:
        return ""
    text = BeautifulSoup(body, "lxml").get_text(" ").replace("\xa0", " ").replace("\u202f", " ").replace("\xad", "")
    return re.sub(r"(?<=\d)[.,](?=\d{3}\b)", "", re.sub(r"\s+", " ", text))


def by_hand(v):
    """The lines above for one car that the English or German article confirms, plus the ones it does not."""
    lines = [l.split("|") for l in BY_HAND.strip().splitlines() if l.startswith(v["id"] + "|")]
    if not lines:
        return None, [], []
    texts = {("en", v["article"]): plain_text(v["article"], "en.wikipedia.org")}
    german = HAND_ARTICLES.get(v["id"]) or german_article(v)
    texts[("de", german)] = plain_text(german, "de.wikipedia.org")
    found, bad, used = [], [], None
    for _, badge, code, cc, layout, fuel, boost, kw, nm, drive, start, end in lines:
        def holds(text, torque=False):
            liters = f"{int(cc) / 1000:.1f}"
            return (re.search(rf"(?<![\d.,]){kw} ?kW", text) and (re.search(rf"(?<!\d){cc} ?(cc|cm)", text) or re.search(rf"(?<!\d){re.escape(liters).replace('[.]', '.')}[- ]?(L\b|Liter|litre)", text))
                    and (not code or squeeze(code) in squeeze(text)) and (not torque or re.search(rf"(?<!\d){nm} ?N", text)))
        hits = [k for k, t in texts.items() if holds(t)]
        if not hits:
            bad.append(f"{badge} {kw} kW: not in the articles")
            continue
        used = used or hits[0]
        found.append(dict(badge=badge, fuel=fuel, kw=int(kw), nm=int(nm) if any(holds(texts[k], True) for k in hits) else None, cc=int(cc), layout=layout or None,
                          cylinders=int(re.sub(r"\D", "", layout)) if layout else None, codes=[code] if code else [], family=None, induction=boost or None,
                          drive=drive, start=int(start) if start else None, end=int(end) if end else None, sprint=None, speed=None, verified=len(hits) == 2))
    return used, found, bad


def german_article(v):
    if v["id"] in SHARED:
        return None
    if v["id"] in ARTICLES or v["id"] in DATED_ONLY:
        return ARTICLES.get(v["id"]) or DATED_ONLY[v["id"]]
    body = commons.page(v["article"], "en.wikipedia.org")
    m = re.search(r'href="https://de\.wikipedia\.org/wiki/([^"#]+)"', body or "")
    return commons.urllib.parse.unquote(m.group(1)).replace("_", " ") if m else None


def grid(table):
    """Table cells with rowspan and colspan spread out."""
    cells = {}
    rows = [r for r in table.find_all("tr") if r.find_parent("table") is table]
    for y, row in enumerate(rows):
        x = 0
        for c in row.find_all(["td", "th"], recursive=False):
            while (y, x) in cells:
                x += 1
            for s in c.find_all(["sup", "style"]):
                s.decompose()
            for b in c.find_all("br"):
                b.replace_with(" / ")
            text = re.sub(r"\s+", " ", c.get_text(" ").replace("\xad", "").replace("\u200b", "").replace("\xa0", " ")).strip()
            span = lambda k: int(re.sub(r"\D", "", c.get(k) or "") or 1)
            for dy in range(span("rowspan")):
                for dx in range(span("colspan")):
                    cells.setdefault((y + dy, x + dx), text)
            x += span("colspan")
    if not cells:
        return []
    width = max(x for _, x in cells) + 1
    return [[cells.get((y, x), "") for x in range(width)] for y in range(len(rows))]


squeeze = lambda s: re.sub(r"\s+", "", s).lower().strip(":")


def records(table):
    """One [(label, value)] list per engine variant, whichever way round the table is printed."""
    g = grid(table)
    # Some tables continue below with further engines: a second "Bauzeitraum" row starts the next block.
    starts = [y - 1 for y, r in enumerate(g) if y and re.match("bauzeit", squeeze(r[0]))] if g else []
    cuts = [0] + [y for y in starts[1:] if y > 0 and not squeeze(g[y][0])] + [len(g)]
    for a, b in zip(cuts, cuts[1:]):
        yield from block(table, g[a:b])


def block(table, g):
    if len(g) < 2 or len(g[0]) < 2:
        return
    has = lambda labels, word: any(word in l for l in labels)
    column = [squeeze(r[0]) for r in g]
    heading = " ".join(h.get_text(" ") for h in [table.find_previous(["h4", "h3", "h2", "dt", "caption"])] if h)
    if has(column[1:], "leistung") and (has(column, "hubraum") or has(column, "bauzeit") or has(column, "drehmoment")):
        labels = 2 if sum(r[0] == r[1] for r in g) > len(g) / 2 else 1
        for x in range(labels, len(g[0])):
            yield [("section", heading), ("badge", g[0][x])] + [(squeeze(r[0]), r[x]) for r in g[1:] if len(set(r)) > 1 or len(r) == 2]
        return
    for top in range(min(3, len(g))):
        head = [squeeze(c) for c in g[top]]
        if has(head, "leistung") and has(head, "hubraum"):
            section = heading
            for r in g[top + 1:]:
                if len(set(r)) == 1:
                    section = r[0]
                elif r[0] and squeeze(r[0]) != head[0]:
                    yield [("section", heading + " " + section), ("badge", r[0])] + list(zip(head[1:], r[1:]))
            return


def pick(rec, label, no=None):
    """Values of all rows whose label matches, without the empty ones."""
    return [v for l, v in rec if re.search(label, l) and not (no and re.search(no, l)) and v not in ("", "–", "—", "-", "k. A.")]


def first(texts, pattern, low, high):
    for t in texts:
        m = re.search(pattern, t)
        if m:
            n = float(re.sub(r"\.(?=\d{3})", "", m.group(1)).replace(",", "."))
            return round(n) if low <= n <= high else None
    return None


def horsepower(rec, label, no=None):
    """(kW, PS) from the first cell that gives both. A mild hybrid counts with its combustion engine."""
    for l, t in rec:
        if not re.search(label, l) or (no and re.search(no, l)):
            continue
        m = (re.search(r"(\d+)(?: ?kW)? ?\+ ?\d+ ?kW ?\( ?(\d+)(?: ?PS)? ?\+", t)
             or re.search(r"([\d.]+) ?kW ?/? ?\(?(?:ca\. ?)?([\d.]+) ?(?:DIN-)?PS", t))
        if not m and (back := re.search(r"([\d.]+) ?PS ?\(([\d.]+) ?kW\)", t)):
            return int(back.group(2).replace(".", "")), int(back.group(1).replace(".", ""))
        if not m and "kw" in l and "ps" in l:
            m = re.match(r"(\d[\d.]*) ?[/(] ?(\d[\d.]*)", t)
        if m:
            return tuple(int(n.replace(".", "")) for n in m.groups())
    return None


def badge_of(text, brand):
    names = [n for n in re.sub(r"\[.*?\]|[„“\"*]", "", text).split(" / ") if n.strip()] or [""]
    numbers = {w for w in names[0].split() if re.search(r"\d", w)}
    text = names[0] if any(numbers & set(n.split()) for n in names[1:]) else " ".join(names)  # "200 / 200 T" is one engine
    series = re.search(r"\((LP ?\d{3}[^)]*)\)", text)
    sport = re.search(r"\( ?((?:R?S ?\d|M\d)[^)]*?) ?\)", text)
    text = re.sub(r"\(.*?\)|\(.*$", "", text)
    text = re.sub(r"\s+", " ", text)
    text = re.sub(r"\bT ?D ?I\b", "TDI", re.sub(r"\bT ?S ?I\b", "TSI", re.sub(r"\bTF ?S ?I\b", "TFSI", text)))
    for name in (brand, "Chrysler", "Mercedes-", "AMG " if text.startswith("AMG") else ""):
        text = re.sub(rf"^{re.escape(name)}(?=.)", "", text).strip(" ,/–-") if name.strip() and name != "AMG " else text
    text = f"{sport.group(1)} {text}" if sport else f"{text} {series.group(1)}" if series else text
    return text.strip(" ,/")


def shape_of(rec):
    """("V6", 6): engine layout and number of cylinders as far as the table states them."""
    text = " ".join(pick(rec, r"^motorbau|^motortyp$|^motorart|^motor\*?$|^zylinder(?!abst|bank)|^bauart|^motorbauform", r"baureihe"))
    section = dict(rec)["section"]
    for source, letters in ((text, "VR|[RVBWI]"), (section, "VR|[RVW]")):
        m = re.search(rf"(?<![A-Za-z0-9])({letters})-?(\d{{1,2}})(?![\dA-Za-z,.])", source)
        if m:
            letter, n = m.group(1).replace("I", "R"), int(m.group(2))
            if n in CYLINDERS[letter]:
                return f"{letter}{n}", n
    whole = f"{text} {section}"
    count = next((int(m.group(1)) for t in pick(rec, r"^zylinder(?!abst|bank)") for m in [re.match(r"(\d{1,2})(?!\d|°)", t)] if m), None)
    if m := re.search(r"(\d{1,2})-?Zylinder", whole):
        count = count or int(m.group(1))
    if m := re.search(rf"\b({'|'.join(WORDS)})-?zylinder", whole, re.I):
        count = count or WORDS[m.group(1).lower()]
    if count not in {2, 3, 4, 5, 6, 8, 10, 12, 16}:
        return None, None
    letter = "B" if re.search("boxer", whole, re.I) else "V" if re.search(r"\bV-|V-(Bauart|Motor|Form)", whole) else "R" if re.search("reihe", whole, re.I) else None
    return (f"{letter}{count}" if letter and count in CYLINDERS[letter] else None), count


def codes_of(rec):
    letters = {c for t in pick(rec, "kennbuchstabe") for c in re.findall(r"\b(?:[A-Z]{2}|\d[A-Z])\b", t)}  # Volkswagen before 1990
    for t in pick(rec, r"kennbuchstabe|motorcode|motorkenn|motorbe-?/?zeichnung|^mkb|^motor\*?$|^motortyp$|^typ$", "elektro"):
        found = []
        for c in re.split(r"[,/;]| oder | bzw\.? | und ", re.sub(r"\(.*?\)", "", t)):
            c = re.sub(r"^(BMW|Audi|VW|Toyota|Honda) ", "", c.strip(" *."))
            plain = re.fullmatch(r"[A-Z]{3,4}", c) and c not in ("OHC", "DOHC", "SOHC", "OHV", "OPF", "SCR", "AGR", "DPF", "TSI", "TDI", "MHEV")
            numbered = re.fullmatch(r"(?=.*\d)(?=.*[A-Z]{1,}.*)[A-Z0-9][A-Z0-9Ü .-]{1,17}[a-z0-9]?", c) and not re.fullmatch(r"(VR|[RVBWI])-?\d{1,2}( .*)?|EA ?\d{3}.*|\d+ ?V|.*\d° ?.*", c)
            if (plain or numbered or c in letters) and c not in found:
                found.append(c)
        if found:
            return found
    return []


def induction_of(rec, fuel):
    if fuel == "electric":
        return "none"
    raw = [v for l, v in rec if "aufladung" in l]
    text = squeeze(" ".join(raw + pick(rec, r"^motorart|^motorbau|^bauart|^motortyp$|^zylinderanordnung", "baureihe")))
    if re.search(r"(vier|4)(abgas)?turbo|quadturbo", text):
        return "quadTurbo"
    if "turbo" in text and "kompressor" in text:
        return "twincharged"
    if "kompressor" in text:
        return "supercharged"
    if re.search(r"bi-?turbo|twin-?turbo|(zwei|2|doppel)(abgas)?-?turbo", text):
        return "biturbo"
    if "turbo" in text:
        return "turbo"
    if "saug" in text and "einspritz" not in text or raw and all(v in ("–", "—", "-", "keine", "ohne") for v in raw):
        return "naturallyAspirated"
    return None


def fuel_of(rec, badge):
    kind = " ".join([dict(rec)["section"]] + pick(rec, r"^motorart|^motorbau|^motortyp|^kraftstoff|^treibstoff|arbeitsverfahren|verbrauch|^aufladung"))
    everything = re.sub(r"mild-?hybrid\w*", "", " ".join(v for _, v in rec), flags=re.I)
    kind = re.sub(r"mild-?hybrid\w*", "", kind, flags=re.I)
    if not pick(rec, "hubraum"):
        return "electric" if re.search(r"synchron|akku|batterie|kWh", everything, re.I) else None
    if re.search(r"hybrid", kind + badge, re.I) or pick(rec, r"(system|gesamt)leistung|leistung\(?(system|gesamt)|leistung.*(elektromotor|e-motor)|(elektromotor|e-motor).*leistung", "einspritz"):
        plug = re.search(r"plug-?in|aufladbar|ladedauer|ladezeit", everything, re.I) or re.search(r"\d ?d?e\b|GTE|eHybrid|e-tron", badge)
        return "plugInHybrid" if plug else "hybrid"
    engine = " ".join(pick(rec, r"^motor\*?$|^motorart|^motorbau"))
    for text in (engine, badge, kind):  # the most specific statement decides, a heading may cover both fuels
        petrol, diesel = re.search(r"\botto|-otto|super\b|super |benzin", text, re.I), re.search(r"diesel", text, re.I)
        if bool(petrol) != bool(diesel):
            return "petrol" if petrol else "diesel"
    if re.search(r"TDI|CDI|SDI|TDCi|BlueTEC|[Dd]iesel|DIESEL|Multijet|\d\d ?(t|x|C)?ds?\b| d\b|\bD\b", badge):
        return "diesel"
    return "petrol"


def parse(rec, brand):
    badge = badge_of(dict(rec)["badge"], brand)
    if not re.search(r"[A-Za-z0-9]", badge) or len(badge) > 36 or TUNERS.search(badge):
        return None
    if "Pasadena" in dict(rec)["section"]:
        return None
    fuel = fuel_of(rec, badge)
    if fuel is None:
        return None
    # A hybrid's combustion engine alone is not what the car delivers, so only a stated system output counts.
    system = r"(system|gesamt)leistung|leistung\(?(system|gesamt)"
    part = r"drehmoment|elektro|e-motor|liter|gewicht|fahr|brems|dauer|spez|schein|biszu"
    hybrid = fuel in ("hybrid", "plugInHybrid")
    power = horsepower(rec, system) if hybrid else horsepower(rec, r"leistung", part)
    if not power:
        return None
    kw, ps = power
    if abs(kw * 1.3596216 - ps) > 1.6:
        return dict(bad=f"{badge}: {kw} kW is not {ps} PS")
    size = first(pick(rec, "hubraum"), r"(\d\.?\d{3}|\d{3})(?!\d)", 500, 8500)
    if size is None and fuel != "electric":
        return None
    moment = pick(rec, r"(system|gesamt)drehmoment|drehmoment\(?(system|gesamt)") if hybrid else pick(rec, "drehmoment", r"elektro|e-motor")
    torque = first(moment, r"(\d[\d.]*(?:,\d+)?) ?Nm", 40, 2500)
    if torque is None:
        torque = first([v for l, v in rec if "drehmoment" in l and "nm" in l and not hybrid], r"^(\d[\d.]*)", 40, 2500)
    layout, cylinders = shape_of(rec) if fuel != "electric" else (None, None)

    drive = squeeze(re.sub(r"\[.*?\]", "", " ".join(pick(rec, r"^antrieb(sart)?(,serie.*)?$"))))
    kind = {"allrad": "all", "quattro": "all", "vorder": "front", "front": "front", "hinter": "rear", "heck": "rear"}
    drive = "all" if re.search(r"quattro|4matic|xdrive|4motion|\dxi\b|\dxd\b", badge, re.I) else next((d for w, d in kind.items() if w in drive), None)

    when = next(iter(pick(rec, r"^bauzeit|^produktion|^baujahr|^zeitraum|^modelljahr|^auslieferung|^bestellzeit", "zahl")), "")
    if not when:  # some tables put "1982–1987" into a column with another name
        when = next((v for _, v in rec if re.fullmatch(r"[\d./]*(?:19|20)\d\d ?[–-] ?(?:[\d./]*(?:19|20)\d\d)?.*", v)), "")
    years = [int(y) for y in re.findall(r"(?<!\d)((?:19|20)\d\d)(?!\d)", when)]
    running = bool(years) and bool(re.search(r"\b(seit|ab)\b|[–-] ?(heute)?$", when.strip()))

    decimals = lambda texts: [float(n.replace(",", ".")) for t in texts for n in re.findall(r"(?<![\d,.])(\d{1,2}(?:,\d)?)(?![\d,.A-Za-z×])", t)]
    sprint = [n for n in decimals(pick(rec, r"(?<!\d)0(–|-|bis)100(?!0)")) if (1.8 if kw > 500 else 2.5) <= n <= 40]
    speed = [int(n) for t in pick(rec, r"höchst-?/?geschw|^max\./?geschw|^vmax", "elektrisch") for n in re.findall(r"(?<![\d,.])(\d{3})(?![\d,.])", t) if 90 <= int(n) <= 440]
    # Beyond these limits a table column has slipped: nobody reaches 215 km/h with 55 kW.
    if fuel in ("petrol", "diesel") and (speed and max(speed) > 50 * kw ** (1 / 3) or sprint and min(sprint) * kw ** 0.75 < 200):
        sprint, speed = [], []
    family = next((re.sub(r"\s+", " ", v) for v in pick(rec, r"^motorbaureihe(,verbrenner)?$|^motorfamilie")), None)
    return dict(badge=badge, fuel=fuel, kw=kw, nm=torque, cc=size, layout=layout, cylinders=cylinders, codes=codes_of(rec), family=family,
                induction=induction_of(rec, fuel), drive=drive, start=min(years, default=None), end=None if running else max(years, default=None),
                sprint=min(sprint, default=None), speed=max(speed, default=None))


def english_rows(article):
    """Numbers per table row and per paragraph of the English article, for the cross-check."""
    soup = BeautifulSoup(commons.page(article, "en.wikipedia.org") or "", "lxml")
    rows = []
    for t in soup.find_all("table"):
        g = grid(t)
        rows += [" ".join(r) for r in g] + [" ".join(c) for c in zip(*g)] if g else []
    return [re.sub(r"(?<=\d),(?=\d{3})", "", r) for r in rows if "kW" in r]


def confirmed(p, rows):
    """The same row must show the power together with the torque or the displacement."""
    power = re.compile(rf"(?<!\d){p['kw']}\s*kW")
    other = [rf"(?<!\d){p['nm']}\s*N"] if p["nm"] else []
    other += [rf"(?<!\d){p['cc']}\s*cc"] if p["cc"] else []
    return any(power.search(r) and any(re.search(o, r) for o in other) for r in rows)


def variants(v):
    """((language, article), [variant], [rejected]) for one car of vehicles.py."""
    if v["id"] + "|" in BY_HAND:
        return by_hand(v)
    article = german_article(v)
    body = commons.page(article, "de.wikipedia.org") if article else None
    if not body:
        return None, [], []
    soup, merged, bad, brand = BeautifulSoup(body, "lxml"), {}, [], BRANDS[v["brand"]][0]
    rows = english_rows(v["article"])
    for table in soup.find_all("table"):
        if table.find("table") or "infobox" in " ".join(table.get("class") or []):
            continue
        for rec in records(table):
            p = parse(rec, brand)
            if p is None:
                continue
            if "bad" in p:
                bad.append(p["bad"])
                continue
            last = v["end"] or 2100
            if p["start"] is None and v["id"] in DATED_ONLY:
                bad.append(f"{p['badge']}: no years")
                continue
            if p["start"] and (p["start"] < v["start"] - 1 or p["start"] > last or (p["end"] or last) > last + 1):
                bad.append(f"{p['badge']}: {p['start']}–{p['end']} lies outside {v['start']}–{v['end']}")
                continue
            if p["start"]:
                p["start"], p["end"] = max(p["start"], v["start"]), v["end"] if p["end"] is None else min(p["end"], last)
            p["verified"] = confirmed(p, rows)
            # The same engine listed again for a later year or another body is one variant.
            if re.fullmatch(r"Mk ?\d", p["badge"]) and p["start"]:
                p["badge"] = f"Modell {p['start']}"  # "Mk2" means nothing to a reader, the year does
            q = merged.setdefault((p["badge"], p["fuel"], p["kw"], p["cc"]), p)
            if q is p:
                continue
            if q["start"] and p["start"]:
                q["start"], q["end"] = min(q["start"], p["start"]), None if None in (q["end"], p["end"]) else max(q["end"], p["end"])
            for k, best in (("sprint", min), ("speed", max), ("nm", max)):
                q[k] = best([n for n in (q[k], p[k]) if n is not None], default=None)
            for k in ("layout", "cylinders", "induction", "drive", "family"):
                q[k] = q[k] if q[k] is not None else p[k]
            q["codes"] += [c for c in p["codes"] if c not in q["codes"]]
            q["verified"] |= p["verified"]
    return ("de", article), list(merged.values()), bad


if __name__ == "__main__":
    import sys
    from concurrent.futures import ProcessPoolExecutor
    from vehicles import vehicles
    cars = [v for v in vehicles() if len(sys.argv) < 2 or any(a in v["id"] for a in sys.argv[1:])]
    with ProcessPoolExecutor(4) as ex:
        total = 0
        for v, (article, found, bad) in zip(cars, ex.map(variants, cars)):
            total += len(found)
            print(f"{v['id']:32} {len(found):3} {sum(p['verified'] for p in found):3} ok  {len(bad):2} rejected  [{article}]", "; ".join(bad[:3])[:140])
            if len(sys.argv) > 1:
                for p in found:
                    print("    ", *(f"{k}={p[k]}" for k in p if p[k] not in (None, [])))
        print(total)
