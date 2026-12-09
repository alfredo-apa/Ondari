# Contributing

Thanks for your interest in Ondari! Bug reports, translations, documentation fixes and code are all welcome.

## Reporting a problem

Open an issue with:

- your Ondari version (shown next to the name), Windows version, and which AIs you use;
- what you did, what you expected, and what happened (a screenshot helps);
- the last lines of `ondari.log` (in `%LOCALAPPDATA%\Ondari`), if there's an error.

Remove personal paths, names and anything private first. Security problems: see [SECURITY.md](SECURITY.md).

## Before you start

- For anything bigger than a small fix, open an issue first, so we can agree on the approach.
- Keep Ondari small: the server is the Python standard library plus three optional packages (pywebview for
  the desktop window, pypdf for PDF text, qrcode for phone pairing). The interface is plain HTML and JavaScript with
  no build step.
- Never include real credentials, personal data or customer data in issues, screenshots or test files.

## Running from source

```bash
python server.py --browser                     # opens in your browser
ONDARI_MOCK=1 python server.py --browser   # API/Ollama seats return canned replies
ONDARI_DATA=/tmp/rt-data python server.py  # throwaway data folder
```

On Windows PowerShell, set variables with `$env:ONDARI_MOCK=1` before the command.

Run the tests before opening a pull request:

```bash
python -m unittest discover -s tests -v
```

GitHub runs them on Windows and Linux for every push and pull request. Add a test for what you fix or add.
See [docs/architecture.md](docs/architecture.md) for how the pieces fit together.

## Pull requests

- One topic per pull request, with a short description of what changed and why, and passing tests.
- Add any new interface text in English, and its Spanish version in `static/i18n.js`.
- Check both themes and both languages for UI changes, and include a screenshot.
- Update `CHANGELOG.md` under **[Unreleased]**; each release gets its own section.
- Security-sensitive changes (the guest or phone ports, connections and tunnels, file access, or command execution)
  need a note explaining
  how they keep the rules in [SECURITY.md](SECURITY.md).

## License

Ondari is free for noncommercial use under the [PolyForm Noncommercial License 1.0.0](LICENSE).
By contributing, you agree that your contribution is offered under the same license, and that the
project's copyright holder may also offer it under other terms (for example, a separate commercial
license), so the project can keep a single, consistent license.
