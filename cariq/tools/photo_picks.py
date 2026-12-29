"""Manual choice from the contact sheets of find_photos.py, first entry = main picture.

"<index><view>[phase]": view f = front, r = rear; phase < before, > after the facelift, only where Commons did not separate the
two and the picture is unmistakable.
"""

PICKS = """
audi-a3-8v: 2f< 5f< 0f> 3r
audi-a3-8y: 0f 3f 5f 4r 2r
audi-a4-b5: 0f 1f 5r 6r 7r
audi-a4-b6: 1f 2f 6r 3r
audi-a4-b7: 0f 1f 2f 5r 6r
audi-a4-b8: 0f 4f 1f 5f 2r 3r 6r 7r
audi-a4-b9: 0f> 1f< 6r 4r
audi-a5-8t: 2f< 4f> 5f< 1f< 3f> 6r>
audi-a5-f5: 0f< 1f> 5f< 3f 6r 4r
audi-a6-c7: 0f 5f 1f 4f 2r 3r 6r
audi-rs-6-c8: 2f 0f 3f 7r 6r 5r
audi-tt-8n: 4f 0f 5r 7r 6r
audi-tt-8j: 0f 1f 2f 4f 5r 6r
audi-tt-8s: 0f 5r 6r 7r
audi-r8-42: 3f 0f 4f 2f 5r
audi-r8-4s: 3f> 1f< 7r 6r
bmw-3er-e30: 4f 5r 1r
bmw-3er-e36: 4f 0f 6r 7r
bmw-3er-e46: 0f 1f 2f 3f 5r 4r 7r
bmw-3er-e90: 0f 3f 1f 6r 7r
bmw-3er-f30: 0f 3f 4f 2r 1r
bmw-3er-g20: 1f 0f 4f 5f 2r 3r
bmw-5er-e39: 4f 1f 3r 6r 2r
bmw-5er-e60: 0f 1f 5r 6r 7r
bmw-5er-f10: 0f 2f 5r 6r
bmw-5er-g30: 0f 2f 5r 6r 7r
bmw-m2-f87: 2f 4f 0f 5r 6r
bmw-m4-g82: 2f 0f 1r 3r
bmw-m1-e26: 1f 3f 0f 5r 7r 2r
bmw-z8-e52: 4f 0f 3f 6r 5r
bmw-i8-i12: 4f 0f 6r 5r 2r
mercedes-c-klasse-w203: 2f 0f 1f> 6r 5r 7r
mercedes-c-klasse-w204: 1f 4f 0f 5f 2r 3r 6r 7r
mercedes-c-klasse-w205: 0f 1f 4f 3r 6r 7r
mercedes-c-klasse-w206: 4f 0f 1f 5r 6r 7r
mercedes-e-klasse-w124: 0f 4f 1f 3r 6r
mercedes-e-klasse-w211: 0f 1f> 4f 6r 7r
mercedes-e-klasse-w212: 1f 0f 3r 2r
mercedes-e-klasse-w213: 0f< 1f> 2f< 4f> 6r 7r
mercedes-a-klasse-w177: 0f 4f 1f 2r
mercedes-g-klasse-w463: 1f 4f 0f 2f 5r 6r
mercedes-sls-amg-c197: 1f 0f 7r 5r 3r
mercedes-300-sl-w198: 4f 3f 5r
volkswagen-kafer-typ-1: 0f 2f 7f 5r 4r 1r
volkswagen-golf-i: 0f 1f 4f 5r 2r
volkswagen-golf-ii: 4f 0f 6f 5r 7r 2r
volkswagen-golf-iii: 2f 0f 4f 7r 6r
volkswagen-golf-iv: 0f 3f 2f 1f 6r 7r
volkswagen-golf-v: 2f 0f 1f 5r 6r
volkswagen-golf-vi: 2f 5f 6r 7r 3r
volkswagen-golf-vii: 2f 4f 0f 6f 7r 5r
volkswagen-golf-viii: 3f< 0f< 1f> 5r 6r
volkswagen-scirocco-iii: 0f 5f 4f 2r 3r 6r
porsche-911-964: 2f 3f 0f 1f 7r 6r
porsche-911-993: 1f 4f 2r
porsche-911-996: 3f 1f 6r 2r 5r
porsche-911-997: 0f 4f 2r 6r 7r
porsche-911-991: 4f 0f 6r 3r 7r
porsche-911-992: 0f 4f 5f 2r 3r 1r
porsche-boxster-986: 1f 0f 6r 7r 3r 5r
porsche-taycan-j1: 0f 2f 3f 5r 4r
porsche-carrera-gt-980: 4f 1f 0f 2r 6r
porsche-918-spyder: 0f 4f 6r 5r 7r
ferrari-testarossa-f110: 0f 2f 4r 5r 1r 3r
ferrari-f40-f120: 0f 4f 1f 5r 2r
ferrari-enzo-f140: 2f 0f 4f 5r 7r 6r
ferrari-360-f131: 0f 5r 4r 3r 2r
ferrari-f430-f131: 3f 4f 1f 7r
ferrari-458-italia-f142: 4f 0f 2f
ferrari-488-gtb-f142m: 4f 0f 3f 7f 5r
ferrari-laferrari-f150: 0f 4f 1f 3r 5r
lamborghini-miura: 4f 2f 3f 0f 5r 1r 7r
lamborghini-countach: 2f 3f 0f 5r
lamborghini-diablo: 0f 4f 6r 2r 3r
lamborghini-murcielago: 2f 1f 3f
lamborghini-gallardo: 3f 0f 4f 5r 1r
lamborghini-aventador: 3f 2f 0f 4r 5r
lamborghini-huracan: 1f 5f 0f 4f 3r
lamborghini-urus: 0f 1f 3f 7r 5r 6r
mclaren-f1: 2f 0f 4f 3f 5r
mclaren-p1: 2f 0f 1f 3f 6r 5r
mclaren-720s: 4f 0f 1f 6r
toyota-supra-a80: 4f 0f 2f 6r 5r 7r
toyota-gr-supra-j29: 1f 0f 3f 5r 6r 7r
toyota-gt86-zn6: 5f 4f 0f 2r 6r 7r 3r
toyota-2000gt: 0f 1f 5r 6r 7r
nissan-gt-r-r35: 0f 3f 5r 6r 7r
nissan-skyline-gt-r-r34: 4f 0f 5r
nissan-350z-z33: 0f 4f 5r 6r 7r 3r
nissan-370z-z34: 0f 1f 2f 6r 5r
honda-nsx-na1: 3f 4f 5r 6r
honda-s2000-ap1: 3f 2f 4r 5r
honda-civic-type-r-fk8: 4f 0f 1f 6r 5r 7r
mazda-mx-5-na: 0f 2f 1f 6r 7r
mazda-mx-5-nd: 2f 0f 3f 5r 6r
mazda-rx-7-fd: 0f 3f 4f 5r 6r
subaru-impreza-wrx-sti-gd: 0f 6r
mitsubishi-lancer-evolution-x: 2f 3f 0f 6r 5r 7r
ford-mustang-i: 2f 3f 5r
ford-mustang-vi: 1f< 5f> 7f< 6f<
ford-gt: 1f 2f 3r 5r
ford-focus-rs-iii: 4f 2f 3f 6r 7r
chevrolet-corvette-c6: 0f 4f 1f 5r 7r
chevrolet-corvette-c7: 0f 6r 7r 4r 5r
chevrolet-corvette-c8: 1f 4f 0f 6r 7r 2r 5r
chevrolet-camaro-v: 4f< 0f> 3f 6r 5r
dodge-viper-sr-i: 2f 0f 4f 5r
dodge-challenger-iii: 2f 4r
tesla-model-s: 0f 4f 5f 2r
tesla-model-3: 0f 5f 4f 2r 1r 6r 7r
bugatti-veyron-16-4: 0f 2f 3f 4r
bugatti-chiron: 3f 0f 1f 4f 5r
astonmartin-db5: 0f 1f 3f 5r 6r 4r
astonmartin-db9: 1f 0f 2f 5r
jaguar-e-type-serie-1: 2f 4f 6r 3r 0r
jaguar-f-type-x152: 0f 4f 1f 2r 3r 6r 5r
lotus-elise-s1: 0f 3f 4f 6r 5r 7r
alfaromeo-giulia-952: 0f 1f 4f 6r 5r 7r
alfaromeo-4c-960: 1f 3f 0f 2f 7r 6r
lancia-delta-integrale-831: 3f 0f 6f 4f 5r
pagani-zonda: 0f 4f 3f 6r 5r
pagani-huayra: 0f 3f 1r 7r 6r
"""


def picks():
    phase = {"<": False, ">": True}
    result = {}
    for line in PICKS.strip().splitlines():
        vid, _, rest = line.partition(":")
        result[vid] = [(int(p.rstrip("fr<>")), {"f": "front", "r": "rear"}[p.rstrip("<>")[-1]], phase.get(p[-1])) for p in rest.split()]
    return result
