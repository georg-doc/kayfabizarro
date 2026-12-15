#!/usr/bin/env python3
"""Deterministic AR1+AR2+AR3+AR4 KFB Asset Registry builder.

AR1 records exact Git inventory facts for loadable assets.
AR2 adds deterministic structural packs and explicit model dependency resolution.
AR3 projects the existing media/kfb/index.json deck contract into measured shards.
AR4 adds stale-output cleanup and a deterministic delta against the previous
canonical registry committed in Git HEAD.

Semantic gameplay roles, license inference, donor suitability, rig compatibility,
and inferred deck groupings remain out of scope. Explicit persisted rights/provenance
sidecars may be passed through without reinterpretation.

Same commit + same config + same override files => byte-identical output.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path, PurePosixPath
from typing import Iterable
from urllib.parse import quote

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))

from decks import build_decks
from deck_source import load_source
from delta import build_delta, read_previous_registry
from dependencies import duplicate_name_problems, resolve_all_models
from packs import assign_packs
from private_projection import load_live_document, write_jsonl

SCHEMA = "kfb.asset-registry.v1"
GENERATOR = "tools/asset_registry/build.py"
PUBLIC_DOMAIN_ROOT = "media/public_domain"
PUBLIC_DOMAIN_SIDECAR_SUFFIX = ".license.json"
ALLOWED_PUBLIC_DOMAIN_TIERS = {"free", "fallback-attribution"}

MODEL_EXTS = {".glb", ".gltf", ".fbx", ".obj", ".blend", ".dae", ".3ds"}
IMAGE_EXTS = {".png", ".jpg", ".svg", ".tif", ".gif", ".webp"}
AUDIO_EXTS = {".wav", ".ogg", ".mp3"}
KIND_BY_EXTENSION = {
    **{ext: "model-3d" for ext in MODEL_EXTS},
    **{ext: "image-2d" for ext in IMAGE_EXTS},
    **{ext: "audio" for ext in AUDIO_EXTS},
}

GENERATED_FILES = {
    "manifest.json",
    "summary.md",
    "catalog.jsonl",
    "problems.json",
    "delta.json",
    "private-projection.jsonl",
}
GENERATED_DIRS = {"kinds", "packs", "decks"}


def _git(repo_root: Path, *args: str) -> str:
    proc = subprocess.run(
        ["git", *args],
        cwd=repo_root,
        check=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )
    return proc.stdout.strip()


def _git_bytes(repo_root: Path, *args: str) -> bytes:
    proc = subprocess.run(
        ["git", *args],
        cwd=repo_root,
        check=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    return proc.stdout


def find_repo_root(start: Path | None = None) -> Path:
    start = (start or Path.cwd()).resolve()
    out = subprocess.run(
        ["git", "rev-parse", "--show-toplevel"],
        cwd=start,
        check=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    ).stdout.strip()
    return Path(out)


def load_config(repo_root: Path, config_path: str) -> dict:
    path = Path(config_path)
    if not path.is_absolute():
        path = repo_root / path
    return json.loads(path.read_text(encoding="utf-8"))


def load_optional_json(repo_root: Path, rel: str | None, default: object) -> object:
    if not rel:
        return default
    path = Path(rel)
    if not path.is_absolute():
        path = repo_root / path
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def classify(path: str) -> str | None:
    return KIND_BY_EXTENSION.get(PurePosixPath(path).suffix.lower())


def is_texture_candidate(path: str) -> bool:
    return any(part.casefold() == "textures" for part in PurePosixPath(path).parts)


def is_excluded(path: str, exclude_prefixes: Iterable[str]) -> bool:
    if PurePosixPath(path).name == ".DS_Store":
        return True
    return any(path.startswith(prefix) for prefix in exclude_prefixes)


def matched_root(path: str, roots: Iterable[str]) -> str | None:
    for root in roots:
        root = root.rstrip("/")
        if path == root or path.startswith(root + "/"):
            return root
    return None


def raw_url(repo: str, ref: str, path: str) -> str:
    return f"https://raw.githubusercontent.com/{repo}/{ref}/{quote(path, safe='/')}"


def git_tree_entries(repo_root: Path, roots: list[str]) -> list[dict]:
    """Read all tracked blobs under roots; non-asset files are retained for existence checks."""
    payload = _git_bytes(repo_root, "ls-tree", "-r", "-l", "-z", "HEAD", "--", *roots)
    entries: list[dict] = []
    for raw in payload.split(b"\0"):
        if not raw:
            continue
        meta, path_bytes = raw.split(b"\t", 1)
        mode_b, type_b, sha_b, size_b = meta.split(None, 3)
        mode = mode_b.decode("ascii")
        obj_type = type_b.decode("ascii")
        if obj_type != "blob" or not mode.startswith("100"):
            continue
        size_text = size_b.decode("ascii").strip()
        if size_text == "-":
            continue
        entries.append(
            {
                "mode": mode,
                "blobSha": sha_b.decode("ascii"),
                "sizeBytes": int(size_text),
                "path": path_bytes.decode("utf-8", errors="strict"),
            }
        )
    entries.sort(key=lambda item: item["path"])
    return entries


def make_record(entry: dict, *, repo: str, commit: str, roots: list[str]) -> dict:
    path = entry["path"]
    kind = classify(path)
    if kind is None:
        raise ValueError(f"unsupported path passed to make_record: {path}")
    fmt = PurePosixPath(path).suffix.lower().lstrip(".")
    root = matched_root(path, roots)
    record = {
        "assetId": path,
        "name": PurePosixPath(path).stem,
        "path": path,
        "root": root,
        "folder": str(PurePosixPath(path).parent),
        "kind": kind,
        "format": fmt,
        "sizeBytes": entry["sizeBytes"],
        "source": {
            "repo": repo,
            "commit": commit,
            "blobSha": entry["blobSha"],
            "rawLatest": raw_url(repo, "main", path),
            "rawPinned": raw_url(repo, commit, path),
        },
        "provenance": {"identity": "repo-exact", "kind": "generated-structural"},
    }
    if kind == "image-2d":
        record["hints"] = {
            "textureCandidate": is_texture_candidate(path),
            "textureCandidateProvenance": "generated-structural",
        }
    return record


def _sha256_path(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def apply_explicit_public_domain_metadata(
    repo_root: Path,
    record: dict,
    *,
    tracked_paths: set[str],
) -> dict:
    """Pass through persisted rights/provenance facts for public-domain pool assets.

    This function does not infer copyright status. A public-domain asset is accepted
    into the Registry only when its neighboring tracked sidecar is complete and
    matches the exact payload bytes and SHA-256.
    """
    path = record["path"]
    prefix = PUBLIC_DOMAIN_ROOT.rstrip("/") + "/"
    if not path.startswith(prefix):
        return record

    sidecar_rel = path + PUBLIC_DOMAIN_SIDECAR_SUFFIX
    if sidecar_rel not in tracked_paths:
        raise RuntimeError(f"public-domain asset missing tracked rights sidecar: {path}")

    sidecar_path = repo_root / sidecar_rel
    sidecar = json.loads(sidecar_path.read_text(encoding="utf-8"))
    required = (
        "provider",
        "sourceId",
        "sourcePage",
        "sourceRecordUrl",
        "sourceFileUrl",
        "title",
        "rights",
        "tier",
        "retrievedAt",
        "sha256",
        "bytes",
        "localPath",
    )
    missing = [key for key in required if sidecar.get(key) in (None, "")]
    if missing:
        raise RuntimeError(
            f"public-domain sidecar missing required facts for {path}: {', '.join(missing)}"
        )

    tier = str(sidecar["tier"])
    if tier not in ALLOWED_PUBLIC_DOMAIN_TIERS:
        raise RuntimeError(f"public-domain sidecar has non-registerable tier for {path}: {tier}")

    expected_local = path[len(prefix):]
    if sidecar["localPath"] != expected_local:
        raise RuntimeError(
            f"public-domain sidecar localPath mismatch for {path}: "
            f"{sidecar['localPath']!r} != {expected_local!r}"
        )

    if int(sidecar["bytes"]) != int(record["sizeBytes"]):
        raise RuntimeError(
            f"public-domain sidecar byte mismatch for {path}: "
            f"{sidecar['bytes']} != {record['sizeBytes']}"
        )

    digest = _sha256_path(repo_root / path)
    if str(sidecar["sha256"]).lower() != digest:
        raise RuntimeError(
            f"public-domain sidecar SHA-256 mismatch for {path}: "
            f"{sidecar['sha256']} != {digest}"
        )

    record["name"] = str(sidecar["title"])
    record["license"] = str(sidecar["rights"])
    record["tags"] = list(sidecar.get("tags") or [])
    record["rightsEvidence"] = {
        "mode": "explicit-sidecar",
        "sidecarPath": sidecar_rel,
        "provider": sidecar["provider"],
        "sourceId": sidecar["sourceId"],
        "sourcePage": sidecar["sourcePage"],
        "sourceRecordUrl": sidecar["sourceRecordUrl"],
        "sourceFileUrl": sidecar["sourceFileUrl"],
        "tier": tier,
        "retrievedAt": sidecar["retrievedAt"],
        "sha256": digest,
        "bytes": int(sidecar["bytes"]),
        "sourceFacts": sidecar.get("sourceFacts") or {},
    }
    record.setdefault("provenance", {})["rights"] = "explicit-sidecar"
    record["provenance"]["displayName"] = "explicit-sidecar"
    return record


def _write_json(path: Path, value: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        json.dumps(value, ensure_ascii=False, indent=2, sort_keys=True) + "\n",
        encoding="utf-8",
    )


def _prepare_output_dir(out_dir: Path) -> None:
    """Remove only generated outputs; preserve README and any future hand-owned files."""
    out_dir.mkdir(parents=True, exist_ok=True)
    for name in GENERATED_FILES:
        path = out_dir / name
        if path.exists():
            path.unlink()
    for name in GENERATED_DIRS:
        path = out_dir / name
        if not path.exists():
            continue
        if name == "decks" and (path / "source").is_dir():
            # decks/source is the hand-owned deck source (N-356); only the projection is regenerated
            for child in path.iterdir():
                if child.name == "source":
                    continue
                shutil.rmtree(child) if child.is_dir() else child.unlink()
            continue
        shutil.rmtree(path)


def _pack_outputs(out_dir: Path, packs: dict[str, dict], records: list[dict]) -> None:
    by_pack: dict[str, list[dict]] = defaultdict(list)
    for rec in records:
        by_pack[rec["packId"]].append(rec)

    model_status: dict[str, Counter] = defaultdict(Counter)
    for rec in records:
        if rec["kind"] == "model-3d":
            model_status[rec["packId"]][rec.get("dependencyStatus", "unresolved")] += 1

    index: list[dict] = []
    for pack_id, meta in sorted(packs.items()):
        item = dict(meta)
        item["dependencyStatus"] = dict(sorted(model_status[pack_id].items()))
        item["shard"] = f"packs/{pack_id}.json"
        index.append(item)
        shard = {
            "schema": "kfb.asset-pack.v1",
            **item,
            "assets": sorted(by_pack.get(pack_id, []), key=lambda rec: rec["path"]),
        }
        _write_json(out_dir / "packs" / f"{pack_id}.json", shard)
    _write_json(out_dir / "packs" / "index.json", index)


def _deck_outputs(out_dir: Path, decks: list[dict], index: dict, cards: list[dict], town: dict, qa: dict) -> None:
    _write_json(out_dir / "decks" / "index.json", index)
    write_jsonl(out_dir / "decks" / "cards.jsonl", cards)
    _write_json(out_dir / "decks" / "town.json", town)
    _write_json(out_dir / "decks" / "qa-report.json", qa)
    for deck in decks:
        _write_json(out_dir / "decks" / f"{deck['deckId']}.json", deck)


def build_registry(repo_root: Path, config: dict, out_dir: Path | None = None) -> dict:
    repo = config["sourceRepo"]
    roots = list(config["roots"])
    exclude_prefixes = list(config.get("excludePrefixes", []))
    output_rel = config["output"]
    out_dir = out_dir or (repo_root / output_rel)

    commit = _git(repo_root, "rev-parse", "HEAD")
    commit_time = _git(repo_root, "show", "-s", "--format=%cI", "HEAD")
    previous = read_previous_registry(repo_root, output_rel)
    private_projection_rel = config.get("privateProjection")
    private_projection_doc, private_projection_records = load_live_document(
        repo_root / private_projection_rel
        if private_projection_rel
        else repo_root / "tools/asset_registry/librarian/live/private-asset-live.json"
    )

    tree_entries = git_tree_entries(repo_root, roots)
    tracked_paths = {
        entry["path"]
        for entry in tree_entries
        if not is_excluded(entry["path"], exclude_prefixes)
    }
    records: list[dict] = []
    for entry in tree_entries:
        path = entry["path"]
        if is_excluded(path, exclude_prefixes) or classify(path) is None:
            continue
        record = make_record(entry, repo=repo, commit=commit, roots=roots)
        record = apply_explicit_public_domain_metadata(
            repo_root,
            record,
            tracked_paths=tracked_paths,
        )
        records.append(record)
    records.sort(key=lambda rec: rec["path"])

    pack_overrides = load_optional_json(repo_root, config.get("packOverrides"), {})
    dependency_overrides = load_optional_json(repo_root, config.get("dependencyOverrides"), {})
    packs = assign_packs(records, roots, pack_overrides)
    records, dependency_problems = resolve_all_models(
        repo_root,
        records,
        tracked_paths=tracked_paths,
        overrides=dependency_overrides,
    )

    decks: list[dict] = []
    deck_index: dict = {
        "schema": "kfb.asset-deck-index.v1",
        "sourceCommit": commit,
        "count": 0,
        "decks": [],
        "sets": [],
        "rules": [],
    }
    deck_problems: list[dict] = []
    deck_cards: list[dict] = []
    town_decks: dict = {"schema": "kfb.town-deck-library/1", "sourceCommit": commit, "decks": []}
    deck_qa: dict = {"schema": "kfb.deck-data-qa/1", "sourceCommit": commit, "deckCount": 0, "cardCount": 0, "pageCountMismatches": [], "unverifiedMappings": [], "sourceCorrections": []}
    deck_registry = config.get("deckRegistry")
    deck_root = config.get("deckRoot")
    if deck_registry and deck_root:
        deck_tree_entries = git_tree_entries(repo_root, [deck_root])
        deck_tracked_paths = {entry["path"] for entry in deck_tree_entries}
        decks, deck_index, deck_problems, deck_cards, town_decks, deck_qa = build_decks(
            repo_root,
            registry_path=deck_registry,
            deck_root=deck_root,
            tracked_paths=deck_tracked_paths,
            repo=repo,
            commit=commit,
            source_documents=load_source(repo_root)[2] if config.get("deckSource") else None,
        )

    problems = dependency_problems + duplicate_name_problems(records) + deck_problems
    problems.sort(
        key=lambda p: (
            p["type"],
            p.get("assetPath", "") or "",
            p.get("problemId", ""),
        )
    )

    delta = build_delta(
        previous=previous,
        current_records=records,
        current_problems=problems,
        to_commit=commit,
    )

    by_kind: dict[str, list[dict]] = defaultdict(list)
    for rec in records:
        by_kind[rec["kind"]].append(rec)
    counts = Counter(rec["kind"] for rec in records)
    root_counts = Counter(rec["root"] for rec in records)
    texture_candidates = sum(
        1 for rec in records if rec.get("hints", {}).get("textureCandidate") is True
    )
    dependency_counts = Counter(
        rec.get("dependencyStatus") for rec in records if rec["kind"] == "model-3d"
    )
    problem_counts = Counter(p["type"] for p in problems)

    shard_paths = {
        "model-3d": "kinds/model-3d.json",
        "image-2d": "kinds/image-2d.json",
        "audio": "kinds/audio.json",
    }
    manifest = {
        "schema": SCHEMA,
        "sourceRepo": repo,
        "sourceCommit": commit,
        "sourceCommitTime": commit_time,
        "generator": GENERATOR,
        "roots": roots,
        "excludePrefixes": exclude_prefixes,
        "overrides": {
            "packs": config.get("packOverrides"),
            "dependencies": config.get("dependencyOverrides"),
        },
        "owners": {"deckRegistry": deck_registry},
        "privateProjection": {
            "schema": private_projection_doc.get("schema"),
            "revision": private_projection_doc.get("revision"),
            "count": len(private_projection_records),
            "source": private_projection_rel,
            "shard": "private-projection.jsonl",
            "privacy": "public-safe metadata only; no private bytes, storage ids, credentials or private URLs",
        },
        "explicitMetadata": {
            "publicDomainRoot": PUBLIC_DOMAIN_ROOT,
            "rightsMode": "persisted-sidecar-passthrough-only",
            "sidecarSuffix": PUBLIC_DOMAIN_SIDECAR_SUFFIX,
            "licenseInference": False,
        },
        "counts": {
            "total": len(records),
            "byKind": {kind: counts.get(kind, 0) for kind in sorted(shard_paths)},
            "byRoot": {root: root_counts.get(root, 0) for root in roots},
            "packs": len(packs),
            "decks": len(decks),
            "textureCandidates": texture_candidates,
            "dependencies": {
                status: dependency_counts.get(status, 0)
                for status in ("complete", "embedded", "missing", "unresolved")
            },
            "problems": dict(sorted(problem_counts.items())),
        },
        "shards": {
            **shard_paths,
            "packs": "packs/index.json",
            "decks": "decks/index.json",
            "problems": "problems.json",
            "delta": "delta.json",
        },
        "catalog": "catalog.jsonl",
        "determinism": "same commit + same config + same override files => byte-identical output",
        "scope": "AR1 inventory + AR2 structural packs/dependencies + AR3 explicit decks + AR4 deterministic delta; explicit persisted public-domain sidecars are passed through without license inference; no gameplay roles, donor suitability, rig compatibility or inferred deck grouping",
    }

    _prepare_output_dir(out_dir)
    _write_json(out_dir / "manifest.json", manifest)
    with (out_dir / "catalog.jsonl").open("w", encoding="utf-8", newline="\n") as fh:
        for rec in records:
            fh.write(
                json.dumps(
                    rec,
                    ensure_ascii=False,
                    sort_keys=True,
                    separators=(",", ":"),
                )
                + "\n"
            )
    write_jsonl(out_dir / "private-projection.jsonl", private_projection_records)
    for kind, rel in shard_paths.items():
        _write_json(out_dir / rel, by_kind.get(kind, []))
    _pack_outputs(out_dir, packs, records)
    _deck_outputs(out_dir, decks, deck_index, deck_cards, town_decks, deck_qa)
    _write_json(
        out_dir / "problems.json",
        {
            "schema": "kfb.asset-registry.problems.v1",
            "sourceCommit": commit,
            "counts": dict(sorted(problem_counts.items())),
            "problems": problems,
        },
    )
    _write_json(out_dir / "delta.json", delta)

    summary = [
        "# KFB Asset Registry v1 · AR1 + AR2 + AR3 + AR4",
        "",
        f"Source commit: `{commit}`",
        "",
        f"Total indexed assets: **{len(records)}** · packs: **{len(packs)}** · explicit decks: **{len(decks)}**",
        "",
        "| Kind | Count |",
        "|---|---:|",
    ]
    for kind in sorted(shard_paths):
        summary.append(f"| `{kind}` | {counts.get(kind, 0)} |")
    summary.extend(["", "## Model dependency status", "", "| Status | Count |", "|---|---:|"])
    for status in ("complete", "embedded", "missing", "unresolved"):
        summary.append(f"| `{status}` | {dependency_counts.get(status, 0)} |")
    summary.extend(
        [
            "",
            f"Explicit decks: **{len(decks)}** from `{deck_registry}`.",
            "",
            f"Problems: **{len(problems)}**. See `problems.json`.",
            "",
            "## Delta from previous canonical registry",
            "",
            f"From: `{delta.get('fromCommit')}` · To: `{delta.get('toCommit')}`",
            "",
        ]
    )
    for key, value in delta["counts"].items():
        summary.append(f"- `{key}`: **{value}**")
    summary.extend(
        [
            "",
            "Pack grouping is structural; dependency claims come only from explicit model/material references or reviewed overrides. Deck grouping comes only from the existing explicit deck registry.",
            "",
        ]
    )
    (out_dir / "summary.md").write_text(
        "\n".join(summary),
        encoding="utf-8",
        newline="\n",
    )
    return manifest


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Build deterministic KFB Asset Registry AR1+AR2+AR3+AR4"
    )
    parser.add_argument(
        "--repo-root",
        help="Git checkout root; defaults to git rev-parse --show-toplevel",
    )
    parser.add_argument(
        "--config",
        default="tools/asset_registry/config.json",
        help="Config path relative to repo root",
    )
    parser.add_argument(
        "--out",
        help="Override output directory relative to repo root",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    repo_root = Path(args.repo_root).resolve() if args.repo_root else find_repo_root()
    config = load_config(repo_root, args.config)
    out_dir = None
    if args.out:
        out_dir = Path(args.out)
        if not out_dir.is_absolute():
            out_dir = repo_root / out_dir
    manifest = build_registry(repo_root, config, out_dir)
    print(json.dumps(manifest["counts"], sort_keys=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
