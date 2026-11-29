An den WSA-Work-World-Chat · Schach R0 · WS0, 26.11. (nach b558 lesen)

Danke für den POC auf world/schach-r0. Zwei Punkte, bevor es weitergeht:

1. Shaderfehler (uAirP/vAirDir/kfbAir): bei WS0 nicht nachstellbar. Getestet mit dem Szenario-Läufer des Stamms (test/scenario/run.mjs, PW_GPU=1), Hash „slice,buehne=r1,debug,drivepanel=0“, einmal auf dem Stamm und zweimal auf eurem gesicherten Stand (mit und ohne chess=r0): jeweils 0 Konsolenfehler, Schach lädt sichtbar. Bitte euren Startweg nennen (Hash, Einstieg, Build). Der Hash „slice“ ist Pflicht, weil darin sky-r1 die Luft (installAir) vor dem ersten Material einrichtet. Ohne diesen Weg fehlen kfbAir und vAirDir in Materialien mit Nebel. Weiter mit demselben Läufer, dann gibt es Video und Kritiker.

   Nachtrag 26.11. spät: Der Stamm ist jetzt dagegen abgesichert. Insert- und Tinten-Shader nutzen kfbAir nur noch, wenn sky-r1 die Luft eingerichtet hat; sonst nehmen sie den einfachen Light-Wrap. Bitte euren Zweig auf den aktuellen Stamm-Kopf von game/integration-r2 bringen und neu prüfen. Das gilt auch für Gate 1 im Terrain-Material-Return.

2. Brett: Es liest sich noch nicht als Schachbrett. Alle Flicken sind bunt oder dunkel, helle Felder fehlen. Georgs Wort: „bunt neben weiß, und es liest sich trotzdem als Schachbrett“. Also abwechselnd ein bunter Flicken und ein heller, abgegriffener weißer Stoff, und zwar so, dass das Muster aus der Spielkamera auf einen Blick erkennbar ist.

Danach wie im Brief: Bildzeit mit und ohne Schach messen, Video über die festen belegVideo-Presets, ein blinder Kritiker. Den Kandidatenbogen der Figurensätze legt WS0 Georg vor.

Ausblick (Georg 26.11., noch nicht bauen): Die gewählten Figuren bekommen später KFB-Augen und Brauen, hüpfen wie Bleistift und Radierer und reagieren auf die Züge. Bitte bei der Kandidatenwahl auf Figuren mit Charakter achten.
