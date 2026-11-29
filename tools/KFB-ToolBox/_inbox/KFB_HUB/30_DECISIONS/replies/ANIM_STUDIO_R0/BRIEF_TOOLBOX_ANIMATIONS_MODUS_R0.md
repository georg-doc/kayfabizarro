# Brief an den ToolBox-Chat · Animations-Modus R0: Clips ansehen, Arme und Hände per Griff korrigieren, Korrekturschicht je Clip und Figur (WS0, 27.11.2026, Georg)

**Tier 0 (Prime Directive, V-2194):** erst Mentalmodell, dann messen, dann use what works. Georg 27.11.: Haltungen und Übergänge lassen sich nicht über Zahlen und Prüfregeln „hinkorrigieren“. Georg will selbst sehen und mit der Hand korrigieren können. Der Animations-Modus wird ein Modus der bestehenden ToolBox, mit ihrem Inline-3D-Editor und dem Figuren-SSOT, keine neue Site.

```
ABSICHT  Georg wählt einen Clip und eine Figur, scrubbt die Timeline, greift an einer Stelle Arm, Hand oder Kopf und dreht ihn zurecht; daraus entsteht eine korrigierte Variante des Clips für genau diese Figur bzw. dieses Rig, ohne den Original-Clip zu verändern.
GENRE    Animations-Werkzeug wie Mixamo-Vorschau plus Pose-Korrektur (Timeline, Keyframe-Griffe, additive Korrekturschicht), im ToolBox-Look.
OWNER    der ToolBox-Chat (bestehende ToolBox), als neuer Modus „Animation“; Daten im Figuren-SSOT.
ZIEL     Figuren-SSOT (src/data/characters/*.character.json, Rig-Familien Rig_Medium/Rig_Large/Mixamo/CUSTOM) · Clip-Bibliothek: KayKit Rig_Medium/Large, WSB-Katalog UAL1/2 (assets/private assets/wsb-ual-r1, kfb_motion_catalog.ual.r1.json, inventar_leerlauf_r3.json), Mixamo-Familie · Übergangs-Modell replies/ANIMATION_UEBERGAENGE_R1.md.
FERTIG   Georg korrigiert an FB in Idle_B eine Armhaltung an zwei Timeline-Punkten, speichert, und die Variante läuft im Spiel bildgleich zur ToolBox-Vorschau (WS0 prüft); Tests ohne DOM für Korrektur-Format und Interpolation; keine Konsolenfehler.
GRENZEN  Original-Clips bleiben unverändert; Korrekturen nur als eigene Schicht, keine automatische „Reparatur“ nach Messwerten.
         Kein neuer Figuren- oder Clip-Bestand, keine Downloads ohne Georgs Ja; private Assets nie öffentlich.
         Kein Einbau ins Spiel durch den ToolBox-Chat; den Laufzeit-Anschluss macht WS0.
```

**DETAIL**
0. **Absicht spiegeln:** zuerst Absicht und Genre als einen Satz an WS0.
1. **Bibliothek:** alle verfügbaren Clips in Gruppen (Leerlauf, Gesten, Fortbewegung, Kampf, Freizeit), Filter nach Familie und Rig, Vorschau an der gewählten Figur.
2. **Timeline:** abspielen, anhalten, Bild für Bild, Schleife, Geschwindigkeit.
3. **Griffe:** an der angehaltenen Stelle Oberarm, Unterarm, Hand, Kopf und Wirbelsäule drehen (Rotations-Gizmo, kein freies Verschieben der Knochenlänge). Ein Klick setzt einen Korrektur-Schlüssel.
4. **Korrekturschicht:** gespeichert als Daten `kfb.clip-korrektur/1` je Clip × Figur bzw. Rig: Knochen, Zeit, Rotations-Versatz (Quaternion), Ein- und Ausblend-Breite. Zwischen den Schlüsseln wird weich interpoliert (Slerp mit Ein- und Ausklang), außerhalb klingt die Korrektur zum Original aus.
5. **Varianten:** Liste der Varianten je Clip (z. B. „Idle_B · FB“, „Trommeln · Ork · Rig_Large“). Eine Variante kann an anderen Figuren angesehen und für sie kopiert und angepasst werden.
6. **Diagnose-Ansicht (für später, nur vorsehen):** Handgelenk-Achsen sichtbar machen, um die nach oben bzw. außen verdrehten Handgelenke bei Rig_Large zu untersuchen. Vermutete Ursache ist die Grundausrichtung beim Retarget, nicht der einzelne Clip.
7. **Export:** Korrektur-JSON in den Figuren-SSOT (als Patch wie bei character.patch), dazu optional ein gebackener Clip für die Vorschau.
8. **Rückweg an WS0:** Stand, Format-Beschreibung mit Beispiel, Tests, ein kurzes Video der Bedienung, offene Punkte.
