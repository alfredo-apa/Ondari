# User guide

## Contents

1. [Setup](#setup)
2. [Settings that apply everywhere](#settings-that-apply-everywhere)
3. [Projects](#projects)
4. [Round tables](#round-tables)
5. [Who goes first](#who-goes-first)
6. [Talking to the table](#talking-to-the-table)
7. [You on the team: decisions and tasks](#you-on-the-team-decisions-and-tasks)
8. [Notes between tables](#notes-between-tables)
9. [Letting the AIs edit files](#letting-the-ais-edit-files)
10. [Committing](#committing)
11. [Code: GitHub and local folders](#code-github-and-local-folders)
12. [Backing up a repo](#backing-up-a-repo)
13. [Images and documents](#images-and-documents)
14. [Knowledge files](#knowledge-files)
15. [Projects and tables without AIs](#projects-and-tables-without-ais)
16. [Continue in Claude Code or Codex](#continue-in-claude-code-or-codex)
17. [Importing](#importing)
18. [Seats: adding more AIs](#seats-adding-more-ais)
19. [Phone, guests and connections](#phone-guests-and-connections)
20. [Shared with me](#shared-with-me)
21. [Saving your usage limits](#saving-your-usage-limits)
22. [Autosave and where your data lives](#autosave-and-where-your-data-lives)
23. [Updating](#updating)

## Setup

See [Install](../README.md#install-windows) in the README. In short: Node.js and Git, then the two command-line tools
signed in with your own accounts, then `Ondari.exe` from the Releases page (or `Ondari.bat` from the source, with
Python).

**Settings** (the sliders icon) checks the tools. A ✓ means installed; Codex also shows whether you're signed in.
If a seat later says it isn't signed in, run `claude` or `codex login` once in a normal PowerShell window.

## Settings that apply everywhere

- **General instructions**: written once and sent to every AI in every project (for example "Answer in Spanish",
  "I'm learning React: explain new concepts"). Each project's instructions and team roles are added after them and
  win where they're more specific.
- **Your role on the team**: Project manager, Product owner, Developer, Designer, Tester, Domain expert, Learner, or
  your own words. See [You on the team](#you-on-the-team-decisions-and-tasks).
- **Who goes first**: see [Who goes first](#who-goes-first).
- **Quick answers**: simple questions get a short answer from one AI (on by default).
- **Updates**: Ondari checks GitHub twice a day and tells you when a new version is out (nothing about you is sent).
  Turn it off, or press **Check now**, in Settings.
- **Your name** (guests see it), where new project folders go, limits, API keys and a GitHub token are under
  **Optional**. **🔌 Connections** and **📱 Phone** are covered in [Phone, guests and connections](#phone-guests-and-connections).
- The buttons under the title cycle **◐ Auto / Light / Dark** and **🌐 Auto / English / Español**. Auto follows your
  system. Only the interface is translated; to have the AIs answer in Spanish, say so in your general instructions.

## Projects

Click **Project** and fill in the name and description (every AI reads the description). Under **Code**, choose:

- **Create a new code folder (with Git) and link it**: the box **📁 Where to create the project folder** shows the
  exact folder it will create. Ondari initialises Git with a first commit and, with a GitHub token in
  Settings, can also create a **private GitHub repo**.
- **Use a folder that already exists on this computer**: it's linked, not copied. If the folder has a `.ondari`
  autosave copy, the whole project is restored from it.
- **No code**: for writing, planning or questions. You can link a folder later.
- **No AIs**: see [Projects and tables without AIs](#projects-and-tables-without-ais).

The right panel is the project's **Overview**:

- **Your tasks**: things the AIs handed you, and your own. The AIs tick them off when they see you've done them; you
  can tick them yourself too.
- **Summary** and **Features** (*Planned*, *In progress*, *Done*): edit them yourself, or **Refresh with AI** to get a
  proposal you accept or cancel.
- **Decisions**: every answer you gave to the AIs' questions.
- **Code** and **📁 Where it's saved**: quick Commit and Pull, and the project's folders with **Open** buttons.
- **Share project** (top of the Overview): invite someone to the whole project. See [Guests](guests.md).

The AIs see the overview, your tasks and your decisions in every round.

**⚙ Project settings** (top of the Overview) opens a window with:

- **General**: name, description, AIs on/off, project instructions, whether the AIs ask you about decisions, team
  roles (including **You**, which can override your role from Settings), the summary for guests, and Delete. These
  fields save themselves when you leave each one.
- **Permissions**: what each AI may do with your files. See [Letting the AIs edit files](#letting-the-ais-edit-files).
- **Knowledge**, **Code** and **Autosave**.

## Round tables

A round table is one conversation inside a project. Choose who sits at the table with the AI buttons under the
message box, then a mode:

| Mode | What happens |
|---|---|
| **Round table** | The AIs answer one after another; each reads the previous answers. |
| **Team up** | One AI plans and splits the work, every AI does its part, and another combines them. Parts run at the same time when edits are off, and one after another when edits are on. Best for bigger tasks. |
| **Independent** | Each AI answers without seeing the others. Good for second opinions. |
| **Debate** | 2–4 rounds where the AIs respond to each other's latest points. |
| **Quick answer** | One AI, a few lines. Simple questions use it automatically. |
| **First seat only (seat order)** | Only the first selected AI, in the order of the seats. |

**Final** lets one AI write a merged answer at the end: a specific AI, or **taking turns**.

In every mode the AIs are told to work as a team: build on each other instead of repeating, split work and say who
does what, keep shared names and decisions consistent, disagree with reasons, match the length of the answer to the
question, and follow your decisions.

Hover a message to **Copy**, **Save to project** (it becomes a knowledge file) or delete it. **Export .md** saves the
whole table as Markdown. Each AI reply shows the access it had (👁 read only, ✎ edit, ✎▶ edit and run).

## Who goes first

Every AI is equal unless you decide otherwise. **Settings → Who goes first**:

- **Take turns** (default): each round a different AI starts. In a debate, each debate round is opened by the next
  AI. Quick answers, images and Team up's planner also take turns.
- **Random order every round**.
- **Always in seat order**: the order of the seats in Settings.

Your explicit choices always win: **@mentions** answer in the order you wrote them, and **First seat only** always
uses the first seat.

## Talking to the table

- **@mentions**: type `@` to pick an AI; only the AIs you mention answer. `@all` (or `@todos`) calls everyone. Give
  each AI extra names in **Settings → Seats → Aliases for @**.
- **Quick answers**: short questions like "what's the status?" or "what's pending?" go to one AI and get a few lines.
  Tasks (implement, fix, review, explain…) still go to the whole table. **Ask the whole table** under a quick
  answer runs the full round on the same question.
- **Write while they work**: you can always send. The next AI to speak reads your message and is told it's your
  newest instruction. If the round ends before any AI read it, a short **follow-up** round answers it.
- **■ Stop** ends the round after the answer being written now.
- **Several tables at once**: each table works on its own; ⏳ in the sidebar shows which are working. Two tables
  that edit the same folder take turns.
- If you scroll up to read, the conversation stays where you are and shows **↓ New messages**.

## You on the team: decisions and tasks

**Questions for you.** When a choice is yours (scope and priorities, trade-offs, names users will see, data or
money handling, anything costly to undo), the AIs ask instead of guessing. Questions appear as a card with options
and a box for your own answer; **the table pauses** until you answer; your answers become **decisions**. Turn it off
per project in Project settings → General.

**Your role.** With a role set, the AIs work with you as that teammate: a project manager gets status, options and
risks; a designer is asked for design decisions; a tester gets exact steps to test; a domain expert is asked to
confirm rules; a learner gets explanations and room to try.

**Tasks.** When something is yours to do, an AI hands it to you. It shows under the reply and in **Your tasks** in the
Overview. In Team up, the planner gives you your part as a task instead of doing it for you.

The AIs also **close** your tasks. When you tell a table you've done something ("I approved D-008", "tests pass"), or
they can see it done, they tick it off and say so under their reply (✅ Closed in Your tasks). A task that no longer
applies is marked *dropped*. Tasks are often handed out in one table and finished in another, so **Your tasks → Check
my tasks** has an AI read every table in the project and close what's finished; the AIs take turns doing it. Closed
tasks show who closed them and why. Untick one to reopen it. A guest can't close your tasks.

**Team roles** (Project settings → General) give each AI a focus, for example *Claude: builder* and *ChatGPT:
reviewer*. Every AI sees the whole team's roles, and Team up uses them when splitting the work.

Each AI also keeps **its own task list**. When an AI says it will do something later (after a decision, in the
next round, once another AI finishes), it adds that to its list; it can also hand a task to another AI by name. The
AIs see their own list in every round, work through it, and tick tasks off when they're done. You can add a task for
an AI yourself: write it under **Add a task** and pick the AI instead of *For me*.

The tasks in the Overview are grouped: yours first, then each teammate's, then each AI's, then **Recently done**. Click a
group's name to fold or unfold it, or use ⊞ / ⊟ to expand or fold them all. Every section of the Overview folds the
same way, and Ondari remembers what you folded for each project.

## Notes between tables

Round tables of the same project can pass short messages to each other, so a decision in one table reaches the
others without copying whole conversations.

- **📨 Note** in a table's bar: pick the other table and write the note. It appears in that table as a note *from*
  this one, and that table's AIs read it in their next round. Tick **Ask that table to answer now** to start a
  read-only round there right away.
- The AIs know the other tables of the project by name and can leave a note for one when something matters to it
  (they write it in their answer; you see "📨 Left a note for «…»" under their message). A note from an AI never
  starts a round by itself, so tables can't keep each other busy.
- **Notes between tables** in the Overview lists the open notes. Tick one when it's been handled.
- Teammates can send notes to the tables they can see.

## Letting the AIs edit files

**Let them edit files** (under the message box) is remembered per project. When it's off, every AI is read-only.
When it's on, each AI gets the level you set in **Project settings → Permissions**:

- 👁 **Read only**: reads and searches, changes nothing.
- ✎ **Edit files**: changes files in the linked folders, runs no commands.
- ✎▶ **Edit + run build & tests**: may also run the commands you list (for example `dotnet build, dotnet test`),
  with any arguments.

The AIs **never commit**, a guest's message is always answered read-only, and edits are off in *Independent* mode so
two AIs don't change the same files at once.

## Committing

Nothing is committed unless you click. Ondari runs Git itself; the AIs only suggest messages.

- **Commit** in the Overview or in Project settings → Code, or **Review & commit** under the conversation after an
  AI edited files.
- Pick files, open their **diff**, and write the message yourself, or use **Suggest message** or **Let the AIs prepare
  commits** (a few commits, each with a message).
- **Push after committing** appears when the repo has a remote.
- If Git doesn't know your name and email yet, the dialog shows the two commands to run once.
- The `.ondari` autosave copy is never part of a commit.
- Files that look like they hold passwords or keys (`.env`, `*.pem`, `*.key`, `credentials…`, `secrets…`,
  `appsettings.Production.json` and similar) start **unticked**, marked *may hold secrets*. Add them to `.gitignore`.
- A teammate's **Ask to commit** request appears under **Commit requests** in the Overview. **Review & commit** opens
  this window with their message, and the commit records them with a `Requested-by:` line; **Dismiss** closes it.

## Code: GitHub and local folders

In Project settings → Code:

- **Clone** a URL or `owner/repo`; **Mine** lists your GitHub repos (needs the token in Settings).
- **Link a folder** that's already on your computer. **Pull** runs `git pull --ff-only`.
- **File patterns** limit which files count. `bin`, `obj`, `node_modules`, Unity's `Library` and `Temp` and similar
  folders are always skipped.

## Backing up a repo

Project settings → Code → **Back up repo → Back up now…**: pick a folder (an external or encrypted drive, for
example) and Ondari saves every linked Git repo, with its whole history and all branches, as one `.bundle` file and
checks it. The Code tab shows when the last backup was made. To restore, run `git clone <file>.bundle`.

This is useful when a project must stay off GitHub: your history then lives in more than one place.

## Images and documents

- **Attach** with 📎, Ctrl+V or drag and drop into the message box: images (up to 20 MB), and PDF, Word, Excel,
  PowerPoint, OpenDocument, RTF or text files (up to 50 MB).
- The AIs **look at images** with your plans (Claude Code opens them, Codex receives them) and **read documents'
  text**. Claude Code can also open the original, including scanned PDFs without text.
- Each image or document gets a card: **Add to the project folder** (choose the folder and name), **Add to
  knowledge** (documents), or **Only in this conversation**.
- **PDFs** have a **👁 Preview** button that opens them inside Ondari (on the phone they open in the phone's viewer).
- When an AI **mentions an image** from your project by its path (for example `docs/mockup.png`), a thumbnail
  appears under its reply; click it to see it full size. Only images inside the project's folders are shown.
- **🎨** asks an AI to create an image from your text. It's made in Ondari's own folder, never in your code.
  Codex makes real pictures if your version has image generation; otherwise you get an SVG or a PNG drawn with code.

## Knowledge files

Notes, specs and imported chats that every AI receives with every message. Uploading a PDF or Office file converts
it to text. Untick a file to leave it out; **Brief** has an AI condense a long file. Keep knowledge small:
everything enabled is sent with every reply.

## Projects and tables without AIs

Tick **No AIs** when creating a project, or switch **AIs in this project** off in Project settings → General, to use
Ondari as a space just for people: messages, guests, documents, images, knowledge, tasks, decisions and commits,
with nothing sent to any AI.

Each round table can also choose for itself with the **🤖 menu** at its top: *Project default*, *AIs on in this
table*, or *No AIs in this table* (shown with 👥 in the sidebar).

## Continue in Claude Code or Codex

**↗ Claude Code** and **↗ Codex** at the top of a round table open a terminal in the project folder, with that tool
reading `.ondari/HANDOFF.md`: summary, decisions, your open tasks and the conversation. Normal sessions also find
`.ondari/CONTEXT.md` through a short section Ondari adds to `CLAUDE.md` and `AGENTS.md` (turn it off in
Project settings → Autosave).

## Importing

**Import** has three tabs:

- **Claude / ChatGPT export**: request a data export in each app's settings, then choose the zip, the unzipped folder
  or `conversations.json`. ChatGPT chats become knowledge files; Claude projects become Ondari projects with
  their instructions and documents. Imports are one-time snapshots.
- **Ondari or Round Table projects**: from another copy, a backup or another computer. **Search this computer** looks in the
  usual places. Importing twice doesn't create duplicates.
- **Existing folder**: turn any folder into a project.

## Seats: adding more AIs

Each seat has a name, colour, provider, optional model and **aliases for @**. **+ Add an AI** opens a gallery:

| Group | Options | What you need |
|---|---|---|
| Uses your subscription | Claude Code, Codex, Antigravity CLI (Gemini, experimental) | the tool installed and signed in once |
| Free · runs on your computer | Ollama, LM Studio | the app installed and a model downloaded |
| API key | Gemini API, OpenRouter, Mistral, Groq, DeepSeek, xAI, Anthropic API, OpenAI API, any OpenAI-compatible service | a key from that company |

Each API seat stores its own key on your computer. **↻** lists the models a seat can use.

## Phone, guests and connections

- **[Phone](phone.md)**: use Ondari from your phone while your computer works, paired once with a code, with
  optional notifications.
- **[Guests](guests.md)**: share a round table or a whole project through a private link, for a while or
  permanently. Guests with Ondari follow it under **Shared with me**, with a saved copy if you allow it.
- **🔌 Connections** (Settings): one place to open and close each way in, separately for your devices and for guests:
  Tailscale, same Wi-Fi, other private networks, extra address ranges, and a public address (Tailscale Funnel for
  guests, Cloudflare quick tunnel, Cloudflare with your domain, ngrok, or one you set up yourself) that can close
  itself after a set time.
- When the connection to your computer drops (phone or browser tab), a banner says what to check and Ondari keeps
  trying by itself.

## Shared with me

When someone shares a project or a round table with you and you have Ondari, you can follow it from your own app
instead of the browser: **Shared with me → Add an invite link** in the sidebar, and paste the link.

- A dot shows the connection: 🟢 connected, ⚪ no connection (their computer is off or unreachable), 🔴 the invite
  was revoked or expired.
- Pick a table at the top when they shared the whole project. Write to it if they let you participate; otherwise ask
  with **Ask to participate** or **Ask to see project files**.
- If they allowed it, a copy is kept on your computer, so you can still read it with **No connection**. If they take
  that back, revoke the link or it expires, the copy is deleted.
- **✕** removes it from your list, with its copy.

## Saving your usage limits

- Let quick answers handle simple questions, and turn off a seat for everyday questions.
- Prefer **Round table** without a final answer. Debate with a final answer is about 4–7 replies per question;
  Team up with two AIs is 4 replies.
- Keep knowledge files short (use **Brief**), and start a new round table for a new topic: every reply re-reads the
  whole conversation.

## Autosave and where your data lives

Each project keeps a copy of itself in its folder, in a hidden **`.ondari`** folder (round tables, knowledge,
instructions, roles, guest summary, plus a readable `CONTEXT.md`). It updates a few seconds after every change and
is added to the repo's local Git exclude list, so it's never committed. Restore it anywhere with **Import → Existing
folder**. Guest links and API keys are never stored there.

Everything else lives in one per-user folder, outside the program folder, so updating Ondari never affects it
(**Settings → Optional** shows the path):

| System | Data folder |
|---|---|
| Windows | `%LOCALAPPDATA%\Ondari` |
| macOS | `~/Library/Application Support/Ondari` |
| Linux | `~/.local/share/Ondari` |

It contains `settings.json` (including any API keys, in plain text), `guests.json`, `shared.json` and `shared\…`
(projects shared with you, and their saved copies), `projects\…`, `repos\…` and `ondari.log`. Back it up; don't
share it.

If you used Ondari when it was called Round Table, its old folder (`%LOCALAPPDATA%\RoundTable`) was copied here on the
first start and kept as a backup. You can delete it once everything is in Ondari.

## Updating

Ondari tells you when a new version is on GitHub (Settings → *Tell me when a new version is out*, or **Check now**).
Download `Ondari.exe` from the release and replace the old one, or unzip the new source over the old folder. Your
projects aren't touched. What changed in each version is in the [changelog](../CHANGELOG.md).
