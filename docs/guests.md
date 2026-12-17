# Inviting guests

Share one round table, or a whole project, with someone through a private link. Guests only need a web browser,
or their own Ondari if they have it.

<p align="center"><img src="images/screenshot-guest-es.png" width="720" alt="What a read-only guest sees (Spanish interface)"></p>

## What guests can and can't do

Each guest has one of three roles. You choose it when you invite them and can change it at any time in **Share**.

| | Viewer | Participant | Teammate |
|---|---|---|---|
| See the shared round table (or every table of a shared project), live | ✓ | ✓ | ✓ |
| Read the project's **Summary for guests** | ✓ | ✓ | ✓ |
| Write messages | | ✓ | ✓ |
| Read the project's knowledge files | only if you allow it | only if you allow it | only if you allow it |
| Make the AIs answer | never; you press **Let the table answer** | never; you press **Let the table answer** | ✓ **Ask the table**, up to a daily limit you set |
| Trigger file edits | never | never | only if you tick **Their rounds may edit code** |
| Get tasks from the AIs, and tick them off | | | ✓ |
| See the code (read-only), with changes and history | | | ✓ |
| Leave a note for another table | | | ✓ (only tables they can see) |
| Commit or push | never | never | never: they **Ask to commit**, you commit |
| See your settings, other projects, file paths, secrets files, or the computer | never | never | never |

Guests ask with **Ask to participate** and **Ask to see project files**. You get a banner with **Approve / Deny**,
and you can change both permissions, or **Revoke** the link, at any time from **Share**.

## Teammates

A teammate works on the project with you and the AIs, almost like a second you, but your computer stays in charge.

- **Ask the table** starts a round with the AIs (round table, quick answer, debate, team up or independent). They
  see who started it and can **Stop** it. Each teammate has a **Rounds per day** limit (20 by default), because
  their rounds use *your* Claude and ChatGPT plans.
- **Their role** (for example *QA* or *backend*) tells the AIs who they are. The AIs can give tasks to a teammate by
  name; those tasks appear under **Your tasks** on their side and in the Overview on yours, marked with their name.
  A teammate can only tick off their own tasks.
- **Their rounds may edit code** (off by default): when they start a round and tick *Let them edit files*, the AIs
  can edit your code folders with the same rules as your own rounds. Off, their rounds are read-only.
- **Code** opens a read-only view of your code folders: **Files**, **Changes** (with diffs) and **History** (each
  commit). Hidden files and folders such as `.git` and `.env`, and `node_modules`, `bin`, `obj` and similar, never
  appear.
- **Ask to commit** sends you a commit request with a message. It appears under **Commit requests** in your Overview;
  **Review & commit** opens the commit window with their message, and the commit records them with a
  `Requested-by:` line. Only you commit and push.
- **Note to another table** works as described in the [user guide](user-guide.md#notes-between-tables).

<p align="center"><img src="images/screenshot-teammate-code.png" width="720" alt="A teammate's read-only code view, showing an uncommitted change"></p>

Give a teammate a **Permanent** invite for a long project, and **Revoke** it when the work is done.

## How to invite someone

1. Open the round table and click **Share**, or click **Share project** in the Overview.
2. Click **Turn on guest access** (once). Windows may ask to allow Ondari through the firewall. Allow it.
3. Type their name and choose:
   - **What they see**: *This round table*, or *The whole project* (every table, including ones you start later;
     they pick the table they're reading).
   - **For how long**: *1 hour*, *1 day*, *1 week* (the link stops working by itself), or *Permanent* (until you
     revoke it). You can change it later, or give access again to an expired guest.
   - **What they can do**: *Viewer*, *Participant* or *Teammate* (see above). For a teammate, the Share window then
     shows **Their role**, **Rounds per day** and **Their rounds may edit code**.
   - **Let them keep a copy in their Ondari app**: see [Guests who have Ondari](#guests-who-have-ondari).

   Then **Create link**.
4. Pick the address (see below), then **Copy link**, and send it privately. Anyone with the link can view.
5. Optionally, write the project's **Summary for guests**. It appears on their first visit.

Ondari must be open on your computer while guests use it.

## Which address to use

**Settings → 🔌 Connections → Guests** decides how guests can reach you (Tailscale and same Wi-Fi are on by default).
**Share** lists the addresses open right now; pick one when you copy a guest's link.

- **Same Wi-Fi or office network**: the **Same network** address works directly. Some office networks block
  connections between devices; then use one of the options below.
- **Anywhere, private: Tailscale** (free). It creates a private, encrypted connection, so Ondari is never
  exposed to the public internet. Your guest installs Tailscale (see below).
- **Anywhere, nothing to install for the guest: a public address.** In Connections → Guests → Public address:
  - **Cloudflare quick tunnel**: install `cloudflared` once (`winget install --id Cloudflare.cloudflared`). The
    address changes each time Ondari starts.
  - **Tailscale Funnel**, if Tailscale is already on your computer: choose it and Ondari turns it on for you. The
    address is `https://<your-computer>.<your-tailnet>.ts.net:8443`. The first time, Tailscale may ask you to allow
    Funnel for this computer: the message in Connections says where. It closes when you choose *Closed*, when
    **Close after** runs out, or when you quit Ondari.
  - **ngrok**, or **Cloudflare with your own domain**.

  Set **Close after** so the address doesn't stay open longer than you need. Guests still need their private link.

### Tailscale setup

1. **You**: install Tailscale from [tailscale.com](https://tailscale.com/download) on the computer running Ondari and sign in.
2. **Your guest**: installs Tailscale and signs in with their own account.
3. **You**: in the Tailscale admin console, open **Machines**, then this computer, then **Share…**, and send them the
   invite. Once they accept, they can reach only this computer, nothing else on your network.
4. In **Share**, choose the **Tailscale** address, then **Copy link**.

If the link doesn't open for them, check that Tailscale is connected on both sides, that Ondari is open,
and that Windows Firewall allows Ondari (Tailscale networks can count as "public", so allow both).

## Guests who have Ondari

A guest who has Ondari can follow your project from their own app instead of the browser: in the sidebar,
**Shared with me → Add an invite link**, and paste your link. They see your tables there, write to them if they can
participate, and ask for permissions the same way.

- With **Can keep a copy** on, their Ondari saves a copy of what they can see (messages, and project files if you
  share those). When your computer is off or unreachable, they see **No connection** and can still read that copy.
- Without it, nothing is saved on their side: they see **No connection** and nothing else until you're back.
- Turning **Can keep a copy** off, revoking the link, or the link expiring deletes their copy the next time their
  Ondari tries to connect.

Their Ondari connects to the same guest address as a browser would (Funnel, Tailscale, same Wi-Fi…).

<p align="center"><img src="images/screenshot-shared.png" width="720" alt="Shared with me in a guest's Ondari, with no connection, showing the saved copy"></p>

## Things to keep in mind

- **Your plans pay for every answer.** Claude and ChatGPT reply through your own accounts, which is why the AIs
  only answer guests when you decide. Letting others drive your subscription freely may break your plan's terms.
- **Guests see what the AIs write.** If an AI quotes code or files in a reply, guests can read it. The AIs are told
  to treat guest messages as untrusted and never reveal secrets, but don't rely on that alone: keep credentials
  out of shared repos.
- **Links are like passwords.** Send them privately, and revoke them when you're done (or make them temporary).
- **A copy you allow can't be recalled from a computer that never connects again.** Only allow it for people you
  trust with that content.
- On a local network the connection is plain HTTP. Over Tailscale it's encrypted.

