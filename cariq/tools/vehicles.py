"""Authored vehicle list: the single place where new vehicles are added.

Columns: brand | model | generation | start | end ("" = still built) | facelift year ("" = none/unknown)
         | body styles | segment | rarity | Wikipedia article (en)

Years are production years. build_catalog.py compares them with the Wikipedia infobox and sets the
verification status; nothing is marked verified by hand.
Photo sources per car are listed in categories.py.
"""

BRANDS = {
    # id: (name, country, founded, Wikipedia article)
    "audi": ("Audi", "DE", 1909, "Audi"),
    "bmw": ("BMW", "DE", 1916, "BMW"),
    "mercedes": ("Mercedes-Benz", "DE", 1926, "Mercedes-Benz"),
    "volkswagen": ("Volkswagen", "DE", 1937, "Volkswagen"),
    "porsche": ("Porsche", "DE", 1931, "Porsche"),
    "ferrari": ("Ferrari", "IT", 1947, "Ferrari"),
    "lamborghini": ("Lamborghini", "IT", 1963, "Lamborghini"),
    "mclaren": ("McLaren", "GB", 1985, "McLaren Automotive"),
    "toyota": ("Toyota", "JP", 1937, "Toyota"),
    "nissan": ("Nissan", "JP", 1933, "Nissan"),
    "honda": ("Honda", "JP", 1948, "Honda"),
    "mazda": ("Mazda", "JP", 1920, "Mazda"),
    "subaru": ("Subaru", "JP", 1953, "Subaru"),
    "mitsubishi": ("Mitsubishi", "JP", 1970, "Mitsubishi Motors"),
    "ford": ("Ford", "US", 1903, "Ford Motor Company"),
    "chevrolet": ("Chevrolet", "US", 1911, "Chevrolet"),
    "dodge": ("Dodge", "US", 1900, "Dodge"),
    "tesla": ("Tesla", "US", 2003, "Tesla, Inc."),
    "bugatti": ("Bugatti", "FR", 1909, "Bugatti Automobiles"),
    "astonmartin": ("Aston Martin", "GB", 1913, "Aston Martin"),
    "jaguar": ("Jaguar", "GB", 1935, "Jaguar Cars"),
    "lotus": ("Lotus", "GB", 1948, "Lotus Cars"),
    "alfaromeo": ("Alfa Romeo", "IT", 1910, "Alfa Romeo"),
    "lancia": ("Lancia", "IT", 1906, "Lancia"),
    "pagani": ("Pagani", "IT", 1992, "Pagani (automobile)"),
}

VEHICLES = """
audi|A3|8V|2012|2020|2016|hatchback,sedan,convertible|compact|common|Audi A3
audi|A3|8Y|2020||2024|hatchback,sedan|compact|common|Audi A3
audi|A4|B5|1994|2001|1999|sedan,wagon|midsize|common|Audi A4
audi|A4|B6|2000|2006||sedan,wagon,convertible|midsize|common|Audi A4
audi|A4|B7|2004|2009||sedan,wagon,convertible|midsize|common|Audi A4
audi|A4|B8|2008|2016|2011|sedan,wagon|midsize|common|Audi A4
audi|A4|B9|2015|2025|2019|sedan,wagon|midsize|common|Audi A4
audi|A5|8T (B8)|2007|2016|2011|coupe,convertible,liftback|midsize|uncommon|Audi A5
audi|A5|F5 (B9)|2016|2024|2019|coupe,convertible,liftback|midsize|uncommon|Audi A5
audi|A6|C7|2010|2018|2014|sedan,wagon|executive|common|Audi A6
audi|RS 6|C8|2019|2025|2024|wagon|executive|epic|Audi RS 6
audi|TT|8N|1998|2006||coupe,convertible|sports|uncommon|Audi TT
audi|TT|8J|2006|2014|2010|coupe,convertible|sports|uncommon|Audi TT
audi|TT|8S|2014|2023|2018|coupe,convertible|sports|uncommon|Audi TT
audi|R8|42|2006|2015|2012|coupe,convertible|supercar|epic|Audi R8
audi|R8|4S|2015|2024|2018|coupe,convertible|supercar|epic|Audi R8
bmw|3er|E30|1982|1994|1987|sedan,coupe,wagon,convertible|midsize|rare|BMW 3 Series (E30)
bmw|3er|E36|1990|2000||sedan,coupe,wagon,convertible|midsize|uncommon|BMW 3 Series (E36)
bmw|3er|E46|1997|2006|2001|sedan,coupe,wagon,convertible|midsize|common|BMW 3 Series (E46)
bmw|3er|E90|2004|2013|2008|sedan,wagon,coupe,convertible|midsize|common|BMW 3 Series (E90)
bmw|3er|F30|2011|2018|2015|sedan,wagon|midsize|common|BMW 3 Series (F30)
bmw|3er|G20|2018|2026|2022|sedan,wagon|midsize|common|BMW 3 Series (G20)
bmw|5er|E39|1995|2004|2000|sedan,wagon|executive|uncommon|BMW 5 Series (E39)
bmw|5er|E60|2003|2010|2007|sedan,wagon|executive|common|BMW 5 Series (E60)
bmw|5er|F10|2009|2016|2013|sedan,wagon|executive|common|BMW 5 Series (F10)
bmw|5er|G30|2016|2023|2020|sedan,wagon|executive|common|BMW 5 Series (G30)
bmw|M2|F87|2015|2021||coupe|sports|rare|BMW M2
bmw|M4|G82|2020||2024|coupe|sports|epic|BMW M4
bmw|M1|E26|1978|1981||coupe|supercar|legendary|BMW M1
bmw|Z8|E52|1999|2003||convertible|sports|legendary|BMW Z8
bmw|i8|I12|2014|2020|2018|coupe,convertible|sports|epic|BMW i8
mercedes|C-Klasse|W203|2000|2007|2004|sedan,wagon,coupe|midsize|common|Mercedes-Benz C-Class (W203)
mercedes|C-Klasse|W204|2007|2015|2011|sedan,wagon,coupe|midsize|common|Mercedes-Benz C-Class (W204)
mercedes|C-Klasse|W205|2014|2023|2018|sedan,wagon,coupe,convertible|midsize|common|Mercedes-Benz C-Class (W205)
mercedes|C-Klasse|W206|2021|||sedan,wagon|midsize|common|Mercedes-Benz C-Class (W206)
mercedes|E-Klasse|W124|1984|1997|1993|sedan,wagon,coupe,convertible|executive|uncommon|Mercedes-Benz W124
mercedes|E-Klasse|W211|2002|2009|2006|sedan,wagon|executive|common|Mercedes-Benz E-Class (W211)
mercedes|E-Klasse|W212|2008|2016|2013|sedan,wagon|executive|common|Mercedes-Benz E-Class (W212)
mercedes|E-Klasse|W213|2016|2023|2020|sedan,wagon|executive|common|Mercedes-Benz E-Class (W213)
mercedes|A-Klasse|W177|2018||2022|hatchback,sedan|compact|common|Mercedes-Benz A-Class (W177)
mercedes|G-Klasse|W463|1990|2018||suv|suv|rare|Mercedes-Benz G-Class
mercedes|SLS AMG|C197|2010|2014||coupe,convertible|supercar|legendary|Mercedes-Benz SLS AMG
mercedes|300 SL|W198|1954|1963||coupe,convertible|sports|mythic|Mercedes-Benz 300 SL
volkswagen|Käfer|Typ 1|1938|2003||sedan,convertible|compact|rare|Volkswagen Beetle
volkswagen|Golf|I|1974|1983||hatchback,convertible|compact|rare|Volkswagen Golf Mk1
volkswagen|Golf|II|1983|1992|1987|hatchback|compact|uncommon|Volkswagen Golf Mk2
volkswagen|Golf|III|1991|1998||hatchback,wagon,convertible|compact|common|Volkswagen Golf Mk3
volkswagen|Golf|IV|1997|2006||hatchback,wagon|compact|common|Volkswagen Golf Mk4
volkswagen|Golf|V|2003|2009||hatchback,wagon|compact|common|Volkswagen Golf Mk5
volkswagen|Golf|VI|2008|2013||hatchback,wagon,convertible|compact|common|Volkswagen Golf Mk6
volkswagen|Golf|VII|2012|2020|2017|hatchback,wagon|compact|common|Volkswagen Golf Mk7
volkswagen|Golf|VIII|2019||2024|hatchback,wagon|compact|common|Volkswagen Golf Mk8
volkswagen|Scirocco|III|2008|2017|2014|hatchback|sports|uncommon|Volkswagen Scirocco
porsche|911|964|1989|1994||coupe,convertible|sports|epic|Porsche 964
porsche|911|993|1994|1998||coupe,convertible|sports|epic|Porsche 993
porsche|911|996|1997|2006|2002|coupe,convertible|sports|rare|Porsche 996
porsche|911|997|2004|2013|2008|coupe,convertible|sports|rare|Porsche 997
porsche|911|991|2011|2019|2015|coupe,convertible|sports|rare|Porsche 991
porsche|911|992|2019||2024|coupe,convertible|sports|rare|Porsche 992
porsche|Boxster|986|1996|2004|2002|convertible|sports|uncommon|Porsche Boxster and Cayman
porsche|Taycan|J1|2019||2024|sedan,wagon|executive|rare|Porsche Taycan
porsche|Carrera GT|980|2003|2006||convertible|supercar|legendary|Porsche Carrera GT
porsche|918 Spyder||2013|2015||convertible|supercar|mythic|Porsche 918 Spyder
ferrari|Testarossa|F110|1984|1996||coupe|supercar|legendary|Ferrari Testarossa
ferrari|F40|F120|1987|1992||coupe|supercar|mythic|Ferrari F40
ferrari|Enzo|F140|2002|2004||coupe|supercar|mythic|Ferrari Enzo
ferrari|360|F131|1999|2004||coupe,convertible|supercar|epic|Ferrari 360
ferrari|F430|F131|2004|2009||coupe,convertible|supercar|epic|Ferrari F430
ferrari|458 Italia|F142|2009|2015||coupe,convertible|supercar|epic|Ferrari 458
ferrari|488 GTB|F142M|2015|2019||coupe,convertible|supercar|epic|Ferrari 488
ferrari|LaFerrari|F150|2013|2018||coupe|supercar|mythic|LaFerrari
lamborghini|Miura||1966|1973||coupe|supercar|mythic|Lamborghini Miura
lamborghini|Countach||1974|1990||coupe|supercar|legendary|Lamborghini Countach
lamborghini|Diablo||1990|2001||coupe,convertible|supercar|legendary|Lamborghini Diablo
lamborghini|Murciélago||2001|2010|2006|coupe,convertible|supercar|legendary|Lamborghini Murciélago
lamborghini|Gallardo||2003|2013|2008|coupe,convertible|supercar|epic|Lamborghini Gallardo
lamborghini|Aventador||2011|2022||coupe,convertible|supercar|epic|Lamborghini Aventador
lamborghini|Huracán||2014|2024|2019|coupe,convertible|supercar|epic|Lamborghini Huracán
lamborghini|Urus||2017||2022|suv|suv|rare|Lamborghini Urus
mclaren|F1||1992|1998||coupe|supercar|mythic|McLaren F1
mclaren|P1||2013|2015||coupe|supercar|mythic|McLaren P1
mclaren|720S||2017|2023||coupe,convertible|supercar|epic|McLaren 720S
toyota|Supra|A80|1993|2002||coupe|sports|epic|Toyota Supra
toyota|GR Supra|J29|2019|2026||coupe|sports|rare|Toyota Supra
toyota|GT86|ZN6|2012|2021|2016|coupe|sports|uncommon|Toyota 86
toyota|2000GT||1967|1970||coupe|sports|mythic|Toyota 2000GT
nissan|GT-R|R35|2007|2025||coupe|sports|epic|Nissan GT-R
nissan|Skyline GT-R|R34|1999|2002||coupe|sports|legendary|Nissan Skyline GT-R
nissan|350Z|Z33|2002|2008||coupe,convertible|sports|uncommon|Nissan 350Z
nissan|370Z|Z34|2008|2020||coupe,convertible|sports|uncommon|Nissan 370Z
honda|NSX|NA1|1990|2005|2001|coupe|supercar|legendary|Honda NSX (first generation)
honda|S2000|AP1|1999|2009|2003|convertible|sports|rare|Honda S2000
honda|Civic Type R|FK8|2017|2021|2019|hatchback|compact|rare|Honda Civic Type R
mazda|MX-5|NA|1989|1997||convertible|sports|uncommon|Mazda MX-5 (NA)
mazda|MX-5|ND|2015||2023|convertible|sports|uncommon|Mazda MX-5 (ND)
mazda|RX-7|FD|1991|2002||coupe|sports|epic|Mazda RX-7
subaru|Impreza WRX STI|GD|2000|2007|2002|sedan|compact|rare|Subaru Impreza (second generation)
mitsubishi|Lancer Evolution|X|2007|2016||sedan|compact|rare|Mitsubishi Lancer Evolution
ford|Mustang|I|1964|1973||coupe,convertible|muscle|epic|Ford Mustang (first generation)
ford|Mustang|VI (S550)|2014|2023|2017|coupe,convertible|muscle|uncommon|Ford Mustang (sixth generation)
ford|GT||2004|2006||coupe|supercar|legendary|Ford GT
ford|Focus RS|III|2016|2018||hatchback|compact|rare|Ford Focus RS
chevrolet|Corvette|C6|2004|2013||coupe,convertible|sports|rare|Chevrolet Corvette (C6)
chevrolet|Corvette|C7|2013|2019||coupe,convertible|sports|rare|Chevrolet Corvette (C7)
chevrolet|Corvette|C8|2020|||coupe,convertible|sports|epic|Chevrolet Corvette (C8)
chevrolet|Camaro|V|2009|2015|2013|coupe,convertible|muscle|uncommon|Chevrolet Camaro (fifth generation)
dodge|Viper|SR I|1991|1995||convertible|sports|legendary|Dodge Viper
dodge|Challenger|III|2008|2023|2014|coupe|muscle|uncommon|Dodge Challenger
tesla|Model S||2012|2026|2021|liftback|executive|uncommon|Tesla Model S
tesla|Model 3||2017||2023|sedan|midsize|common|Tesla Model 3
bugatti|Veyron 16.4||2005|2015||coupe,convertible|supercar|mythic|Bugatti Veyron
bugatti|Chiron||2016|2024||coupe|supercar|mythic|Bugatti Chiron
astonmartin|DB5||1963|1965||coupe,convertible|sports|mythic|Aston Martin DB5
astonmartin|DB9||2004|2016|2012|coupe,convertible|sports|epic|Aston Martin DB9
jaguar|E-Type|Serie 1|1961|1968||coupe,convertible|sports|legendary|Jaguar E-Type
jaguar|F-Type|X152|2012|2024|2019|coupe,convertible|sports|rare|Jaguar F-Type
lotus|Elise|S1|1996|2001||convertible|sports|rare|Lotus Elise
alfaromeo|Giulia|952|2015||2022|sedan|midsize|uncommon|Alfa Romeo Giulia (2015)
alfaromeo|4C|960|2013|2020||coupe,convertible|sports|rare|Alfa Romeo 4C
lancia|Delta Integrale|831|1987|1994||hatchback|compact|legendary|Lancia Delta
pagani|Zonda||1999|2019||coupe,convertible|supercar|mythic|Pagani Zonda
pagani|Huayra||2011|||coupe,convertible|supercar|mythic|Pagani Huayra
"""

FIELDS = ["brand", "model", "generation", "start", "end", "facelift", "bodies", "segment", "rarity", "article"]


def vehicles():
    import re, unicodedata
    out = []
    for line in VEHICLES.strip().splitlines():
        parts = line.split("|")
        assert len(parts) == len(FIELDS), (len(parts), line)
        v = dict(zip(FIELDS, parts))
        raw = " ".join(x for x in (v["brand"], v["model"], v["generation"].split(" (")[0]) if x)
        ascii_ = unicodedata.normalize("NFKD", raw).encode("ascii", "ignore").decode().lower()
        v["id"] = re.sub(r"[^a-z0-9]+", "-", ascii_).strip("-")
        v["start"] = int(v["start"])
        v["end"] = int(v["end"]) if v["end"] else None
        v["facelift"] = int(v["facelift"]) if v["facelift"] else None
        v["bodies"] = v["bodies"].split(",")
        out.append(v)
    assert len({v["id"] for v in out}) == len(out)
    return out


if __name__ == "__main__":
    for v in vehicles():
        print(v["id"], v["start"], v["end"], v["facelift"], v["bodies"])
