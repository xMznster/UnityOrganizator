"""Recordings of engine and exhaust: vehicle ID, version that was recorded, its engine layout, file on Wikimedia Commons,
start and length of the excerpt in seconds.

Only recordings whose title or description names the generation beyond doubt. Left out: aftermarket exhausts,
race versions, videos with several cars, names that fit more than one generation (RX-7, MX-5, Elise, Golf GTI …),
and the Countach, whose recording barely contains the engine.
"""
YT = " - engine and exhaust sound (YouTube %s).opus"
M3 = "https://archive.org/download/2008-bmw-m3-e92-s65-exhaust-sound-recordings/DJI_02_20240428_090953.mp3"

# Files that are not on Commons, by URL: author, licence, licence URL, page.
ELSEWHERE = {
    M3: ("Nate Lee", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/",
         "https://archive.org/details/2008-bmw-m3-e92-s65-exhaust-sound-recordings"),
}

SOUNDS = [
    ("bmw-3er-e30", "318is", "R4", "BMW E30" + YT % "KIcw74dVbcY", 3.0, 9.0),
    ("bmw-3er-e90", "M3", "V8", M3, 447.5, 10.0),
    ("bmw-i8-i12", "i8", "R3", "BMW i8" + YT % "IzZtX5KCbvs", 9.0, 10.0),
    ("bugatti-chiron", "Chiron", "W16", "Bugatti Chiron" + YT % "BtBU0O3j ZE", 18.0, 10.0),
    ("bugatti-veyron-16-4", "Grand Sport", "W16", "Bugatti Veyron Grand Sport.ogg", 2.0, 4.0),
    ("chevrolet-corvette-c6", "ZR1", "V8", "Chevrolet Corvette C6 ZR1 recorded2010.ogg", 1.0, 6.5),
    ("ferrari-458-italia-f142", "458 Italia", "V8", "Ferrari 458 Italia.ogg", 1.5, 4.0),
    ("ferrari-f40-f120", "F40", "V8", "Ferrari F40" + YT % "yfF5gtwxBzY", 20.0, 10.0),
    ("lamborghini-aventador", "LP 700-4", "V12", "Lamborghini Aventador LP700-4 (2011).ogg", 1.5, 4.0),
    ("pagani-huayra", "BC Roadster", "V12", "Pagani Huayra" + YT % "FbglaI pVV8", 10.5, 9.0),
    ("porsche-911-992", "GT3", "B6", "Porsche 992" + YT % "PqvY5ONBjxw", 27.5, 10.0),
    ("toyota-supra-a80", "Supra", "R6", "Toyota Supra (A80)" + YT % "YlRjnMnHRO4", 17.0, 9.0),
    ("volkswagen-kafer-typ-1", "1300", "B4", "Volkswagen Beetle 1300 (1972)" + YT % "6eRGDPTtxYI", 11.0, 10.0),
]

# Suitable as well, but Commons did not hand these files out while the catalogue was built (HTTP 429).
# To add one: listen to it, choose start and length, and move the line up.
WANTED = [
    ("alfaromeo-4c-960", "4C", "R4", "Alfa Romeo 4C" + YT % "d FK6t2ayDo"),
    ("astonmartin-db9", "DB9", "V12", "Aston Martin DB9" + YT % "44j4UgnbULU"),
    ("audi-tt-8s", "TT RS", "R5", "Audi TT RS" + YT % "4c7BUfLJOXk"),
    ("bmw-3er-e46", "318ti Compact", "R4", "BMW E46" + YT % "lIaGAT4slbs"),
    ("bmw-3er-g20", "330i", "R4", "BMW 330i" + YT % "brjd2SF0OPM"),
    ("bmw-5er-e39", "M5", "V8", "BMW M5 E39" + YT % "Qc3mPzkAnuc"),
    ("bmw-5er-e60", "M5", "V10", "BMW M5 E60" + YT % "lFomO9-3vdM"),
    ("bmw-5er-g30", "540i xDrive", "R6", "BMW 540i" + YT % "94PF3qoQmfU"),
    ("ferrari-enzo-f140", "Enzo", "V12", "Ferrari Enzo" + YT % "lbF-36BGnNc"),
    ("ferrari-f430-f131", "F430 Spider", "V8", "Ferrari F430 Spider" + YT % "GpMZWVY6Sio"),
    ("ferrari-laferrari-f150", "LaFerrari", "V12", "Ferrari LaFerrari" + YT % "miX50gTQndk"),
    ("ferrari-testarossa-f110", "Testarossa", "V12", "Ferrari Testarossa" + YT % "jOiYsgNQvEM"),
    ("ford-mustang-vi", "GT", "V8", "Ford Mustang GT (S550)" + YT % "2ceiDjGgpI8"),
    ("honda-s2000-ap1", "S2000", "R4", "2002-Honda-F20C.ogg"),
    ("jaguar-f-type-x152", "SVR", "V8", "Jaguar F-Type SVR" + YT % "1aYpunE9cHo"),
    ("lamborghini-gallardo", "LP 570-4 Superleggera", "V10", "Lamborghini Gallardo LP570-4 Superleggera.ogg"),
    ("lamborghini-urus", "Urus", "V8", "Lamborghini Urus" + YT % "VohRqzrnZ2U"),
    ("lancia-delta-integrale-831", "HF Integrale", "R4", "Lancia Delta Integrale" + YT % "0qq7MZ00ipI"),
    ("mclaren-p1", "P1", "V8", "McLaren P1" + YT % "M1xuT1ue10c"),
    ("mercedes-c-klasse-w205", "AMG C 63", "V8", "Mercedes-Benz C 63 AMG (W205)" + YT % "vF6zks1NLtI"),
    ("mercedes-e-klasse-w124", "300 D", "R6", "Mercedes-Benz W124" + YT % "hHD1i70ABu0"),
    ("mercedes-e-klasse-w212", "E 63 AMG", "V8", "Mercedes-Benz E63 AMG" + YT % "xgud4Ao26co"),
    ("mercedes-sls-amg-c197", "SLS AMG", "V8", "Mercedes-Benz SLS AMG.ogg"),
    ("nissan-gt-r-r35", "SpecV", "V6", "Nissan GT-R SpecV.ogg"),
    ("nissan-skyline-gt-r-r34", "V-Spec", "R6", "Nissan Skyline GT-R R34" + YT % "GWgYGT9IM4E"),
    ("pagani-zonda", "Roadster F", "V12", "Pagani Zonda Roadster F.ogg"),
    ("porsche-911-991", "Carrera S", "B6", "Porsche 991" + YT % "dIqHpt2gySA"),
    ("porsche-911-996", "Carrera", "B6", "Porsche 996" + YT % "axY2PGvMPdk"),
    ("porsche-911-997", "GT3 RS", "B6", "Porsche 997 GT3 RS.ogg"),
    ("porsche-carrera-gt-980", "Carrera GT", "V10", "Porsche Carrera GT" + YT % "ti9wpsDF4MI"),
]
