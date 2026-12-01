# fullstackspectrum.com

Source code for the Full-Stack-Spectrum website, hosted on GitHub Pages at [fullstackspectrum.com](https://fullstackspectrum.com).

It's a static site in plain HTML, CSS and JavaScript, with no build step. Pushes to `main` are published automatically.

## Docs

`/docs` is generated from each tool's own repo: the Markdown lives next to the code in `docs/`, with the sidebar in `docs/docs.toml`. `scripts/build_docs.py` fetches the tools listed in `docs-sources.toml` and writes `docs/` here. Don't edit `docs/` by hand.

```bash
python3 scripts/build_docs.py                              # fetch every tool from GitHub
python3 scripts/build_docs.py --local lockly=~/Dev/lockly  # preview a local checkout
python3 -m http.server                                     # then open localhost:8000/docs/
```

The `Build docs` workflow rebuilds daily, on changes to the script or sources, and on a `docs` repository dispatch, and commits the result.

To add a tool: write its `docs/docs.toml` and pages (copy Lockly's layout), then set `docs = true` in `docs-sources.toml`.
