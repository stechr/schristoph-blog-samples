# slop-history: SlopCodeBench metrics across a repository's git history

A small script for the blog post "My Agent's Code Didn't Rot. It Started That Way." on
[schristoph.online](https://schristoph.online/blog/measuring-slop-in-my-agent-built-code/).

It runs [scb-check](https://pypi.org/project/scb-check/) 0.1.3, the tool and version the
SlopCodeBench paper ([arXiv 2603.24755](https://arxiv.org/abs/2603.24755)) uses, on evenly spaced
first-parent commits of a repository and writes one JSON line per sampled commit, with the tool's
`verbosity`, `erosion`, `total_loc` and the rest of its report.

## What it does

1. Lists the first-parent commits (oldest first) and picks `--samples` evenly spaced ones.
2. For each pick, extracts the tree with `git archive` into a temporary folder and keeps only the
   `.py` files.
3. With `--author`, keeps only the Python files first added by commits from those email addresses.
   Use it when a repository mixes your agent's code with code from other contributors.
4. Runs `uvx scb-check==0.1.3 check --report --include-all` on what is left and appends the result
   to the output file.

Re-running with the same `--out` file skips commits that are already in it, so a long run can be
resumed.

## Run it

Requires `git`, `tar` and [uv](https://docs.astral.sh/uv/) (`uvx` runs scb-check in its own
environment).

```bash
uv run slop_history.py --repo /path/to/repo --samples 24 --out history.jsonl
# only files first added by your own commits:
uv run slop_history.py --repo /path/to/repo --samples 24 --out history.jsonl \
    --author you@example.com
```

Each line looks like `{"sha": "...", "date": "YYYY-MM-DD", "commit_index": N, "py_files": N, ...}`
followed by the fields of the scb-check report. Commits without matching Python files carry only the
first four fields.

## Notes

- The sampled commits depend on the length of the history, so a later run on a longer history picks
  different commits.
- scb-check may take a few minutes per commit on large trees; the per-commit timeout is 15 minutes.
- Compare your numbers with the paper's as an indication only: the paper measures benchmark
  checkpoints, not a product codebase.

## License

MIT, see the repository's [LICENSE](../LICENSE).
