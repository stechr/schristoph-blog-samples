"""Measure SlopCodeBench's two code-quality metrics across a repository's git history.

Runs scb-check 0.1.3 (the version pinned by the SlopCodeBench paper, arXiv 2603.24755)
on evenly spaced first-parent commits and writes one JSON line per commit.

Optional --author filters the measured Python files to those first added by commits
from the given email addresses (useful when a repo mixes your agent's code with code
from other contributors).

Usage:
  uv run slop_history.py --repo /path/to/repo --samples 24 --out history.jsonl \
      [--author you@example.com --author other@example.com]

Requires: git, tar, uv (uvx runs scb-check in an isolated environment).
"""
import argparse
import json
import pathlib
import shutil
import subprocess
import tempfile

SCB_CHECK = "scb-check==0.1.3"


def git(repo, *args):
    return subprocess.run(["git", "-C", repo, *args], capture_output=True, text=True, check=True).stdout


def first_add_authors(repo):
    """Map each .py path to the email of the commit that first added it."""
    out = git(repo, "log", "--reverse", "--diff-filter=A", "--name-only", "--format=@@%ae", "--", "*.py")
    author, seen = None, {}
    for line in out.splitlines():
        line = line.strip()
        if not line:
            continue
        if line.startswith("@@"):
            author = line[2:].lower()
        else:
            seen.setdefault(line, author)
    return seen


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", required=True)
    ap.add_argument("--samples", type=int, default=24)
    ap.add_argument("--out", required=True)
    ap.add_argument("--author", action="append", default=[], help="keep files first added by this email")
    a = ap.parse_args()

    authors = {x.lower() for x in a.author}
    adder = first_add_authors(a.repo) if authors else {}
    commits = [l.split(" ", 2) for l in git(a.repo, "log", "--first-parent", "--reverse",
                                             "--format=%H %ad %s", "--date=short").splitlines()]
    n = min(a.samples, len(commits))
    picks = sorted({round(i * (len(commits) - 1) / max(1, n - 1)) for i in range(n)})

    out = pathlib.Path(a.out)
    done = {json.loads(l)["sha"] for l in out.read_text().splitlines() if l.strip()} if out.exists() else set()
    for i in picks:
        sha, date, subject = commits[i]
        if sha[:9] in done:
            continue
        work = pathlib.Path(tempfile.mkdtemp(prefix="slop-"))
        try:
            tar = subprocess.run(["git", "-C", a.repo, "archive", sha], capture_output=True, check=True).stdout
            subprocess.run(["tar", "-x", "-C", str(work)], input=tar, check=True)
            kept = 0
            for p in list(work.rglob("*")):
                if not p.is_file():
                    continue
                rel = str(p.relative_to(work))
                keep = rel.endswith(".py") and (not authors or adder.get(rel) in authors)
                if keep:
                    kept += 1
                else:
                    p.unlink()
            rec = {"sha": sha[:9], "date": date, "commit_index": i + 1, "py_files": kept}
            if kept:
                r = subprocess.run(["uvx", "-q", SCB_CHECK, "check", "--report", "--include-all", str(work)],
                                   capture_output=True, text=True, timeout=900, stdin=subprocess.DEVNULL)
                try:
                    rec.update(json.loads(r.stdout))
                except json.JSONDecodeError:
                    rec["error"] = (r.stderr or r.stdout)[-300:]
            with out.open("a") as f:
                f.write(json.dumps(rec) + "\n")
            print(date, rec.get("py_files"), rec.get("verbosity"), rec.get("erosion"), rec.get("total_loc"), flush=True)
        finally:
            shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    main()
