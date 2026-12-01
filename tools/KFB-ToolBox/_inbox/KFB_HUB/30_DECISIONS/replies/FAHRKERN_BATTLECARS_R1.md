# Fahrkern, Battle Cars und Garage R1 · Kickoff ↔ offene Welt (V-2470, Plan)

PFAD: Stamm › 11b Fahren und Cockpit + 11 Spielschleife, Kampf, Waffen + 6 VFX/Zerstörung + 1 HUD + 3 Szene und Welt

## FÜR GEORG
- **Ziel:** Ein Fahrkern für Kickoff, Rennen und offene Welt. Man bleibt nirgends hängen und kann an Banden und Hauswänden hochfahren wie an der gerundeten Kickoff-Bande. Hinter dem Wagen brechen Voxel weg; so entsteht ein Parcours.
- **Battle Cars statt Fahrer auf dem Dach:** FrizzleBob sitzt nur auf offenen Fahrzeugen sichtbar oben (Badewanne, Cabrio, Speed Racer). Die Dieselpunk-Wagen sind geschlossen und tragen Geschütz- und Lasertürme. Die Türme nutzen die vorhandenen Waffenarten, Effekte und Sounds.
- **Chill & Fun:** Perks und kleine Umbauten (robuster, aber träger; mehr Grip; mehr Boost), Wunschfarbe, Aufkleber und Anbauteile. Kein kompetitives Balancing. Das Hochleveln ist satirisch gemeint.
- **Später:** Koop- und Versus-Matches mit Freunden, wie für den Dungeon-Crawler skizziert.
- **Für dich:** deine Geschützturm-Modelle in den Dropbox-Ordner legen (Hub b650). Sonst nichts.

## Leitlinien (aus dem Benchmark und deinen Vorgaben)
1. **Ein Fahrkern, Regeln je Modus.** Welt, Rennen und Soccer unterscheiden sich über Einstellungen und Mutatoren, nicht über eigene Physik (WSA-Plan P1–P4, von WS0 bestätigt in b644).
2. **Nie hängen bleiben.** Kanten tragen gerundete Kollisionshüllen wie die Kickoff-Bande (SDF). Ab einem Tempo richtet eine Fahrhilfe den Wagen an der Wand aus, sodass er an Hauswänden entlang und hoch fahren kann.
3. **Standard-Arena plus Kulisse.** Soccer behält eine feste Spielfeldgeometrie, Stadt, Berg, Unterwasser und Industrie sind nur Kulisse. Abweichende Geometrie gibt es nur in Spezial-Arenen. Das ist die Lehre, die Psyonix 2017 gezogen hat.
4. **Game Feel vor neuen Modi.** Jedes Ereignis bekommt Klang, Effekt und kurze Inszenierung: leichter Kontakt, harter Schuss, Bande, Fahrzeugkollision, Zerlegen mit echten Bauteilen, Respawn, Tor, Parade, Boost, MVP. Tor-Inszenierungen und Player Anthems laufen über Bubble FM.
5. **Bestand vor Neubau.** Waffen haben schon Halterung, Mündung und Schussrichtung (src/data/combat/k10/*.weapon.json). Boost-Abrechnung und Regeneration (patchBoost), HyperNorm-Sender, Zerstörung (destruction=global-r0) und die Fähigkeiten für Rumble-artige Power-ups sind vorhanden.
6. **Wenige Fahrzeugfamilien:** zuerst den gemeinsamen Körper an die sichtbaren Modelle angleichen, dann höchstens drei Familien (kompakt, flach und lang, hoch und schwer).

## Stufen und Owner
| Stufe | Inhalt | Owner | Stand |
| --- | --- | --- | --- |
| A | Fahrzeuge, R52-Audio/HUD, Fahrkern P1 (Kontextband und Wandfahr-Test) | WSA Kickoff | b644 läuft |
| B | Anker an allen Wagen: Aufkleberplätze **und** Anbauplätze (Dach, Haube, Seiten) mit Mündungsrichtung; 14 Marken-Wagen neutral | WSB | b645 (ergänzt) |
| C | Fahrkern in der offenen Welt: gerundete Kollisionshüllen an Banden und Fassaden, Wandfahr-Hilfe, Zerstörung hinter dem Wagen als Parcours | WSA Kickoff (Kern), WSA Patch (Zerstörung), WS0 integriert | nach A (b649) |
| D | Battle Cars: Türme aus Georgs Modellen auf Anbauplätzen, Waffenarten zugeordnet, Perks und Umbauten als kleine Werte-Tabelle | WSB (Türme), WSA Kickoff (P3/P4) | nach B |
| E | Garage: Farbe (Lackmaske), Aufkleber, Anbauteile (Turbinen, Ansaugschacht), Boost-Spur, Motorklang, Tor-Inszenierung | WSA Kickoff, Claude Design (Garage-UI) | b646 vorbereitet |
| F | Kickoff-Spielgefühl nach Benchmark: zehn Spielsituationen vergleichen, Free Play und Training, Mutatoren als KFB-Regelkarten, Rumble mit vorhandenen Fähigkeiten | WSA Kickoff | nach A |
| G | Strecken aus Stunt Rally 3 (road.xml-Splines): zuerst „Des5 LowJumps“ in unseren Strecken-Baukasten übertragen und gegen die Patch-Strecken als Maßstab fahren | WSB (Track-Design) mit Konverter im Strecken-Skin | nach b641 |
| H | Koop und Versus mit Freunden | offen | später |

## Quelle
WSA-Recherche „Racer Tracks & Rocket League Benchmark R1“ (docs/kickoff/RACER_TRACKS_AND_ROCKET_LEAGUE_BENCHMARK_R1.md @47b8f1f5), WSA-Plan docs/kickoff/arena-r54/WS0_SHARED_DRIVE_AND_MEDIA_R1.md, Georg 01.12.
