# Install BearDeck

[← BearDeck](../README.md) · [🇮🇹 Italiano](INSTALL.it.md)

You need a computer with **Windows 10/11 x64** or **Linux x64** (glibc), and an **Android phone or tablet (5.0 or later)**.
Everything this guide says about the phone applies to a tablet too.
Google services are not needed. Plan on 5 minutes.

1. [Install the agent on the computer](#1-install-the-agent-on-the-computer)
2. [Install the app on the phone](#2-install-the-app-on-the-phone)
3. [Pair the phone](#3-pair-the-phone)
4. [Make it yours](#4-make-it-yours)
5. [Updates](#updates) · [Uninstall](#uninstall) · [Troubleshooting](#troubleshooting)

---

## 1. Install the agent on the computer

### Windows (installer, recommended)

1. Download `BearDeck-<version>-win-x64-setup.exe` from the [latest release](https://github.com/TheITBear/beardeck-releases/releases/latest).
2. Optional but recommended: [verify the download](SECURITY.md#verify-a-download).
3. Run it. It installs **for your user only**, no administrator rights:
   - program: `%LOCALAPPDATA%\BearDeck\app`
   - settings: `%APPDATA%\BearDeck` (kept when you reinstall or update)
   - Start menu shortcut, and on request a Startup shortcut so BearDeck starts at login.
4. **"Windows protected your PC"**: the installer is not signed with a commercial certificate yet, so SmartScreen
   warns. Click **More info › Run anyway**. Its integrity is guaranteed by the [signed checksums](SECURITY.md).
5. At the end BearDeck starts, a bear icon appears in the system tray and the settings page opens at
   <http://beardeck.localhost:8765> (also <http://127.0.0.1:8765>; the name needs no setup: browsers send every `.localhost` name to this computer).

**Portable alternative:** unzip `BearDeckAgent-<version>-win-x64.zip` into a folder you can write to and run
`BearDeckAgent.exe`. Automatic updates only work for the installed version.

### Linux

```sh
mkdir -p ~/.local/share/BearDeck/app
unzip BearDeckAgent-<version>-linux-x64.zip -d ~/.local/share/BearDeck/app
chmod +x ~/.local/share/BearDeck/app/BearDeckAgent
~/.local/share/BearDeck/app/BearDeckAgent
```

Settings live in `~/.config/BearDeck`. To start BearDeck at login, create
`~/.config/systemd/user/beardeck.service`:

```ini
[Unit]
Description=BearDeck agent
After=graphical-session.target

[Service]
ExecStart=%h/.local/share/BearDeck/app/BearDeckAgent
Restart=on-failure

[Install]
WantedBy=default.target
```

then `systemctl --user enable --now beardeck`. Optional helpers for more widgets: `playerctl` (now playing),
`pulseaudio-utils` / `libpulse` (volume and audio devices), `xprintidle` (idle time).

### adb (only for the USB connection)

Pairing over **Wi-Fi** needs nothing else. To connect the phone **over USB** the agent uses Google's `adb`:

- Windows: `winget install Google.PlatformTools`
- Debian/Ubuntu: `sudo apt install adb` · Fedora: `sudo dnf install android-tools` · Arch: `sudo pacman -S android-tools`

Then restart the agent: tray icon › **Quit**, and start BearDeck again from the Start menu.

## 2. Install the app on the phone

1. On the phone, open the [latest release](https://github.com/TheITBear/beardeck-releases/releases/latest) and download `BearDeck-<version>.apk`
   (or copy it from the computer).
2. Open it. Android asks to allow installing apps from this source (the browser or the file manager): allow it,
   install, then you can turn the permission off again.
3. **Huawei / Honor (EMUI, HarmonyOS):**
   - *Settings › Security › More settings › Install apps from external sources*: allow the browser or *Files*.
   - If a "pure mode" / "Safe installation" warning appears, choose *Continue installing*.
   - *Settings › Apps › Launch*: set BearDeck to **Manage manually** with all three switches on, and in
     *Battery › App launch / Power-intensive prompt* let it run in the background. Otherwise EMUI closes it.

## 3. Pair the phone

Choose one way. The phone stores the computer's addresses, a secret key and the fingerprint of the agent's own TLS
certificate, and from then on trusts only that computer.

### Over Wi-Fi (no cable, no developer options)

1. On the computer: settings page › **General › Wi-Fi & Tailscale** › turn on
   **Let the phone connect without the USB cable** › **Save** › **Restart to apply**.
2. Allow BearDeck through the firewall when Windows asks (private networks are enough at home).
3. Click **Pair a phone over Wi-Fi**. A window shows two QR codes: the first downloads the app, the second pairs.
4. Scan the second with the phone camera, open the link, tap **Open in BearDeck** and confirm that the code on the
   phone matches the one on the computer.

Phone and computer must be on the same network. If they are not, install [Tailscale](https://tailscale.com) on both:
the agent offers its Tailscale address too.

### Over USB

1. On the phone turn on **USB debugging**: *Settings › About phone* › tap *Build number* 7 times › back ›
   *Developer options* › **USB debugging**. On Huawei also turn on **Allow ADB debugging in charge only mode**.
2. Make sure `adb` is installed ([above](#adb-only-for-the-usb-connection)).
3. Plug the phone in and accept the *Allow USB debugging?* prompt on the phone (tick *Always allow*).

The agent opens the app on the phone and pairs it. With Wi-Fi on as well, the phone switches to Wi-Fi when you unplug
it and back to USB when you plug it in.

## 4. Make it yours

- **Edit the panel:** on the computer, double-click the tray icon (or open <http://beardeck.localhost:8765>) › **Pages**: add
  pages from templates, drag widgets on a phone-sized canvas, resize them by the corner and set their options.
  **Live preview** shows the real panel with your changes before you save.
- **Connect your apps:** [calendars, Claude Code, Home Assistant, webhooks, n8n](INTEGRATIONS.md).
- **Everything else:** [user guide](reference/GUIDE.md).

## Updates

Settings page › **General › Updates**:

- **Check now** looks for a new release (it also checks by itself every 6 hours).
- **Install new releases automatically** is **off by default**: read the [changelog](../CHANGELOG.md), then install.
- Every update is checked against the release's **signed** checksums before it is installed; an unsigned or
  tampered release is refused ([how](SECURITY.md)).
- A phone connected over USB gets the new app automatically. A phone paired only over Wi-Fi shows a notice: install
  the new APK from the release page.

## Uninstall

- **Windows:** *Settings › Apps › BearDeck › Uninstall*. Delete `%APPDATA%\BearDeck` too to remove settings and pairings.
- **Linux:** `systemctl --user disable --now beardeck`, then delete `~/.local/share/BearDeck` and `~/.config/BearDeck`.
- **Phone:** uninstall the app as usual.

## Troubleshooting

| Problem | What to do |
|---|---|
| The phone shows "computer not connected" | Is the agent running (tray icon)? Over Wi-Fi: same network, firewall allowed, Wi-Fi turned on in the settings. Over USB: `adb devices` must list the phone as `device`, not `unauthorized`. |
| The app closes by itself on Huawei | Battery/launch settings in [step 2](#2-install-the-app-on-the-phone). |
| Antivirus quarantines `BearDeckAgent.exe` | Check the download [against the signature](SECURITY.md#verify-a-download), then restore the file. Do not turn off Smart App Control. |
| A widget says "No data" | Most widgets need a source: see [INTEGRATIONS.md](INTEGRATIONS.md) (for example Claude Code must be signed in). |
| Anything else | Open an [issue](https://github.com/TheITBear/beardeck-releases/issues) with the agent log: tray icon › **Open log**, or `%LOCALAPPDATA%\BearDeck\agent.log` (Windows), `~/.local/share/BearDeck/agent.log` (Linux). |

## Profiles (Home, Work, Gaming…)

A profile remembers which pages are shown, the theme, the screen brightness and the notifications.

1. Set the panel up the way you want it (pages switched on, theme in **Display**, brightness, sounds).
2. Settings › **Pages** › **Profiles**: type a name and an icon › **Save current as profile**.
3. Repeat for the other profiles.

Switch from the same box or from the **Profiles** widget on the phone. What you change while a profile is active stays in
that profile. Profiles belong to each computer: the phone shows the profiles of the computer it is connected to.

## Claude Code tasks

Settings › **Shortcuts** › **Claude Code tasks**: a name, a folder and a prompt. The phone starts it from the
**Build and test** widget (or the **Claude Code** page template), shows *Running* with a **Stop** button, and the answer
when Claude has finished. Claude Code must be installed with the native installer (`claude.exe` on PATH or in
`~/.local/bin`). If Claude needs a permission, the request reaches the phone like any other once the BearDeck hook is
installed (Settings › Claude).

## Join the next meeting

The **Next up** widget (also on the **Teams & Meet** template) shows **Join** from 15 minutes before a meeting until it
ends, when the calendar entry carries a Teams, Google Meet or Zoom link. The computer opens the link; the phone never
sends an address, so a calendar entry cannot make the computer open anything else.

## Lock the computer when you leave

Settings › **General** › *Lock this computer when no phone has been connected for…*: off by default. Useful when the
phone goes with you (it does nothing for a panel that stays on the desk). It locks once per absence and never before a
phone has connected.

## Ask AI (Claude and ChatGPT)

The **Ask AI** widget asks Claude or ChatGPT and shows the answer on the panel; **New chat** starts over.

1. Get an API key: <https://console.anthropic.com> for Claude, <https://platform.openai.com/api-keys> for ChatGPT.
   The API is paid per use and billed apart from a Claude or ChatGPT subscription.
2. Settings › **Shortcuts** › **Ask AI**: paste the key, change the model if you want, **Save**.
3. Add the **Ask AI** widget to a page and pick the assistant.

The key stays on the computer (`beardeck-ai.json`) and is never shown again nor sent to the phone. The computer then
connects to `api.anthropic.com` / `api.openai.com`, only when you ask something. At most 60 questions an hour each.

### Hermes Agent

[Hermes Agent](https://github.com/NousResearch/hermes-agent) on the same computer works as a third assistant, with its
tools, memory and skills, through its own API server. No cloud key here: BearDeck only talks to `127.0.0.1`.

1. In `~/.hermes/.env` (on Windows `%LOCALAPPDATA%\hermes\.env`): `API_SERVER_ENABLED=true` and
   `API_SERVER_KEY=` a long random string.
2. Start it with `hermes gateway` (a **Shortcut** with that command makes it one tap; `hermes doctor` checks the setup).
3. Settings › **Shortcuts** › **Ask AI** › **Hermes Agent**: the same key, the port if you changed `API_SERVER_PORT`
   (8642 by default), **Save**. Then pick **Hermes Agent** in the widget.

Hermes can use the terminal and files of this computer: what you ask from the phone, it can do. Answers that take longer
than about 90 seconds are cut off; give long jobs to Hermes's own scheduler ("every morning at 8…").

## OctoPrint

Settings › **Shortcuts** › **OctoPrint remote & controls**: name, address (`http://octopi.local` at home, or an `https://`
address for a printer elsewhere, such as a reverse proxy or OctoEverywhere), the API key (OctoPrint › Settings ›
Application Keys) and, if it is not the usual one, the webcam snapshot address. Then add the **OctoPrint remote & controls** widget:
progress, time left and finish time, temperatures, webcam, **Pause/Resume** and **Hold to cancel**. The key stays on
the computer; plain `http://` is accepted only inside the home network.

## Social and WhatsApp notifications

Settings › **General** › *Social notifications*, then the **Social** widget. It shows TikTok, Instagram, Facebook,
Messenger and WhatsApp: how many notifications are waiting and the latest messages. **Only the apps installed on the
phone or tablet showing the widget appear**, and their notifications never leave that device. The first time, the
widget asks for notification access (*Allow notification access*).

**Muse** (Meta's AI agent, `com.facebook.aura`) is in the list too. Tap a message to open that conversation in its app.
A message whose notification has Android's own **Reply** button (WhatsApp, Messenger, Muse…) gets a reply field: type,
or tap the keyboard's microphone to dictate, then **Send**. BearDeck presses that Reply button for you; nothing goes out
until you send. It works while the notification is still there: once you read it in the app, it is gone from the
widget too. Turn replies off with the widget's *Reply from the panel* option.

## Pen pad (draw and sign)

The **Pen pad** widget turns a tablet with a pen into a drawing tablet for Windows: the pen arrives as a real Windows pen
with pressure and eraser (Paint, OneNote, Acrobat and Edge to sign PDFs, Photoshop…). The pad stands for the main
screen. With the *A finger draws too* option a phone without a pen works as well. Windows only.

## Phone or tablet as a webcam

Windows 11 does it by itself: Settings › Bluetooth & devices › **Mobile devices** › *Manage devices* › *Use as a
connected camera* (Android 10 or later, *Link to Windows* app). BearDeck adds the **Phone cam** button, which opens that
page; *Meeting status* shows when the camera is in use.


## Look
BearDeck's own theme is **Honey Glass** (dark) or **Honey Glass light**: Settings › Display › Theme. New installs start with it.
