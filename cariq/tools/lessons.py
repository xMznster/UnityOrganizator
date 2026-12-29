"""Technical lessons, written by hand.

@ id | category | title | photo on Commons | German Wikipedia article (more articles after a comma)
= one-sentence summary
# heading, followed by the text
? question | right answer | wrong | wrong | wrong | explanation
! expression that must occur in one of the articles; build_catalog.py stops when a fact is no longer backed
"""
import re

TEXT = """
@ turbolader | boost | Turbolader | Turbocharger.jpg | Turbolader
= Ein Turbolader nutzt die Energie des Abgases, um mehr Luft in den Motor zu drücken.
# So funktioniert er
Das Abgas treibt ein Turbinenrad an. Auf derselben Welle sitzt ein Verdichterrad, das frische Luft ansaugt und zusammendrückt. Mehr Luft im Zylinder heißt: Es kann mehr Kraftstoff verbrennen, und der Motor leistet mehr.
# Turboloch
Bei niedriger Drehzahl fließt wenig Abgas, der Lader dreht langsam und baut kaum Druck auf. Diese Verzögerung heißt Turboloch. Kleine Lader, Twin-Scroll-Gehäuse und verstellbare Leitschaufeln (VTG) verkürzen sie.
# Ladedruck begrenzen
Ein Wastegate leitet überschüssiges Abgas an der Turbine vorbei. So bleibt der Ladedruck im erlaubten Bereich.
# Geschichte
Der Schweizer Alfred Büchi meldete die Idee 1905 zum Patent an. In Deutschland gingen der BMW 2002 turbo 1973 und der Porsche 911 turbo 1975 in Serie.
? Was treibt einen Turbolader an? | Das Abgas | Ein Riemen an der Kurbelwelle | Die Lichtmaschine | Der Kühlwasserkreislauf | Das Abgas dreht das Turbinenrad, das Verdichterrad sitzt auf derselben Welle.
? Was macht das Wastegate? | Es leitet Abgas an der Turbine vorbei | Es kühlt die Ladeluft | Es reinigt das Abgas | Es schmiert die Laderwelle | So wird der Ladedruck begrenzt.
? Was ist das Turboloch? | Verzögerter Druckaufbau bei wenig Abgas | Ein Riss im Ladergehäuse | Die Öffnung für das Motoröl | Ein Leistungsabfall bei Höchstdrehzahl | Bei niedriger Drehzahl fehlt das Abgas, um den Lader schnell zu drehen.
? Was kann VTG an einem Lader? | Die Leitschaufeln vor der Turbine verstellen | Den Lader elektrisch vorwärmen | Zwei Lader zusammenschalten | Den Lader vom Motor trennen | Bei wenig Abgas strömt es durch engere Spalte schneller auf die Turbine.
! Büchi.{0,80}1905
! 1973 mit dem BMW 2002 turbo und 1975 mit dem Porsche 911 turbo
! Wastegate
! Twin-Scroll

@ kompressor | boost | Kompressor | 2006 Saturn Ion Red Line engine.jpg | Motoraufladung, Roots-Gebläse
= Ein Kompressor drückt wie der Turbo mehr Luft in den Motor, hängt aber mechanisch an ihm.
# So funktioniert er
Meist treibt ein Riemen den Lader direkt vom Motor aus an. Er dreht deshalb immer mit und liefert schon knapp über Leerlauf Druck. Ein Turboloch gibt es nicht.
# Der Nachteil
Die Antriebskraft kommt vom Motor selbst. Der Kompressor kostet also einen Teil der Leistung, die er bringt, und das treibt den Verbrauch.
# Bauarten
Das Roots-Gebläse fördert Luft mit zwei ineinandergreifenden Drehkolben. Volkswagen baute mit dem G-Lader eine Spiralbauart, zu finden im Polo G40, Golf G60 und Corrado.
? Wie wird ein klassischer Kompressor angetrieben? | Mechanisch vom Motor | Vom Abgas | Vom Fahrtwind | Vom Getriebeöl | Meist läuft ein Riemen von der Kurbelwelle zum Lader.
? Welchen Vorteil hat er gegenüber einem Turbo? | Druck ohne Turboloch | Geringerer Verbrauch | Er braucht keine Luft | Er senkt die Stickoxide | Er dreht immer mit dem Motor mit.
? Warum kostet ein Kompressor Leistung? | Der Motor muss ihn antreiben | Er bremst das Abgas | Er heizt das Kühlwasser | Er verbraucht Zündstrom | Die Antriebskraft geht von der Kurbelwelle ab.
? Welcher Volkswagen trug einen G-Lader? | Golf G60 | Golf IV R32 | Golf VR6 | Golf VIII R | Der Name kommt von der G-Form im Inneren des Laders.
! G-Lader.{0,80}Polo G40.{0,40}Golf G60
! Riemen
! Roots

@ ladeluftkuehler | boost | Ladeluftkühler | Llk.jpg | Ladeluftkühler
= Er kühlt die verdichtete Luft, damit mehr davon in den Zylinder passt.
# Warum kühlen?
Luft wird heiß, wenn man sie zusammendrückt. Heiße Luft ist weniger dicht, enthält also weniger Sauerstoff pro Liter. Der Ladeluftkühler sitzt zwischen Lader und Motor und nimmt einen Teil der Wärme heraus.
# Was er bringt
Kühle Luft bedeutet mehr Leistung und schützt Ottomotoren vor dem Klopfen, also vor unkontrollierter Verbrennung.
# Einbau
Viele Kühler sitzen im Fahrtwind hinter der Frontschürze. Andere geben die Wärme an einen Wasserkreislauf ab, dadurch werden die Luftwege kürzer.
? Wo sitzt der Ladeluftkühler im Luftweg? | Zwischen Lader und Motor | Vor dem Luftfilter | Hinter dem Katalysator | Im Kraftstofftank | Er kühlt die Luft, nachdem der Lader sie verdichtet hat.
? Warum bringt kühlere Ladeluft mehr Leistung? | Sie ist dichter und enthält mehr Sauerstoff | Sie strömt leiser | Sie schmiert die Ventile | Sie verbrennt ohne Kraftstoff | Mehr Sauerstoff pro Liter lässt mehr Kraftstoff verbrennen.
? Wovor schützt er Ottomotoren? | Vor Klopfen | Vor Rost | Vor Überdrehen | Vor Ölverlust | Heiße Luft fördert unkontrollierte Verbrennung.
? Warum ist verdichtete Luft heiß? | Zusammendrücken erwärmt sie | Sie kommt aus dem Auspuff | Die Zündkerzen heizen sie | Das Öl erwärmt sie zuerst | Das kennst du von der Luftpumpe am Fahrrad.
! Dichte
! Klopfen

@ abgasanlage | exhaust | Krümmer, Downpipe, Auspuff | BMW M1 Engine compartment Exhaust manifold.JPG | Auspuff, Abgaskrümmer
= Die Abgasanlage führt Abgas ab, reinigt es und dämpft den Lärm.
# Der Weg des Abgases
Der Krümmer sammelt das Abgas der einzelnen Zylinder. Danach folgen Katalysator und Partikelfilter, dann die Schalldämpfer bis zum Endrohr.
# Downpipe
So heißt beim Turbomotor das Rohr direkt hinter dem Turbolader. Oft steckt darin der erste Katalysator. Tuning-Downpipes haben mehr Durchmesser, damit sich weniger Abgas staut. Ohne Eintragung erlischt in Deutschland die Betriebserlaubnis.
# Fächerkrümmer
Hier hat jeder Zylinder ein eigenes, möglichst gleich langes Rohr. Die Abgasstöße behindern sich weniger. Auf dem Foto siehst du die Rohre am Sechszylinder des BMW M1.
# Schalldämpfer
Reflexionsdämpfer werfen Schallwellen so zurück, dass sie sich teilweise auslöschen. Absorptionsdämpfer schlucken Schall mit Dämmwolle.
? Was sammelt das Abgas direkt am Motor? | Der Krümmer | Der Endschalldämpfer | Das AGR-Ventil | Der Ladeluftkühler | Er sitzt am Zylinderkopf.
? Wo sitzt die Downpipe? | Direkt hinter dem Turbolader | Am Endrohr | Vor dem Luftfilter | Zwischen Getriebe und Achse | Sie führt das Abgas vom Lader nach unten weiter.
? Was zeichnet einen Fächerkrümmer aus? | Ein eigenes Rohr je Zylinder | Ein eingebauter Schalldämpfer | Eine Klappe für kaltes Abgas | Ein Mantel aus Kühlwasser | So stören sich die Abgasstöße weniger.
? Wie arbeitet ein Absorptionsschalldämpfer? | Dämmmaterial schluckt den Schall | Wasser kühlt das Abgas | Ein Filter fängt Ruß | Ein Lautsprecher erzeugt Gegenschall | Der Reflexionsdämpfer löscht Schall dagegen durch Zurückwerfen.
! Fächerkrümmer
! Reflexionsschalldämpfer
! Absorptionsschalldämpfer

@ katalysator | exhaust | Katalysator | Aufgeschnittener Metall Katalysator für ein Auto.jpg | Fahrzeugkatalysator
= Er wandelt giftige Abgase in harmlosere Stoffe um.
# Drei auf einen Streich
Der Dreiwegekatalysator des Benziners baut drei Schadstoffe ab: Kohlenwasserstoffe, Kohlenmonoxid und Stickoxide. Übrig bleiben Kohlendioxid, Wasser und Stickstoff.
# Edelmetalle
Im Inneren sitzt eine Wabe aus Keramik oder Metall. Darauf liegt eine hauchdünne Schicht mit Platin, Rhodium oder Palladium. Diese Metalle lösen die Reaktion aus und verbrauchen sich dabei nicht. Sie machen Katalysatoren teuer und bei Dieben beliebt.
# Kalt wirkt er kaum
Der Katalysator muss erst heiß werden. Darum entsteht beim Kaltstart ein großer Teil der Schadstoffe, und darum sitzt er oft nah am Motor.
# Lambdasonde
Sie misst den Sauerstoff im Abgas. Mit ihrem Signal hält die Motorsteuerung das Gemisch so, dass alle drei Reaktionen klappen.
? Welche Metalle wirken im Dreiwegekatalysator? | Platin, Rhodium, Palladium | Kupfer, Zinn, Blei | Eisen, Chrom, Nickel | Gold, Silber, Titan | Die Edelmetalle liegen als dünne Schicht auf der Wabe.
? Welche drei Schadstoffe baut er ab? | Kohlenwasserstoffe, Kohlenmonoxid, Stickoxide | Ruß, Schwefel, Blei | Ozon, Methan, Helium | Kohlendioxid, Wasser, Stickstoff | Kohlendioxid, Wasser und Stickstoff sind das Ergebnis.
? Wann wirkt der Katalysator am schlechtesten? | Direkt nach dem Kaltstart | Auf der Autobahn | Im Stadtverkehr mit warmem Motor | Bei Vollgas | Er braucht erst seine Betriebstemperatur.
? Was misst die Lambdasonde? | Den Sauerstoff im Abgas | Die Öltemperatur | Den Ladedruck | Die Rußmenge im Filter | Damit regelt die Motorsteuerung das Gemisch.
! Platin , Rhodium oder Palladium
! Kohlenwasserstoffe .{0,80}Stickoxide
! Lambda

@ partikelfilter | exhaust | Partikelfilter (DPF) | DPF Sensoren Oxikat 039.JPG | Dieselrußpartikelfilter
= Er fängt Ruß aus dem Dieselabgas und brennt sich regelmäßig selbst frei.
# Wandstromfilter
Die Kanäle der Wabe sind abwechselnd vorn und hinten verschlossen. Das Abgas muss durch die porösen Wände, der Ruß bleibt hängen.
# Regeneration
Irgendwann ist der Filter voll. Dann erhöht die Motorsteuerung die Abgastemperatur auf rund 600 °C, etwa durch eine Nacheinspritzung. Der Ruß verbrennt, übrig bleibt etwas Asche.
# Problem Kurzstrecke
Wer nur kurz fährt, bricht die Regeneration immer wieder ab. Der Filter setzt sich zu. Eine längere Fahrt mit warmem Motor hilft.
# Auf dem Foto
Das Schnittmodell zeigt links den Oxidationskatalysator und rechts den Filter.
? Wie heiß wird das Abgas bei der aktiven Regeneration etwa? | 600 °C | 90 °C | 200 °C | 2.000 °C | Erst bei solchen Temperaturen verbrennt der Ruß.
? Warum muss das Abgas durch die Wände der Wabe? | Die Kanäle sind wechselseitig verschlossen | Ein Ventilator drückt es hindurch | Die Wabe dreht sich | Öl verklebt die Kanäle | Deshalb heißt die Bauart Wandstromfilter.
? Was schadet dem Filter auf Dauer? | Viele Kurzstrecken | Lange Autobahnfahrten | Seltenes Waschen | Hoher Reifendruck | Die Regeneration wird immer wieder abgebrochen.
? Was bleibt nach der Regeneration im Filter? | Asche | Wasser | Frischer Ruß | Harnstoff | Sie sammelt sich über die Jahre an.
! 600 °C per Nacheinspritzung
! Wandstromfilter
! Asche

@ agr | exhaust | Abgasrückführung (AGR) | Agr311020083.jpg | Abgasrückführung
= Ein Teil des Abgases geht zurück in den Motor und senkt so die Stickoxide.
# Wozu altes Abgas ansaugen?
Stickoxide entstehen vor allem bei sehr heißer Verbrennung. Zurückgeführtes Abgas enthält wenig Sauerstoff und nimmt Wärme auf. Die Verbrennung bleibt kühler, es entstehen weniger Stickoxide.
# Hochdruck und Niederdruck
Die Hochdruck-AGR zapft das Abgas vor der Turbine des Laders ab. Die Niederdruck-AGR nimmt es erst nach der Reinigung.
# Typische Schwachstelle
Ruß und Öldampf setzen sich im AGR-Ventil fest. Ein verklebtes Ventil zeigt sich durch ruckelnden Lauf oder Leistungsverlust.
? Welchen Schadstoff senkt die Abgasrückführung? | Stickoxide | Kohlendioxid | Schwefel | Feinstaub der Bremsen | Sie wirkt schon während der Verbrennung.
? Wie erreicht sie das? | Die Verbrennung bleibt kühler | Das Abgas wird gefiltert | Der Motor dreht langsamer | Der Kraftstoff wird vorgewärmt | Bei hohen Temperaturen entstehen besonders viele Stickoxide.
? Wo zapft die Hochdruck-AGR das Abgas ab? | Vor der Turbine des Laders | Am Endrohr | Hinter dem Partikelfilter | Am Tankdeckel | Dort steht es noch unter hohem Druck.
? Was legt AGR-Ventile häufig lahm? | Ablagerungen aus Ruß und Öl | Eis | Zu viel Ladedruck | Leere Batterien | Das Ventil klemmt dann.
! Emissionsminderung von Stickoxiden
! Hochdruck-AGR.{0,60}vor der Turbine
! Verbrennungstemperatur

@ adblue | exhaust | AdBlue und SCR | 2015 Audi Q3 2.0 TDI quattro Facelift Typ 8U Tankeinfuellstutzen AdBlue.jpg | AdBlue, Selektive katalytische Reduktion
= Eine Harnstofflösung macht aus Stickoxiden Stickstoff und Wasser.
# Was ist AdBlue?
Reiner Harnstoff, gelöst in entsalztem Wasser: 32,5 % Harnstoff, 67,5 % Wasser. Es ist kein Kraftstoff und kein Zusatz für den Dieseltank. Darum gibt es einen eigenen Einfüllstutzen mit blauem Deckel.
# So wirkt es
AdBlue wird vor dem SCR-Katalysator ins heiße Abgas gespritzt. Dabei entsteht Ammoniak. Im Katalysator reagiert er mit den Stickoxiden zu Stickstoff und Wasser.
# Kälte
Bei etwa −11,5 °C beginnt AdBlue zu gefrieren. Autos heizen Tank und Leitung deshalb.
# Leer heißt stehen bleiben
Ist der Tank leer, lässt sich der Motor nach dem Abstellen nicht mehr starten. Das Auto warnt lange vorher.
? Wie viel Harnstoff steckt in AdBlue? | 32,5 % | 5 % | 67,5 % | 95 % | Der Rest ist entsalztes Wasser.
? Was entsteht im SCR-Katalysator aus Stickoxiden? | Stickstoff und Wasser | Ruß und Asche | Kohlenmonoxid | Diesel | Beides ist ungiftig.
? Wohin gehört AdBlue? | In einen eigenen Tank | In den Dieseltank | Ins Motoröl | Ins Wischwasser | Im Dieseltank richtet es teure Schäden an.
? Ab welcher Temperatur beginnt AdBlue zu gefrieren? | Etwa −11,5 °C | Etwa +4 °C | Etwa −40 °C | Etwa 0 °C | Tank und Leitung sind deshalb beheizt.
! 32,5 %
! −11,5 °C
! Stickstoff und Wasser
! Ammoniak

@ schaltgetriebe | gearbox | Schaltgetriebe | Manual synchronized gearbox.jpg | Schaltgetriebe
= Du wählst den Gang selbst, die Kupplung trennt dafür Motor und Getriebe.
# Warum überhaupt Gänge?
Ein Verbrennungsmotor hat nur in einem begrenzten Drehzahlbereich genug Kraft. Kleine Gänge geben viel Zugkraft beim Anfahren, große Gänge senken die Drehzahl bei hohem Tempo.
# Im Inneren
Die Zahnräder aller Vorwärtsgänge greifen ständig ineinander. Beim Schalten verbindet eine Schaltmuffe das gewünschte Zahnrad fest mit seiner Welle.
# Synchronisierung
Vorher müssen Zahnrad und Welle gleich schnell drehen. Das erledigen Synchronringe durch Reibung. Fehlen sie, brauchst du Zwischengas, sonst kratzt es.
? Was macht die Synchronisierung? | Sie gleicht die Drehzahlen an | Sie schmiert die Zahnräder | Sie misst das Tempo | Sie trennt den Motor vom Getriebe | Synchronringe bremsen oder beschleunigen durch Reibung.
? Was trennt beim Schalten Motor und Getriebe? | Die Kupplung | Das Differenzial | Die Schaltmuffe | Das Schwungrad | Dafür trittst du das linke Pedal.
? Wofür ist ein kleiner Gang gut? | Viel Zugkraft beim Anfahren | Niedrigen Verbrauch auf der Autobahn | Höchstgeschwindigkeit | Leises Rollen | Große Gänge senken dagegen die Drehzahl.
? Was hilft beim Zurückschalten ohne Synchronisierung? | Zwischengas | Handbremse | Fernlicht | Leerlauf im Stand | Es bringt die Zahnräder auf passende Drehzahl.
! Synchronringe
! Zwischengas

@ automatik | gearbox | Wandlerautomatik | ZF Stufenautomatgetriebe 8HP70.jpg | Automatikgetriebe, Hydrodynamischer Drehmomentwandler, Tiptronic
= Öl überträgt die Kraft beim Anfahren, Planetensätze bilden die Gänge.
# Der Drehmomentwandler
Er ersetzt die Kupplung. Das Pumpenrad schleudert Öl auf das Turbinenrad, ein Leitrad lenkt den Strom um. So fährt das Auto weich an und bekommt dabei sogar mehr Drehmoment.
# Wandlerüberbrückung
Der Wandler hat immer etwas Schlupf. Eine Kupplung verbindet deshalb nach dem Anfahren beide Seiten fest. Das spart Kraftstoff.
# Planetengetriebe
Mehrere Planetensätze werden über Lamellenkupplungen und Bremsen verschieden kombiniert. Das Foto zeigt das Achtganggetriebe 8HP von ZF im Schnitt.
# Tiptronic
Das ist kein eigenes Getriebe. Der Name gehört Porsche und steht für das Schalten von Hand bei einer Automatik. Eingeführt wurde er 1990.
? Was ersetzt bei der Wandlerautomatik die Kupplung? | Der Drehmomentwandler | Das Differenzial | Das Schwungrad | Der Turbolader | Er überträgt die Kraft beim Anfahren über Öl.
? Woraus bestehen die Gänge? | Aus Planetensätzen | Aus Riemen und Kegeln | Aus Ketten | Aus Elektromotoren | Kupplungen und Bremsen kombinieren sie.
? Was ist Tiptronic? | Ein Handschaltmodus für Automatikgetriebe | Ein Allradsystem | Ein Doppelkupplungsgetriebe | Eine Lenkhilfe | Die Marke gehört Porsche.
? Wozu dient die Wandlerüberbrückung? | Sie verhindert Schlupf und spart Kraftstoff | Sie legt den Rückwärtsgang ein | Sie kühlt das Getriebe | Sie sperrt die Hinterachse | Sie verbindet beide Seiten des Wandlers fest.
! Pumpenrad.{0,20}Turbinenrad und Leitrad
! Januar 1990
! Wandlerüberbrückung
! Tiptronic ist eine Marke der Porsche AG

@ dkg | gearbox | DSG und S tronic | VW DSG transmission DTMB.jpg | Doppelkupplungsgetriebe
= Zwei Kupplungen, zwei Teilgetriebe: Der nächste Gang liegt schon bereit.
# Das Prinzip
Ein Teilgetriebe trägt die geraden Gänge, das andere die ungeraden. Fährst du im dritten Gang, ist der vierte schon eingelegt. Zum Schalten öffnet die eine Kupplung, während die andere schließt. Die Zugkraft reißt kaum ab.
# Viele Namen
Volkswagen brachte das Direktschaltgetriebe (DSG) 2003 in die Großserie. Audi nennt es S tronic, Porsche PDK.
# Nass oder trocken
Nasskupplungen laufen im Ölbad und vertragen viel Drehmoment. Trockenkupplungen sind sparsamer, stecken aber nur in Autos mit weniger Drehmoment.
? Wie sind die Gänge aufgeteilt? | Gerade und ungerade auf zwei Teilgetriebe | Kleine vorn, große hinten | Alle doppelt | Zufällig je nach Fahrweise | So kann der nächste Gang schon eingelegt sein.
? Wann führte Volkswagen das DSG in Großserie ein? | 2003 | 1985 | 1994 | 2012 | Es war das erste Doppelkupplungsgetriebe in Großserie.
? Wie heißt es bei Audi? | S tronic | Tiptronic | PDK | xDrive | PDK ist der Name bei Porsche.
? Welchen Vorteil haben Nasskupplungen? | Sie vertragen mehr Drehmoment | Sie brauchen kein Öl | Sie sind immer leichter | Sie kommen ohne Elektronik aus | Das Ölbad führt die Wärme ab.
! geraden Gänge
! Jahr 2003 eingeführt
! S tronic
! PDK

@ frontantrieb | drive | Frontantrieb | 2008-04-19 Manual transaxle - oblique.jpg | Vorderradantrieb
= Motor und Antrieb sitzen vorn, das spart Platz und Gewicht.
# Warum so verbreitet?
Motor, Getriebe und Achsantrieb bilden vorn einen Block. Eine Kardanwelle nach hinten entfällt. Das schafft Platz im Innenraum und ist günstig zu bauen.
# Fahrverhalten
Vorn liegt viel Gewicht auf den angetriebenen Rädern. Am Limit schiebt das Auto eher über die Vorderräder nach außen, es untersteuert. Das ist gutmütig und leicht zu beherrschen.
# Grenzen
Die Vorderräder müssen lenken und antreiben. Bei viel Leistung verlieren sie beim Beschleunigen den Halt oder zerren an der Lenkung.
? Welches Bauteil entfällt beim reinen Frontantrieb? | Die Kardanwelle nach hinten | Das Getriebe | Die Lenkung | Das Differenzial | Der ganze Antrieb sitzt vorn.
? Was bedeutet Untersteuern? | Das Auto schiebt über die Vorderräder nach außen | Das Heck bricht aus | Die Lenkung blockiert | Ein Rad hebt vom Boden ab | Frontantriebler neigen am Limit dazu.
? Was müssen die Vorderräder gleichzeitig leisten? | Lenken und antreiben | Federn und kühlen | Nur bremsen | Nur tragen | Bei viel Leistung kommen sie an ihre Grenze.
? Welcher Vorteil spricht für Frontantrieb? | Mehr Platz im Innenraum | Bessere Traktion mit schwerem Anhänger | Kleinerer Wendekreis | Höhere Endgeschwindigkeit | Mit Anhänger verschlechtert sich die Traktion sogar.
! untersteuernd
! Anhängerbetrieb verschlechtern die Traktion

@ heckantrieb | drive | Heckantrieb | BMW 530d (E60) Schnittmodell (09).jpg | Hinterradantrieb
= Die Vorderräder lenken, die Hinterräder schieben.
# Aufbau
Beim klassischen Standardantrieb sitzt der Motor vorn. Eine Kardanwelle führt die Kraft zum Differenzial an der Hinterachse. Das Foto zeigt es am aufgeschnittenen BMW 5er.
# Fahrverhalten
Die Lenkung bleibt frei von Antriebskräften. Beim Beschleunigen verlagert sich das Gewicht nach hinten, genau auf die Antriebsräder. Zu viel Gas in der Kurve kann das Heck ausbrechen lassen, das Auto übersteuert.
# Winter
Mit Motor vorn und leerem Kofferraum liegt wenig Gewicht auf der Hinterachse. Auf Schnee fehlt dann die Traktion. Heck- und Mittelmotoren haben dieses Problem weniger.
? Was verbindet beim Standardantrieb Getriebe und Hinterachse? | Die Kardanwelle | Der Zahnriemen | Das Federbein | Die Nockenwelle | Sie läuft unter dem Auto nach hinten.
? Was ist Übersteuern? | Das Heck drängt nach außen | Das Auto schiebt geradeaus | Die Lenkung wird schwer | Der Motor überdreht | Zu viel Gas in der Kurve kann es auslösen.
? Warum hilft Heckantrieb beim Beschleunigen? | Das Gewicht verlagert sich auf die Antriebsräder | Die Vorderräder drehen mit | Der Motor wird kühler | Der Luftwiderstand sinkt | Mehr Last bedeutet mehr Grip.
? Warum ist er auf Schnee oft im Nachteil? | Wenig Gewicht auf der Hinterachse | Die Reifen sind schmaler | Der Motor läuft kälter | Das Getriebe friert ein | Das gilt vor allem mit Motor vorn und leerem Auto.
! Achslast auf der Antriebsachse in unbeladenem Zustand gering
! Traktion

@ differenzial | drive | Differenzial | Differentialgetriebe Hinterachse Porsche Cayenne.jpg | Differentialgetriebe, Torsen
= Es lässt die Räder einer Achse in Kurven verschieden schnell drehen.
# Warum nötig?
In der Kurve legt das äußere Rad einen längeren Weg zurück als das innere. Säßen beide fest auf einer Welle, würde ein Reifen rubbeln.
# Die Schwäche
Ein offenes Differenzial verteilt das Drehmoment gleich auf beide Räder. Steht ein Rad auf Eis, dreht es durch, und das andere bekommt auch kaum Kraft.
# Sperren
Ein Sperrdifferenzial begrenzt den Unterschied. Übliche Sperrwirkungen liegen bei 20 bis 40 %. Eine Differenzialsperre im Geländewagen verbindet beide Räder dagegen starr.
# Torsen
Der Name kommt vom englischen „torque sensing“. Schneckenräder verteilen die Kraft rein mechanisch zum Rad oder zur Achse mit mehr Grip.
? Wozu braucht ein Auto ein Differenzial? | Kurvenäußere Räder müssen schneller drehen | Um den Rückwärtsgang einzulegen | Um die Bremsen zu kühlen | Um das Lenkrad zurückzustellen | Sie legen den längeren Weg zurück.
? Was passiert beim offenen Differenzial, wenn ein Rad auf Eis steht? | Es dreht durch, das andere bekommt kaum Kraft | Beide Räder greifen voll | Der Motor geht aus | Das Auto lenkt von selbst | Das Drehmoment ist auf beiden Seiten gleich klein.
? Wie viel sperren übliche Sperrdifferenziale? | 20 bis 40 % | 1 bis 2 % | Genau 100 % | 80 bis 95 % | 100 % schafft nur eine Differenzialsperre.
? Wie verteilt ein Torsen-Differenzial die Kraft? | Mechanisch über Schneckenräder | Mit einer Magnetkupplung | Über Bremseingriffe | Mit Druckluft | Es braucht keine Elektronik.
! 20 % bis 40 %
! außenliegendes Rad einen längeren Weg
! Schnecken

@ quattro | drive | quattro | Audi quattro AWD system.jpeg | Audi quattro, Torsen
= Der Name, mit dem Audi den Allradantrieb in sportliche Autos brachte.
# Der Urquattro
1980 stellte Audi das Coupé quattro vor. Alle vier Räder wurden dauerhaft angetrieben. Mittleres und hinteres Differenzial ließen sich von Hand sperren.
# Torsen kommt dazu
Zum Modelljahr 1987 ersetzte ein selbstsperrendes Torsen-Differenzial das mittlere. Es schickt die Kraft ohne Zutun des Fahrers zur Achse mit mehr Grip.
# quattro ist nicht gleich quattro
Autos mit längs eingebautem Motor wie A4 oder A6 nutzen meist ein Mittendifferenzial. Bei quer eingebautem Motor wie im A3 oder TT schaltet eine Lamellenkupplung die Hinterachse zu.
? Wann kam der Audi quattro auf den Markt? | 1980 | 1968 | 1991 | 2000 | Gebaut wurde er bis 1991.
? Was ersetzte ab Modelljahr 1987 das von Hand gesperrte Mittendifferenzial? | Ein Torsen-Differenzial | Eine Visco-Kupplung im Tank | Ein Elektromotor | Ein zweites Getriebe | Es sperrt selbsttätig.
? Wie treibt der Urquattro seine Räder an? | Alle vier dauerhaft | Nur vorn, hinten bei Bedarf | Nur hinten | Je nach Gang wechselnd | Permanenter Allradantrieb war das Besondere.
? Wie arbeitet quattro in Autos mit quer eingebautem Motor? | Eine Lamellenkupplung schaltet hinten zu | Mit zwei Kardanwellen | Mit Kettenantrieb | Über den Anlasser | Beispiele sind A3 und TT.
! Audi quattro \\(1980
! Modelljahr 1987 mit einem Torsen-Mittel-Differenzial
! permanenten Vierradantrieb

@ xdrive | drive | xDrive und 4MATIC | BMW xDrive.jpg | XDrive, 4MATIC
= So nennen BMW und Mercedes ihren Allradantrieb.
# xDrive
BMW führte den Namen 2003 mit dem X3 ein. Die Hinterachse ist immer angetrieben. Eine elektronisch gesteuerte Lamellenkupplung schickt in Millisekunden Kraft nach vorn. Normal sind 40 % vorn und 60 % hinten.
# 4MATIC
Mercedes nutzt den Namen seit 1985, zuerst in der E-Klasse W 124. Damals schaltete sich der Allradantrieb automatisch zu.
# Fest verteilt
Spätere Modelle bekamen permanenten Allradantrieb mit fester Verteilung, zum Beispiel 45 % vorn und 55 % hinten.
? Mit welchem Modell führte BMW den Namen xDrive ein? | X3 | Z4 | M3 | 7er | Das war 2003.
? Wie verteilt xDrive die Kraft im Normalfall? | 40 % vorn, 60 % hinten | 60 % vorn, 40 % hinten | 100 % vorn | 10 % vorn, 90 % hinten | Bei Bedarf verschiebt sich das in Millisekunden.
? Welche Baureihe trug zuerst den Namen 4MATIC? | W 124 | W 203 | W 463 | W 177 | Mercedes stellte ihn 1985 vor.
? Was steuert bei xDrive die Kraft nach vorn? | Eine Lamellenkupplung | Ein Wasserpumpenrad | Ein Seilzug | Die Handbremse | Sie wird elektronisch geregelt.
! BMW X3 im Jahr 2003
! 40 bis 60 Prozent
! erstmals 1985
! 45:55

@ bremsen | chassis | Scheibenbremse | PCCB Brake Carrera GT.jpg | Scheibenbremse
= Bremsbeläge greifen eine Scheibe und machen aus Bewegung Wärme.
# So funktioniert sie
Der Bremssattel umgreift die Scheibe. Beim Bremsen drücken Kolben die Beläge von beiden Seiten dagegen. Die Reibung verzögert das Rad, dabei wird die Scheibe heiß.
# Innenbelüftet
Viele Scheiben haben innen Kühlkanäle. Sie geben Wärme schneller ab und halten starkes Bremsen länger durch.
# Fading
Werden Beläge zu heiß, lässt die Bremswirkung nach. Das nennt man Fading. Bergab hilft ein kleiner Gang, damit der Motor mitbremst.
# Carbon-Keramik
Diese Scheiben sind rund 40 % leichter als Metallscheiben, neigen weniger zu Fading und halten länger. Sie sind aber sehr teuer. Das Foto zeigt sie am Porsche Carrera GT.
? Was passiert mit der Bewegungsenergie beim Bremsen? | Sie wird zu Wärme | Sie wird zu Licht | Sie verschwindet | Sie fließt in den Tank | Darum müssen Bremsen gut gekühlt sein.
? Was ist Fading? | Nachlassende Bremswirkung durch Hitze | Ausbleichender Lack | Ein schleifender Gang | Reifenabrieb im Regen | Überhitzte Beläge greifen schlechter.
? Welchen Vorteil haben Carbon-Keramik-Scheiben? | Sie sind deutlich leichter | Sie sind billiger | Sie brauchen keine Beläge | Sie rosten schneller ein | Rund 40 % weniger Gewicht als Metallscheiben.
? Wozu dienen Kanäle in der Bremsscheibe? | Zur Kühlung | Zur Schmierung | Zum Auswuchten | Als Verschleißanzeige | Solche Scheiben heißen innenbelüftet.
! 40 Prozent leichter
! Fading
! innenbelüftet

@ fahrwerk | chassis | Radaufhängung | Double wishbone suspension.jpg | Doppelquerlenkerachse, MacPherson-Federbein
= Sie führt das Rad, damit der Reifen möglichst satt auf der Straße steht.
# Feder und Dämpfer
Die Feder trägt das Auto und schluckt Stöße. Der Stoßdämpfer beruhigt das Nachschwingen. Ohne ihn würde das Auto lange weiterhüpfen.
# MacPherson-Federbein
Feder und Dämpfer bilden eine Einheit, die das Rad mitführt. Der obere Querlenker entfällt. Das spart Platz und Geld. Earle S. MacPherson erhielt darauf 1949 ein Patent.
# Doppelquerlenker
Zwei Lenker übereinander führen das Rad genauer. Beim Einfedern bleibt der Reifen besser ausgerichtet. Darum findest du die Bauart oft bei Sportwagen. Das Foto zeigt eine solche Achse.
? Wozu dient der Stoßdämpfer? | Er bremst das Nachschwingen | Er trägt das Gewicht | Er lenkt das Rad | Er kühlt die Bremse | Das Gewicht trägt die Feder.
? Was fehlt beim MacPherson-Federbein? | Der obere Querlenker | Die Feder | Der Stoßdämpfer | Das Radlager | Der Dämpfer übernimmt dessen Aufgabe.
? Welchen Vorteil haben Doppelquerlenker? | Sie führen das Rad genauer | Sie sind am billigsten | Sie brauchen keine Feder | Sie sparen am meisten Platz | Darum sind sie bei Sportwagen beliebt.
? Von wem stammt das bekannteste Federbein? | Earle S. MacPherson | Alfred Büchi | Rudolf Diesel | Felix Wankel | Das Patent stammt von 1949.
! Earle S. MacPherson.{0,60}1949
! Querlenker

@ bauformen | engine | Reihe, V und Boxer | Ford FE engine cutaway.jpg | V-Motor, Reihenmotor, Boxermotor
= Wie die Zylinder angeordnet sind, bestimmt Platzbedarf und Laufruhe.
# Reihenmotor
Alle Zylinder stehen hintereinander. Er ist einfach gebaut, wird mit vielen Zylindern aber lang. Der Reihensechszylinder läuft besonders ruhig, BMW ist dafür bekannt.
# V-Motor
Zwei Zylinderreihen stehen schräg zueinander und teilen sich eine Kurbelwelle. Dadurch ist er kurz. Das Foto zeigt einen V8 von Ford im Schnitt.
# VR6
Volkswagen stellte die Reihen mit nur 15° sehr eng. So reicht ein gemeinsamer Zylinderkopf, und sechs Zylinder passen quer in einen Golf.
# Boxer
Die Zylinder liegen sich flach gegenüber. Gegenüberliegende Kolben bewegen sich gleichzeitig nach außen und gleichen ihre Kräfte aus. Der Schwerpunkt liegt tief. Du findest ihn bei Porsche und Subaru.
? Welcher Winkel ist typisch für den VR6 von Volkswagen? | 15° | 60° | 90° | 180° | Darum genügt ein Zylinderkopf.
? Welcher Motor hat einen besonders tiefen Schwerpunkt? | Der Boxer | Der Reihensechszylinder | Der VR6 | Der Reihendreizylinder | Seine Zylinder liegen flach.
? Welchen Vorteil hat ein V-Motor gegenüber einem Reihenmotor? | Er baut kürzer | Er braucht nur einen Zylinder | Er hat keine Kurbelwelle | Er läuft ohne Öl | Die Zylinder verteilen sich auf zwei Bänke.
? Welche Marken bauen Boxermotoren in Autos? | Porsche und Subaru | Ford und Volvo | Audi und Volvo | Fiat und Honda | Der Elfer und der Impreza sind bekannte Beispiele.
! VR6-Motor \\(Bankwinkel 15°\\)
! Subaru
! Boxer

@ diesel | engine | Benziner und Diesel | Glowplug.jpg | Dieselmotor, Ottomotor
= Der Benziner zündet mit einem Funken, der Diesel durch heiße Luft.
# Benziner
Kraftstoff und Luft werden gemischt und verdichtet. Dann zündet eine Zündkerze. Er dreht hoch und reagiert schnell.
# Diesel
Er verdichtet nur Luft, und zwar viel stärker. Sie wird so heiß, dass sich der eingespritzte Diesel von selbst entzündet. Zündkerzen braucht er nicht.
# Warum sparsamer?
Das hohe Verdichtungsverhältnis macht den Diesel effizienter. Dafür entstehen mehr Ruß und Stickoxide, die aufwendig gereinigt werden müssen.
# Glühkerzen
Bei Kälte reicht die Verdichtungswärme allein oft nicht. Glühkerzen heizen den Brennraum vor. Das Foto zeigt die Kontrollleuchte dafür.
? Wie zündet ein Dieselmotor? | Durch heiß verdichtete Luft | Durch eine Zündkerze | Durch das Abgas | Durch Reibung am Kolben | Deshalb spricht man von Selbstzündung.
? Wozu dienen Glühkerzen? | Sie heizen den Brennraum beim Kaltstart | Sie zünden jeden Arbeitstakt | Sie beleuchten den Motorraum | Sie verbrennen den Ruß im Filter | Der Diesel hat keine Zündkerzen.
? Warum ist der Diesel effizienter? | Er verdichtet stärker | Er dreht höher | Er hat weniger Zylinder | Er braucht keine Luft | Ein hohes Verdichtungsverhältnis nutzt den Kraftstoff besser.
? Was verdichtet ein Diesel zunächst? | Nur Luft | Fertiges Gemisch | Nur Diesel | Abgas und Wasser | Der Kraftstoff kommt erst danach dazu.
! Selbstzündung
! Glühkerzen
! höheren Verdichtungsverhältnis
"""


def lessons():
    result = []
    for block in re.split(r"(?m)^@ ", TEXT.strip())[1:]:
        head, *lines = block.strip().split("\n")
        id, category, title, photo, articles = (x.strip() for x in head.split("|"))
        lesson = dict(id=id, category=category, title=title, photo=photo, articles=[a.strip() for a in articles.split(",")],
                      sections=[], questions=[], checks=[])
        for line in filter(None, lines):
            mark, text = line[0], line[2:].strip()
            if mark == "=":
                lesson["summary"] = text
            elif mark == "#":
                lesson["sections"].append(dict(heading=text, text=""))
            elif mark == "?":
                prompt, right, a, b, c, why = (x.strip() for x in text.split("|"))
                lesson["questions"].append(dict(prompt=prompt, answer=right, wrong=[a, b, c], explanation=why))
            elif mark == "!":
                lesson["checks"].append(text.replace("\\\\", "\\"))
            else:
                lesson["sections"][-1]["text"] = line.strip()
        result.append(lesson)
    return result
