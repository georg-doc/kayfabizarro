#!/usr/bin/env python3
"""One source for KFB card decks (N-356).

``registry/assets/v1/decks/source`` owns every deck text. Everything old apps
read by file name is generated from it:

* ``media/kfb/*.pdf.json`` and ``media/kfb/index.json`` (exact file names,
  fields and structures as before; audit fields stay in the registry only),
* the eight JSONs in ``KFB Comic Card Deck Viewer v4 (WS0)/decks`` (each keeps
  its own field set),
* a README next to the generated files naming the source state.

Commands (run from anywhere inside the repo)::

    python3 tools/asset_registry/deck_source.py write   # regenerate after editing the source
    python3 tools/asset_registry/deck_source.py check   # red (exit 1) if a generated file differs

The deck projection in ``registry/assets/v1/decks/*.json`` (index, shards,
cards.jsonl) is built from the same source by ``build.py`` / ``generate_decks.py``.
"""
from __future__ import annotations

import hashlib
import json
import subprocess
import sys
from pathlib import Path

SOURCE_DIR = "registry/assets/v1/decks/source"
TARGETS = f"{SOURCE_DIR}/targets.json"
INDEX = f"{SOURCE_DIR}/index.json"
DECKS = f"{SOURCE_DIR}/decks"
GENERATED_NOTE = "erzeugt aus registry/assets/v1/decks/source, nicht von Hand ändern"


# ── formatting ────────────────────────────────────────────────────────────────
def render(value: object, fmt: dict) -> str:
    """Serialize like the file looked before (indent, ASCII escaping, final newline)."""
    text = json.dumps(value, ensure_ascii=bool(fmt.get("ensureAscii")), indent=fmt.get("indent", 2))
    return text + ("\n" if fmt.get("trailingNewline") else "")


def source_text(value: object) -> str:
    return json.dumps(value, ensure_ascii=False, indent=2) + "\n"


def detect_format(text: str) -> dict | None:
    value = json.loads(text)
    for indent in (2, 0, 1, 4):
        for ascii_ in (False, True):
            for newline in (False, True):
                fmt = {"indent": indent, "ensureAscii": ascii_, "trailingNewline": newline}
                if render(value, fmt) == text:
                    return fmt
    return None


# ── source ────────────────────────────────────────────────────────────────────
def repo_root(start: Path | None = None) -> Path:
    out = subprocess.run(["git", "rev-parse", "--show-toplevel"], cwd=start or Path.cwd(),
                         check=True, text=True, stdout=subprocess.PIPE).stdout.strip()
    return Path(out)


def load_source(root: Path) -> tuple[dict, dict, dict[str, dict]]:
    targets = json.loads((root / TARGETS).read_text(encoding="utf-8"))
    index = json.loads((root / INDEX).read_text(encoding="utf-8"))
    decks = {
        path.stem: json.loads(path.read_text(encoding="utf-8"))
        for path in sorted((root / DECKS).glob("*.json"))
    }
    return targets, index, decks


def source_digest(root: Path) -> str:
    """sha256 over all source files (path + bytes); names the source state in the READMEs."""
    h = hashlib.sha256()
    base = root / SOURCE_DIR
    for path in sorted(p for p in base.rglob("*.json")):
        h.update(path.relative_to(base).as_posix().encode("utf-8") + b"\0")
        h.update(path.read_bytes() + b"\0")
    return h.hexdigest()


def compat_document(document: dict, omit_card_keys: list[str], omit_deck_keys: list[str] = ()) -> dict:
    """Deck document as old apps know it: audit fields live only in the registry."""
    out = {k: v for k, v in document.items() if k not in omit_deck_keys}
    if isinstance(document.get("cards"), list):
        out["cards"] = [
            {k: v for k, v in card.items() if k not in omit_card_keys} if isinstance(card, dict) else card
            for card in document["cards"]
        ]
    return out


def viewer_document(document: dict, deck_keys: list[str], card_keys: list[str]) -> dict:
    """The old viewer copy keeps exactly its own field set (and order)."""
    out = {key: document[key] for key in deck_keys if key in document}
    if "cards" in out:
        out["cards"] = [{key: card[key] for key in card_keys if key in card} for card in document["cards"]]
    return out


def build_outputs(root: Path) -> dict[str, str]:
    """Every generated file as {repo path: text}."""
    targets, index, decks = load_source(root)
    omit = targets["compatOmitCardKeys"]
    outputs: dict[str, str] = {}

    index_target = targets["index"]
    compat_index = dict(index)
    compat_index["decks"] = [
        {k: v for k, v in deck.items() if k not in index_target.get("omitDeckKeys", [])}
        for deck in index["decks"]
    ]
    outputs[index_target["path"]] = render(compat_index, index_target["format"])

    media_root = targets["media"]["root"]
    formats = targets["media"]["formats"]
    omit_deck = targets["media"].get("omitDeckKeys", {})   # fields only the old viewer copy carried
    for deck in index["decks"]:
        deck_id, data = deck["packId"], deck.get("data")
        if not data:
            continue
        if deck_id not in decks:
            raise SystemExit(f"source deck missing: {DECKS}/{deck_id}.json")
        document = compat_document(decks[deck_id], omit, omit_deck.get(deck_id, []))
        outputs[f"{media_root}/{data}"] = render(document, formats[deck_id])

    for item in targets["viewer"]:
        document = compat_document(decks[item["deckId"]], omit)
        outputs[item["path"]] = render(viewer_document(document, item["deckKeys"], item["cardKeys"]), item["format"])

    digest = source_digest(root)
    for readme in targets["readmes"]:
        files = sorted(p.rsplit("/", 1)[-1] for p in outputs if p.rsplit("/", 1)[0] == readme["dir"])
        outputs[f"{readme['dir']}/README.md"] = readme_text(readme["title"], digest, len(files))
    return outputs


def readme_text(title: str, digest: str, count: int) -> str:
    return (
        f"# {title}\n\n"
        f"**{GENERATED_NOTE}.** Quellstand sha256:{digest[:16]} ({count} Dateien hier).\n\n"
        "Kartentexte ändern nur in `registry/assets/v1/decks/source/decks/<deckId>.json`, danach:\n\n"
        "```bash\npython3 tools/asset_registry/deck_source.py write\n```\n\n"
        "`python3 tools/asset_registry/deck_source.py check` ist rot, sobald eine Datei hier vom Erzeugten abweicht.\n"
        "Die Druck-PDFs in `media/kfb` bleiben der sichtbare Beleg für jeden Text.\n"
    )


def check(root: Path) -> list[str]:
    problems = []
    for rel, text in build_outputs(root).items():
        path = root / rel
        if not path.exists():
            problems.append(f"fehlt: {rel}")
        elif path.read_text(encoding="utf-8") != text:
            problems.append(f"weicht ab: {rel}")
    return problems


def write(root: Path) -> int:
    changed = 0
    for rel, text in build_outputs(root).items():
        path = root / rel
        if not path.exists() or path.read_text(encoding="utf-8") != text:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf-8")
            changed += 1
    return changed


def main(argv: list[str]) -> int:
    if len(argv) != 2 or argv[1] not in {"write", "check"}:
        print(__doc__)
        return 2
    root = repo_root(Path(__file__).resolve().parent)
    if argv[1] == "write":
        print(f"deck source: {write(root)} Dateien neu geschrieben")
        return 0
    problems = check(root)
    for line in problems:
        print(line)
    print(f"deck source check: {'ROT' if problems else 'grün'} ({len(problems)} Abweichungen)")
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
