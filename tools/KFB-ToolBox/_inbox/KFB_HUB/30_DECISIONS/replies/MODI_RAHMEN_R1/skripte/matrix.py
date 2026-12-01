# Matrix-Kontaktbogen MODI_RAHMEN_R1: Zeilen = Spiele, Spalten = a Laden, b Start, c Config, d HUD, e Rückweg, g God-Mode
import os
from PIL import Image, ImageDraw, ImageFont
O = os.path.expanduser('~/Dropbox/CLAUDE/KFB_HUB/30_DECISIONS/replies/MODI_RAHMEN_R1')
S, Z = O + '/aufnahmen_stamm/', O + '/aufnahmen_zweige/'
COLS = ['a · Laden / Übergang', 'b · Start / Auswahl', 'c · Config / Regeln', 'd · HUD', 'e · Rückweg', 'g · God-Mode / Dev']
ROWS = [
  ('Offene Welt (Stamm)', [S+'slice_a_laden_07_28s.jpg|Samtvorhang + Ladezeile + Balken', S+'slice_a_laden_11_37s.jpg|Kuppel-Auftakt (kein Startmenü)', S+'kiesel_c_settings_01_Game.jpg|Settings Kiesel (6 Reiter)', S+'slice_d_hud_welt.jpg|Washi-HUD (Slice)', S+'slice_c_esc.jpg|Esc-Pause (Washi)', S+'dev_g_buehnepanel_j.jpg|Bühne (J) + Licht-Tafel']),
  ('Dungeon R4 (Infinite Rooms)', [S+'kiesel_dungeon_a1_rein.jpg|Portal-Tunnel ~7 s', S+'kiesel_dungeon_a0_luke.jpg|Luke: „betreten“ (Taste I)', 'T:nur Schalter im Link: dungeondeck, dungeonseed, dungeongroesse', S+'kiesel_dungeon_d_hud_drin.jpg|Welt-HUD im Raum', S+'kiesel_dungeon_e1_raus.jpg|„Zurück zur Luke“ ~7 s', 'T:dungeonqualitaet, Sprungziel dungeon:luke, raumSpringen (debug)']),
  ('Kicker (Stamm)', [S+'kiesel_kicker_a_0.jpg|Sprung = Teleport, kein Übergang', None, None, S+'kiesel_kicker_d_hud.jpg|Welt-HUD, Bots spielen', None, 'T:Sprungziel buehne:kicker, kickerseed']),
  ('Kicker DocCheck (Zweig)', ['T:Ladebild mit Spinner und Sprüchen: im Code, kein Bild im Bestand', 'T:Titelmenü (allein, Raum): im Code, kein Bild', 'T:Settings, Steuerung, Credits: im Code, kein Bild', 'T:Spielstand, Uhr, Radio: im Code, kein Bild', 'T:Pause „Leave the match“, Abpfiff „Back to the room“; Welt: fehlt', None]),
  ('Kickoff (Zweig)', [Z+'kickoff_a_countdown_ready.jpg|„Loading stadium…“ + Countdown', Z+'kickoff_b_startseite_web.jpg|Startseite web (statisch)', 'T:Lobby „Match settings“ + Arena-Einstellungen: im Code, kein Bild', Z+'kickoff_d_hud_match.jpg|eigenes DOM-HUD', 'T:Esc → Lobby, Ergebnis „Rematch“; Rückweg in die Welt: fehlt', 'T:„God Mode“-Werkstatt (Wagengröße, Kamera, FOV): im Code']),
  ('Aquarium DocCheck', [Z+'aqua_dc_01_tuer.jpg|Codewort-Tür, Laden dahinter ~5–6 s', Z+'aqua_dc_02_startbild.jpg|Startbild „Escape Now!“', Z+'aqua_dc_21_einstellungen.jpg|Zahnrad: chill/normal/hard, Ton …', Z+'aqua_dc_07_becken.jpg|eigenes DOM-HUD', Z+'aqua_dc_20_game_over_menu.jpg|Game Over → Menü', 'T:Ente (Taste G) mit Feature-Schaltern: im Code']),
  ('Aquarium (Fortsetzung)', [Z+'aqua_dc_06_flexa_intro.jpg|Flexa-Intro', Z+'aqua_dc_04_fischwahl.jpg|Fischwahl', None, Z+'aqua_b_auswahl_handy.jpg|Handy quer (J3)', Z+'aqua_dc_10_ride_exit_knopf.jpg|„Exit Now“ im Ride; Welt: fehlt', None]),
  ('Mensch / Buchmaschine', [Z+'buchmaschine_intro_r6_uebersicht.jpg|Buch-Intro R6 (Film, abgenommen)', 'T:Panel „Hilfe, ich bin ein Mensch“, Opener überspringen: im Code', None, 'T:eigenes Washi-Panel, Spiel-HUD aus (hud=0)', 'T:„Zurück“ im Panel; Rückweg in die Welt: fehlt', 'T:irPreset / irInstance im Link']),
  ('Racer Rally (Zweig)', [None, Z+'rally_b_startaufstellung.jpg|Start per I, Countdown', None, Z+'rally_e_platzierung.jpg|Washi-HUD lite + Platzierung', 'T:nach der Platzierung frei in die Welt (im Code)', 'T:Speed-Parcours nur über God-Sprungziel buehne:speed']),
  ('Schach / Boxen (Zweige)', [None, 'T:Schach: Bereich im Bühnen-Panel (J)', None, Z+'boxen_r1_bilder.jpg|Boxen: Bots kämpfen, kein HUD', None, 'T:Schach im Bühnen-Panel; Boxen nur Schalter boxing=r0']),
  ('Bausteine (abgenommen / Entwurf)', [S+'intro_a_laden_04_13s.jpg|Puppentheater R7 (intro=r1, abgenommen)', Z+'r12_kickoff_start_lobby.jpg|Kiesel-Lobby „Choose your car“ (R10)', Z+'r10_praesentation_garage.jpg|R10 Präsentationsbaustein', Z+'r10_kickoff_match.jpg|R10 Modus-Tabelle: Kickoff', Z+'portal_r2_gutter.jpg|Portal R2 Gutter Space', S+'dev_g_dev_welt.jpg|„Console: missing“ (debug)']),
]
W, H, CAP, P, LW = 360, 203, 26, 6, 210
F = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 15)
FB = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 17)
FT = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 26)
im = Image.new('RGB', (LW + len(COLS) * (W + P) + P, 90 + len(ROWS) * (H + CAP + P)), (245, 240, 230))
d = ImageDraw.Draw(im)
d.text((P, 10), 'MODI_RAHMEN_R1 · Was es heute gibt (echte Aufnahmen, Stamm 02fd2bb3 + Zweige, 01.12.2026)', fill=(40, 30, 20), font=FT)
for j, c in enumerate(COLS): d.text((LW + P + j * (W + P), 58), c, fill=(40, 30, 20), font=FB)
for i, (name, cells) in enumerate(ROWS):
    y = 90 + i * (H + CAP + P)
    d.multiline_text((P, y + 80), name.replace(' (', '\n('), fill=(40, 30, 20), font=FB)
    for j, c in enumerate(cells):
        x = LW + P + j * (W + P)
        if not c:
            d.rectangle([x, y, x + W, y + H], fill=(215, 205, 192)); d.text((x + W // 2 - 22, y + H // 2 - 10), 'fehlt', fill=(140, 40, 30), font=FB); continue
        if c.startswith('T:'):
            import textwrap
            d.rectangle([x, y, x + W, y + H], fill=(232, 224, 205), outline=(190, 175, 150)); d.text((x + 10, y + 10), 'kein Bild', fill=(120, 100, 70), font=F)
            d.multiline_text((x + 10, y + 50), textwrap.fill(c[2:], 34), fill=(40, 30, 20), font=FB, spacing=6); continue
        p, cap = c.split('|')
        b = Image.open(p).convert('RGB'); b.thumbnail((W, H)); im.paste(b, (x + (W - b.width) // 2, y + (H - b.height) // 2))
        d.text((x + 2, y + H + 4), cap, fill=(40, 30, 20), font=F)
im.save(O + '/KONTAKTBOGEN_MODI_RAHMEN_R1.jpg', quality=84)
print(im.size)
