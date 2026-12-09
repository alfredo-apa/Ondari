# Ondari on your phone

Your laptop keeps working at home; your phone shows the round tables, lets you answer the AIs' questions, tick your tasks and start new rounds. It works on Android and iPhone, as an app installed from the browser (no store needed).

By default everything goes through **Tailscale**, a free private network between your own devices: nothing is opened to the internet, and only phones you pair can get in. Same Wi-Fi, other VPNs and Cloudflare/ngrok tunnels are also available (see *Other ways to connect*).

<p align="center"><img src="images/screenshot-phone.png" width="300" alt="Ondari on a phone"></p>

## One-time setup (about 10 minutes)

1. **Install Tailscale** on the laptop and on the phone (tailscale.com/download, or Google Play), and sign in to both with the same account.
2. On the laptop: **Ondari → Settings → 📱 Phone**.
   - Tick **Allow phone access**.
   - Press **Set up https**. The first time, Tailscale may ask you to turn on *HTTPS certificates* in its admin page: open the link it shows, turn it on, then press the button again. This gives your laptop an address like `https://your-laptop.your-tailnet.ts.net`, which the phone needs to install the app.
3. Press **Show pairing code**. On the phone (Tailscale on), scan the QR code or open the address shown, check the 6-digit code, and press **Pair this device**. The code works once, for 10 minutes.
4. The phone shows a **recovery key**: save it (see [Recovery key](#recovery-key)).
5. In Chrome on the phone: **⋮ → Add to Home screen / Install app**. Ondari now opens like any app.

## Other ways to connect

**Settings → 🔌 Connections** has one column for **your devices** and one for **guests**. You open each way to connect by hand, separately for each column, and can close it again at any time. A public address can close itself after 1 hour, 4 hours, 12 hours, a day or a week. Your devices still need to be paired; guests still need the link you create for them.

| Option | Where it works | Install as app | What you need |
|---|---|---|---|
| **Tailscale** (default) | anywhere | ✅ (after *Set up https*) | Tailscale on laptop and phone |
| **Same Wi-Fi** | only at home | ❌ bookmark | nothing |
| **Another private network** (ZeroTier, WireGuard, Netbird…) | anywhere | ❌ bookmark, unless your VPN gives https | that VPN on both; add its network (e.g. `10.147.17.0/24`) under *Extra networks* if it uses an unusual range |
| **Cloudflare quick tunnel** | anywhere | ✅ | `winget install --id Cloudflare.cloudflared`; the address changes each time Ondari starts |
| **Cloudflare tunnel with your domain** | anywhere | ✅ | a free Cloudflare account and a domain; paste the tunnel token and the address. Add **Cloudflare Access** to require a login |
| **ngrok** | anywhere | ✅ | `winget install --id Ngrok.Ngrok` and `ngrok config add-authtoken …` once |
| **An address I set up myself** | depends | depends | point your tunnel or reverse proxy at `http://127.0.0.1:8767` and write its public address |

Tailscale Funnel also appears in Connections, but only for guests: your own phone uses Tailscale directly.

With a public address (Cloudflare, ngrok, your own), the app is reachable from the internet. Only paired phones get in: pairing needs a code shown on the laptop (it stops working after 5 wrong tries) or that phone's recovery key (10 tries every 10 minutes). The phone keeps its pairing per address, so pair on the address you'll use; when https is set up, Ondari always sends you to it.

## If something goes wrong

- **The phone shows a Tailscale warning "DNS unavailable"**: on Android, set **Settings → Connections → More connection settings → Private DNS** to *Automatic* or *Off*, then turn Tailscale off and on. If it stays, add a nameserver (e.g. Cloudflare) in the Tailscale admin console → DNS.
- **ERR_CONNECTION_ABORTED / the page doesn't load**: wait a minute (the first https certificate takes time), then try again. On the laptop, `tailscale serve status` must show the https address with `proxy http://127.0.0.1:8767`. In Chrome on the phone, *Settings → Privacy and security → Use secure DNS* can bypass Tailscale: turn it off.
- **The phone lost its pairing** (Chrome cleared its data, a new phone…): on the pairing page tap **Lost the pairing? Use your recovery key** and type the key you saved when you paired. You don't need the laptop. Each time you use a key you get a new one: save it again. Phones paired before 0.15 have no key yet: open Ondari on the phone, **Settings → Make a new recovery key**.
- **"Can't reach your computer"**: the phone shows what to check (Tailscale on the phone, the laptop awake, Ondari open) and keeps trying by itself every 15 seconds.
- **Anything else**: `http://100.x.y.z:8767` (the Tailscale number, no DNS needed) works from Chrome while you sort out https.

## Notifications (optional)

Install the free **ntfy** app on the phone and subscribe to a private topic name only you know (e.g. `ondari-alfredo-7f3k9`). Write the same name in **Settings → 📱 Phone → Notifications** and press **Test**.

You'll get a notification when a round table finishes, when an AI has a question for you, and when you get new tasks. Only the project and table names and what happened are sent through ntfy.sh, never the conversation. Anyone who knows the topic name could read those notifications, so make it hard to guess.

## Keep the laptop working

- Leave it **plugged in** and **Ondari open**.
- *Don't let Windows go to sleep while phone access is on* is on by default.
- Closing the lid can still put it to sleep. In **Control Panel → Power Options → Choose what closing the lid does**, set *When plugged in* to **Do nothing**.

## What the phone can and can't do

- ✅ Everything in the round tables: send messages (with images and documents), answer questions, Team up, quick answers, your tasks, the overview, project settings, commits.
- ✅ Rounds run on the laptop, so you can close the app or lock the phone: the round keeps going.
- ✅ **Shared with me**: projects other people shared with you, when you added their link in Ondari.
- ❌ Laptop-only: phone access settings and pairing (except making a new recovery key for the phone itself), Quit, the file and folder pickers, and "Continue in Claude Code / Codex" (it opens a terminal on the laptop).

## Removing a phone

**Settings → 📱 Phone → Paired devices → Remove**. That phone has to be paired again with a new code, and its recovery
key stops working.

## Recovery key

When you pair, the phone shows a **recovery key** (like `K7QM-3HXP-…`). Save it in a note or your password manager.
If the phone ever loses its pairing, type it on the pairing page to get back in from anywhere, without the laptop.
Pairing always happens on one address (the https one, when it's set up), so the app and Chrome don't end up paired
separately. Re-pairing a phone replaces its old entry instead of adding another one.
