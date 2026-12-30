"""Polite read access to Wikimedia Commons and Wikipedia through plain /wiki/ pages.

Follows https://wikitech.wikimedia.org/wiki/Robot_policy: canonical page URLs only, no Special: pages, gzip,
Retry-After honoured, at most 4 page requests and 2 media requests at a time. Everything is cached on disk.
"""
import hashlib, html, os, re, subprocess, threading, time, urllib.parse

# Wikimedia asks automated clients for a contact; the owner agreed to use the public repository for this.
UA = "cariq-catalog-bot/1.0 (https://github.com/xMznster/UnityOrganizator)"
CACHE = os.environ.get("CARIQ_CACHE", "/tmp/cariq-cache")
_pages, _media = threading.Semaphore(4), threading.Semaphore(2)


def fetch(url, media=False, tries=8):
    """Bytes of a URL, or None when it does not exist."""
    path = f"{CACHE}/{hashlib.sha1(url.encode()).hexdigest()}"
    if os.path.exists(path):
        return open(path, "rb").read() or None
    os.makedirs(CACHE, exist_ok=True)
    code = "?"
    part = f"{path}.{threading.get_ident()}.part"  # two threads may ask for the same page
    for _ in range(tries):
        with _media if media else _pages:
            p = subprocess.run(["curl", "-sL", "--compressed", "-m", "60", "-A", UA, "-o", part,
                                "-w", "%{http_code} %header{retry-after}", url], capture_output=True, text=True)
            time.sleep(0.2)
        code, _, wait = p.stdout.partition(" ")
        if code == "200":
            os.replace(part, path)
            return open(path, "rb").read()
        if code in ("404", "400"):
            open(path, "wb").close()
            return None
        time.sleep(int(wait) + 1 if wait.strip().isdigit() else 5)
    raise RuntimeError(f"HTTP {code} {url}")


def page(title, host="commons.wikimedia.org"):
    body = fetch(f"https://{host}/wiki/" + urllib.parse.quote(title.replace(" ", "_"), safe=":/(),"))
    return body.decode("utf-8", "replace") if body else None


def retrieved(url):
    """The day a page was loaded, which is earlier than today when it came from the cache."""
    path = f"{CACHE}/{hashlib.sha1(url.encode()).hexdigest()}"
    return time.strftime("%d.%m.%Y", time.localtime(os.path.getmtime(path) if os.path.exists(path) else None))


def category(name):
    """({file title: (width, height)}, subcategory names) of a Commons category page, or None if it does not exist."""
    text = page("Category:" + name)
    if text is None:
        return None
    unq = lambda s: html.unescape(urllib.parse.unquote(s)).replace("_", " ")
    files = {}
    for box in re.findall(r'class="gallerytext">(.*?)</li>', text, re.S):
        name = re.search(r'href="/wiki/File:([^"]+)"', box)
        size = re.search(r"([\d,]+)\s*×\s*([\d,]+)", html.unescape(box))
        if name and size:
            files[unq(name.group(1))] = tuple(int(x.replace(",", "")) for x in size.groups())
    start = text.find('id="mw-subcategories"')
    subs = re.findall(r'href="/wiki/Category:([^"]+)"', text[start:text.find('id="mw-', start + 30)]) if start > 0 else []
    return files, list(dict.fromkeys(unq(s) for s in subs))


def original_url(title):
    name = title.replace(" ", "_")
    h = hashlib.md5(name.encode()).hexdigest()
    return f"https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{urllib.parse.quote(name)}"


def thumb_url(title, width):
    """Standard thumbnail sizes only (…, 250, 330, 500, 960, 1280, 1920)."""
    name = title.replace(" ", "_")
    name = name[0].upper() + name[1:]
    h = hashlib.md5(name.encode()).hexdigest()
    q = urllib.parse.quote(name)
    tail = f"{width}px-{q}" + (".png" if name.lower().endswith(".svg") else "")
    return f"https://thumb.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{tail}"
