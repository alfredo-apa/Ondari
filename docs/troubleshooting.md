# Troubleshooting

**I see an old version, or two Ondari windows**
The version is shown next to the app name and in the window title. Since 0.9.3, starting Ondari closes any
copy that's still running, so start the newest one (`Ondari.exe`, or `Ondari.bat` / the desktop shortcut it created
if you run from the source).
If the window title shows the new version but the page looks old (for example, no **Overview** tab), an old copy
is still answering in the background: end every `pythonw.exe` in Task Manager once, then start Ondari again.
Since 0.9.4 this is detected and handled automatically.

**My projects disappeared after updating**
Nothing is deleted: they're in the old copy's `data` folder. Start the new version. With no projects, it searches
Downloads, Desktop, Documents and other usual folders, and offers **Import**. If it doesn't find them, use
**Import → Ondari or Round Table projects → Browse…** and choose the old copy's `data` folder. Since 0.9.1, projects live in
`%LOCALAPPDATA%\Ondari`, so this can't happen again. Each project's `.ondari` autosave copy is a second
safety net.

**Settings shows ✗ for Claude Code or Codex**
Install it (see the README), then restart Ondari. If `npm` said *install-scripts … blocked*, reinstall with
`npm install -g @anthropic-ai/claude-code --allow-scripts=@anthropic-ai/claude-code`.
Check in PowerShell with `claude --version` and `codex --version`.

**A seat says it isn't signed in**
Run `claude` or `codex login` once in a **normal** (not Administrator) PowerShell window, so the sign-in is saved
for your own Windows user.

**A seat says the usage limit was reached**
Your plan's limit for that tool is used up until it resets. Turn that seat off meanwhile, or use the other one.

**Windows says "Windows protected your PC" when opening Ondari.exe**
The .exe isn't digitally signed yet. Choose **More info → Run anyway**. Download it only from the project's GitHub
Releases page.

**"Python is needed" when starting `Ondari.bat`**
Only when running from the source. Install Python 3.11+ from python.org with *Add python.exe to PATH* ticked, then run
`Ondari.bat` again, or use `Ondari.exe` from the Releases page instead (no Python needed).

**I updated from Round Table and my projects aren't there**
On its first start, Ondari copies everything from `%LOCALAPPDATA%\RoundTable` to `%LOCALAPPDATA%\Ondari` (the old
folder is kept, with a `MOVED-TO-ONDARI.txt` note). If something went wrong, `ondari.log` says why, and **Import →
Ondari or Round Table projects** can bring them in from the old folder.

**It opens in a browser tab instead of its own window**
Ondari tries, in order: its desktop window (pywebview), then a Microsoft Edge (or Chrome) *app window*, which is
also a separate window without tabs, and only then a browser tab. **Settings** shows which one is in use and why.
To repair the desktop window, run `Ondari.bat` again. It reinstalls the component and, if needed, rebuilds its
Python environment once with Python 3.13/3.12/3.11, which the component supports best. The reason is also written
to `ondari.log` in your data folder. In a browser tab, use **Settings → Quit** when you're done, because
closing the tab doesn't stop Ondari.

**Clone or Pull fails**
Make sure Git is installed and you can clone the repo from PowerShell. For private repos, sign in with Git or add a
GitHub token in Settings → Optional.

**A guest can't open the link**
Check that the link hasn't expired or been revoked (**Share** shows it), that Ondari is open, and that the address
you copied is one they can reach. For someone outside your network, the easiest is **Connections → Guests →
Tailscale Funnel**. For the Tailscale address, see [Inviting guests](guests.md#tailscale-setup): Tailscale connected
on both sides, and the firewall allowing Ondari.

**Shared with me says "No connection"**
The other person's computer is off, asleep, or Ondari is closed there, or the address in the link only works on their
network. It keeps trying by itself. If they allowed a copy, you can still read it.

**My phone asks to pair again**
Use its recovery key on the pairing page (see [Phone](phone.md#recovery-key)), or show a new code on the laptop.

**Answers are slow**
Coding agents read your files before answering. Use smaller file patterns, fewer knowledge files, or one seat.

**Where are the logs?**
`ondari.log` in `%LOCALAPPDATA%\Ondari`. From the source, you can also start Ondari from PowerShell with
`python server.py --browser` to see messages in the window.

**Reporting a problem**
Use **Issues → New issue → Something isn't working** on GitHub; the form asks for what helps.
