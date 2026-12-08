#!/usr/bin/env python3
"""Gegenprobe (N-356): generated deck files against a reference ref (default origin/main).

Allowed differences are values only: card texts (and corrected index values).
Any added/removed key, changed key order, changed type other than null -> text,
or changed card count/list length is a structure difference and makes the run red.

    python3 tools/asset_registry/deck_compare.py [ref] [--json out.json] [--md out.md]
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import deck_source as ds  # noqa: E402


def show(root: Path, ref: str, rel: str) -> str | None:
    out = subprocess.run(["git", "show", f"{ref}:{rel}"], cwd=root, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    return out.stdout.decode("utf-8") if out.returncode == 0 else None


def walk(old, new, path: str, values: list, structure: list) -> None:
    if old is None and isinstance(new, str):
        values.append((path, old, new))
        return
    if type(old) is not type(new):
        structure.append(f"{path}: Typ {type(old).__name__} -> {type(new).__name__}")
        return
    if isinstance(old, dict):
        if list(old) != list(new):
            added = [k for k in new if k not in old]
            removed = [k for k in old if k not in new]
            structure.append(f"{path}: Schlüssel " + (f"+{added} " if added else "") + (f"-{removed} " if removed else "") + ("" if added or removed else "Reihenfolge"))
        for key in old:
            if key in new:
                walk(old[key], new[key], f"{path}.{key}", values, structure)
    elif isinstance(old, list):
        if len(old) != len(new):
            # Kartenliste und Deckliste sind Struktur; Längen von Analyse-Listen (hashtags, topCards, todos …) sind Inhalt
            if path in ("", ".cards", ".decks") or path.endswith(".cards"):
                structure.append(f"{path}: Länge {len(old)} -> {len(new)}")
            else:
                values.append((path, f"{len(old)} Einträge", f"{len(new)} Einträge"))
        for i, (a, b) in enumerate(zip(old, new)):
            walk(a, b, f"{path}[{i}]", values, structure)
    elif old != new:
        values.append((path, old, new))


def card_label(document: dict, index: int) -> str:
    card = document["cards"][index]
    num = card.get("cardNumber", card.get("num", index + 1))
    return f"{num}"


def compare(root: Path, ref: str) -> dict:
    report = {"ref": ref, "files": [], "structure": [], "formatOnly": [], "unchanged": 0}
    for rel, text in sorted(ds.build_outputs(root).items()):
        if not rel.endswith(".json"):
            continue
        old_text = show(root, ref, rel)
        if old_text is None:
            report["structure"].append(f"{rel}: auf {ref} nicht vorhanden")
            continue
        if old_text == text:
            report["unchanged"] += 1
            continue
        old, new = json.loads(old_text), json.loads(text)
        values, structure = [], []
        walk(old, new, "", values, structure)
        report["structure"] += [f"{rel}: {s}" for s in structure]
        if not values and not structure:
            report["formatOnly"].append(rel)
            continue
        cards: dict[str, list[str]] = {}
        other = []
        for path, _, _ in values:
            if path.startswith(".cards["):
                i = int(path[len(".cards["):path.index("]")])
                field = path.split("].", 1)[1] if "]." in path else "?"
                cards.setdefault(card_label(new, i), []).append(field)
            else:
                other.append(path)
        report["files"].append({"path": rel, "deckTitle": new.get("deckTitle") if isinstance(new, dict) else None,
                                "cards": cards, "otherValues": other, "valueCount": len(values)})
    return report


def markdown(report: dict) -> str:
    files = report["files"]
    n_cards = sum(len(f["cards"]) for f in files)
    lines = [
        f"# Gegenprobe gegen `{report['ref']}` · erzeugte Deck-Dateien",
        "",
        f"- **Strukturunterschiede: {len(report['structure'])}** (Soll 0: keine neuen, fehlenden oder umgestellten Schlüssel, keine Typ- oder Längenwechsel)",
        f"- Dateien mit geänderten Werten: {len(files)}, geänderte Karten: {n_cards}",
        f"- nur Leerraum/Format anders: {len(report['formatOnly'])}",
        f"- byte-gleich: {report['unchanged']}",
        "",
    ]
    for s in report["structure"]:
        lines.append(f"- STRUKTUR: {s}")
    if report["formatOnly"]:
        lines += ["", "## Nur Format (Inhalt gleich)", ""] + [f"- `{p}`" for p in report["formatOnly"]]
    lines += ["", "## Geänderte Karten je Datei", "", "| Datei | Deck | Karten (Felder) | weitere Werte |", "|---|---|---|---|"]
    for f in files:
        cards = ", ".join(f"{k} ({'/'.join(sorted(set(v)))})" for k, v in sorted(f["cards"].items(), key=lambda kv: int(kv[0]) if kv[0].isdigit() else 0))
        lines.append(f"| `{f['path'].rsplit('/', 1)[-1]}` | {f['deckTitle'] or ''} | {cards} | {', '.join(f['otherValues'][:6])}{' …' if len(f['otherValues']) > 6 else ''} |")
    return "\n".join(lines) + "\n"


def main(argv: list[str]) -> int:
    args = [a for a in argv[1:] if not a.startswith("--")]
    ref = args[0] if args else "origin/main"
    root = ds.repo_root(Path(__file__).resolve().parent)
    report = compare(root, ref)
    if "--json" in argv:
        Path(argv[argv.index("--json") + 1]).write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    if "--md" in argv:
        Path(argv[argv.index("--md") + 1]).write_text(markdown(report), encoding="utf-8")
    print(f"Gegenprobe {ref}: Struktur {len(report['structure'])}, Dateien mit Werten {len(report['files'])}, "
          f"Karten {sum(len(f['cards']) for f in report['files'])}, nur Format {len(report['formatOnly'])}, gleich {report['unchanged']}")
    for s in report["structure"][:20]:
        print("  STRUKTUR", s)
    return 1 if report["structure"] else 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
