"""N-356: registry/assets/v1/decks/source is the one deck source.

The repo check is the gate: it regenerates every file old apps read by name
(media/kfb/*.pdf.json, media/kfb/index.json, the eight viewer copies, READMEs)
and is red as soon as one differs from the committed file.
"""
import importlib.util
import json
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))
spec = importlib.util.spec_from_file_location("kfb_deck_source", HERE / "deck_source.py")
ds = importlib.util.module_from_spec(spec)
assert spec.loader is not None
spec.loader.exec_module(ds)
ROOT = HERE.parents[1]
HAS_SOURCE = (ROOT / ds.TARGETS).exists()


class DeckSourceUnitTests(unittest.TestCase):
    def test_render_reproduces_every_observed_layout(self):
        value = {"a": "Ä", "b": [1, {"c": None}]}
        for fmt in ({"indent": 2, "ensureAscii": False, "trailingNewline": True},
                    {"indent": 0, "ensureAscii": False, "trailingNewline": False},
                    {"indent": 1, "ensureAscii": True, "trailingNewline": False}):
            self.assertEqual(ds.detect_format(ds.render(value, fmt)), fmt)

    def test_compat_keeps_old_fields_and_drops_audit_fields(self):
        doc = {"deckTitle": "T", "cards": [{"cardNumber": 1, "power": "p", "textSource": {}, "printReview": {"status": "open"}}], "extra": 1}
        out = ds.compat_document(doc, ["textSource", "printReview"], ["extra"])
        self.assertEqual(out, {"deckTitle": "T", "cards": [{"cardNumber": 1, "power": "p"}]})
        self.assertIn("textSource", doc["cards"][0], "source document must stay untouched")

    def test_viewer_copy_keeps_its_own_field_set_and_order(self):
        doc = {"b": 2, "a": 1, "cards": [{"power": "p", "cardNumber": 1, "lore": "l"}]}
        out = ds.viewer_document(doc, ["a", "cards"], ["cardNumber", "power"])
        self.assertEqual(list(out), ["a", "cards"])
        self.assertEqual(out["cards"], [{"cardNumber": 1, "power": "p"}])

    def test_check_is_red_when_a_generated_file_was_edited_by_hand(self):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            src = root / ds.SOURCE_DIR
            (src / "decks").mkdir(parents=True)
            index = {"schema": "kfb-deck-registry/v2", "decks": [{"packId": "d1", "data": "d1.pdf.json", "pdf": "d1.pdf"}]}
            (src / "index.json").write_text(ds.source_text(index), encoding="utf-8")
            (src / "decks" / "d1.json").write_text(ds.source_text({"deckTitle": "D", "cards": [{"cardNumber": 1, "lore": "x", "textSource": {}}]}), encoding="utf-8")
            fmt = {"indent": 2, "ensureAscii": False, "trailingNewline": True}
            targets = {"compatOmitCardKeys": ["textSource"], "index": {"path": "media/kfb/index.json", "format": fmt},
                       "media": {"root": "media/kfb", "formats": {"d1": fmt}}, "viewer": [],
                       "readmes": [{"dir": "media/kfb", "title": "T"}]}
            (src / "targets.json").write_text(ds.source_text(targets), encoding="utf-8")
            self.assertEqual(len(ds.check(root)), 3)          # nothing generated yet
            ds.write(root)
            self.assertEqual(ds.check(root), [])
            generated = json.loads((root / "media/kfb/d1.pdf.json").read_text(encoding="utf-8"))
            self.assertNotIn("textSource", generated["cards"][0])
            path = root / "media/kfb/d1.pdf.json"
            path.write_text(path.read_text(encoding="utf-8").replace('"x"', '"hand edit"'), encoding="utf-8")
            self.assertEqual(ds.check(root), ["weicht ab: media/kfb/d1.pdf.json"])


@unittest.skipUnless(HAS_SOURCE, "deck source not in this checkout")
class DeckSourceRepoTests(unittest.TestCase):
    def test_generated_deck_files_match_the_registry_source(self):
        self.assertEqual(ds.check(ROOT), [], "run: python3 tools/asset_registry/deck_source.py write")

    def test_every_index_deck_has_a_source_and_open_print_cases_stay_marked(self):
        _, index, decks = ds.load_source(ROOT)
        ids = [deck["packId"] for deck in index["decks"]]
        self.assertEqual(len(ids), 131)
        self.assertEqual(sorted(set(ids) - set(decks)), [])
        open_cases = [
            (deck_id, card.get("cardNumber", card.get("num")))
            for deck_id, doc in decks.items() for card in doc.get("cards", [])
            if isinstance(card.get("printReview"), dict) and card["printReview"].get("status") == "open"
        ]
        pharma02 = [n for deck_id, n in open_cases if deck_id == "medkayfab_pharmacology_02"]
        self.assertEqual(len(open_cases) - len(pharma02), 79, "the 79 cases from the 217 audit stay open")
        self.assertEqual(sorted(pharma02), [8, 35, 53, 54], "Pharmacology 02 print check (N-356 point 4)")

    def test_audit_fields_never_reach_the_files_old_apps_read(self):
        targets, _, _ = ds.load_source(ROOT)
        omit = set(targets["compatOmitCardKeys"])
        for rel, text in ds.build_outputs(ROOT).items():
            if rel.endswith(".json") and rel != targets["index"]["path"]:
                for card in json.loads(text).get("cards", []):
                    self.assertFalse(omit & set(card), rel)


if __name__ == "__main__":
    unittest.main()
