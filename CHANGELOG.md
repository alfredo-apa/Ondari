# Changelog

All notable changes to Ondari (called Round Table before 0.14.0) are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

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

## [0.15.0] - 2026-12-08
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

## [0.13.1] - 2026-12-06
### Fixed
- **Your tasks never closed on their own.** The AIs could hand you tasks but had no way to close them, so finished
  work stayed open until you ticked it. Now an AI closes a task when the table shows you've done it (or that it no
  longer applies) and says so under its reply. Closed tasks show who closed them and why; untick to reopen.
### Added
- **Check my tasks** (Overview → Your tasks): an AI reads every round table in the project since your open tasks were
  handed out, plus the recorded decisions, and closes what's finished. Useful when a task was given in one table and
  done in another. The AIs take turns doing the check.

## [0.13.0] - 2026-12-06 — public preview
### Changed
- **License**: Round Table is now free for noncommercial use under the **PolyForm Noncommercial License 1.0.0**
  (previously Apache-2.0). The NOTICE file carries two `Required Notice:` lines, including the credit
  "Built with Claude Opus 5.5 by Anthropic", that must travel with every copy.
- **Every AI is equal**: by default the AIs take turns going first, round after round. Debate rounds are opened by
  the next AI each time; quick answers, images and Team up's planner rotate too. **Settings → Who goes first** offers
  *Take turns* (default), *Random* or *Always in seat order*. @mentions and *First seat only (seat order)* always
  follow your choice. The final answer can also be written **taking turns**.
### Docs
- README (English and Spanish), user guide, guests, security and contributing rewritten for the preview; new
  ROADMAP.md.

## [0.12.10] - 2026-12-04
### Fixed
- "TypeError: unsupported operand type(s) for +=: 'NoneType' and 'str'" when suggesting commit messages on Windows. Git's output (UTF-8) was read with the Windows code page; accented letters such as Á or Í made Python return nothing. Git and the other tools Round Table runs are now always read as UTF-8, and a failed read can no longer turn into this error.

## [0.12.9] - 2026-12-02
### Fixed
- Opening Round Table on an unpaired phone (for example the installed app) showed only "No pairing in progress". It now always shows the pairing screen with the steps; the code only has to be active when you press Pair.
- The https address was shown as ready as soon as MagicDNS was on, even if "Set up https" hadn't worked. Round Table now asks Tailscale whether it's really serving it, and shows "Set up https" until it is.

## [0.12.8] - 2026-11-29
### Fixed
- You couldn't send anything while a table was working: Send was blocked without saying why, which looked like a freeze.
### Added
- **Write while the table works**: your message joins the conversation at once; the next AI to speak reads it and is told it's your newest instruction. If no AI read it before the round ends, a short follow-up round answers it automatically (tagged "follow-up").
- **■ Stop**: stops the round after the answer being written.

## [0.12.7] - 2026-11-29
### Fixed
- While a table was working, the conversation jumped to the bottom every 1.5 seconds, so you couldn't read further up. Now it only follows new messages if you're already at the bottom; if you scrolled up it stays put and shows a **↓ New messages** button. New messages are added without redrawing the rest, so a text selection is kept.
- Quieter log when a window closes before an answer arrives.

## [0.12.6] - 2026-11-29
### Fixed
- Text typed in Project settings (team roles, instructions, description, guest summary) disappeared after a few seconds: the 15-second project refresh redrew the window with the saved values. It no longer redraws over unsaved text, and these fields now save themselves when you leave each one ("Saved ✓").
- The same protection for a summary being edited in the Overview, and for the Phone and Connections windows while a tunnel is starting.

## [0.12.5] - 2026-11-29
### Fixed
- New project: the folder location was an unlabeled box that was easy to miss. It's now a labeled "Where to create the project folder" box with the full path the project will get, and "No code" explains where the project is kept instead.
### Added
- **Where it's saved** in the Overview: the project's code folders and its Round Table data folder, each with an **Open** button. After creating a project a message says where it went.

## [0.12.4] - 2026-11-29
### Added
- **AIs per round table**: a 🤖 menu at the top of each table: *Project default* (new tables), *AIs on in this table* or *No AIs in this table*. Tables without AIs show 👥 in the sidebar. Round Table enforces the table's choice; project-wide AI features (Refresh with AI, Draft it, commit suggestions) follow the project setting.

## [0.12.3] - 2026-11-29
### Added
- **Projects without AIs**: "No AIs" when creating a project, or the "AIs in this project" switch in Project settings → General. A space just for people: messages, images, documents, knowledge, tasks, decisions, commits and guests, with every AI control hidden. Round Table refuses any AI call for that project, and doesn't add the Round Table section to CLAUDE.md/AGENTS.md by default.

## [0.12.2] - 2026-11-29
### Added
- **Connections** (Settings → 🔌 Connections): one place to open and close, by hand, every way to reach Round Table, separately for **your devices** and for **guests**: Tailscale, same Wi-Fi, another private network, extra network ranges, and a public address (Cloudflare quick tunnel, Cloudflare tunnel with your domain, ngrok, or your own). Each role gets its own tunnel. Public addresses can close themselves after 1 h, 4 h, 12 h, 1 day or 1 week.
- Guest links now use whatever is open for guests, including a public address.
### Changed
- Guests' allowed networks are no longer fixed (they keep the old defaults: Tailscale and same Wi-Fi).

## [0.12.1] - 2026-11-29
### Added
- **More ways for the phone to connect** (Settings → 📱 Phone): Tailscale (default), same Wi-Fi, another private network (ZeroTier, WireGuard, Netbird…) plus your own network ranges, and a public address through a Cloudflare quick tunnel, a Cloudflare tunnel with your own domain, ngrok, or one you set up yourself. Round Table starts and stops cloudflared/ngrok for you and puts the address in the pairing QR and notifications.
### Security
- The pairing page only exists while a pairing code is shown on the laptop (important with a public address). Pairing cookies are marked Secure on https addresses.

## [0.12.0] - 2026-11-29
### Added
- **Phone access** (Settings → 📱 Phone): use Round Table from Android or iPhone through Tailscale while the laptop works at home. Pair each phone once with a 6-digit code (QR), install it from the browser like an app, and get notifications (via the free ntfy app) when a table finishes, has questions or hands you tasks. Phone-friendly layout with slide-in menu and overview. Optional "keep the laptop awake". See docs/phone.md.
- **Rounds run on the laptop**: a round keeps going if you close the window or lock the phone, and every window or phone sees its progress.
- **Continue in Claude Code / Codex**: opens a terminal in the project folder with Claude Code or Codex already reading `.roundtable/HANDOFF.md` (summary, decisions, your open tasks and the conversation).
- **Normal sessions know about Round Table**: autosave writes `.roundtable/CONTEXT.md` and adds a short section to `CLAUDE.md` and `AGENTS.md` pointing to it (can be turned off in Project settings → Autosave).
- **Documents**: PDF, Word, Excel, PowerPoint, OpenDocument, RTF and text files. Attach them in the message box (the AIs read their text; Claude Code can open the original, including scanned PDFs) and add them to the project knowledge or copy them to the project folder. Knowledge uploads now convert these files to text instead of storing unreadable binary.
### Changed
- Requirements: `pypdf` (PDF text) and `qrcode` (pairing QR). RoundTable.bat installs them on the next start.

## [0.11.0] - 2026-11-28
### Added
- **Your role on the team** (Settings): Project manager, Product owner, Developer, Designer, Tester, Domain expert, Learner, or your own words. Each project can override it in Team roles ("You" row). The AIs get guidance for working with that role (e.g. a project manager gets status, options and risks; a designer is asked for design decisions; a tester gets exact test steps).
- **Tasks for you**: the AIs can hand you work that fits your role. It shows under the reply and in **Your tasks** in the Overview, where you tick it off or add your own. The AIs see your open and finished tasks in every round.
- **Team up includes you**: when part of a task fits your role (a decision, a design, a test, a domain check), the planner gives it to you as a task instead of doing it for you.
- Your messages show your role.

## [0.10.2] - 2026-11-28
### Fixed
- Using two round tables at the same time froze the app: one global "busy" flag blocked every table, answers could land in the table you had switched to, and each AI turn held a browser connection open for minutes until the window ran out of connections. Each table now has its own state, AI turns run as background jobs that the window checks every 1.5 s, and the sidebar shows ⏳ on tables that are working.
### Added
- Two tables that edit the same folder take turns: the second waits ("waiting: another round table is editing this folder") so their changes never mix.
- A toast tells you when a table you're not looking at finishes or has questions for you.

## [0.10.1] - 2026-11-28
### Added
- **Quick answers**: simple questions ("what's the status?", "¿qué falta?", "is M0 ready?") go to one AI, answered in a few lines. Tasks (implement, create, fix, review, explain…) still go to the whole table. "Ask the whole table" under a quick answer runs the full round on the same question. On/off in Settings; also selectable as the "Quick answer" mode.
- Every AI is told to match the length of its answer to the question, and to reply in one line when a teammate already answered well.

## [0.10.0] - 2026-11-26
### Added
- **Images in the conversation**: attach (📎), paste (Ctrl+V) or drop images into the message box. Every image gets an "Add this image to the project folder?" card: pick the folder and file name, or keep it only in the conversation. The AIs are told where each image is.
- **The AIs look at images with your plans**: Claude Code opens them with its Read tool, Codex receives them with `--image`, Antigravity reads them from disk, and API seats get them as image content.
- **🎨 Create image**: the first active AI (or the one you @mention) creates the image in Round Table's own image folder, never in your code. Codex uses its image generation when your version has it; otherwise the AIs draw SVG or render a PNG with a short script. Results show in the chat with the same "add to project?" card.
- **@mentions and aliases**: type @ to pick an AI; only the AIs you mention answer (`@all` / `@todos` for everyone). Add aliases per AI in Settings → Seats (e.g. "claudio, cl"). The AIs know their aliases and can address each other with @.
### Fixed
- Claude Code gets a single allowed-tools list when it has images and build commands in the same turn.

## [0.9.9] - 2026-11-26
### Fixed
- Permissions set in Project settings were ignored because "Let them edit files" started unticked on every launch. The switch is now on by default and remembered per project; the Permissions tab warns (with a "Turn edits on" button) when it's off.
- Claude Code: allowed build/test commands are passed one rule per argument, in both rule spellings, so `dotnet build`/`dotnet test` with any arguments are accepted.
- Codex at "Edit + run": network access for package restore and write access to the NuGet/npm/pip caches, so builds can run inside its sandbox.
### Added
- Every AI reply shows the access it actually had (👁 Read only, ✎ Edit files, ✎▶ Edit + run) and why, e.g. "edits are switched off for this round".

## [0.9.8] - 2026-11-26
### Added
- **General instructions** in Settings: apply to every project and every AI. Project instructions and team roles add to them and win where they are more specific.
- **Project settings popup** (⚙ Project settings): General, Permissions, Knowledge, Code and Autosave sections. The right panel is now the Overview, with quick Commit/Pull buttons.
- **Permissions per AI**: Read only, Edit files, or Edit + run build & tests, with a list of allowed commands (default: dotnet build, dotnet test, npm test, npm run build, python -m pytest). Seat buttons show the level (👁 / ✎ / ✎▶) for the next round.
### Unchanged safety rules
- "Let them edit files" unticked = everyone read-only. Guest messages are always read-only. The AIs never commit.

## [0.9.7] - 2026-11-25

### Added
- **Commit** from the app: a **Commit** button per repo and a **Review & commit** bar after AI edits. Pick files,
  view diffs, write the message or have an AI **suggest** it or **prepare** several grouped commits, then commit and
  optionally push. Round Table runs Git; the AIs only suggest.

## [0.9.6] - 2026-11-25

### Changed
- **Team up** is balanced: the planner alternates between requests, a different seat combines the parts, and the
  parts run at the same time when edits are off. Before, the first seat planned, worked and combined, so the other
  seat had a single turn at the end.
- A progress line shows the Team up steps (plan → parts → combine) and the current one.

## [0.9.5] - 2026-11-25

### Fixed
- Text in the desktop window couldn't be selected (pywebview disables selection by default). You can now select and
  copy any part of a message, besides the Copy buttons.

## [0.9.4] - 2026-11-25

### Fixed
- On Windows, a new version could show the **old version's page** (no Overview tab) inside its new window: an old
  copy kept running in the background and Windows let both share the same port, with the old one answering.
  Round Table now owns its ports exclusively, checks that the page really comes from itself before opening the
  window (otherwise it moves to a free port), and stops old copies more reliably (PowerShell, then `netstat`).

## [0.9.3] - 2026-11-25

### Fixed
- Two copies could run at once (an older one left in the background), showing an outdated window. Starting
  Round Table now closes any copy that's already running, older versions included, so only the newest one runs.
- The taskbar showed Python's icon: the window now uses Round Table's own icon and taskbar identity on Windows.
- **Quit** now closes the desktop or app window too, not just the background server.

### Changed
- The version is shown next to the app name and in the window title.

## [0.9.2] - 2026-11-25

### Added
- **Questions for you** (on by default): the AIs ask instead of guessing when a decision is yours. Questions appear as
  cards with options, the table pauses, and answers are saved as decisions every later round follows.
- **Overview panel**: project summary, features with status and the decisions log, with **Refresh with AI**
  (reviewed before saving). The AIs see it in every round.
- **Quit** button, and Settings shows which window mode is in use and why.

### Fixed
- Round Table could open in a browser tab instead of its own window. It now installs/repairs the desktop window
  component, falls back to a Microsoft Edge app window, and only then to a browser tab with an explanation.
  `RoundTable.bat` prefers Python 3.13/3.12/3.11 and rebuilds its environment once if needed.
- Startup notes are written to `roundtable.log` in the data folder.

## [0.9.1] - 2026-11-25

### Fixed
- Updating could leave your projects behind: they were stored inside the program folder. Projects now live in a fixed
  per-user folder (`%LOCALAPPDATA%\RoundTable` on Windows), and older in-app data is copied there automatically.

### Added
- **Autosave**: every project keeps a `.roundtable` copy of itself in its own folder (excluded from Git), and can be
  fully restored from it.
- **Find earlier projects**: with no projects, Round Table searches the usual folders for earlier data and autosave
  copies, and offers to import them.
- **Import** tabs: Round Table projects from any folder (no zip needed), existing folders as projects, and exports as a
  zip, an unzipped folder or `conversations.json`, with Browse buttons.
- **New project** can use a folder that already exists (description from its README), or no code at all.
- Settings shows where your data is stored.

## [0.9.0] - 2026-11-25 (release candidate for 1.0.0)

### Added
- Round tables with Claude and ChatGPT: *Round table*, *Independent*, *Debate* modes and an optional final merged answer.
- **Team up** mode: one seat plans and splits the work, each seat delivers its part, one seat combines the parts.
- Optional per-project **team roles**, and teamwork rules for the AIs in every mode.
- **Add an AI** gallery: ready-made seats grouped by *subscription*, *free local* and *API key*.
- Google Gemini through **Antigravity CLI** (Google account; experimental) or the **Gemini API**.
- OpenRouter, Mistral, Groq, DeepSeek, xAI, LM Studio and any OpenAI-compatible API, with **per-seat API keys**.
- Subscription-first seats through the official CLIs: Claude Code and Codex, with API-key variables hidden from them.
- Optional seats: Ollama/LM Studio (local) and the Anthropic/OpenAI APIs (paid, opt-in).
- Projects with instructions, knowledge files, **Brief** condensing, and a context counter.
- Linked code folders: read-only by default, opt-in file edits (never committed), changed-file reporting.
- New projects can create their code folder with Git and an optional private GitHub repo; folder picker.
- GitHub: clone, pull, list your repos; branch, recent commits and uncommitted changes shown to the seats.
- Import of ChatGPT and Claude data exports, including Claude projects.
- Guests: private invite links, read-only by default, approval for participating and for project files,
  a guest-readable project summary, host-controlled AI answers, and a separate guest-only port.
- English and Spanish interface, following the system language by default.
- Light and dark themes, following the system by default.
- Desktop window (pywebview), desktop shortcut, single-file `.exe` build, app icon pack.
