# Architecture

Ondari is deliberately small: one Python file with no required third-party packages, plus static web pages.

```
server.py            HTTP server, projects, sessions, model calls, git, imports, guests
static/index.html    the host app (vanilla JS, no build step)
static/guest.html    the page invited guests see
static/i18n.js       English/Spanish interface text, applied to both pages
static/icons/        app and interface icons
Ondari.bat       Windows launcher: creates .venv, installs pywebview, adds a desktop shortcut
build_exe.bat        PyInstaller one-file build with the app icon
```

## Window

`open_window()` tries pywebview (installing it once if missing), then Edge/Chrome with `--app=<url>` and its own
profile under the data folder, then the default browser. Closing a desktop or app window stops the server;
a browser tab needs **Quit** (`POST /api/quit`). Startup notes go to `ondari.log`.

## Processes and ports

- **Host server**: `127.0.0.1:8765` only. It rejects requests whose `Host` header isn't `127.0.0.1`/`localhost`
  (blocks DNS rebinding), and requires `application/json` for writes (forces a CORS preflight that browsers block).
  With pywebview installed, it's shown in a native window; otherwise in the default browser.
- **Guest server**: `0.0.0.0:8766`, started only when guest access is on. It accepts only Tailscale
  (`100.64.0.0/10`, `fd7a:115c:a1e0::/48`), private-network and loopback addresses, and serves only
  `/g/<token>`, `/i18n.js`, `/icons/*` and `/gapi/<token>/*`. It never routes to the host API.

## Seats and providers

`call_model()` dispatches by provider:

| Provider | How |
|---|---|
| `claude-code` | `claude -p --output-format json --permission-mode dontAsk|acceptEdits`, prompt on stdin |
| `codex` | `codex exec --sandbox read-only|workspace-write --output-last-message <file> -`, prompt on stdin |
| `antigravity` | `agy -p … --output-format json --mode plan|accept-edits` (long prompts via a temporary file added with `--add-dir`) |
| `ollama` | HTTP `POST /api/chat` |
| `anthropic` | HTTP Messages API |
| `openai` | any OpenAI-compatible `/chat/completions` (`base_url` per seat: OpenAI, Gemini, OpenRouter, Mistral, Groq, DeepSeek, xAI, LM Studio…) |

API keys live per seat (`seats[].api_key`, masked when sent to the UI). The global OpenAI key is used only when
the base URL is `api.openai.com`; a third-party URL without its own key is an error, never a fallback.
Ready-made seats are the `PRESETS` list in `index.html`.

For the CLI providers, API-key environment variables are removed from the child process, so the tools use the
user's signed-in plan. The working directory is the first linked folder; others are passed with `--add-dir`.

## Building a prompt

Each turn sends the project context (description, instructions, enabled knowledge files and, for API seats, linked
code inlined up to the context limit; CLI seats read the files themselves), then the whole conversation. A seat's own
earlier messages become assistant turns; everyone else's are labelled `[User]`, `[Claude]`, `[Guest Ana]`, and so on.

## Questions and decisions

With `ask_user` on (default), `QUESTION_RULES` asks seats to end their message with a fenced ```` ```questions ````
JSON block when a decision is the user's. `extract_questions()` strips it into `message.questions`; the browser stops
the remaining steps of the round, shows a card, and posts the answers as a user message with `answers_to` and
`decisions`, which the server appends to `project.overview.decisions`. `build_project_context()` gives every seat the
overview (summary, features with status) and the decisions.

## Teamwork

`system_prompt()` gives every seat the teamwork rules (`TEAMWORK_RULES`) and, when the project has them, the whole
team's roles plus its own. Mode logic lives in the browser (`send()` in `index.html`): each step is one
`POST /speak` call, optionally with a moderator `instruction` and a `tag` shown on the message. *Team up* is three
kinds of step (`plan` → `part` per seat → `combined`); *Debate* adds rounds; *Final* adds one combining step.

## Storage

Plain JSON and Markdown under the per-user data folder (`%LOCALAPPDATA%\Ondari`, `~/Library/Application
Support/Ondari` or `~/.local/share/Ondari`; `ONDARI_DATA` overrides it): `projects/<id>/project.json`,
`knowledge/*.md`, `sessions/<id>.json`; `settings.json`; `guests.json`; `repos/<owner>__<name>`. Writes are atomic
(temp file, then replace).

- **Migration**: `migrate_legacy_data()` copies an old in-app `data/` folder on first start and leaves `MOVED-TO.txt`.
- **Import**: `import_roundtable()` copies projects from any data/projects/project/`.ondari` folder, never modifying
  the source, skipping projects that are already here, copying cloned repos and rewriting their paths.
- **Rescue**: `rescue_scan()` walks the usual user folders (depth ≤ 4, time-boxed) for `data/projects` and `.ondari`.
- **Autosave**: `autosave_loop()` mirrors each project folder into `<project folder>/.ondari/` every 5 seconds when
  it changed (copies changed files, removes deleted ones) and adds `/.ondari/` to `.git/info/exclude`.

## Development

```bash
ONDARI_MOCK=1 python server.py --browser   # API/Ollama seats return canned replies
ONDARI_DATA=/tmp/rt-data python server.py  # use a throwaway data folder
```

To test the CLI seats without real accounts, put small stand-in `claude` and `codex` scripts first on your `PATH`.
