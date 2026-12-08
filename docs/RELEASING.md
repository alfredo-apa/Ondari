# Releasing

Checklist for publishing a version (for example 1.0.0).

1. **Version**: set `__version__` in `server.py`.
2. **Changelog**: move the entries under **[Unreleased]** into a new section `## [x.y.z] - YYYY-MM-DD`.
3. **Check**, in both languages and both themes:
   - Settings shows ✓ for both tools, and a round table answers in each mode.
   - Edits on: changed files are listed and nothing is committed.
   - New project with a code folder; clone and pull a repo.
   - Guests: read-only by default; approvals work; revoke works.
4. **Screenshots**: refresh `docs/images/` if the interface changed (use demo data, no personal paths).
5. **Build** on Windows: run `build_exe.bat` and test `dist\Ondari.exe` once.
6. **Commit and tag**: `git commit -am "Release x.y.z"`, `git tag vx.y.z`, `git push --tags`.
7. **GitHub release**: create it from the tag, paste the changelog section, and attach:
   - `Ondari-x.y.z.zip`: the source folder, without `data/`, `.venv/`, `build/` or `dist/`.
   - `Ondari.exe`
8. Keep the credit line ("Built with Claude Opus 5.5 by Anthropic"), the LICENSE (PolyForm Noncommercial 1.0.0) and the
   NOTICE file with its two `Required Notice:` lines in every release.
