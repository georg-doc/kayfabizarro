# Übergänge zwischen Animationen · Mentalmodell R1 (WS0, 26.11.2026, Georg)

**Georg 26.11.:** „Baut endlich saubere Transitions zwischen den Animationen. Es ist unerträglich, dass hier die ganze Zeit so rumgezuckt wird und eine Animation sinnlos an die andere gereiht wird. Übergänge von Pose zu Pose gehören zum Animationskonzept; das darf im Spiel gar nicht erst auftreten. Recherchiert, wie andere Games das machen.“

**Gilt für:** jede Figur mit Skelett (FB, KayKit, Mixamo-Familie, NPCs, Boss, Kicker-Bots) und jeden Wechsel: Leerlauf-Stufen, Gang-Leiter, Gesten, Kampf, Eigenleben. Ein Weg für alle, keine Lösung je Modul.

## 1 · Warum es heute zuckt (Ursachen)
1. **Harte oder zu kurze Wechsel:** Ein Clip endet, der nächste startet in einer ganz anderen Pose. Ein kurzes Überblenden mischt zwei sehr verschiedene Posen, und die Arme schlagen durch.
2. **Schichten, die je Bild an- und ausgehen:** Korrekturen mit Schwelle (Armraum `unterarm`), Gesichts-Einschübe und Additiv-Gesten ohne Rampe. Jede Schwelle, die zwischen zwei Bildern kippt, ist ein Zucker.
3. **Einstieg am falschen Bild:** Ein neuer Clip startet immer bei Bild 0, auch wenn ein späteres Bild viel näher an der aktuellen Pose liegt.
4. **Wurzel und Richtung springen:** Hüftdrehung oder Blickrichtung im neuen Clip, ohne dass der Körper mitgenommen wird.

## 2 · Wie andere Spiele das lösen
- **Überblenden mit Takt (Cross-Fade, Sync-Marken):** Beim Gehen und Laufen werden Clips nur an gleichen Schrittphasen gemischt (Fußaufsatz-Marken). Das ist Standard in jeder Engine.
- **Inertialisierung (Gears of War 4, David Bollo, GDC 2018; Unreal: Inertialization-Knoten):** Sofort auf den Zielclip wechseln, aber den Unterschied zur alten Pose samt Geschwindigkeit je Knochen mitnehmen und über 0,2–0,5 s weich (Polynom fünften Grades) auf null abklingen lassen. Es wird nur ein Clip ausgewertet. Es gibt kein Durchschlagen, keinen Ruck und kein Fußrutschen, weil die Bewegung stetig bleibt. Eine verwandte einfache Form ist „Dead Blending“ (Daniel Holden).
- **Drehscheiben-Posen (Hub Poses) und Übergangs-Clips:** Viele Clips beginnen und enden in derselben Ruhepose, die Zustandsmaschine wechselt nur dort oder spielt einen kurzen Übergangs-Clip.
- **Posenabstand zur Auswahl (Kern von Motion Matching, Ubisoft):** Der nächste Clip und sein Einstiegsbild werden danach gewählt, was der aktuellen Pose am nächsten ist. Volles Motion Matching brauchen wir nicht; die Abstandsregel schon.
- **Schichten mit Rampen:** Additiv- und Masken-Schichten ändern ihr Gewicht nur über weiche Rampen, nie hart.

## 3 · KFB-Übergangs-Grammatik (verbindlich)
1. **Ein Weg:** Jeder Clip-Wechsel läuft über eine Funktion im gemeinsamen Figuren-Laufzeitkern, `uebergang(von, nach, art)`. Kein Modul ruft das Überblenden selbst auf.
2. **Standard ist Inertialisierung:** Je Knochen (Quaternion) und für die Wurzel die Abweichung und die Winkelgeschwindigkeit beim Wechsel mitnehmen und abklingen lassen. Die Dauer richtet sich nach dem Posenabstand: kurz bei ähnlicher Pose, länger bei großem Abstand (Startwerte 0,25–0,6 s, an Belegen messen).
3. **Fortbewegung:** Wechsel nur an gleicher Schrittphase (Sync-Marken aus den Fußkontakten), dazu Inertialisierung.
4. **Einstieg nach Posenabstand:** Der Zielclip startet an dem Bild, das der aktuellen Pose am nächsten ist (Arme, Wirbelsäule, Kopf gewichtet). Ausstiege nur an markierten Ausstiegsfenstern (Clip-Ende oder `ausstieg`-Marken), außer eine Eingabe bricht ab; dann gilt sofort Inertialisierung.
5. **Drehscheiben-Pose:** Die entspannte Ruhehaltung (`kfb_fb_ruhe_r1`, von WSB) ist die gemeinsame Ruhe-Pose. Leerlauf-Clips beginnen und enden nahe daran. Ist der Abstand zu groß, kommt ein Übergangs-Clip oder eine längere Abklingzeit dazwischen.
6. **Keine Schwellen je Bild:** Korrekturen sind gebacken oder laufen stetig (kontinuierliche Funktion, keine An/Aus-Schwelle). Additiv-Schichten und Gesichts-Einschübe ändern ihr Gewicht nur über Rampen (mindestens 0,3 s).
7. **Wurzel:** Hüft- und Blickdrehungen des neuen Clips werden über die Inertialisierung der Wurzel mitgenommen; die Figur dreht sich nicht sprunghaft.

## 4 · Prüfung (Zuck-Detektor, Pflicht vor jeder Hub-Karte mit Bewegung)
- In einem vollen Lauf (z. B. zwei Runden Leerlauf-Leiter) wird je Knochen die Winkelbeschleunigung gemessen, besonders rund um jeden Wechsel.
- Grenze: keine Spitze über dem Wert, den ein sauberer Clip in sich selbst erreicht (Grenze aus dem Bestand messen).
- Ergebnis als Liste der Wechsel mit Spitzenwert und Knochen, dazu das Video. FAIL blockiert die Karte.
- Dazu der eigene Blick Bild für Bild um jeden Wechsel (V-2319: gegen das Ziel prüfen, nicht gegen die Vorrunde).

## 5 · Entspannte Armhaltung (gehört dazu)
- Arme hängen durch die Schwerkraft, Schultern locker, Ellbogen leicht gebeugt, Unterarme folgen der Bauchrundung, Hände ruhen seitlich vorn, Handflächen zum Körper. Nichts steht ab, nichts steckt im Körper.
- Vorbilder: rundliche Cartoon-Figuren im Stand und der Bestand von KayKit (Character Animations, Rig_Medium/Rig_Large, Idle-Varianten). Das studiert WSB zuerst (V-2319, FB-Grundhaltung R1).

## 6 · Reihenfolge
1. WSB: entspannte Ruhehaltung für FB (und KayKit-Körper, falls nötig) aus Mentalmodell und KayKit-Studium.
2. WS0: `uebergang()` mit Inertialisierung, Sync-Marken, Einstieg nach Posenabstand, Rampen für Schichten. Armraum-Schwellen im Leerlauf aus. Zuck-Detektor als Test.
3. Leerlauf-Leiter auf dieser Grundlage neu belegen; danach Gang-Leiter, Gesten, Kampf, Eigenleben.

**Quellen:** David Bollo, „Inertialization: High-Performance Animation Transitions in Gears of War“, GDC 2018 (gdcvault.com/play/1025165) · Bollo, „High Performance Animation in Gears of War 4“, SIGGRAPH 2017 · Unreal Engine Inertialization-Knoten (Animation Blueprint Blend Nodes) · Daniel Holden, „Dead Blending“ (theorangeduck.com) · KayKit Character Animations (kaylousberg.itch.io/kaykit-character-animations).
