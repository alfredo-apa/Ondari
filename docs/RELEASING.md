# Releasing

Checklist for publishing a version (for example 1.0.0).

1. **Version**: set `__version__` in `server.py`.
2. **Changelog**: move the entries under **[Unreleased]** into a new section `## [x.y.z] - YYYY-MM-DD`.
3. **Check**, in both languages and both themes:
   - Settings shows ✓ for both tools, and a round table answers in each mode.
   - Edits on: changed files are listed and nothing is committed.
   - New project with a code folder; clone and pull a repo.
   - Guests: read-only by default; approvals work; revoke works; a whole-project invite and a temporary one;
     **Shared with me** in a second copy of Ondari, with and without a copy, then with the host closed.
   - Phone: pairing, recovery key, and the "can't reach your computer" screen.
4. **Screenshots**: refresh `docs/images/` if the interface changed (use demo data, no personal paths).
5. **Tests**: `python -m unittest discover -s tests -v` must pass (GitHub also runs them on every push, on Windows
   and Linux: see the *Tests* workflow).
6. **Commit and push** to `main`. Then on GitHub: **Releases → Draft a new release → Choose a tag → type `vx.y.z` →
   Create new tag on publish**, title `Ondari x.y.z`. Leave the description empty and **don't** press *Generate
   release notes* (the notes are filled from the changelog only when the description is empty). Tick **Set as a
   pre-release** for versions below 1.0. Then **Publish**. (Pushing a tag `vx.y.z` from git does the same.)
7. **GitHub builds the release by itself** (*Release* workflow): it runs the tests on Windows, builds `Ondari.exe`,
   checks that it starts, and publishes the release with the changelog section, `Ondari.exe` and the source zip.
   Versions below 1.0 are marked as pre-releases. Check the run in the **Actions** tab, then download the .exe from
   the release and open it once. (`build_exe.bat` still builds it by hand on Windows.)
8. Keep the credit line ("Built with Claude Opus 5.5 by Anthropic"), the LICENSE (PolyForm Noncommercial 1.0.0) and the
   NOTICE file with its two `Required Notice:` lines in every release.
