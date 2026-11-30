#!/usr/bin/env python3
"""Brief-Gate: prüft ein Briefing gegen Register und Specs, bevor es an eine Sitzung geht.

Aufruf:  python3 tools/brief_gate.py <briefing.md> [--domains HUD,Figuren]
Schritt 1 (dieses Skript, mechanisch): erkennt die Bereiche, prüft V-Verweise und Dateipfade,
          schreibt ein Prüfpaket GATE/<name>.pack.md mit allen gültigen Register-Einträgen und Specs.
Schritt 2 (frischer Prüf-Agent ohne WS0-Verlauf, Prompt tools/BRIEF_GATE_PROMPT.md): liest das Paket,
          urteilt PASS oder BLOCK und schreibt GATE/<name>.verdict.json.
Ein Briefing geht nur mit Exit 0 hier und PASS dort raus.
Exit: 0 = mechanisch ok, 2 = Blocker (fehlende/überholte V-Verweise, fehlende oder überholte Dateien).
"""
import json, os, re, sys

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GATE = os.path.join(BASE, 'GATE')
SPEC_LIMIT = 60000  # Zeichen je Spec im Paket


def load(p):
    with open(os.path.join(BASE, p), encoding='utf-8') as f:
        return f.read()


def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    brief_path = os.path.abspath(args[0])
    forced = []
    if '--domains' in args:
        forced = [d.strip() for d in args[args.index('--domains') + 1].split(',') if d.strip()]
    brief = open(brief_path, encoding='utf-8').read()
    low = ' ' + brief.lower() + ' '

    reg = json.loads(load('decisions.json'))['entries']
    by_id = {e['id']: e for e in reg}
    # Einträge ab V-1612 stehen nur in DECISIONS.md (build_decisions.py kennt sie nicht): Zeilen aus der Tabelle ergänzen
    for m in re.finditer(r'^\| (V-\d{3,4}) \|[^|]*\|[^|]*\|[^|]*\| (?:\*\*([A-Z]+)\*\*)?[^|]*\| ([^|]*)', load('DECISIONS.md'), re.M):   # Status auch „**DONE**/offen“ oder nur „offen“
        by_id.setdefault(m.group(1), {'id': m.group(1), 'verdict': m.group(2) or 'OFFEN', 'text': m.group(3)})
    for m in re.finditer(r'^\| (V-\d{3,4}) \| [^|]*\| ([^|]*)', load('DECISIONS.md'), re.M):   # V-2361: kurze Zeilen (V-2290 ff., nur Datum + Text)
        by_id.setdefault(m.group(1), {'id': m.group(1), 'verdict': 'OFFEN', 'text': m.group(2)})
    domains = json.loads(load('tools/brief_domains.json'))['domains']

    hits = {d: sum(len(re.findall(r'(?<![\wäöüß])' + re.escape(k.strip()) + r'(?![\wäöüß])', low)) for k in cfg['keywords'])
            for d, cfg in domains.items()}
    top = max(hits.values() or [0])
    # höchstens zwei Hauptbereiche, und nur wenn sie deutlich vorkommen
    chosen = forced or [d for d, n in sorted(hits.items(), key=lambda x: -x[1]) if n >= max(3, top * 0.4)][:2]

    blockers, notes = [], []
    # V-Verweise: existieren sie, sind sie überholt oder ein FAIL?
    for vid in sorted(set(re.findall(r'V-\d{3,4}', brief))):
        e = by_id.get(vid)
        if not e:
            blockers.append(f'{vid}: nicht im Register (decisions.json)')
        elif e.get('superseded_by'):
            blockers.append(f'{vid}: überholt durch {", ".join(e["superseded_by"])}')
        elif e.get('verdict') == 'FAIL':
            notes.append(f'{vid}: ist ein FAIL ({e["text"][:90]}) – nur als Warnung zitieren')
    # Dateipfade im Briefing: vorhanden und nicht als ÜBERHOLT markiert?
    for p in sorted(set(re.findall(r'(?:replies|CANON_3D|CHARACTERS_R1|tools)/[\w./-]+\.(?:md|json|py|js)', brief))):
        fp = os.path.join(BASE, p)
        if not os.path.exists(fp):
            blockers.append(f'{p}: Datei fehlt')
        elif 'ÜBERHOLT' in open(fp, encoding='utf-8', errors='ignore').read(400):
            blockers.append(f'{p}: als ÜBERHOLT markiert')
    # V-1022: Empfänger-Fähigkeit. Claude Design generiert keine Bilder und sucht keine Referenzen im Netz (replies/RECEIVER_CAPABILITIES_R1.md)
    rcv = '\n'.join(low.split('\n')[:3] + [l for l in low.split('\n') if 'empfänger' in l])  # Empfänger = Kopf bzw. Empfänger-Zeile, nicht jede Erwähnung
    if re.search(r'claude design', rcv) and re.search(r'style-frames?|endqualität|moodboard|style frames?', low) and not re.search(r'nur code|three\.js-bühne|aus gelieferten bildern', low):
        blockers.append('Empfänger Claude Design: Auftrag verlangt gerenderte Bilder bzw. Moodboard – Claude Design kann keine Bilder generieren (V-1022, RECEIVER_CAPABILITIES_R1)')

    # V-2361: Aufträge an Stationen verlangen den Pflichtblock FÜR GEORG (replies/RUECKMELDUNG_FUER_GEORG_R1.md)
    if re.search(r'\b(wsa|ws1|wsb|wsv|wsr|claude design)\b', rcv) and 'rueckmeldung_fuer_georg' not in low:
        blockers.append('Rückmeldung für Georg fehlt: Auftrag muss replies/RUECKMELDUNG_FUER_GEORG_R1.md nennen und den Block FÜR GEORG verlangen (V-2361)')
    # V-2454: Aufträge an Stationen nennen ihren Pfad im SOP-Baum (KFB_SOP_PFADE_R1.md)
    if re.search(r'\b(wsa|ws1|wsb|wsv|wsr|claude design|art direction|astra)\b', rcv) and not re.search(r'^\s*\**pfad\b', low, re.M):
        blockers.append('PFAD fehlt: Auftrag braucht eine Zeile „PFAD: Stamm › Ast › Unterast“ (KFB_SOP_PFADE_R1.md, V-2454)')

    # Prüfpaket
    areas = {a for d in chosen for a in domains[d]['areas']}
    active = [e for e in reg if e.get('area') in areas and not e.get('superseded_by')]
    specs = []
    for d in chosen:
        for s in domains[d]['specs']:
            if s not in specs:
                specs.append(s)
    os.makedirs(GATE, exist_ok=True)
    name = os.path.splitext(os.path.basename(brief_path))[0]
    out = [f'# Prüfpaket · {name}', f'Bereiche: {", ".join(chosen) or "keine erkannt"}',
           f'Register-Einträge (gültig, Gebiete {", ".join(sorted(areas))}): {len(active)}', '',
           '## Briefing', brief, '', '## Mechanische Befunde']
    out += [f'- BLOCKER {b}' for b in blockers] + [f'- Hinweis {n}' for n in notes] or ['- keine']
    out += ['', '## Gültige Register-Einträge']
    for e in active:
        out.append(f'- {e["id"]} ({e.get("date", "")}, {e.get("area", "")}, {e.get("verdict", "")}): {e["text"]}')
    for s in specs:
        fp = os.path.join(BASE, s)
        out += ['', f'## Spec · {s}']
        if not os.path.exists(fp):
            out.append('(fehlt)')
            continue
        t = load(s)
        out.append(t[:SPEC_LIMIT] + ('\n… (gekürzt)' if len(t) > SPEC_LIMIT else ''))
    pack = os.path.join(GATE, name + '.pack.md')
    with open(pack, 'w', encoding='utf-8') as f:
        f.write('\n'.join(out))

    print(f'Bereiche: {", ".join(chosen) or "keine"} · Einträge: {len(active)} · Specs: {len(specs)}')
    for b in blockers:
        print('BLOCKER', b)
    for n in notes:
        print('Hinweis', n)
    print('Paket:', pack)
    if not chosen:
        print('BLOCKER kein Bereich erkannt – mit --domains angeben')
        sys.exit(2)
    sys.exit(2 if blockers else 0)


if __name__ == '__main__':
    main()
