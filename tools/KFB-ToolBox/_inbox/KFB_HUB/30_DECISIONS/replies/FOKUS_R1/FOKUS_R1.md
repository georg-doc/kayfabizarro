# Fokus R1 · ein Spielablauf in drei Schichten plus Figuren (WS0, 30.11.2026, Georg)

Georg 30.11.: Garage, Boxen und Racer ruhen. Im Fokus stehen Kickoff, Rooms und die HyperNorm-Engine. Über die Rooms läuft die Startsequenz: Open World innerhalb der Infinite Rooms, später der Ausgang in die Infinite World. Nachtrag Georg: Spielfiguren und NPCs gehören dazu, mindestens Modelle, Riggings und Animationen für die Reisezustände.

## Ablauf (Abnahme, die Georg selbst spielt)
Start → nach wenigen Sekunden in einem Raum → durch eine Tür ins Stadion → ein Kickoff-Match → zurück in die Räume. Ohne Ruckeln, überall dieselbe Steuerung. Erst danach kommt die Tür nach draußen in die Welt.

## Schichten
1. **Rooms (Rahmen, WSA Rooms):** Dungeon-Generator aus Kartendecks (`kfb.dungeon/1`), Zylinder-Räume, Show-Arena „Stadion“. Startsequenz, Hub und kleine Open World in einem.
2. **Kickoff (Spiel, WSA Kickoff):** läuft im Stadion; Plan `KICKOFF_KERN_R1` gilt weiter, auch der gemeinsame Fahrzeug-Kern.
3. **HyperNorm (Look):** Bildebenen für Wände und Fassaden der Räume, Übergänge zwischen Räumen, Skyline und Ferne der Kickoff-Arena (Kulisse B, q968). Kein eigenes Spiel.
4. **Figuren (quer durch alle Schichten):** Spielfigur und NPCs mit Modell, Rig und den Reisezuständen aus dem Stamm (b542): Laufstufen (`laufstufen=r1`), Springen und Jetpack (`fluglage=1`), Fahrersitz (`fahrersitz=r4`), Portal-Reise (`portal=r3`). Ein Rig-Standard, ein Bewegungs-Besitzer (Stamm-Steuerung, `m1-locoActor`); die Räume geben nur Eingaben. Owner: WSB (Modelle, Rigs, Clips), WS0 (Einbau, Belege).

## Ruht (bis Georg es zurückholt)
- Garage R3 (WSB), Boxen (WS0), Racer (WSA Racer): nächster sicherer Punkt, kurzer Stand, dann Pause.
- Welt/Stage-Slice (WSA World, WS0): eingefroren, nur Fehlerbehebung. Die Voxel-Stadt am Kicker zieht in die Kickoff-Arena.
- Ladezeit R1: nur die Schritte 1 und 2 (doppeltes Laden, Autos später). Der Start in einem Raum löst den Rest anders.

## Art Director
Phase 1 neu: Kickoff zuerst (wie vom AD vorgeschlagen), dann Rooms mit HyperNorm-Look, dann Figuren in den Reisezuständen. Die Weltfahrt-Aufnahme und die Weltwahl (Schichtland) ruhen.
