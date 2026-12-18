# Architecture

Ondari is deliberately small: one Python file with no required third-party packages, plus static web pages.

```
server.py            HTTP server, projects, sessions, model calls, git, imports, guests
static/index.html    the host app (vanilla JS, no build step)
static/guest.html    the page invited guests see
static/i18n.js       English/Spanish interface text, applied to both pages
static/icons/        app and interface icons
static/sw.js         the phone app's service worker (offline "can't reach your computer" page; caches nothing)
Ondari.bat           Windows launcher from the source: creates .venv, installs what's needed, adds a desktop shortcut
build_exe.bat        PyInstaller one-file build with the app icon, by hand
tests/               automatic tests (python -m unittest discover -s tests -v)
.github/workflows/   ci.yml runs the tests on Windows and Linux; release.yml builds and publishes Ondari.exe
```

## Window

`open_window()` tries pywebview (installing it once if missing), then Edge/Chrome with `--app=<url>` and its own
profile under the data folder, then the default browser. Closing a desktop or app window stops the server;
a browser tab needs **Quit** (`POST /api/quit`). Startup notes go to `ondari.log`.

## Processes and ports

- **Host server**: `127.0.0.1:8765` only. It rejects requests whose `Host` header isn't `127.0.0.1`/`localhost`
  (blocks DNS rebinding), requires `application/json` for writes (forces a CORS preflight that browsers block),
  refuses writes with a foreign `Origin`, and sends `X-Frame-Options: SAMEORIGIN`.
  With pywebview installed, it's shown in a native window; otherwise in the default browser.
- **Guest server**: `0.0.0.0:8766`, started only when guest access is on. It accepts only Tailscale
  (`100.64.0.0/10`, `fd7a:115c:a1e0::/48`), private-network and loopback addresses, and serves only
  `/g/<token>` (with a strict Content-Security-Policy), `/i18n.js`, `/icons/*` and `/gapi/<token>/*`
  (`state?table=`, `message`, `request`, `knowledge/<name>`, and `snapshot` when the host allows a copy). It never
  routes to the host API. An invite (`guests.json`) covers one session (`sid`) or the whole project (`sid` empty),
  and may have `expires`; `guest_live()` checks both.
- **Phone server**: `0.0.0.0:8767`, started only when phone access is on, for the networks opened in Connections.
  Paired devices only: `rt_dev` cookie (hash stored), pairing by 6-digit code or the device's recovery key (`/pair`),
  `POST /api/me/recovery` for a new key. It serves the host app and API, minus laptop-only routes.
- **Tunnels**: `_ensure_tunnel()` starts cloudflared or ngrok per role, or Tailscale Funnel for guests
  (`tailscale funnel --bg --https=8443`, turned off on quit).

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
team's roles plus its own. Rounds run on the server (`run_round()`, started by
`POST /api/projects/<pid>/sessions/<sid>/round`), so they keep going when the window closes; windows and phones follow
them with `GET …/run` and can stop them (`POST …/stop`). `arrange()` decides who goes first (take turns, random or
seat order). *Team up* is three kinds of step (`plan` → `part` per seat → `combined`); *Debate* adds rounds; *Final*
adds one combining step. Messages written during a round are read by the next AI, or answered in a follow-up round.

### Teammates and notes

A guest with role `teammate` (`guests.json`: `can_edit`, `rounds_per_day`, `rounds{date:n}`, `team_role`) gets extra
`/gapi/<token>/…` routes handled by `teammate_api()`: `round` (calls `start_round()` with `started_by`, checks
`teammate_rounds_left()`, keeps edits only if `can_edit`), `stop`, `task`, `note`, `commit-request` and
`code/{folders,tree,file,changes,diff,log,commit}` (`teammate_code()`; `_inside()` keeps paths inside a linked
folder and rejects hidden and `CODE_SKIP_DIRS` parts). `build_project_context()` lists teammates and the project's
other tables for the AIs. Tasks carry a `for` field (a teammate's name, or empty for you); an AI's own tasks also carry `ai` (the seat id).
`build_project_context(seat=…)` shows each AI its own list with `AI_TASKS_GUIDE`; in a tasks block `"for": "me"` or
another seat's name makes an AI task. AI tasks can be closed by any AI, even after a guest's message.

Notes: AIs write a ```` ```note ```` block (`extract_notes()`), people use `POST /api/projects/<pid>/notes`.
`create_note()` resolves the target (`resolve_table()`: id, id prefix or exact title), adds a `role: "note"` message
to it and an entry to `project.notes`; only notes from people (`wake`) start a read-only round there.
`transcript_for()` labels notes so the AIs see where they came from.

Commit requests live in `overview.commit_requests`; `git/commit` with `requests:[id]` adds `Requested-by:` trailers
and closes them. `POST /api/projects/<pid>/backup` (`backup_repos()`) runs `git bundle create --all` and
`git bundle verify` for each linked repo.

## Shared with me

When you add someone else's invite link, your server becomes their guest: `shared_api()` proxies `/gapi` calls to
their guest server (`remote_gapi()`, short timeouts). Unreachable → `Offline`, and `shared_offline_state()` returns
the saved snapshot if the host allows a copy, otherwise nothing. A 403 (revoked or expired) deletes the snapshot.
Entries live in `shared.json`, snapshots in `shared/<id>.json`.

## Updates

`check_update()` reads the public GitHub releases list at most every 12 hours (setting `update_check`) and reports a
newer tag. Nothing is downloaded or installed.

## Storage

Plain JSON and Markdown under the per-user data folder (`%LOCALAPPDATA%\Ondari`, `~/Library/Application
Support/Ondari` or `~/.local/share/Ondari`; `ONDARI_DATA` overrides it): `projects/<id>/project.json`,
`knowledge/*.md`, `sessions/<id>.json`, `images/`, `docs/`; `settings.json` (with paired phones' hashes);
`guests.json`; `shared.json` and `shared/`; notes in `project.json` (`notes`) and commit requests in its overview; `repos/<owner>__<name>`; `ondari.log`. Writes are atomic
(temp file, then replace).

- **Migration**: `migrate_old_name_data()` copies the Round Table data folder to the Ondari one on first start
  (`MOVED-TO-ONDARI.txt` stays behind); `migrate_legacy_data()` copies an old in-app `data/` folder. In project
  folders, `adopt_old_autosave()` renames `.roundtable` to `.ondari`, and `ensure_pointer()` replaces the old
  `CLAUDE.md`/`AGENTS.md` block in place.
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

Run the tests before sending changes: `python -m unittest discover -s tests -v`. GitHub runs them on Windows and Linux
for every push and pull request.
