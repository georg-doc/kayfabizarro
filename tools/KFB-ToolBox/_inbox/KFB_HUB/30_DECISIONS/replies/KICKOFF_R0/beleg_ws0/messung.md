# Kickoff R0 · WS0-Browserbeleg · 26.11.2026

**Stand: blockiert. Kein Browserlauf, kein Video.** Grund: 18 von 23 Medien fehlen an den freigegebenen Orten.

- Worktree `~/kfb-ws0/kickoff-wt` (detached 9dcccba8), node_modules per Symlink auf kfb-mvp. Dort sind schon Vite 8.3.4 und Three 0.186.1, also dieselben Versionen wie im WSA-Bericht.
- Code-Kompilierung mit Scratch-Config ohne Medienprüfung: OK (Rolldown, 728 ms, stadium-Chunk 964 kB). Ihr Code ist unverändert.
- Echter Build: bricht in ihrer Medienprüfung ab mit `Required Kickoff media missing: ball/ball_albedo.jpg`.
- Gefunden und geprüft (5/23, sha256 OK), liegen in `~/kfb-ws0/kickoff-media/`:
  - cars/dragster.glb ← kfb-mirror …/crimson_flame_dragster_browser.v3.glb
  - cars/rust-runner.glb ← kfb-mirror …/rust_runner_browser.v3.glb
  - hud/boost.webp ← 70_HUD/washi_r1/pap_tempo.webp
  - hud/fuji.webp ← 70_HUD/washi_r1/pap_fuji.webp
  - hud/goal.webp ← 70_HUD/washi_r1/pap_feld0.webp
- Es fehlen 18 Dateien, alle aus dem Patch-Donor `game/public/`: ball/ (3), pitch/ (4 inkl. CREDITS-pitch.md), stadium/ (11: crowd, lawn_a/b/n, sky.jpg, sky_1k.hdr, stadium.glb, trees*.json/webp).
- Laut WSA-Bericht liegen sie in ihrem Arbeitsstand `work/kfb-kickoff-r0/.media`. Der Ordner ist auf diesem Mac vorhanden, aber das Kopieren von dort wurde von der Rechteprüfung abgelehnt, weil er außerhalb des freigegebenen Suchbereichs liegt.
