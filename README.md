<p align="center"><img src="static/icons/app-256.png" width="112" alt="Ondari logo"></p>

<h1 align="center">Ondari</h1>

<p align="center"><b>Claude, ChatGPT and other AIs at one table, on your own computer.</b><br>
Free for noncommercial use · Windows-first desktop app · English / Español</p>

<p align="center"><a href="README.es.md">Leer en español</a></p>

> **Preview (0.16).** Ondari is in public testing. It works and is used daily, but expect rough edges and
> changes before 1.0. Please [report problems](CONTRIBUTING.md#reporting-a-problem).
>
> Ondari was called **Round Table** before 0.14. Updating moves your projects over by itself.

---

Ondari is a local desktop app where **several AIs work on your projects together, with you as part of the
team**. You ask once: the AIs answer in turn, read each other's answers, build on them or challenge them, and ask
you when a decision is yours. They can read your code, and edit it if you allow them to.

It runs on the **subscriptions you already have**. Ondari drives each company's official command-line tool,
**Claude Code** and **Codex**, signed in with your own Claude and ChatGPT accounts. No API keys are needed.

<p align="center"><img src="docs/images/screenshot-main.png" width="860" alt="A round table where Claude and ChatGPT answer in turn"></p>

## Features

**Working together**
- **Round tables** with several modes: *Round table* (in turn), *Independent*, *Debate*, *Team up* (one plans,
  each does a part, another combines), *Quick answer* and *First seat only*, plus an optional final merged answer.
- **Every AI is equal.** By default they take turns going first, round after round (also in debates, quick answers
  and Team up). You can switch to random or a fixed seat order in Settings, and **@mentions** let you choose exactly
  who answers.
- **Quick answers**: simple questions ("what's the status?", "what's pending?") get a short answer from one AI,
  while real work still goes to the whole table.
- **You're on the team**: set your role (project manager, developer, designer, tester, domain expert, learner…).
  The AIs adapt, ask you what's yours to decide, and hand you **tasks** you tick off in the Overview.
- **Decisions**: when a choice is yours, the AIs ask with option cards; the table pauses, and your answers become
  decisions every later round follows.
- **Write while they work**: send a follow-up at any time; the next AI reads it. **Stop** ends a round after the
  current answer.

**Your projects**
- **Projects** with general instructions (for all projects), project instructions, team roles, knowledge files,
  linked code folders and an **Overview** (summary, features, decisions, your tasks).
- **Works in your repos**: the AIs read and search your files. Per AI you choose *Read only*, *Edit files* or
  *Edit + run build & tests* (with the commands you allow). They never commit.
- **Commit from the app**: pick files, see diffs, write the message or let an AI suggest it, and optionally push.
- **Images and documents**: paste or drop screenshots, PDFs, Word, Excel and PowerPoint files. The AIs see the
  images and read the documents, and you choose whether each one goes into the project. PDFs open in a preview, and
  project images an AI mentions show as thumbnails. **🎨** asks an AI to create an image.
- **AIs on or off** per project or per round table: a project, or just one table, can be for people only.
- **Never lose work**: data lives in a fixed per-user folder, and each project autosaves a hidden `.ondari`
  copy in its own folder (left out of Git). **Continue in Claude Code / Codex** opens a terminal that picks up
  where the table left off.

**From anywhere**
- **Your phone**: use Ondari from Android or iPhone while your computer works at home, installed from the
  browser like an app, with notifications. A recovery key gets a phone back in if it loses its pairing, and a clear
  screen says what to check when it can't reach your computer. See [Phone](docs/phone.md).
- **Guests**: share a round table or a whole project through a private link, for an hour, a day, a week or
  permanently. Guests start **read-only**; you approve if they can take part or see project files, and the AIs only
  answer them when you say so. Guests who have Ondari follow it under **Shared with me**, with a copy they can read
  offline if you allow it. See [Guests](docs/guests.md).
- **Teammates**: a guest role for working on a project together. A teammate starts rounds with the AIs (up to a daily
  limit), gets their own tasks, reads the code (read-only) and asks you to commit; your computer and your plans stay
  in charge.
- **Notes between tables**: round tables of a project leave each other short notes, so a decision in one reaches the
  others. **Back up repo** saves a project's Git history to a folder you choose, for projects that stay off GitHub.
- **Connections**: you open each way in by hand (Tailscale, same Wi-Fi, other private networks, or a public address
  through Tailscale Funnel, Cloudflare, ngrok or one you set up yourself), separately for your devices and
  for guests, with optional auto-close.

**And also**
- **Import** ChatGPT and Claude data exports, other Ondari (or Round Table) projects, or any existing folder.
- **More AIs**: Google Gemini (your Google account through Antigravity, or an API key), free local models (Ollama,
  LM Studio) and API services (OpenRouter, Mistral, Groq, DeepSeek, xAI, any OpenAI-compatible API).
- **English / Español**, light / dark, following your system by default.
- **Update notice** when a new version is out, and a Windows `Ondari.exe` built and tested by GitHub for each release.

## How it uses your subscriptions

The Claude and ChatGPT desktop and web apps can't be controlled by other programs. Ondari uses each
company's **official command-line tool** instead, which signs in with the same account:

| Seat | Tool | Signs in with |
|---|---|---|
| Claude | Claude Code (`claude`) | your Claude account (a plan that includes Claude Code) |
| ChatGPT | Codex (`codex`) | your ChatGPT account (a plan that includes Codex) |
| Gemini *(optional, experimental)* | Antigravity CLI (`agy`) | your Google account |

Replies count toward your plan's usage limits, as set by each provider's current terms. Ondari hides
API-key variables (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`…) from these tools, so they can't fall back
to pay-per-use billing. Coding agents use more of your limits than a normal chat; quick answers and turning off a
seat help for everyday questions.

> **What Ondari is not:** it doesn't connect to your claude.ai or chatgpt.com chats or automate their apps.
> Imports are one-time snapshots of your data exports.

## Install (Windows)

1. Install **Node.js LTS** from [nodejs.org](https://nodejs.org/) and **Git** from [git-scm.com](https://git-scm.com/).
2. Install the two tools in **PowerShell**:
   ```powershell
   npm install -g @anthropic-ai/claude-code
   npm install -g @openai/codex
   ```
3. Sign in once, in a normal (not Administrator) PowerShell: `claude` (sign in, then `/exit`) and
   `codex login` (choose *Sign in with ChatGPT*).
4. Download **`Ondari.exe`** from the [latest release](https://github.com/alfredo-apa/Ondari/releases) and put it
   somewhere permanent (for example a folder in Documents). Double-click it. Windows may warn that it's from an
   unknown publisher: choose **More info → Run anyway**. **Settings** shows ✓ when the tools are ready.

   No Python needed for the .exe. To run from the source instead, install **Python 3.11+** (tick *Add python.exe
   to PATH*), download the source zip and double-click **`Ondari.bat`**: the first run installs what it needs.

macOS and Linux: `./run.sh` (less tested).

### Updating

Ondari tells you when a new version is out (you can turn this off in Settings). Replace `Ondari.exe` with the new one
(or unzip the new source over the old folder) and start it. Your projects live in `%LOCALAPPDATA%\Ondari`, outside
the program, so they're always there.

## Quick start

1. **Project** → name it → choose where to create its folder (or link an existing one, or no code).
2. **Settings**: write your **general instructions** and pick **your role on the team**.
3. **⚙ Project settings**: project instructions, team roles and, if it has code, permissions per AI.
4. Ask the table. Start with **Round table** mode. Use **@Claude** or **@ChatGPT** to call one AI.

The full walkthrough is in the [User guide](docs/user-guide.md).

## Privacy and security

- Your projects, chats and settings stay on your computer (`%LOCALAPPDATA%\Ondari`, shown in Settings).
- Messages go only to the AI tools you use and to guests you invite.
- The main controls only open on your own computer. Phones must be paired with a code; guests use a separate
  guest-only port and a private link. Nothing is reachable from outside until you open it in **Connections**.

Details and how to report a vulnerability: [SECURITY.md](SECURITY.md). Don't put credentials or other people's
personal data (patients, customers) in prompts or knowledge files.

## Documentation

- [User guide](docs/user-guide.md): projects, modes, turn order, editing, Git, images, documents, Shared with me, settings
- [Phone](docs/phone.md) · [Guests](docs/guests.md) · [Troubleshooting](docs/troubleshooting.md)
- [Architecture](docs/architecture.md) · [Translations](docs/translations.md) · [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [Code of conduct](CODE_OF_CONDUCT.md)

## Credits and license

**Built with Claude Opus 5.5 by Anthropic.**

Ondari is **free for noncommercial use** under the [PolyForm Noncommercial License 1.0.0](LICENSE).
You can use it, study it, change it and share it for any noncommercial purpose: personal projects, study,
hobbies, research, and work done by charities, schools, public research and government organizations.
If you share it or a work based on it, include the license and the two `Required Notice:` lines from
[NOTICE](NOTICE), which carry the credit above. Selling it, offering it as a paid service or using it in a
business for profit needs separate permission from the copyright holder.

The source code is public, but because commercial use is restricted this is a *source-available* project,
not "open source" in the OSI sense.

Ondari is an independent project. It is not affiliated with, endorsed by, or sponsored by Anthropic, OpenAI,
Google or any other AI provider. "Claude" and "Claude Code" are trademarks of Anthropic, PBC. "ChatGPT" and "Codex" are
trademarks of OpenAI. "Gemini" and "Antigravity" are trademarks of Google LLC. Other names belong to their owners.
You're responsible for using each AI service under its own terms.
