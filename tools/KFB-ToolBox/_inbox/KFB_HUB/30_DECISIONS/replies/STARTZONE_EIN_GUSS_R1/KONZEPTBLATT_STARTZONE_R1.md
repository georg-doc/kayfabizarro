# Konzeptblatt · Startzone aus einem Guss R1 · Umbelegung des Starts mit Freiflächen · Umgebungs-Sitzung · 02.12.2026 (V-2532)

Vorlage: `replies/KONZEPTBLATT_KFB_PLACE_R1.md` (vier Ebenen, Einbettung V-753, Konzeptfelder). Brief: `replies/BRIEF_WS0_STARTZONE_EIN_GUSS_R1.md`.

**In einem Satz:** Der Start ist ein Platz in derselben Welt wie draußen: Der Hub-Platz und seine Wege bleiben frei. Ab dem Straßenring wächst der normale Bewuchs der Kaskade (Wald R1b, Hersteller-Nachbarn) bis an den Platz heran. Jedes Diorama steht mit Kiesel, Steinchen und Knet-Kügelchen in der Farbe der Bodenbänder auf dem Boden und ist so hell wie die Kit-Teile daneben.

## 0 · Erstes Beispiel: die Bühne Whispering Arches (WS0 02.12., Georg: „totaler Fremdkörper“)
Ein Diorama gilt erst als eingebaut, wenn es so integriert ist (SOP Ast 3, V-2543). An der Bühne zuerst gezeigt:
| Stück | Wie | Bestand |
|---|---|---|
| Helligkeit | Albedo-Kurve: Haus 66 → 125, Samtvorhang 73 → 100; Knete bleibt (Profil stage/prop) | `dioramalight=r1` |
| Fuß | Bühne als Fuß-Ellipse (5,4 m) im Rand-WFC: Felsen und Steine nah am Haus, Kies und Kügelchen in Bandphase außen; Kontaktlinie vorn an der Bühnenkante (R1b) | Rand-WFC V-1954, `kontaktSaum` |
| Gelände | ebener Platz 12 m + Saum 14 m (unverändert); im Kreis gilt jetzt die Freiflächen-Karte statt Sperrkreis | LOCI, Belegung |
| Waldrand | Die Bühne steht 108 m vom Hub im Waldring (62–125 m): Wald ringsum, das Haus in einer Lichtung, der Vorplatz offen | Wald R1b, Waldmasse `zusatz` |
| Weg | die Ostnordost-Ausfahrt läuft als Weg (6 m, Straßenmaterial des Hubs) bis 9 m vor die Bühnenkante | Starthub `band` |

## 1 · Was sich ändert (zwei Schalter, beide aus)
| Schalter | Wirkung | Bestand, auf dem er aufsetzt |
|---|---|---|
| `dioramalight=r1` | Ein Helligkeits-Standard für alle Meshy-Dioramen. Die Albedo wird entlichtet: eine Kurve auf die Helligkeit, Farbton und Sättigung bleiben, Metall kommt auf 0 (es gibt kein Umgebungsbild, Metall rendert schwarz). Spiel-Knete kommt auf alle Dioramen, die noch keine haben. Die Werte stehen als Daten je Diorama in `src/data/look/kfb-diorama-licht.r1.json`. | V-355 (Look-Vertrag, Entlichten), `applyClay` (kfb-clay v1.1), Diorama-Lader `world/dioramen`, Bühne `archesBuehne`, Turm in `Starthub.jsx` |
| `startenv=r1` | Der Bewuchs wächst auch im Startbereich, die Freiflächen bleiben frei. Am Fuß jedes Dioramas sitzen Materialcodes und eine Kontaktrunde. | Kaskade `place=r3` und Worker (Wald R1b, Hersteller-Nachbarn, Kügelchen in Bandphase V-1189/V-1201), `kontaktSaum` (V-2259), Belegung (`occupancy` `locus`) |

Ohne Schalter bleibt das Spiel bitgleich. Es gibt kein neues Modell und keine neuen Lichter.

## 2 · Die vier Ebenen im Start
1. **Zone:**
   - Der Hub-Kreis (Platz 42 m + Saum 16 m) bleibt eben, der Platz innerhalb des Straßenrings ist Negativraum (Fokusplatz).
   - Die Landmarke ist der Blob-Corp-Turm. Er ist und bleibt das höchste Objekt im Startblick. Bäume stehen erst hinter dem Ring, also hinter Turm und Kolosseum, und rahmen sie als Kulisse.
2. **Gruppe:** Bewuchs nur nach der Kaskade, ohne eigene Regeln. Waldgruppen, Lichtungen, Büsche und Felsen kommen aus derselben Tabelle wie draußen. Damit gilt auch die Hersteller-Nachbarschaft: gleicher Hersteller 1,0, fremder 0,35.
3. **Mikro (Fuß):**
   - Materialcodes laufen tangential um den Fuß (V-753 Schritt 5, nie radial, nie als Kranz). Sie belegen 40–50 % des Umfangs, Lücken ≥ 25 %, in Gruppen.
   - Knet-Kügelchen in der Phase der Farbbänder, hell als Standard (V-1189/V-1201). Dazu Kiesel und Steinchen aus dem leichten Steinkit (dieselben Kacheln wie in der Kaskade).
   - Kontaktrunde an der Basis aus `kontaktSaum` (V-2259); bei der Bühne an der Bühnenkante (COL_boden, R1b).
4. **Ränder:** Am Ring wird der Bewuchs nur ausgedünnt, nicht abgeschnitten: Die Kaskade setzt selbst ihren Saum zu Freiflächen. Der Boden bleibt der Sprenkel des Geländes.
5. **Waldrand (Georg V-2539):** Um den Start liegt ein Waldring, 62 bis 125 m von der Hub-Mitte. Er ist zusätzliche Waldmasse für Wald R1b: Gruppen, Lichtungen und Vorposten kommen aus derselben Regel. Der Innenrand wellt sich, damit er nicht als Kreis liest, und steigt über 10 m weich an. Zum offenen Platz bleibt ein Streifen mit Steinen, Gras und Blumen.
6. **Straßen der Strecken-Welt:** Das vorhandene Straßennetz (`strassennetz=r1`, Track-Core) ist nicht mitgeschaltet. Mit dem Netz rechnete der Verteiler am Start nur eine Zelle pro Minute statt 29 (bekannter Lade-Hänger, V-1911). Der Anschluss der Hub-Ausfahrten an das Netz bleibt offen, bis der Hänger behoben ist. Neue Straßen werden nicht gebaut.

## 3 · Freiflächen (bleiben frei)
| Fläche | Form |
|---|---|
| Hub-Platz | ganzer Kreis innerhalb des Straßenrings (Inkreis des Sechsecks) |
| Ringstraße und drei Ausfahrten | Straßenband + 3 m Bankett je Seite, Ausfahrten bis zu ihrem Ende |
| Kolosseum-Tor, Blob-Corp-Turm, Garage, Lorekeeper | liegen im Hub-Platz (frei); zusätzlich je 4 m Vorfeld zur Hub-Mitte |
| Platz links vom Turm (Karten-Arena, V-2202) | Kreis 16 m um 50 m bei −130° (Nordwesten, zwischen Turm und Westausfahrt). **Annahme:** Im Code gibt es dafür noch keinen Ort; WS0 korrigiert die Lage, wenn die Arena einen bekommt. |
| Bühne mit Vorplatz | Bühnen-Platz (12 m) plus Vorplatz-Fächer 30 m zur Hub-Mitte (± 25°) und ein 8 m breiter Weg zum Hub |
| Blick vom Startpunkt | Turm und Kolosseum liegen im Hub-Platz, der Blick dorthin ist damit frei; dahinter steht Bewuchs nur hinter dem Ring |
| Alien-Zonen | bleiben 230 m um den Start frei (Umgebung R1c, unverändert) |
| Echo-Tafeln (HyperNorm R1d, V-2539) | an den Plätzen der bisherigen Slop-Tafeln des Startplans (`startPlan`): deren Freiradius bleibt, `startenv` belegt sie nicht |

## 4 · Konzeptfelder
| Feld | Startzone R1 |
|---|---|
| `focal` | Blob-Corp-Turm (höchstes Objekt, dunkle Silhouette vor hellem Himmel) und Kolosseum-Tor (hellstes, buntestes Bild). Leserichtung: FB → Kolosseum links → Turm rechts → Wald dahinter. |
| `space` | Vorn der freie Hub-Platz (Ruhe), Mitte Dioramen mit Fuß, hinten der Waldsaum ab dem Ring (Struktur). Ruhe/Struktur/Bedeutung 60/30/10. |
| `palette_roles` | Boden-Grundton des Bioms (COLOR_HARMONY_R1); Dioramen in ihren eigenen Farben, nur heller (Farben bleiben). Kügelchen in der Bandphase. |
| `color_script` | Ein Licht-Rig (V-355/V-385), Mittag. Verboten: zweite Lampe, eigenes Tone-Mapping, Neonflächen. |
| `form_dna` | Gerade Bauten gegen runde Kronen und Kügelchen (D-Form-Kontrast). |
| `life_anchor` | Wind in den Kronen um den Platz; Fluff an den Bäumen nach Kaskade. |
| `material_codes` | Kügelchen in Bandphase, Kiesel und Steinchen am Fuß jedes Dioramas, Kontaktrunde. |
| `story_beat` | Ankunft in einer bewohnten Welt: Der Platz ist gebaut, die Natur reicht bis an seinen Rand. |
| `cameras` | `test/lib/beleg.mjs`: Startblick, Kolosseum, Turm, Garage, Bühne aus der Annäherung, Nahbild Fuß je Diorama, Video Start → Bühne. |
| `reference` | Prüfbühne `PROOF_STAGE_R1` (Studio-Licht), Kit-Requisiten im selben Bild (KayKit, Garage), Joyride J17 als Gesamtmaßstab. |

## 5 · Prüfung
- Vorher/nachher mit derselben Kamera aus dem Spiel.
- Helligkeit der Fassade je Diorama über eine Maske, gegen die Kit-Teile im selben Licht.
- Blinder Kritiker nach `tools/CRITIC_BLIND_PROMPT.md` auf den Vorher/nachher-Bildern, danach erst die Bildkarte.
