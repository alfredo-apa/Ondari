# Security

## Reporting a problem

Please **don't** open a public issue for security problems. Use GitHub's
**Report a vulnerability** (private security advisory) on this repository instead, with steps to reproduce.
You'll get an answer as soon as possible; this is a volunteer project, so please allow a few days.

## Security model

Ondari runs on your own computer and acts with your permissions. Its rules:

**Your controls are local only.**
The host app listens on `127.0.0.1` only. It rejects requests addressed to any other host name (DNS rebinding),
accepts writes only as `application/json` and refuses writes whose `Origin` is another website, so other websites
can't drive it from your browser. Its pages can't be framed by other sites.

**Guests get a separate, limited door.**
Guest access is off by default. When on, a second server (port 8766) accepts only Tailscale, private-network and
loopback addresses. It serves only the shared round table, through an unguessable per-guest link that can be revoked.
It has no route to settings, other projects, other round tables, file paths, or the host API. The guest page may
only talk to its own server (strict Content-Security-Policy). A guest can't make a line look like it came from you
(typed `[User]:` lines are marked as quoted for the AIs) and can't close your tasks.
Knowledge files are hidden until the host approves, viewers and participants can't make the AIs answer, and their
messages can never trigger file edits. Messages are length- and rate-limited.

**Teammates get more, but never the keys.**
A teammate (a guest role you choose) can start rounds, up to a daily limit you set. Those rounds are read-only unless
you tick **Their rounds may edit code** for that teammate. They can read your linked code folders, but only inside
those folders: hidden files and folders (`.git`, `.env`…) and dependency/build folders are never listed or served,
paths can't leave the folder, and commit views leave out `.env*` files. They can't commit, push, change settings
or permissions, or see other projects. They can only *ask* you to commit, and the commit records who asked. A note
sent by an AI never starts a round in another table, so tables can't trigger each other in a loop.

**Guest links can be limited in time and scope.**
An invite covers one round table or one project, never more, and can expire by itself (1 hour, 1 day, 1 week). A
whole-project guest can only switch between that project's tables. A copy for a guest's own Ondari is only served when
you allow it, and their Ondari deletes it when you take that back, revoke, or the link expires (the next time it
connects).

**Shared with me fetches only what you add.**
Your Ondari only connects to invite links you paste, as a guest, and keeps a copy only when the host allows it.

**Your own devices need pairing.**
Phone access is off by default. When on, a third server (port 8767) only accepts the networks you open in
**Connections** (Tailscale by default) and only paired devices: pairing needs a 6-digit code shown on the computer,
valid for 10 minutes and for 5 tries, and the pairing page only works while a code is shown. A paired device gets a
long random token in an HttpOnly, SameSite=Strict cookie (Secure on https) and a recovery key; only their hashes are
stored. A recovery key brings back that one device (never adds a new one) and is replaced each time it's used. Paired devices
can't change phone access, pairing, connections or quit the app, and can be removed at any time.

**Nothing is public until you open it.**
**Connections** controls, separately for your devices and for guests, which networks may connect: Tailscale, same
Wi-Fi, other private networks, extra ranges. A public address (Cloudflare tunnel, ngrok, Tailscale Funnel for guests, or your own) makes that port reachable
from the internet; pairing or guest links still apply, and it can close
itself after a set time.

**The AI tools run with your account and your files.**
Claude Code and Codex run as you, in the linked project folder. With **Let them edit files** off they're read-only
(Claude Code `dontAsk` permission mode, Codex `read-only` sandbox). With it on, each AI gets the level set in
Project settings → Permissions: *Edit files* (`acceptEdits` / `workspace-write`) or *Edit + run build & tests*, which
also allows only the commands you list (Claude Code `--allowedTools`; Codex runs them inside its sandbox, with network
access for package restore). They're told never to commit; Ondari only commits when you click. A guest's message
is always answered read-only. API-key environment variables are removed from their environment.

**Project images are read-only and stay inside the project.**
Thumbnails of images the AIs mention are served only for image files inside the project's linked folders (no `../`,
no links leading outside, no hidden folders such as `.git`), and never to guests.

**Updates are only checked, never installed.**
Ondari asks GitHub's public releases list for the newest version (twice a day, can be turned off) and shows a link.
Nothing about you or your projects is sent, and nothing is downloaded or run by itself.

**API keys stay with their own service.**
Each API seat stores its own key. A key is only sent to that seat's base URL, and the global OpenAI key only to
`api.openai.com`. Keys are masked whenever they're shown in the interface.

**Autosave copies live in your project folders.**
Each project's `.ondari` folder holds its round tables (including guest messages), knowledge and instructions;
never guest links or API keys. It's excluded from Git locally, but if you share or upload the folder another way
(a zip, cloud sync), the copy goes with it.

**Your data is stored in plain files.**
`settings.json` (including any API keys you enter), `guests.json` (invite tokens) and your projects are plain files in
the data folder, protected by your operating-system account. Don't share that folder.

## Known limitations

- Connections over a local network or a Tailscale IP use plain HTTP (Tailscale itself is encrypted). Public addresses
  through Cloudflare, ngrok or Tailscale Funnel use HTTPS.
- Paired devices and guests use bearer tokens: anyone who copies a guest link, a device's cookie or its recovery
  key gets that access. Revoke guests and remove devices you no longer use (that also cancels the device's key).
- Recovery keys are limited to 10 tries every 10 minutes for all phones together, so someone guessing could make you
  wait, but can't realistically guess a key (16 characters from a 32-letter alphabet).
- AI replies are visible to guests. Prompt injection from guest messages is mitigated (untrusted-input instructions,
  no edits, host-triggered answers) but can't be ruled out. Keep secrets out of repos you share.
- Content you send reaches Anthropic and/or OpenAI under their terms. Don't include data you aren't allowed to share,
  such as patient or customer records.
