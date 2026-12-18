# Changelog

All notable changes to Ondari (called Round Table before 0.14.0) are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.17.0] - 2026-12-18
### Added
- **Teammate role** for guests: besides Viewer and Participant, a teammate can **Ask the table** (start rounds, up to
  a daily limit you set), **Stop** a round, gets their own tasks from the AIs and ticks them off, and has a role the
  AIs know about (for example QA). Their rounds are read-only unless you allow **Their rounds may edit code**.
  Works in the browser and in **Shared with me**.
- **Read-only code view** for teammates: files, uncommitted changes with diffs, and history. Secrets files and
  hidden or build folders are never shown.
- **Ask to commit**: a teammate sends a commit request; you see it under **Commit requests** in the Overview and
  **Review & commit** opens the commit window with their message. The commit records them with `Requested-by:`.
- **Notes between tables**: **📨 Note** sends a short note to another round table of the project; its AIs read it in
  their next round, and you can ask that table to answer right away. The AIs can leave notes for other tables too
  (those never start a round by themselves). Open notes are listed in the Overview.
- **Back up repo** (Project settings → Code): saves each linked repo with its full history as a checked `.bundle`
  file in a folder you choose. Useful for projects that stay off GitHub.
- The Overview panel folds: click a section (Tasks, Commit requests, Notes between tables, Features, Decisions) to
  open or close it. Tasks are grouped by person (you, then each teammate) with a **Recently done** group, each
  foldable, plus **Expand all / Fold all**. Ondari remembers what you folded for each project.
- **Each AI has its own task list.** When an AI commits to something for later, it adds it to its list; it can hand
  work to another AI by name, works through its list in later rounds and ticks tasks off when they're done. Each AI's
  list is a group in the Overview, and you can add tasks for an AI yourself (**Add a task** → pick the AI).
### Changed
- Tasks can be for a teammate; the Overview shows whose they are.
- The AIs are told who else is on the team and which other tables the project has.
### Fixed
- The commit window no longer ticks files that look like they hold secrets (`.env`, keys, credentials…) by
  default; they're marked *may hold secrets*.
- The Overview's header buttons (Share project, Project settings) overflowed on narrower windows; they now wrap.
- A teammate's messages are labeled *teammate*, not *guest*.
### Docs
- Teammates (guests.md), notes between tables and backups (user guide), SECURITY and architecture updated.
- The changelog lists everything before 0.14.0 in one section, then each version on its own.
- Guides brought up to date: Shared with me, recovery key, offline screen, updates, the .exe, troubleshooting for the
  rename, architecture (phone server, tunnels, Shared with me, tests), releasing from the GitHub website, new
  screenshots.

## [0.16.0] - 2026-12-09
### Added
- **Share a whole project**, not just one table: **Share project** in the Overview, or *The whole project* in Share.
  Guests pick the table they're reading, including tables you start later.
- **Temporary or permanent invites**: 1 hour, 1 day, 1 week, or until you revoke. Change it later, or give an expired
  guest access again.
- **Shared with me**: if a guest has Ondari, they add your link in their own app and follow your project or table
  there, write when allowed, and ask for permissions.
- **Keep a copy** (per guest, off by default): their Ondari saves what they can see, so they can read it when your
  computer is off. They see **No connection** while you're away. Turning it off, revoking or expiring deletes the copy.
- The guest page tells guests who have Ondari how to follow along from their app.
### Changed
- The Share window is translated into Spanish.

## [0.15.0] - 2026-12-08 (not released on its own: included in the 0.16.0 release)
### Added
- **Ondari.exe from GitHub.** Each version is built on Windows by GitHub, checked to start, and published on the
  Releases page with the source. Testers no longer need Python.
- **Phone recovery key.** Pairing gives the phone a key to save. If the phone ever loses its pairing, type the key on
  the pairing page to get back in, without the laptop. Phones paired earlier can make one in Settings.
- **"Can't reach your computer" screen** on the phone, saying what to check (Tailscale, the laptop asleep, Ondari
  closed) and trying again by itself. Inside the app, a banner shows when the connection drops and goes away when it's
  back.
- **Update notice**: Ondari tells you when a newer version is on GitHub (twice-a-day check, can be turned off;
  nothing about you is sent). Settings → Check now.
- **Tailscale Funnel for guests**, built in: Connections → Guests → Public address → Tailscale Funnel. Guests open the
  link in any browser; nothing to install. It closes when you quit.
- **PDF preview** inside Ondari (👁 Preview on a document card).
- **Thumbnails of images the AIs mention** by path (for example `docs/mockup.png`), from the project's own folders.
- **Automatic tests** (27 so far: tasks, the rename, images, guests, phone pairing, Funnel, security), run by GitHub on
  Windows and Linux on every push.
- Bug-report and idea forms on GitHub (English and Spanish).
### Fixed
- **Phones kept losing their pairing.** Pairing now always happens on one address (the https one when it's set up),
  so the app and Chrome aren't paired separately, and re-pairing a phone replaces its old entry instead of adding
  another "Android phone".
- **Helper jobs always went to the first AI.** Refresh with AI, Draft summary, knowledge briefs and commit messages
  now go to the AIs at this table in turn.
### Security
- The main window refuses changes sent from other websites (Origin check) and can't be framed by them.
- The guest page has a strict Content-Security-Policy: it can only talk to its own server.
- A guest can't make a line look like it came from you (`[User]:` lines in guest messages are marked as quoted).
- Very large requests are refused, and malformed pairing requests no longer cause errors.

## [0.14.0] - 2026-12-08
### Changed
- **Round Table is now called Ondari.** "Round Table" was already used by several other AI products. Conversations are
  still called round tables.
- **Your data moves by itself.** On the first start, Ondari copies everything from `%LOCALAPPDATA%\RoundTable` to
  `%LOCALAPPDATA%\Ondari`: projects, settings, roles, paired phones and guest links. Nothing is deleted; the old
  folder stays as a backup with a `MOVED-TO-ONDARI.txt` note. An older Round Table still running is closed first.
- **Project folders:** the hidden `.roundtable` folder is renamed to `.ondari` the next time it's saved, and the
  Round Table section in `CLAUDE.md` / `AGENTS.md` is replaced in place (not duplicated).
- `RoundTable.bat` is now `Ondari.bat`, and the built app is `Ondari.exe`. Environment variables are `ONDARI_DATA`,
  `ONDARI_PORT` and `ONDARI_MOCK`; the old `ROUNDTABLE_*` names still work.

## Before 0.14.0: Round Table (0.9.0 to 0.13.1, November 25 to December 6, 2026)

Ondari was called **Round Table** in these versions. In short, what they built:

### Round tables
- Claude and ChatGPT (and optionally Gemini/Antigravity, local models and API seats) answering together in
  **Round table**, **Team up**, **Independent** and **Debate** modes, with an optional final merged answer.
- **Every AI is equal**: they take turns going first; *Settings → Who goes first* can make it random or fixed.
- **Quick answers** for simple questions, **@mentions** and aliases, and writing to the table while it works
  (with **■ Stop** and automatic follow-up rounds).
- **Questions for you** as cards that pause the table, saved as decisions.
- Several tables can work at once; rounds run on the computer, so closing the window doesn't stop them.

### You on the team
- **Your role** (Project manager, Developer, Tester…), **Tasks for you** in the Overview, Team up giving you your
  part, and the AIs closing tasks you've done (**Check my tasks** across tables).
- **Overview**: summary, features, decisions, your tasks, where it's saved.

### Projects and code
- Projects with instructions, general instructions for every project, knowledge files and briefs, team roles,
  **Project settings** (General, Permissions, Knowledge, Code, Autosave), projects and tables **without AIs**.
- Linked code folders, GitHub clone/pull, **permissions per AI** (Read only, Edit files, Edit + run build & tests)
  shown on every reply, **Commit** from the app with AI-suggested messages; the AIs never commit.
- **Images** (attach, analyze, create with 🎨) and **documents** (PDF, Word, Excel, PowerPoint, OpenDocument, RTF).
- **Continue in Claude Code / Codex**, and a pointer in `CLAUDE.md` / `AGENTS.md` so normal sessions know the context.
- Import of Claude and ChatGPT exports and Claude projects; autosave copy in each project folder; data kept outside
  the program folder.

### Phone, guests and connections
- **Phone access** over Tailscale with pairing codes, installable as an app, ntfy notifications, keep-awake.
- **Guests** with private links, read-only by default, approvals for participating and project files.
- **Connections**: Tailscale, same Wi-Fi, private networks and public addresses (Cloudflare, ngrok, your own),
  separately for your devices and guests, with auto-close.

### App
- Desktop window, single-file `.exe` build, English and Spanish, light and dark themes.
- **License**: free for noncommercial use (PolyForm Noncommercial 1.0.0) since 0.13.0, with the credit
  "Built with Claude Opus 5.5 by Anthropic".

Many fixes along the way, among them: permissions not applying, two tables freezing the app, typed text vanishing in
Project settings, the conversation jumping while reading, phones showing "No pairing in progress", and a commit error
on Windows with accented file names.
