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

@ chiptuning | tuning | Chiptuning | Tuning World Bodensee 2018, Friedrichshafen (OW1A0784).jpg | Chiptuning
= Andere Daten im Motorsteuergerät holen mehr Leistung aus demselben Motor.
# Was geändert wird
Im Steuergerät liegen Kennfelder. Sie legen fest, wie viel Kraftstoff eingespritzt wird, wann gezündet wird und wie viel Druck der Turbo aufbaut. Chiptuning ändert diese Werte. Bei Turbomotoren bringt das am meisten, weil sich der Ladedruck anheben lässt.
# Vom Löten zur Steckdose
Früher tauschten Tuner einen Chip aus, daher der Name. Heute werden die Daten meist über die Diagnosebuchse (OBD) überschrieben.
# Die Kehrseite
Motor, Getriebe und Kühlung werden stärker belastet. Die Herstellergarantie kann verloren gehen.
# Recht
Mehr Leistung muss ein Prüfer abnehmen, danach wird sie in die Papiere eingetragen. Ohne Eintragung erlischt die Betriebserlaubnis.
? Was wird beim Chiptuning verändert? | Die Kennfelder im Steuergerät | Die Zylinderzahl | Der Hubraum | Die Getriebeübersetzung | Sie steuern Einspritzung, Zündung und Ladedruck.
? Bei welchen Motoren bringt es am meisten? | Bei Turbomotoren | Bei Saugmotoren | Bei Motoren ohne Elektronik | Bei Zweitaktern | Dort lässt sich der Ladedruck anheben.
? Worüber werden die Daten heute meist überschrieben? | Über die Diagnosebuchse | Über das Autoradio | Über den Tankdeckel | Über die Zündkerzen | Früher musste ein Chip umgelötet werden.
? Was passiert ohne Eintragung der Mehrleistung? | Die Betriebserlaubnis erlischt | Nichts | Nur die Steuer steigt | Der Motor schaltet sich ab | Ein Prüfer muss die Änderung vorher abnehmen.
! Kennfeld
! Löten
! OBD
! Eintragung nach § 22 StVZO vor, erlischt die Betriebserlaubnis

@ tieferlegung | tuning | Tieferlegung | Ammortizzatore.jpg | Tieferlegung, Gewindefahrwerk
= Weniger Bodenfreiheit senkt den Schwerpunkt und verändert das Fahrverhalten.
# Warum tiefer?
Der Schwerpunkt wandert nach unten. Das Auto neigt sich in Kurven weniger. Vielen geht es aber vor allem um das Aussehen.
# Nur Federn
Kürzere und härtere Federn sind die einfachste Lösung. Ab etwa 40 bis 50 mm passen die Seriendämpfer nicht mehr dazu.
# Sportfahrwerk
Hier sind Federn und Dämpfer aufeinander abgestimmt.
# Gewindefahrwerk
Am Federbein sitzt ein Gewinde. Darüber lässt sich die Höhe verstellen, bei teuren Modellen auch die Dämpfung. Das Foto zeigt ein einstellbares Federbein.
? Was bewirkt eine Tieferlegung? | Der Schwerpunkt sinkt | Der Motor bekommt mehr Luft | Der Radstand wächst | Das Auto wird leichter | In Kurven neigt sich das Auto dadurch weniger.
? Was lässt sich beim Gewindefahrwerk einstellen? | Die Höhe | Der Ladedruck | Die Reifenbreite | Die Lenkübersetzung | Dafür sitzt am Federbein ein Gewinde.
? Welche Federn nutzt man zum Tieferlegen? | Kürzere und härtere | Längere und weichere | Längere und härtere | Dieselben, nur umgedreht | Härter, damit das Auto trotz weniger Weg nicht durchschlägt.
? Was braucht es ab etwa 40 bis 50 mm zusätzlich? | Passende Dämpfer | Einen größeren Tank | Einen anderen Motor | Zweite Scheinwerfer | Die Seriendämpfer sind für den kurzen Federweg nicht gemacht.
! Schwerpunkt
! 40–50 mm
! Kontermuttern
! kürzere Federn mit höherer Federrate

@ spoiler | tuning | Spoiler und Flügel | BMW M8 GTE spoiler.jpg | Spoiler (Fahrzeug)
= Sie lenken die Luft so, dass das Auto bei hohem Tempo besser am Boden bleibt.
# Das Problem
Eine Karosserie wirkt bei hohem Tempo ein wenig wie eine Tragfläche. Es entsteht Auftrieb, die Reifen verlieren an Halt.
# Spoiler
Er stört die Strömung und verringert den Auftrieb. Frontspoiler halten Luft vom Unterboden fern, Heckspoiler dienen meist als Abrisskante.
# Flügel
Ein Flügel wird oben und unten umströmt. Er erzeugt echten Abtrieb und drückt das Auto auf die Straße. Das Foto zeigt den Heckflügel des BMW M8 GTE.
# Der Preis
Mehr Abtrieb bedeutet meist auch mehr Luftwiderstand. Auf der Geraden kostet das Tempo.
? Was unterscheidet einen Flügel von einem Spoiler? | Luft strömt oben und unten vorbei | Er sitzt immer vorn | Er ist immer aus Stahl | Er lässt sich nie verstellen | Der Spoiler liegt an der Karosserie an.
? Was ist Abtrieb? | Eine Kraft, die das Auto auf die Straße drückt | Der Verlust von Öl | Das Ausrollen ohne Gas | Der Sog hinter einem Lkw | Er verbessert den Halt in schnellen Kurven.
? Welchen Nachteil hat viel Abtrieb meist? | Mehr Luftwiderstand | Weniger Halt in Kurven | Kürzere Bremsbeläge | Lauteres Getriebe | Auf der Geraden kostet das Tempo.
? Was bewirkt ein Frontspoiler? | Er verringert den Auftrieb vorn | Er kühlt den Innenraum | Er verstärkt die Lenkung | Er senkt das Gewicht | Weniger Auftrieb vorn heißt mehr Kontrolle beim Lenken.
! Oberseite des|Ober- als auch die Unterseite des Bauteils umströmt
! Abrisskante
! Abtrieb
! Erhöhung des Luftwiderstandes

@ motorwagen | history | Der erste Benz | Patent-Motorwagen Nr.1 Benz 2.jpg | Benz Patent-Motorwagen Nummer 1, Bertha Benz
= 1886 meldete Carl Benz ein dreirädriges Fahrzeug mit Verbrennungsmotor zum Patent an.
# Das Patent
Am 29. Januar 1886 reichte Benz sein „Fahrzeug mit Gasmotorenbetrieb“ ein, Patentnummer 37435. Der Tag gilt als Geburtsstunde des Autos.
# Die Technik
Ein liegender Einzylinder mit 954 cm³ leistete 0,75 PS. Damit fuhr der Wagen bis zu 16 km/h. Vorn hatte er nur ein Rad.
# Die erste Fernfahrt
Im August 1888 fuhr Bertha Benz mit ihren Söhnen von Mannheim nach Pforzheim. Sie bewies damit, dass der Motorwagen im Alltag taugt.
? Wann meldete Carl Benz seinen Motorwagen zum Patent an? | 1886 | 1866 | 1901 | 1914 | Es war der 29. Januar 1886.
? Wie viele Räder hatte der erste Benz? | Drei | Zwei | Vier | Sechs | Vorn saß nur ein Rad.
? Wie viel leistete sein Motor? | 0,75 PS | 7,5 PS | 25 PS | 75 PS | Das reichte für 16 km/h.
? Wer machte 1888 die erste Fernfahrt? | Bertha Benz | Gottlieb Daimler | Henry Ford | Ferdinand Porsche | Sie fuhr mit ihren Söhnen von Mannheim nach Pforzheim.
! 29. Januar 1886
! 0,75 PS
! 16 km/h
! 954 cm³
! 1888.{0,400}Pforzheim|Pforzheim.{0,400}1888

@ modell-t | history | Ford Modell T | Ford T, Bj. 1912 (2017-07-02 Sp).JPG | Ford Modell T
= Das Fließband machte das Auto für Millionen bezahlbar.
# Ein Auto für viele
Ford baute das Modell T von 1908 bis 1927, rund 15 Millionen Mal. Lange war es das meistverkaufte Auto der Welt.
# Das Fließband
Ab Januar 1914 kam das Auto zum Arbeiter statt umgekehrt. Die Fertigung wurde so viel schneller, dass der Preis deutlich sank.
# Jede Farbe, solange sie schwarz ist
Erst ab dem Modelljahr 1914 gab es nur noch Schwarz. Eine einzige Lackierstraße genügte, und der Lack war günstig und haltbar. Davor war Schwarz gar nicht lieferbar. Das Auto auf dem Foto stammt von 1912.
# Fahrleistung
20 PS reichten für 67 km/h.
? Was machte das Modell T so günstig? | Die Fertigung am Fließband | Ein Motor aus Holz | Der Verzicht auf Bremsen | Staatliche Zuschüsse | Die Umstellung kam im Januar 1914.
? Wie viele Modell T wurden etwa gebaut? | 15 Millionen | 150.000 | 1 Million | 50 Millionen | Zwischen 1908 und 1927.
? Warum gab es ab 1914 nur Schwarz? | Eine Lackierstraße genügte | Andere Farben waren verboten | Schwarz wog weniger | Die Käufer stimmten ab | Der Lack war außerdem günstig und langlebig.
? Wie schnell fuhr das Modell T? | 67 km/h | 25 km/h | 110 km/h | 160 km/h | Dafür reichten 20 PS.
! Zwischen 1908 und 1927.{0,60}15 Millionen
! 14. Januar 1914
! nur schwarze Karosserieteile
! vorher war schwarz nicht als lieferbare Farbe
! 67 km/h

@ kaefer | history | VW Käfer | VW Käfer Baujahr 1966.jpg | VW Käfer
= Über 21,5 Millionen Stück: Der Käfer löste das Modell T als meistverkauftes Auto ab.
# Der Auftrag
1934 bekam Ferdinand Porsche den Auftrag, einen günstigen Wagen für alle zu entwickeln. Die Nationalsozialisten warben damit unter dem Namen KdF-Wagen. Im Krieg baute das Werk aber vor allem Militärfahrzeuge.
# Neustart
Die Serienfertigung für zivile Käufer begann erst nach dem Krieg, unter britischer Verwaltung in Wolfsburg.
# Die Technik
Ein luftgekühlter Vierzylinder-Boxer sitzt im Heck und treibt die Hinterräder an.
# Das Ende
Im Sommer 2003 lief in Mexiko der letzte Käfer vom Band.
? Wo sitzt der Motor des Käfers? | Im Heck | Vorn quer | Vorn längs | Unter dem Fahrersitz | Er treibt die Hinterräder an.
? Welche Bauart hat der Motor? | Luftgekühlter Vierzylinder-Boxer | Reihensechszylinder | Wassergekühlter V4 | Zweizylinder-Diesel | Luftkühlung heißt: kein Kühlwasser, das einfrieren kann.
? Wann wurde der letzte Käfer gebaut? | 2003 | 1978 | 1989 | 2010 | Die letzten Käfer kamen aus Mexiko.
? Wer entwickelte den Käfer im Auftrag? | Ferdinand Porsche | Carl Benz | Felix Wankel | Enzo Ferrari | Der Auftrag stammt von 1934.
! 22. Juni 1934
! luftgekühltem Vierzylinder - Boxermotor und Heckantrieb
! über 21,5 Millionen
! Sommer 2003
! Mexiko
! britische

@ wankel | history | Wankelmotor | Wankel Rotationskolbenmotor (1).jpg | Wankelmotor
= Statt Kolben, die auf und ab gehen, dreht sich eine dreieckige Scheibe.
# So funktioniert er
Ein Läufer mit drei gewölbten Seiten dreht sich in einem ovalen Gehäuse. Zwischen Läufer und Wand entstehen drei Kammern. In jeder laufen Ansaugen, Verdichten, Zünden und Ausstoßen ab. Ventile braucht er nicht.
# Vorteile
Er ist klein und leicht und läuft fast ohne Vibrationen.
# Nachteile
Die Dichtleisten an den Ecken des Läufers sind stark belastet. Dazu kommt ein hoher Verbrauch.
# Berühmte Autos
NSU zeigte 1967 den Ro 80. Mazda baute den RX-7 von 1978 bis 2002 und gewann 1991 mit dem 787B die 24 Stunden von Le Mans.
? Was dreht sich im Wankelmotor? | Ein dreieckiger Läufer | Ein runder Kolben | Eine Kette aus Ventilen | Ein Turbinenrad | Seine drei Seiten bilden drei Kammern.
? Welches Bauteil gilt als Schwachstelle? | Die Dichtleisten | Der Zahnriemen | Die Ventile | Die Pleuelstangen | Ventile und Pleuel hat er gar nicht.
? Welche Marke gewann 1991 mit Wankelmotor in Le Mans? | Mazda | NSU | Porsche | Toyota | Der Siegerwagen war der 787B.
? Welches deutsche Auto bekam 1967 einen Wankelmotor? | NSU Ro 80 | Opel Kadett | BMW 2002 | Audi 100 | Vorgestellt wurde er auf der IAA in Frankfurt.
! 1967 wurde der NSU Ro 80
! gewann Mazda 1991 das 24-Stunden-Rennen von Le Mans
! Dichtleiste
! 1978 den Zweischeiben-KKM RX-7
! 2002 den letzten RX-7

@ formel-1 | motorsport | Formel 1 | 2015 Malaysian GP opening lap.jpg | Formel 1
= Die Königsklasse: einsitzige Rennwagen, die nur für diesen Zweck gebaut werden.
# Weltmeisterschaft
Seit 1950 wird um den Fahrertitel gefahren. Seit 1958 gibt es zusätzlich einen Titel für das beste Team, die Konstrukteurswertung.
# Der Name
„Formel“ meint das Regelwerk. Alle Autos müssen denselben technischen Vorgaben entsprechen.
# Der Antrieb
Seit 2014 fährt die Formel 1 mit V6-Turbomotoren mit 1,6 Litern Hubraum, unterstützt von einem Hybridsystem. Es gewinnt Energie zurück und gibt sie beim Beschleunigen wieder ab.
# Eine Serie
Mercedes gewann von 2014 bis 2021 acht Konstrukteurstitel in Folge.
? Seit wann gibt es die Fahrerweltmeisterschaft? | 1950 | 1923 | 1973 | 1984 | Der Titel für Konstrukteure kam 1958 dazu.
? Was bedeutet „Formel“ im Namen? | Das technische Regelwerk | Die Form der Autos | Eine Reifenmischung | Die Startreihenfolge | Alle Autos folgen denselben Vorgaben.
? Welcher Motor steckt seit 2014 in den Autos? | 1,6-Liter-V6-Turbo mit Hybrid | 3,0-Liter-V10-Sauger | 2,4-Liter-V8-Sauger | 4,0-Liter-Boxer | V10 und V8 fuhren in den Jahren davor.
? Wer gewann von 2014 bis 2021 jede Konstrukteurswertung? | Mercedes | Ferrari | McLaren | Williams | Das waren acht Titel in Folge.
! seit der Saison 1958
! 1950 wurde dann die Automobil-Weltmeisterschaft
! acht Konstrukteurstiteln in Folge von 2014 bis 2021
! 1,6-Liter-V6-Turbo-Hybrid
! 3,0-Liter-V10

@ le-mans | motorsport | 24 Stunden von Le Mans | 1966 24 Hours of Le Mans 2 (4770980771).jpg | 24-Stunden-Rennen von Le Mans
= Ein Tag und eine Nacht Vollgas: Es gewinnt, wer die weiteste Strecke schafft.
# Das Rennen
Seit 1923 fahren Teams auf dem Circuit des 24 Heures in Frankreich. Mehrere Fahrer wechseln sich ab. Ein Teil der gut 13 km langen Strecke ist sonst normale Straße.
# Die lange Gerade
Auf der Hunaudières-Geraden fuhren Autos vor 1990 über 400 km/h. Seitdem bremsen Schikanen das Tempo.
# Labor für Technik
2006 siegte mit dem Audi R10 TDI erstmals ein Diesel. 2012 folgte mit dem Audi R18 e-tron quattro der erste Hybrid. Mazda gewann 1991 mit einem Wankelmotor.
# Rekordsieger
Porsche ist mit 19 Siegen der erfolgreichste Hersteller. Das Foto zeigt einen Ford GT40 beim Rennen 1966.
? Welcher Hersteller hat Le Mans am häufigsten gewonnen? | Porsche | Ferrari | Audi | Ford | Es sind 19 Gesamtsiege.
? Mit welchem Antrieb siegte Audi 2006 erstmals? | Diesel | Hybrid | Wankel | Elektro | Der R10 TDI war der erste Diesel-Sieger.
? Wie lang ist eine Runde ungefähr? | Gut 13 km | 5 km | 21 km | 42 km | Teile davon sind normale Landstraße.
? Seit wann gibt es das Rennen? | 1923 | 1950 | 1984 | 1899 | Nur wenige Rennen sind älter.
! Porsche mit 19 Siegen
! 2006 gewann erstmals.{0,60}Audi R10 TDI
! Audi R18 e-tron quattro erstmals ein Fahrzeug mit Hybridantrieb
! seit 1923 jährlich
! über 400 km/h
! öffentlichen Landstraßen

@ gruppe-b | motorsport | Gruppe B | Stig Blomqvist - 2007 Race of Champions 4.jpg | Gruppe B
= Die wildeste Zeit des Rallyesports, beendet nach schweren Unfällen.
# Die Regeln
Ab 1982 genügten 200 straßentaugliche Autos für die Zulassung. Die Hersteller konnten nahezu reine Rennwagen bauen.
# Die Autos
Allrad, Turbo und bis zu 550 PS: Audi Sport quattro S1, Peugeot 205 Turbo 16, Lancia Delta S4 und Ford RS200. Das Foto zeigt den Sport quattro S1.
# Das Ende
1986 starben Zuschauer bei der Rallye Portugal. Bei der Rallye Korsika verunglückten Henri Toivonen und Sergio Cresto im Lancia tödlich. Nach der Saison wurden die Autos für die Rallye-WM verboten.
? Wie viele Straßenautos verlangte die Gruppe B? | 200 | 5.000 | 25 | 1.000 | So konnten die Hersteller fast reine Rennwagen bauen.
? Wann endete die Gruppe B in der Rallye-WM? | Nach der Saison 1986 | Nach der Saison 1979 | Nach der Saison 1994 | Nach der Saison 2002 | Auslöser waren mehrere schwere Unfälle.
? Welches Auto fuhr in der Gruppe B? | Peugeot 205 Turbo 16 | Subaru Impreza WRC | Mitsubishi Lancer Evo | VW Polo WRC | Die anderen kamen erst in späteren Klassen.
? Wie viel Leistung hatten die stärksten Autos etwa? | 550 PS | 150 PS | 250 PS | 1.500 PS | Meist verteilt auf alle vier Räder.
! seit 1982
! nur noch 200 straßentaugliche
! bis zu 550 PS
! für die Rallye-Weltmeisterschaft verboten
! Toivonen
! Zuschauer

@ nordschleife | motorsport | Nordschleife | Trazado Nordschleife.jpg | Nordschleife
= Über 20 Kilometer durch die Eifel: Die Rennstrecke, auf der Autos ihren Ruf erwerben.
# Zahlen
Die Runde ist 20,832 km lang und hat offiziell 73 Kurven. Eröffnet wurde sie 1927.
# Grüne Hölle
Den Namen verdankt sie dem Rennfahrer Jackie Stewart.
# Abschied der Formel 1
1976 verunglückte Weltmeister Niki Lauda hier schwer. Danach kehrte die Formel 1 nicht mehr auf die Nordschleife zurück.
# Rekord
Die schnellste Runde fuhr Timo Bernhard im Porsche: 5 Minuten und 19,5 Sekunden.
? Wie lang ist die Nordschleife? | Rund 20,8 km | Rund 5,1 km | Rund 13 km | Rund 32 km | Genau sind es 20,832 km.
? Wer gab ihr den Namen „Grüne Hölle“? | Jackie Stewart | Michael Schumacher | Niki Lauda | Walter Röhrl | Stewart war Formel-1-Weltmeister.
? Welcher Weltmeister verunglückte dort 1976 schwer? | Niki Lauda | Ayrton Senna | Alain Prost | Juan Manuel Fangio | Danach fuhr die Formel 1 dort nicht mehr.
? In welcher Region liegt sie? | In der Eifel | Im Schwarzwald | Im Harz | In den Alpen | Sie gehört zum Nürburgring.
! 20832 km lang, hat offiziell 73 Kurven
! Jackie Stewart
! Niki Lauda am 1. August 1976
! 5:19546 min \\( Timo Bernhard
! Eifel

@ dtm | motorsport | DTM | DTM Meisterauto 1992.jpg | Deutsche Tourenwagen-Masters
= Deutschlands bekannteste Tourenwagenserie, mit zwei Leben.
# Das erste Leben
Von 1984 bis 1996 fuhren Rennwagen, die ihren Straßenversionen ähnlich sahen. Das Foto zeigt einen Mercedes 190 E aus dem Jahr 1992.
# Das zweite Leben
Im Jahr 2000 startete die Serie neu, als Deutsche Tourenwagen-Masters.
# Heute
Seit 2021 fahren GT3-Autos, also Rennversionen von Sportwagen wie Porsche 911, Mercedes-AMG GT oder Lamborghini. Seit 2023 veranstaltet der ADAC die DTM.
? Welche Autos fahren seit 2021 in der DTM? | GT3-Autos | Formel-Rennwagen | Rallyeautos | Serienautos ohne Umbau | GT3 sind Rennversionen von Sportwagen.
? Wann startete die neue DTM? | 2000 | 1984 | 1996 | 2010 | Die erste Serie war Ende 1996 eingestellt worden.
? Wofür steht DTM seit dem Neustart? | Deutsche Tourenwagen-Masters | Deutsche Turbo-Meisterschaft | Deutscher Test-Marathon | Deutsche Team-Meile | Davor hieß es Deutsche Tourenwagen-Meisterschaft.
? Wer veranstaltet die DTM seit 2023? | Der ADAC | Der TÜV | Die FIA | Mercedes-Benz | Er übernahm die Serie von der bisherigen Dachorganisation.
! ursprüngliche DTM/ITC 1984–1996
! seit 2023 vom ADAC|2023 vom ADAC veranstaltet
! 2021 entsprechend dem neu geltenden GT3-Reglement
! Nachfolger der Ende 1996 eingestellten
! Mercedes 190E DTM von 1992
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
